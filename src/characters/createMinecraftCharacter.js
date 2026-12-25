import * as THREE from 'three';

const PIXEL = 1 / 16; // 16 Minecraft pixels = 1 Three.js unit (total height = 2.0 units)
const TEX_SIZE = 64;
const UV_EPS = 0.0004;

function setFaceUV(uvAttr, faceIndex, x, y, w, h, flipX = false, flipY = false) {
  let u0 = (x + UV_EPS) / TEX_SIZE;
  let u1 = (x + w - UV_EPS) / TEX_SIZE;
  let vTop = 1 - (y + UV_EPS) / TEX_SIZE;
  let vBottom = 1 - (y + h - UV_EPS) / TEX_SIZE;

  if (flipX) [u0, u1] = [u1, u0];
  if (flipY) [vTop, vBottom] = [vBottom, vTop];

  const offset = faceIndex * 4;
  uvAttr.setXY(offset + 0, u0, vTop);
  uvAttr.setXY(offset + 1, u1, vTop);
  uvAttr.setXY(offset + 2, u0, vBottom);
  uvAttr.setXY(offset + 3, u1, vBottom);
}

/**
 * Adds subtle baked vertical/crevice ambient occlusion via vertex colors
 * so neck, waist, and inner limbs read with tangible 3D volume instead of flat shading.
 */
function applyBoxAO(geo, topTint = 1.0, bottomTint = 0.86) {
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  geo.computeBoundingBox();
  const minY = geo.boundingBox.min.y;
  const maxY = geo.boundingBox.max.y;
  const span = Math.max(0.0001, maxY - minY);

  for (let i = 0; i < pos.count; i++) {
    const t = (pos.getY(i) - minY) / span;
    const shade = bottomTint + (topTint - bottomTint) * t;
    colors[i * 3 + 0] = shade;
    colors[i * 3 + 1] = shade;
    colors[i * 3 + 2] = shade;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
}

function createMinecraftBox(wPx, hPx, dPx, u, v, inflatePx = 0, slice = null, ao = [1.0, 0.88]) {
  const geo = new THREE.BoxGeometry(
    (wPx + inflatePx * 2) * PIXEL,
    (hPx + inflatePx * 2) * PIXEL,
    (dPx + inflatePx * 2) * PIXEL
  );
  const uv = geo.attributes.uv;

  const sideYOffset = slice ? slice.yOffset : 0;
  const sideH = slice ? slice.h : hPx;

  setFaceUV(uv, 0, u + dPx + wPx, v + dPx + sideYOffset, dPx, sideH);
  setFaceUV(uv, 1, u, v + dPx + sideYOffset, dPx, sideH);
  if (!slice || slice.useTop) {
    setFaceUV(uv, 2, u + dPx, v, wPx, dPx);
  } else {
    setFaceUV(uv, 2, u + dPx, v + dPx + sideYOffset, wPx, 1);
  }
  if (!slice || slice.useBottom) {
    setFaceUV(uv, 3, u + dPx + wPx, v, wPx, dPx, false, true);
  } else {
    setFaceUV(uv, 3, u + dPx, v + dPx + sideYOffset + sideH - 1, wPx, 1);
  }
  setFaceUV(uv, 4, u + dPx, v + dPx + sideYOffset, wPx, sideH);
  setFaceUV(uv, 5, u + dPx + wPx + dPx, v + dPx + sideYOffset, wPx, sideH);

  uv.needsUpdate = true;
  applyBoxAO(geo, ao[0], ao[1]);
  return geo;
}

/**
 * Generates procedural micro-bevel BumpMap + smart PBR RoughnessMap + subtle Eye/Accent EmissiveMap
 * directly from the 64x64 skin pixels so cloth seams, hair strands, and eyes catch realistic 3D light.
 */
function buildSkinPBRMaps(imageData) {
  const scale = 4; // 256x256 gives crisp per-pixel edge bevels without blurring pixel art
  const W = TEX_SIZE * scale;
  const H = TEX_SIZE * scale;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = W;
  bumpCanvas.height = H;
  const bCtx = bumpCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = W;
  roughCanvas.height = H;
  const rCtx = roughCanvas.getContext('2d');

  const data = imageData.data;

  const getLuma = (px, py) => {
    const cx = Math.max(0, Math.min(TEX_SIZE - 1, px));
    const cy = Math.max(0, Math.min(TEX_SIZE - 1, py));
    const idx = (cy * TEX_SIZE + cx) * 4;
    if (data[idx + 3] < 20) return 0.5;
    return (0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2]) / 255;
  };

  for (let py = 0; py < TEX_SIZE; py++) {
    for (let px = 0; px < TEX_SIZE; px++) {
      const idx = (py * TEX_SIZE + px) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const a = data[idx + 3];

      const luma = getLuma(px, py);
      const sat = (Math.max(r, g, b) - Math.min(r, g, b)) / 255;

      // Height relief: brighter hair highlights / buttons sit slightly proud; dark seams recess
      const baseHeight = Math.round(112 + luma * 68 + sat * 26);

      // Roughness:
      // - Eyes area (front face rows y=11..14, x=8..15) with bright/saturated pixels get crisp glossy catchlight
      // - Saturated accents (blue/purple trim, metal buttons) get sleek satin sheen
      // - Dark cloth / skin stays soft matte-satin so it never looks like plastic
      const inFaceEyeBand = px >= 8 && px <= 15 && py >= 11 && py <= 14;
      const isEyeGlint = inFaceEyeBand && (luma > 0.72 || sat > 0.32 || luma < 0.18);
      let roughVal = 178; // ~0.70 default cloth/skin
      if (isEyeGlint) {
        roughVal = 42; // ~0.16 glossy eyes catch sunlight & streetlamp glints
      } else if (sat > 0.34) {
        roughVal = 115; // ~0.45 vibrant blue/violet hair & jacket accents catch rich rim sheen
      } else if (luma < 0.18) {
        roughVal = 148; // ~0.58 dark jacket leather/fabric satin
      } else if (luma > 0.74) {
        roughVal = 165; // ~0.65 white shirt / light trim
      }

      rCtx.fillStyle = `rgb(${roughVal},${roughVal},${roughVal})`;
      rCtx.fillRect(px * scale, py * scale, scale, scale);

      // Paint raised center + subtly beveled 1px border where adjacent pixel color differs
      bCtx.fillStyle = `rgb(${baseHeight},${baseHeight},${baseHeight})`;
      bCtx.fillRect(px * scale, py * scale, scale, scale);

      if (a > 20) {
        const diffR = Math.abs(luma - getLuma(px + 1, py));
        const diffD = Math.abs(luma - getLuma(px, py + 1));
        if (diffR > 0.08) {
          const groove = Math.max(40, baseHeight - Math.round(diffR * 95));
          bCtx.fillStyle = `rgb(${groove},${groove},${groove})`;
          bCtx.fillRect(px * scale + scale - 1, py * scale, 1, scale);
        }
        if (diffD > 0.08) {
          const groove = Math.max(40, baseHeight - Math.round(diffD * 95));
          bCtx.fillStyle = `rgb(${groove},${groove},${groove})`;
          bCtx.fillRect(px * scale, py * scale + scale - 1, scale, 1);
        }
      }
    }
  }

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.magFilter = THREE.LinearFilter;
  bumpMap.minFilter = THREE.LinearMipmapLinearFilter;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.magFilter = THREE.NearestFilter;
  roughnessMap.minFilter = THREE.NearestFilter;

  return { bumpMap, roughnessMap };
}

/**
 * Builds a TRUE 3D extruded voxel geometry for a skin's outer overlay layer (hat, jacket, sleeves, pants).
 * Every non-transparent pixel on each face becomes a real 3D thick voxel block (depth = thicknessPx)
 * with proper side walls, outward normals, and exact sRGB vertex colors — eliminating the flat-paper look!
 */
function buildExtrudedOverlayGeometry(imageData, wPx, hPx, dPx, u, v, thicknessPx = 0.42, slice = null) {
  const data = imageData.data;
  const positions = [];
  const normals = [];
  const colors = [];
  const indices = [];

  const colorTmp = new THREE.Color();
  let vertCount = 0;

  const pushQuad = (p0, p1, p2, p3, n, r, g, b, shade = 1.0) => {
    colorTmp.setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace);
    const cr = colorTmp.r * shade;
    const cg = colorTmp.g * shade;
    const cb = colorTmp.b * shade;

    positions.push(...p0, ...p1, ...p2, ...p3);
    for (let k = 0; k < 4; k++) {
      normals.push(n[0], n[1], n[2]);
      colors.push(cr, cg, cb);
    }
    indices.push(vertCount, vertCount + 1, vertCount + 2, vertCount, vertCount + 2, vertCount + 3);
    vertCount += 4;
  };

  // Push a small 3D box at local coordinates [x0..x1, y0..y1, z0..z1]
  const pushVoxel = (x0, y0, z0, x1, y1, z1, r, g, b, aoShade = 1.0) => {
    // +Z
    pushQuad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1], r, g, b, aoShade);
    // -Z
    pushQuad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [0, 0, -1], r, g, b, aoShade);
    // +X
    pushQuad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [1, 0, 0], r, g, b, aoShade * 0.94);
    // -X
    pushQuad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [-1, 0, 0], r, g, b, aoShade * 0.94);
    // +Y
    pushQuad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], [0, 1, 0], r, g, b, Math.min(1.04, aoShade * 1.04));
    // -Y
    pushQuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0], r, g, b, aoShade * 0.84);
  };

  const getPixel = (px, py) => {
    if (px < 0 || px >= TEX_SIZE || py < 0 || py >= TEX_SIZE) return null;
    const idx = (py * TEX_SIZE + px) * 4;
    if (data[idx + 3] < 40) return null;
    return [data[idx], data[idx + 1], data[idx + 2]];
  };

  const halfW = (wPx * PIXEL) / 2;
  const halfH = (hPx * PIXEL) / 2;
  const halfD = (dPx * PIXEL) / 2;
  const thick = thicknessPx * PIXEL;
  const inset = 0.04 * PIXEL; // slightly tucks inner edge into base box so zero seam gaps appear

  const sideYOffset = slice ? slice.yOffset : 0;
  const sideH = slice ? slice.h : hPx;

  // Front (+Z): u+d, v+d+sideYOffset (size w x sideH)
  for (let row = 0; row < sideH; row++) {
    const ao = 0.92 + (1 - row / Math.max(1, sideH)) * 0.08;
    for (let col = 0; col < wPx; col++) {
      const px = getPixel(u + dPx + col, v + dPx + sideYOffset + row);
      if (!px) continue;
      const x0 = -halfW + col * PIXEL;
      const y1 = halfH - row * PIXEL;
      pushVoxel(x0, y1 - PIXEL, halfD - inset, x0 + PIXEL, y1, halfD + thick, px[0], px[1], px[2], ao);
    }
  }

  // Back (-Z): u+d+w+d, v+d+sideYOffset (size w x sideH, left-to-right on back goes +X to -X)
  for (let row = 0; row < sideH; row++) {
    const ao = 0.92 + (1 - row / Math.max(1, sideH)) * 0.08;
    for (let col = 0; col < wPx; col++) {
      const px = getPixel(u + dPx + wPx + dPx + col, v + dPx + sideYOffset + row);
      if (!px) continue;
      const x1 = halfW - col * PIXEL;
      const y1 = halfH - row * PIXEL;
      pushVoxel(x1 - PIXEL, y1 - PIXEL, -halfD - thick, x1, y1, -halfD + inset, px[0], px[1], px[2], ao);
    }
  }

  // Left side (+X): u+d+w, v+d+sideYOffset (size d x sideH, left-to-right goes +Z to -Z)
  for (let row = 0; row < sideH; row++) {
    const ao = 0.92 + (1 - row / Math.max(1, sideH)) * 0.08;
    for (let col = 0; col < dPx; col++) {
      const px = getPixel(u + dPx + wPx + col, v + dPx + sideYOffset + row);
      if (!px) continue;
      const z1 = halfD - col * PIXEL;
      const y1 = halfH - row * PIXEL;
      pushVoxel(halfW - inset, y1 - PIXEL, z1 - PIXEL, halfW + thick, y1, z1, px[0], px[1], px[2], ao);
    }
  }

  // Right side (-X): u, v+d+sideYOffset (size d x sideH, left-to-right goes -Z to +Z)
  for (let row = 0; row < sideH; row++) {
    const ao = 0.92 + (1 - row / Math.max(1, sideH)) * 0.08;
    for (let col = 0; col < dPx; col++) {
      const px = getPixel(u + col, v + dPx + sideYOffset + row);
      if (!px) continue;
      const z0 = -halfD + col * PIXEL;
      const y1 = halfH - row * PIXEL;
      pushVoxel(-halfW - thick, y1 - PIXEL, z0, -halfW + inset, y1, z0 + PIXEL, px[0], px[1], px[2], ao);
    }
  }

  // Top (+Y): u+d, v (size w x d, row 0 = -Z back edge -> row d-1 = +Z front edge)
  if (!slice || slice.useTop) {
    for (let row = 0; row < dPx; row++) {
      for (let col = 0; col < wPx; col++) {
        const px = getPixel(u + dPx + col, v + row);
        if (!px) continue;
        const x0 = -halfW + col * PIXEL;
        const z0 = -halfD + row * PIXEL;
        pushVoxel(x0, halfH - inset, z0, x0 + PIXEL, halfH + thick, z0 + PIXEL, px[0], px[1], px[2], 1.0);
      }
    }
  }

  // Bottom (-Y): u+d+w, v (size w x d)
  if (!slice || slice.useBottom) {
    for (let row = 0; row < dPx; row++) {
      for (let col = 0; col < wPx; col++) {
        const px = getPixel(u + dPx + wPx + col, v + row);
        if (!px) continue;
        const x0 = -halfW + col * PIXEL;
        const z1 = halfD - row * PIXEL;
        pushVoxel(x0, -halfH - thick, z1 - PIXEL, x0 + PIXEL, -halfH + inset, z1, px[0], px[1], px[2], 0.88);
      }
    }
  }

  if (positions.length === 0) return null;

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  return geo;
}

function makePartPair(w, h, d, baseU, baseV, overU, overV, baseMat, overMat, imageData, slice = null, thickness = 0.42, ao = [1.0, 0.88]) {
  const group = new THREE.Group();
  const baseGeo = createMinecraftBox(w, h, d, baseU, baseV, 0, slice, ao);
  const baseMesh = new THREE.Mesh(baseGeo, baseMat);
  baseMesh.castShadow = true;
  baseMesh.receiveShadow = true;
  group.add(baseMesh);

  if (imageData && overMat) {
    const overGeo = buildExtrudedOverlayGeometry(imageData, w, h, d, overU, overV, thickness, slice);
    if (overGeo) {
      const overMesh = new THREE.Mesh(overGeo, overMat);
      overMesh.castShadow = true;
      overMesh.receiveShadow = true;
      group.add(overMesh);
    }
  }

  return group;
}

function createArticulatedLimb(baseU, baseV, overU, overV, baseMat, overMat, imageData) {
  const rootPivot = new THREE.Group();

  const upper = makePartPair(
    4, 6, 4,
    baseU, baseV, overU, overV,
    baseMat, overMat, imageData,
    { yOffset: 0, h: 6, useTop: true, useBottom: false },
    0.34,
    [0.98, 0.90]
  );
  upper.position.y = -3 * PIXEL;
  rootPivot.add(upper);

  const jointPivot = new THREE.Group();
  jointPivot.position.y = -5.85 * PIXEL;
  rootPivot.add(jointPivot);

  const lower = makePartPair(
    4, 6, 4,
    baseU, baseV, overU, overV,
    baseMat, overMat, imageData,
    { yOffset: 6, h: 6, useTop: false, useBottom: true },
    0.34,
    [0.95, 0.86]
  );
  lower.position.y = -3.15 * PIXEL;
  jointPivot.add(lower);

  return { root: rootPivot, joint: jointPivot };
}

/**
 * Loads a 64x64 PNG skin and extracts its pixel ImageData + crisp Three.js texture + procedural PBR maps.
 */
export function loadSkinAsset(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = TEX_SIZE;
      c.height = TEX_SIZE;
      const ctx = c.getContext('2d', { willReadFrequently: true });
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(img, 0, 0, TEX_SIZE, TEX_SIZE);
      const imageData = ctx.getImageData(0, 0, TEX_SIZE, TEX_SIZE);

      const map = new THREE.CanvasTexture(c);
      map.magFilter = THREE.NearestFilter;
      map.minFilter = THREE.NearestFilter;
      map.generateMipmaps = false;
      map.colorSpace = THREE.SRGBColorSpace;
      map.needsUpdate = true;

      const { bumpMap, roughnessMap } = buildSkinPBRMaps(imageData);
      resolve({ map, bumpMap, roughnessMap, imageData });
    };
    img.onerror = reject;
    img.src = url;
  });
}

/**
 * Generates a crisp procedural 64x64 Minecraft citizen skin asset for background city NPCs.
 */
export function createProceduralCitizenSkin(palette) {
  const {
    skin = '#e5b899',
    skinShade = '#cfa082',
    hair = '#26201c',
    hairHi = '#3b322c',
    eye = '#243040',
    jacket = '#3c4c5c',
    jacketTrim = '#5a6e82',
    shirt = '#d6d4ce',
    pants = '#252932',
    shoes = '#1a1c21',
  } = palette;

  const c = document.createElement('canvas');
  c.width = TEX_SIZE;
  c.height = TEX_SIZE;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.clearRect(0, 0, TEX_SIZE, TEX_SIZE);

  const rect = (x, y, w, h, col) => {
    ctx.fillStyle = col;
    ctx.fillRect(x, y, w, h);
  };

  // Head base (0,0 -> 32x16)
  rect(0, 8, 32, 8, hair);
  rect(8, 0, 8, 8, hair);
  rect(16, 0, 8, 8, skinShade);
  // Face (8,8, 8x8)
  rect(8, 8, 8, 8, skin);
  rect(8, 8, 8, 2, hair);
  rect(8, 10, 1, 2, hair);
  rect(15, 10, 1, 2, hair);
  // Eyes with crisp white sclera
  rect(9, 12, 1, 1, '#f4f4f2');
  rect(10, 12, 1, 1, eye);
  rect(13, 12, 1, 1, eye);
  rect(14, 12, 1, 1, '#f4f4f2');
  rect(11, 14, 2, 1, skinShade);
  // Subtle hair highlight pixels on 3D hat layer (32,0)
  rect(40, 8, 8, 2, hairHi);
  rect(41, 10, 2, 1, hairHi);
  rect(45, 10, 2, 1, hairHi);
  rect(32, 8, 8, 3, hairHi);
  rect(48, 8, 8, 3, hairHi);

  // Torso (16,16)
  rect(16, 16, 24, 16, jacket);
  rect(22, 20, 4, 10, shirt);
  rect(21, 20, 1, 12, jacketTrim);
  rect(26, 20, 1, 12, jacketTrim);
  rect(20, 30, 8, 2, pants);

  // Right arm (40,16) & Left arm (32,48)
  const paintArm = (u, v) => {
    rect(u, v, 16, 16, jacket);
    rect(u, v + 12, 16, 4, skin);
    rect(u + 4, v + 11, 8, 1, jacketTrim);
    rect(u + 8, v, 4, 4, skinShade);
  };
  paintArm(40, 16);
  paintArm(32, 48);

  // Right leg (0,16) & Left leg (16,48)
  const paintLeg = (u, v) => {
    rect(u, v, 16, 16, pants);
    rect(u, v + 13, 16, 3, shoes);
    rect(u + 4, v + 14, 4, 1, '#d8d8d5');
  };
  paintLeg(0, 16);
  paintLeg(16, 48);

  const imageData = ctx.getImageData(0, 0, TEX_SIZE, TEX_SIZE);
  const map = new THREE.CanvasTexture(c);
  map.magFilter = THREE.NearestFilter;
  map.minFilter = THREE.NearestFilter;
  map.generateMipmaps = false;
  map.colorSpace = THREE.SRGBColorSpace;
  map.needsUpdate = true;

  const { bumpMap, roughnessMap } = buildSkinPBRMaps(imageData);
  return { map, bumpMap, roughnessMap, imageData };
}

/**
 * Constructs a rich, articulated 3D Minecraft character with:
 * - True 3D voxel-extruded outer layers (hair, jacket, sleeves, pants)
 * - Micro-bevel bump map + smart PBR roughness map (glossy eyes, satin fabric)
 * - Baked joint ambient occlusion for realistic volume
 */
export function createMinecraftCharacter(skinAsset, options = {}) {
  const {
    extrudeOverlay = true,
    bumpScale = 0.018,
    envMapIntensity = 0.9,
  } = options;

  const baseMat = new THREE.MeshStandardMaterial({
    map: skinAsset.map,
    bumpMap: skinAsset.bumpMap,
    bumpScale,
    roughnessMap: skinAsset.roughnessMap,
    roughness: 1.0,
    metalness: 0.06,
    vertexColors: true,
    envMapIntensity,
  });

  const overMat = extrudeOverlay
    ? new THREE.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.62,
        metalness: 0.08,
        envMapIntensity: envMapIntensity * 1.1,
      })
    : null;

  const imgData = extrudeOverlay ? skinAsset.imageData : null;

  const character = new THREE.Group();

  const pelvis = new THREE.Group();
  pelvis.position.y = 12 * PIXEL;
  character.add(pelvis);

  const torsoPivot = new THREE.Group();
  pelvis.add(torsoPivot);

  const torsoMesh = makePartPair(8, 12, 4, 16, 16, 16, 32, baseMat, overMat, imgData, null, 0.36, [0.98, 0.84]);
  torsoMesh.position.y = 6 * PIXEL;
  torsoPivot.add(torsoMesh);

  const headPivot = new THREE.Group();
  headPivot.position.y = 12 * PIXEL;
  torsoPivot.add(headPivot);

  const headMesh = makePartPair(8, 8, 8, 0, 0, 32, 0, baseMat, overMat, imgData, null, 0.48, [1.02, 0.88]);
  headMesh.position.y = 4 * PIXEL;
  headPivot.add(headMesh);

  const rightArm = createArticulatedLimb(40, 16, 40, 32, baseMat, overMat, imgData);
  rightArm.root.position.set(-6 * PIXEL, 11.2 * PIXEL, 0);
  torsoPivot.add(rightArm.root);

  const leftArm = createArticulatedLimb(32, 48, 48, 48, baseMat, overMat, imgData);
  leftArm.root.position.set(6 * PIXEL, 11.2 * PIXEL, 0);
  torsoPivot.add(leftArm.root);

  const rightLeg = createArticulatedLimb(0, 16, 0, 32, baseMat, overMat, imgData);
  rightLeg.root.position.set(-2 * PIXEL, 0, 0);
  pelvis.add(rightLeg.root);

  const leftLeg = createArticulatedLimb(16, 48, 0, 48, baseMat, overMat, imgData);
  leftLeg.root.position.set(2 * PIXEL, 0, 0);
  pelvis.add(leftLeg.root);

  return {
    root: character,
    pelvis,
    torso: torsoPivot,
    head: headPivot,
    rightArm: rightArm.root,
    rightElbow: rightArm.joint,
    leftArm: leftArm.root,
    leftElbow: leftArm.joint,
    rightLeg: rightLeg.root,
    rightKnee: rightLeg.joint,
    leftLeg: leftLeg.root,
    leftKnee: leftLeg.joint,
  };
}

/**
 * Three choreographed back-to-back poses staged on the modern Minecraft city plaza.
 */
export const DUO_POSES = {
  standoff: {
    label: 'Stand-Off',
    blue: {
      pos: [-0.31, 0, 0.02],
      rotY: -1.26,
      pelvisY: 0.74,
      torso: [-0.06, 0.12, 0.03],
      head: [0.05, 0.92, -0.05],
      rightArm: [-0.36, 0.28, 0.28],
      rightElbow: [-0.88, 0, 0],
      leftArm: [0.16, -0.06, -0.22],
      leftElbow: [-0.42, 0, 0],
      rightLeg: [-0.20, 0.08, 0.09],
      rightKnee: [0.24, 0, 0],
      leftLeg: [0.16, -0.06, -0.06],
      leftKnee: [0.10, 0, 0],
    },
    purple: {
      pos: [0.31, 0, -0.02],
      rotY: 1.26,
      pelvisY: 0.74,
      torso: [-0.06, -0.12, -0.03],
      head: [0.04, -0.92, 0.05],
      rightArm: [-0.46, 0.20, 0.26],
      rightElbow: [-0.95, 0, 0],
      leftArm: [0.20, -0.08, -0.24],
      leftElbow: [-0.48, 0, 0],
      rightLeg: [0.16, 0.06, 0.06],
      rightKnee: [0.10, 0, 0],
      leftLeg: [-0.22, -0.08, -0.09],
      leftKnee: [0.26, 0, 0],
    },
  },
  guard: {
    label: 'Guard',
    blue: {
      pos: [-0.32, 0, 0.03],
      rotY: -1.36,
      pelvisY: 0.67,
      torso: [0.14, 0.16, 0.03],
      head: [-0.04, 1.00, -0.06],
      rightArm: [-0.92, 0.16, 0.30],
      rightElbow: [-1.05, 0, 0],
      leftArm: [-0.62, -0.24, -0.38],
      leftElbow: [-1.18, 0, 0],
      rightLeg: [-0.44, 0.12, 0.14],
      rightKnee: [0.62, 0, 0],
      leftLeg: [0.34, -0.10, -0.10],
      leftKnee: [0.26, 0, 0],
    },
    purple: {
      pos: [0.32, 0, -0.03],
      rotY: 1.36,
      pelvisY: 0.67,
      torso: [0.14, -0.16, -0.03],
      head: [-0.04, -1.00, 0.06],
      rightArm: [-0.66, 0.24, 0.38],
      rightElbow: [-1.18, 0, 0],
      leftArm: [-0.90, -0.16, -0.30],
      leftElbow: [-1.02, 0, 0],
      rightLeg: [0.34, 0.10, 0.10],
      rightKnee: [0.26, 0, 0],
      leftLeg: [-0.44, -0.12, -0.14],
      leftKnee: [0.62, 0, 0],
    },
  },
  chill: {
    label: 'Chill',
    blue: {
      pos: [-0.29, 0, 0.01],
      rotY: -1.14,
      pelvisY: 0.73,
      torso: [-0.10, 0.10, 0.05],
      head: [0.08, 0.78, 0.06],
      rightArm: [0.14, 0.05, 0.18],
      rightElbow: [-0.36, 0, 0],
      leftArm: [-0.28, -0.28, -0.22],
      leftElbow: [-0.92, 0, 0],
      rightLeg: [-0.26, 0.12, 0.10],
      rightKnee: [0.34, 0, 0],
      leftLeg: [0.08, -0.04, -0.04],
      leftKnee: [0.06, 0, 0],
    },
    purple: {
      pos: [0.29, 0, -0.01],
      rotY: 1.14,
      pelvisY: 0.73,
      torso: [-0.10, -0.10, -0.05],
      head: [0.07, -0.78, -0.06],
      rightArm: [-0.30, 0.28, 0.22],
      rightElbow: [-0.94, 0, 0],
      leftArm: [0.16, -0.06, -0.18],
      leftElbow: [-0.34, 0, 0],
      rightLeg: [0.08, 0.04, 0.04],
      rightKnee: [0.06, 0, 0],
      leftLeg: [-0.24, -0.12, -0.10],
      leftKnee: [0.32, 0, 0],
    },
  },
};

function lerpVal(a, b, t) {
  return a + (b - a) * t;
}

function lerpEuler(obj, targetArr, alpha) {
  obj.rotation.x = lerpVal(obj.rotation.x, targetArr[0], alpha);
  obj.rotation.y = lerpVal(obj.rotation.y, targetArr[1], alpha);
  obj.rotation.z = lerpVal(obj.rotation.z, targetArr[2], alpha);
}

export function updateCharacterPose(rig, pose, lerpAlpha, idleTime, motionEnabled) {
  rig.root.position.x = lerpVal(rig.root.position.x, pose.pos[0], lerpAlpha);
  rig.root.position.y = lerpVal(rig.root.position.y, pose.pos[1], lerpAlpha);
  rig.root.position.z = lerpVal(rig.root.position.z, pose.pos[2], lerpAlpha);
  rig.root.rotation.y = lerpVal(rig.root.rotation.y, pose.rotY, lerpAlpha);

  const breath = motionEnabled ? Math.sin(idleTime * 1.6) * 0.015 : 0;
  const headMicro = motionEnabled ? Math.sin(idleTime * 0.95) * 0.032 : 0;
  const armSway = motionEnabled ? Math.sin(idleTime * 1.6 + 0.5) * 0.022 : 0;

  rig.pelvis.position.y = lerpVal(rig.pelvis.position.y, pose.pelvisY + breath * 0.35, lerpAlpha);

  lerpEuler(rig.torso, [pose.torso[0] + breath, pose.torso[1], pose.torso[2]], lerpAlpha);
  lerpEuler(rig.head, [pose.head[0] - breath * 0.7, pose.head[1] + headMicro, pose.head[2]], lerpAlpha);
  lerpEuler(rig.rightArm, [pose.rightArm[0] + armSway, pose.rightArm[1], pose.rightArm[2]], lerpAlpha);
  lerpEuler(rig.rightElbow, pose.rightElbow, lerpAlpha);
  lerpEuler(rig.leftArm, [pose.leftArm[0] - armSway, pose.leftArm[1], pose.leftArm[2]], lerpAlpha);
  lerpEuler(rig.leftElbow, pose.leftElbow, lerpAlpha);
  lerpEuler(rig.rightLeg, pose.rightLeg, lerpAlpha);
  lerpEuler(rig.rightKnee, pose.rightKnee, lerpAlpha);
  lerpEuler(rig.leftLeg, pose.leftLeg, lerpAlpha);
  lerpEuler(rig.leftKnee, pose.leftKnee, lerpAlpha);
}
