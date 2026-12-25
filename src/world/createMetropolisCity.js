import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';

// Massive 2000 x 2000 playable modern Minecraft metropolis (-1000 to +1000!),
// with seamless instanced skyline continuing well past the invisible boundary to +-1280!
export const WORLD_LIMIT = 1000.0;
export const BLOCK_STEP = 56; // 40-unit city block + 16-unit wide Manhattan avenue
const STREAM_RAD = 4; // 9x9 = 81 active city blocks (~504x504m rendered around player at 60 FPS!)

function hash2D(bx, bz, salt = 0) {
  let n = Math.imul(bx, 374761393) + Math.imul(bz, 668265263) + Math.imul(salt, 1442695041);
  n = (n ^ (n >>> 13)) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function makeSeededRand(seedInit) {
  let s = seedInit;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function createPixelBlockTexture(drawFn, repeatX = 1, repeatY = 1) {
  const c = document.createElement('canvas');
  c.width = 16;
  c.height = 16;
  const ctx = c.getContext('2d');
  drawFn(ctx, 16);

  const tex = new THREE.CanvasTexture(c);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildCityTextures() {
  const rand = makeSeededRand(7331);
  const fillNoise = (ctx, r, g, b, v) => {
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        const d = Math.round((rand() - 0.5) * v);
        ctx.fillStyle = `rgb(${Math.max(0, Math.min(255, r + d))},${Math.max(0, Math.min(255, g + d))},${Math.max(0, Math.min(255, b + d))})`;
        ctx.fillRect(x, y, 1, 1);
      }
    }
  };

  const stoneTile = createPixelBlockTexture((ctx) => {
    fillNoise(ctx, 96, 100, 108, 16);
    ctx.fillStyle = 'rgba(22, 24, 30, 0.55)';
    ctx.fillRect(0, 0, 16, 1);
    ctx.fillRect(0, 8, 16, 1);
    ctx.fillRect(0, 0, 1, 8);
    ctx.fillRect(8, 8, 1, 8);
    ctx.fillStyle = 'rgba(225, 232, 244, 0.16)';
    ctx.fillRect(1, 1, 15, 1);
    ctx.fillRect(1, 9, 15, 1);
  }, 12, 12);

  const sidewalkSlab = createPixelBlockTexture((ctx) => {
    fillNoise(ctx, 138, 142, 150, 14);
    ctx.fillStyle = 'rgba(38, 42, 50, 0.34)';
    ctx.fillRect(0, 0, 16, 1);
    ctx.fillRect(0, 0, 1, 16);
  }, 10, 10);

  const grassBlock = createPixelBlockTexture((ctx) => {
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        const v = rand();
        if (v < 0.25) ctx.fillStyle = '#335a30';
        else if (v < 0.65) ctx.fillStyle = '#44723c';
        else if (v < 0.9) ctx.fillStyle = '#568848';
        else ctx.fillStyle = '#2a4a28';
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }, 12, 12);

  const asphalt = createPixelBlockTexture((ctx) => {
    fillNoise(ctx, 40, 44, 52, 16);
  }, 160, 160);

  const quartz = createPixelBlockTexture((ctx) => {
    fillNoise(ctx, 224, 221, 214, 10);
    ctx.fillStyle = 'rgba(165, 162, 154, 0.35)';
    ctx.fillRect(0, 15, 16, 1);
    ctx.fillRect(15, 0, 1, 16);
  }, 3, 6);

  const darkConcrete = createPixelBlockTexture((ctx) => {
    fillNoise(ctx, 54, 58, 68, 14);
    ctx.fillStyle = 'rgba(22, 24, 30, 0.38)';
    ctx.fillRect(0, 15, 16, 1);
  }, 3, 6);

  const brickWall = createPixelBlockTexture((ctx) => {
    fillNoise(ctx, 146, 78, 64, 18);
    ctx.fillStyle = 'rgba(218, 208, 196, 0.36)';
    for (let y = 0; y < 16; y += 4) ctx.fillRect(0, y, 16, 1);
    for (let y = 0; y < 16; y += 8) {
      ctx.fillRect(7, y, 1, 4);
      ctx.fillRect(15, y, 1, 4);
      ctx.fillRect(3, y + 4, 1, 4);
      ctx.fillRect(11, y + 4, 1, 4);
    }
  }, 4, 5);

  const sandstone = createPixelBlockTexture((ctx) => {
    fillNoise(ctx, 206, 188, 148, 12);
    ctx.fillStyle = 'rgba(136, 118, 86, 0.35)';
    ctx.fillRect(0, 15, 16, 1);
    ctx.fillRect(0, 7, 16, 1);
  }, 3, 6);

  const oakPlank = createPixelBlockTexture((ctx) => {
    fillNoise(ctx, 160, 118, 76, 18);
    ctx.fillStyle = 'rgba(84, 56, 32, 0.5)';
    for (let y = 0; y < 16; y += 4) ctx.fillRect(0, y, 16, 1);
    ctx.fillRect(6, 0, 1, 4);
    ctx.fillRect(12, 4, 1, 4);
    ctx.fillRect(4, 8, 1, 4);
    ctx.fillRect(10, 12, 1, 4);
  }, 2, 2);

  const bark = createPixelBlockTexture((ctx) => {
    fillNoise(ctx, 88, 66, 46, 22);
    ctx.fillStyle = 'rgba(48, 34, 22, 0.45)';
    for (let x = 2; x < 16; x += 4) ctx.fillRect(x, 0, 1, 16);
  }, 1, 2);

  const leaves = createPixelBlockTexture((ctx) => {
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        const v = rand();
        if (v < 0.28) ctx.fillStyle = '#2d4f2c';
        else if (v < 0.65) ctx.fillStyle = '#3f6e37';
        else if (v < 0.88) ctx.fillStyle = '#558745';
        else ctx.fillStyle = '#223a22';
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }, 2, 2);

  // Crisp modern Manhattan office curtain-wall glass with warm amber & cool ice lit rooms
  const windowGrid = createPixelBlockTexture((ctx) => {
    ctx.fillStyle = '#222a36';
    ctx.fillRect(0, 0, 16, 16);
    for (let wy = 0; wy < 2; wy++) {
      for (let wx = 0; wx < 2; wx++) {
        const px = wx * 8 + 1;
        const py = wy * 8 + 1;
        const lit = rand();
        if (lit > 0.55) {
          ctx.fillStyle = lit > 0.78 ? '#ffd894' : '#c2dffb';
          ctx.fillRect(px, py, 6, 6);
          ctx.fillStyle = 'rgba(255,255,255,0.35)';
          ctx.fillRect(px, py, 6, 2);
        } else {
          ctx.fillStyle = '#32455a';
          ctx.fillRect(px, py, 6, 6);
          ctx.fillStyle = '#48627d';
          ctx.fillRect(px, py, 2, 6);
        }
      }
    }
  }, 3, 7);

  const windowEmissive = createPixelBlockTexture((ctx) => {
    const r2 = makeSeededRand(9921);
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, 16, 16);
    for (let wy = 0; wy < 2; wy++) {
      for (let wx = 0; wx < 2; wx++) {
        const v = r2();
        if (v > 0.54) {
          ctx.fillStyle = v > 0.76 ? '#ffcb74' : '#94c6fa';
          ctx.fillRect(wx * 8 + 1, wy * 8 + 1, 6, 6);
        }
      }
    }
  }, 3, 7);

  const awning = createPixelBlockTexture((ctx) => {
    for (let x = 0; x < 16; x++) {
      ctx.fillStyle = Math.floor(x / 4) % 2 === 0 ? '#a84434' : '#e8e0d4';
      ctx.fillRect(x, 0, 1, 16);
    }
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.fillRect(0, 14, 16, 2);
  }, 3, 1);

  const awningTeal = createPixelBlockTexture((ctx) => {
    for (let x = 0; x < 16; x++) {
      ctx.fillStyle = Math.floor(x / 4) % 2 === 0 ? '#2e5d68' : '#e6e2da';
      ctx.fillRect(x, 0, 1, 16);
    }
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.fillRect(0, 14, 16, 2);
  }, 3, 1);

  return {
    stoneTile,
    sidewalkSlab,
    grassBlock,
    asphalt,
    quartz,
    darkConcrete,
    brickWall,
    sandstone,
    oakPlank,
    bark,
    leaves,
    windowGrid,
    windowEmissive,
    awning,
    awningTeal,
  };
}

function createSkyEnvTexture(renderer, mood) {
  // Crisp 1024x512 Automotive Studio + Manhattan Skyline PMREM panorama
  // Gives car clearcoat paint, glass & chrome sharp glowing skyline streaks and sculpted specular reflections!
  const W = 1024;
  const H = 512;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 0, H);
  if (mood === 'night') {
    grad.addColorStop(0.0, '#050a18');
    grad.addColorStop(0.28, '#10203d');
    grad.addColorStop(0.47, '#284570');
    grad.addColorStop(0.51, '#4c6d99');
    grad.addColorStop(0.55, '#121724');
    grad.addColorStop(1.0, '#07080d');
  } else {
    grad.addColorStop(0.0, '#182b54');
    grad.addColorStop(0.24, '#4e6796');
    grad.addColorStop(0.44, '#e58e52');
    grad.addColorStop(0.50, '#ffd699');
    grad.addColorStop(0.55, '#3b3342');
    grad.addColorStop(1.0, '#11131a');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Subtle overhead softbox specular bands so car roofs, hoods & fender curves pop with crisp automotive sheen
  const bandY = mood === 'night' ? 92 : 108;
  const bandGrad = ctx.createLinearGradient(0, bandY - 38, 0, bandY + 38);
  const bandCol = mood === 'night' ? '155, 200, 255' : '255, 232, 196';
  bandGrad.addColorStop(0.0, `rgba(${bandCol}, 0)`);
  bandGrad.addColorStop(0.5, `rgba(${bandCol}, ${mood === 'night' ? 0.34 : 0.42})`);
  bandGrad.addColorStop(1.0, `rgba(${bandCol}, 0)`);
  ctx.fillStyle = bandGrad;
  ctx.fillRect(0, bandY - 38, W, 76);

  // Intense sun / moon specular hotspot for metallic clearcoat highlights
  const sunX = 740;
  const sunY = mood === 'night' ? 195 : 228;
  const sunRad = mood === 'night' ? 70 : 120;
  const sunGlow = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, sunRad);
  if (mood === 'night') {
    sunGlow.addColorStop(0.0, 'rgba(230, 245, 255, 1.0)');
    sunGlow.addColorStop(0.25, 'rgba(145, 198, 255, 0.72)');
    sunGlow.addColorStop(1.0, 'rgba(70, 115, 190, 0)');
  } else {
    sunGlow.addColorStop(0.0, 'rgba(255, 250, 228, 1.0)');
    sunGlow.addColorStop(0.22, 'rgba(255, 212, 140, 0.88)');
    sunGlow.addColorStop(0.6, 'rgba(240, 145, 76, 0.32)');
    sunGlow.addColorStop(1.0, 'rgba(240, 130, 70, 0)');
  }
  ctx.fillStyle = sunGlow;
  ctx.beginPath();
  ctx.arc(sunX, sunY, sunRad, 0, Math.PI * 2);
  ctx.fill();

  // Sparkling Manhattan skyline reflection band right along the horizon (y = 200..268)
  const rand = makeSeededRand(mood === 'night' ? 4421 : 8841);
  for (let bx = 0; bx < W; bx += 22) {
    const bw = 14 + Math.floor(rand() * 14);
    const bh = 24 + Math.floor(rand() * 72);
    const topY = 264 - bh;
    ctx.fillStyle = mood === 'night' ? '#090d17' : '#181c28';
    ctx.fillRect(bx, topY, bw, bh);

    // Crisp illuminated skyscraper window strips reflected on car paint!
    for (let wy = topY + 5; wy < 258; wy += 7) {
      if (rand() > 0.36) {
        ctx.fillStyle =
          rand() > 0.42
            ? mood === 'night'
              ? 'rgba(255, 214, 138, 0.92)'
              : 'rgba(255, 224, 165, 0.82)'
            : mood === 'night'
              ? 'rgba(130, 205, 255, 0.90)'
              : 'rgba(175, 222, 255, 0.75)';
        ctx.fillRect(bx + 2, wy, bw - 4, 3);
      }
    }
  }

  // Horizon streetlamp glow dots reflected along lower car doors & side skirts
  for (let lx = 18; lx < W; lx += 52) {
    const lg = ctx.createRadialGradient(lx, 272, 1, lx, 272, 16);
    lg.addColorStop(0.0, 'rgba(255, 224, 155, 0.92)');
    lg.addColorStop(1.0, 'rgba(255, 190, 110, 0)');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.arc(lx, 272, 16, 0, Math.PI * 2);
    ctx.fill();
  }

  const eqTex = new THREE.CanvasTexture(c);
  eqTex.mapping = THREE.EquirectangularReflectionMapping;
  eqTex.colorSpace = THREE.SRGBColorSpace;

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const envRT = pmrem.fromEquirectangular(eqTex);
  eqTex.dispose();
  pmrem.dispose();
  return envRT;
}

function createSkyDome() {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTopColor: { value: new THREE.Color('#1a2b52') },
      uMidColor: { value: new THREE.Color('#4f5e86') },
      uHorizonColor: { value: new THREE.Color('#e6955a') },
      uSunDir: { value: new THREE.Vector3(0.55, 0.20, -0.82).normalize() },
      uSunColor: { value: new THREE.Color('#ffe2a8') },
      uStarIntensity: { value: 0.14 },
    },
    vertexShader: `
      varying vec3 vWorldDir;
      void main() {
        vWorldDir = normalize(position);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform float uStarIntensity;
      varying vec3 vWorldDir;

      float hash21(vec2 p) {
        p = fract(p * vec2(234.34, 435.345));
        p += dot(p, p + 34.23);
        return fract(p.x * p.y);
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = clamp(dir.y, 0.0, 1.0);
        vec3 col = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.25, h));
        col = mix(col, uTopColor, smoothstep(0.24, 0.78, h));

        float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
        col += uSunColor * pow(sunDot, 9.0) * 0.48;
        col += uSunColor * pow(sunDot, 110.0) * 0.95;

        if (uStarIntensity > 0.02 && h > 0.10) {
          vec2 grid = floor(dir.xz / max(0.15, dir.y) * 30.0);
          float star = step(0.985, hash21(grid));
          col += vec3(0.9, 0.94, 1.0) * star * uStarIntensity * smoothstep(0.10, 0.36, h);
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  return { mesh: new THREE.Mesh(new THREE.SphereGeometry(420, 32, 20), mat), material: mat };
}

function createVoxelSignTexture(text, bg, fg, accent) {
  const c = document.createElement('canvas');
  c.width = 160;
  c.height = 48;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 160, 48);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 152, 40);
  ctx.fillStyle = fg;
  ctx.font = '700 20px "Barlow", "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 80, 25);

  const tex = new THREE.CanvasTexture(c);
  tex.magFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function tagPropMeshes(group, propId) {
  group.traverse((obj) => {
    obj.userData.propId = propId;
  });
}

function buildBench(oakMat, ironMat) {
  const bench = new THREE.Group();
  const seat = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.14, 0.6), oakMat);
  seat.position.y = 0.46;
  seat.castShadow = true;
  seat.receiveShadow = true;
  const back = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.44, 0.12), oakMat);
  back.position.set(0, 0.78, -0.24);
  back.castShadow = true;
  const legL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.46, 0.52), ironMat);
  legL.position.set(-0.76, 0.23, 0);
  const legR = legL.clone();
  legR.position.x = 0.76;
  bench.add(seat, back, legL, legR);
  return bench;
}

function buildVendingMachine(ironMat, glowMat) {
  const vm = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(1.05, 1.9, 0.74),
    new THREE.MeshStandardMaterial({ color: '#2b4d78', roughness: 0.42, metalness: 0.35 })
  );
  body.position.y = 0.95;
  body.castShadow = true;
  const screen = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.94, 0.08), glowMat);
  screen.position.set(-0.08, 1.2, 0.35);
  const slot = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.24, 0.08), ironMat);
  slot.position.set(-0.08, 0.36, 0.35);
  vm.add(body, screen, slot);
  return vm;
}

function buildArcadeCabinet(ironMat) {
  const cab = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.92, 1.88, 0.84),
    new THREE.MeshStandardMaterial({ color: '#242038', roughness: 0.48, metalness: 0.3 })
  );
  body.position.y = 0.94;
  body.castShadow = true;
  const screenMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#5ef0ff').multiplyScalar(1.35),
    toneMapped: false,
  });
  const screen = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.54, 0.06), screenMat);
  screen.position.set(0, 1.32, 0.41);
  screen.rotation.x = -0.18;
  const marquee = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 0.22, 0.08),
    new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff8c42').multiplyScalar(1.45), toneMapped: false })
  );
  marquee.position.set(0, 1.76, 0.42);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.14, 0.32), ironMat);
  deck.position.set(0, 0.92, 0.48);
  cab.add(body, screen, marquee, deck);
  return { group: cab, screenMat };
}

function buildParkBoombox(ironMat) {
  const box = new THREE.Group();
  const stand = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.52, 0.52), ironMat);
  stand.position.y = 0.26;
  stand.castShadow = true;
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.96, 0.46, 0.38),
    new THREE.MeshStandardMaterial({ color: '#2a2e38', roughness: 0.5, metalness: 0.55 })
  );
  body.position.y = 0.75;
  body.castShadow = true;
  const ledMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#525866') });
  const led = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.1, 0.06), ledMat);
  led.position.set(0, 0.84, 0.18);
  box.add(stand, body, led);
  return { group: box, ledMat };
}

function buildTrafficSignal(ironMat) {
  const sig = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.BoxGeometry(0.2, 3.6, 0.2), ironMat);
  pole.position.y = 1.8;
  pole.castShadow = true;
  const housing = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.96, 0.34), ironMat);
  housing.position.set(0, 3.25, 0.14);
  const redMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff4040').multiplyScalar(1.7), toneMapped: false });
  const greenMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#224234') });
  const redLamp = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.08), redMat);
  redLamp.position.set(0, 3.45, 0.3);
  const greenLamp = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.08), greenMat);
  greenLamp.position.set(0, 3.04, 0.3);
  const btn = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.28, 0.16),
    new THREE.MeshStandardMaterial({ color: '#d99b43', roughness: 0.45 })
  );
  btn.position.set(0, 1.2, 0.14);
  sig.add(pole, housing, redLamp, greenLamp, btn);
  return { group: sig, redMat, greenMat };
}

function buildParkFountain(stoneMat) {
  const f = new THREE.Group();
  const rim = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.54, 4.8), stoneMat);
  rim.position.y = 0.27;
  rim.castShadow = true;
  rim.receiveShadow = true;
  const basin = new THREE.Mesh(
    new THREE.BoxGeometry(4.0, 0.48, 4.0),
    new THREE.MeshStandardMaterial({ color: '#328cb8', roughness: 0.12, metalness: 0.28, transparent: true, opacity: 0.86 })
  );
  basin.position.y = 0.32;
  const pillar = new THREE.Mesh(new THREE.BoxGeometry(1.0, 2.0, 1.0), stoneMat);
  pillar.position.y = 1.05;
  pillar.castShadow = true;
  const jet = new THREE.Mesh(
    new THREE.BoxGeometry(0.48, 1.25, 0.48),
    new THREE.MeshBasicMaterial({ color: new THREE.Color('#9ce8ff').multiplyScalar(1.25), transparent: true, opacity: 0.8, toneMapped: false })
  );
  jet.position.y = 2.6;
  f.add(rim, basin, pillar, jet);
  return { group: f, jet };
}

/**
 * Deterministic Manhattan neighborhood & block layout generator.
 * Guarantees O(1) collision checking AND 100% consistent architecture across all 1,200+ blocks of the 2000x2000 city!
 */
export function getDistrictInfo(x, z) {
  const dist = Math.hypot(x, z);
  if (dist < 24) return { name: 'Times Plaza Center', id: 'hero' };
  if (z < -160 && Math.abs(x) < 220) return { name: 'Central Park North', id: 'park' };
  if (z > 220) return { name: 'Financial Glass Canyon', id: 'financial' };
  if (x < -190) return { name: 'SoHo Brick District', id: 'soho' };
  if (x > 190) return { name: 'East River Promenade', id: 'east' };
  if (x < 0 && z < 0) return { name: 'Midtown West & Block Cafe', id: 'midtown-nw' };
  if (x >= 0 && z < 0) return { name: 'Midtown East & Metro 02', id: 'midtown-ne' };
  if (x < 0 && z >= 0) return { name: 'Bryant Park & Voxel Books', id: 'midtown-sw' };
  return { name: '24H Mart & Herald Quarter', id: 'midtown-se' };
}

/**
 * Pure deterministic layout for any Manhattan city grid block (bx, bz).
 * Block center = (bx * 56, bz * 56), sidewalk footprint = 40 x 40 (leaving 16-unit wide avenues!).
 * Returns { kind, buildings: [{ cx, cz, w, d, h, style, spire }], trees: [[x,z]], benches: [{ id, x, z, rotY }] }
 */
function getBlockLayout(bx, bz) {
  const cx0 = bx * BLOCK_STEP;
  const cz0 = bz * BLOCK_STEP;

  // Center block (0, 0) is the handcrafted Hero Times Plaza + 4 Corner Landmark Venues!
  if (bx === 0 && bz === 0) {
    return { kind: 'hero', buildings: [], trees: [], benches: [] };
  }

  const info = getDistrictInfo(cx0, cz0);
  const r1 = hash2D(bx, bz, 1);
  const r2 = hash2D(bx, bz, 2);
  const r3 = hash2D(bx, bz, 3);
  const r4 = hash2D(bx, bz, 4);

  // Central Park North + occasional scenic pocket parks throughout the metropolis
  const isPark =
    (info.id === 'park' && r1 < 0.78) ||
    (Math.abs(bx) + Math.abs(bz) >= 2 && r1 < 0.14);

  if (isPark) {
    const trees = [
      [cx0 - 11, cz0 - 11],
      [cx0 + 11, cz0 - 11],
      [cx0 - 11, cz0 + 11],
      [cx0 + 11, cz0 + 11],
      [cx0, cz0 - 12],
      [cx0, cz0 + 12],
    ];
    const benches = [
      { id: `bench_${bx}_${bz}_a`, x: cx0 - 6.5, z: cz0, rotY: Math.PI / 2 },
      { id: `bench_${bx}_${bz}_b`, x: cx0 + 6.5, z: cz0, rotY: -Math.PI / 2 },
    ];
    return { kind: 'park', buildings: [], trees, benches };
  }

  // Pick architectural palette by Manhattan neighborhood
  const pickStyle = (rnd) => {
    if (info.id === 'soho') return rnd < 0.65 ? 'brick' : rnd < 0.85 ? 'sandstone' : 'dark';
    if (info.id === 'financial') return rnd < 0.55 ? 'dark' : 'quartz';
    if (info.id === 'east') return rnd < 0.55 ? 'quartz' : rnd < 0.8 ? 'sandstone' : 'dark';
    return rnd < 0.42 ? 'dark' : rnd < 0.74 ? 'quartz' : rnd < 0.88 ? 'sandstone' : 'brick';
  };

  // Height scaling by district (Financial & Midtown soar up to 65-95 blocks tall!)
  const baseH =
    info.id === 'financial' ? 42 :
    info.id === 'soho' ? 16 :
    info.id === 'east' ? 24 : 28;
  const spanH =
    info.id === 'financial' ? 52 :
    info.id === 'soho' ? 16 :
    info.id === 'east' ? 26 : 38;

  const buildings = [];
  // Two iconic Manhattan block templates:
  // Template A: 2 twin/paired towers with a breezy pedestrian courtyard between them
  // Template B: 1 monumental stepped skyscraper + plaza forecourt with trees & benches
  if (r2 < 0.58) {
    const splitX = r3 < 0.5;
    const hA = baseH + r3 * spanH;
    const hB = baseH + r4 * spanH;
    if (splitX) {
      buildings.push({ cx: cx0 - 9.2, cz: cz0, w: 14.5, d: 28.0, h: hA, style: pickStyle(r3), spire: hA > 54 });
      buildings.push({ cx: cx0 + 9.2, cz: cz0, w: 14.5, d: 28.0, h: hB, style: pickStyle(r4), spire: hB > 54 });
    } else {
      buildings.push({ cx: cx0, cz: cz0 - 9.2, w: 28.0, d: 14.5, h: hA, style: pickStyle(r3), spire: hA > 54 });
      buildings.push({ cx: cx0, cz: cz0 + 9.2, w: 28.0, d: 14.5, h: hB, style: pickStyle(r4), spire: hB > 54 });
    }
  } else {
    const hMain = baseH + 10 + r3 * spanH;
    buildings.push({ cx: cx0, cz: cz0 - 2.5, w: 26.0, d: 23.0, h: hMain, style: pickStyle(r3), spire: hMain > 46 });
  }

  const trees = [
    [cx0 - 16.5, cz0 - 16.5],
    [cx0 + 16.5, cz0 - 16.5],
    [cx0 - 16.5, cz0 + 16.5],
    [cx0 + 16.5, cz0 + 16.5],
  ];
  const benches = [
    { id: `bench_${bx}_${bz}_s`, x: cx0, z: cz0 + 16.2, rotY: 0 },
  ];

  return { kind: 'urban', buildings, trees, benches };
}

/**
 * Builds the Massive 2000x2000 Playable Manhattan-Inspired Modern Minecraft Metropolis:
 * - Handcrafted wet-reflective Hero Times Plaza + 4 Landmark Corner Venues at (0,0)
 * - Streaming 9x9 InstancedMesh grid (~504x504m live skyline) across 1,200+ deterministic blocks (-1000..+1000)
 * - Crisp BSL-shader lighting (Golden Dusk + Glowing Midnight), PMREM reflections, and player-tracking 2048 shadows
 * - Zero-bug O(1) collision resolver + interactive benches & street props anywhere in the city!
 */
export function createMetropolisCity(scene, renderer) {
  const city = new THREE.Group();
  scene.add(city);

  const tex = buildCityTextures();

  // Shared PBR Materials
  const plazaMat = new THREE.MeshStandardMaterial({
    map: tex.stoneTile,
    roughness: 0.30,
    metalness: 0.18,
    transparent: true,
    opacity: 0.70,
  });
  const solidStoneMat = new THREE.MeshStandardMaterial({ map: tex.stoneTile, roughness: 0.62, metalness: 0.08 });
  const sidewalkMat = new THREE.MeshStandardMaterial({ map: tex.sidewalkSlab, roughness: 0.74, metalness: 0.06 });
  const grassMat = new THREE.MeshStandardMaterial({ map: tex.grassBlock, roughness: 0.92, metalness: 0.02 });
  const roadMat = new THREE.MeshStandardMaterial({ map: tex.asphalt, roughness: 0.34, metalness: 0.22 });
  const wetRoadMat = new THREE.MeshStandardMaterial({
    map: tex.asphalt,
    roughness: 0.28,
    metalness: 0.24,
    transparent: true,
    opacity: 0.74,
  });

  const quartzMat = new THREE.MeshStandardMaterial({ map: tex.quartz, roughness: 0.62, metalness: 0.06 });
  const darkConcreteMat = new THREE.MeshStandardMaterial({ map: tex.darkConcrete, roughness: 0.74, metalness: 0.12 });
  const brickMat = new THREE.MeshStandardMaterial({ map: tex.brickWall, roughness: 0.84, metalness: 0.04 });
  const sandstoneMat = new THREE.MeshStandardMaterial({ map: tex.sandstone, roughness: 0.76, metalness: 0.04 });
  const oakMat = new THREE.MeshStandardMaterial({ map: tex.oakPlank, roughness: 0.82, metalness: 0.04 });
  const barkMat = new THREE.MeshStandardMaterial({ map: tex.bark, roughness: 0.92 });
  const leavesMat = new THREE.MeshStandardMaterial({ map: tex.leaves, roughness: 0.88 });
  const planterMat = new THREE.MeshStandardMaterial({ color: '#454a54', roughness: 0.85 });
  const awningMat = new THREE.MeshStandardMaterial({ map: tex.awning, roughness: 0.85 });
  const awningTealMat = new THREE.MeshStandardMaterial({ map: tex.awningTeal, roughness: 0.85 });
  const ironMat = new THREE.MeshStandardMaterial({ color: '#242830', roughness: 0.45, metalness: 0.75 });
  const stripeMat = new THREE.MeshStandardMaterial({ color: '#eceef2', roughness: 0.65 });
  const yellowLineMat = new THREE.MeshStandardMaterial({ color: '#e5b94c', roughness: 0.65 });

  const windowMat = new THREE.MeshStandardMaterial({
    map: tex.windowGrid,
    emissiveMap: tex.windowEmissive,
    emissive: new THREE.Color('#ffcf86'),
    emissiveIntensity: 0.8,
    roughness: 0.16,
    metalness: 0.58,
    envMapIntensity: 1.3,
  });

  const lanternMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#ffe2a8').multiplyScalar(2.0),
    toneMapped: false,
  });
  const warmGlassMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#ffcb7d').multiplyScalar(1.38),
    toneMapped: false,
  });
  const coolGlassMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#9cd6ff').multiplyScalar(1.3),
    toneMapped: false,
  });

  // 1. Seamless Endless Wet Asphalt Ground (follows player cleanly so it spans the whole 2000x2000 city!)
  const groundPlane = new THREE.Mesh(new THREE.PlaneGeometry(760, 760), roadMat);
  groundPlane.rotation.x = -Math.PI / 2;
  groundPlane.position.y = -0.025;
  groundPlane.receiveShadow = true;
  city.add(groundPlane);

  // =========================================================================
  // 2. HANDCRAFTED HERO TIMES PLAZA & 4 LANDMARK CORNERS AT BLOCK (0, 0)
  // =========================================================================
  const heroColliders = [];
  const addHeroCollider = (cx, cz, w, d) => {
    heroColliders.push({ minX: cx - w / 2, maxX: cx + w / 2, minZ: cz - d / 2, maxZ: cz + d / 2 });
  };

  const heroProps = [];
  const registerHeroProp = (spec) => {
    heroProps.push(spec);
    return spec;
  };

  // Glossy wet planar reflector right under Hero Times Plaza & surrounding crosswalks
  const reflector = new Reflector(new THREE.PlaneGeometry(46, 46), {
    clipBias: 0.004,
    textureWidth: 512,
    textureHeight: 512,
    color: 0x677286,
  });
  reflector.rotation.x = -Math.PI / 2;
  reflector.position.y = -0.008;
  city.add(reflector);

  const wetHeroRoad = new THREE.Mesh(new THREE.PlaneGeometry(46, 46), wetRoadMat);
  wetHeroRoad.rotation.x = -Math.PI / 2;
  wetHeroRoad.position.y = -0.002;
  wetHeroRoad.receiveShadow = true;
  city.add(wetHeroRoad);

  // Central Plaza Elevated Stone Promenade (16 x 16 around origin)
  const centerPlaza = new THREE.Mesh(new THREE.BoxGeometry(16, 0.14, 16), plazaMat);
  centerPlaza.position.set(0, -0.07, 0);
  centerPlaza.receiveShadow = true;
  city.add(centerPlaza);

  [
    [0, -8.0, 16.3, 0.26],
    [0, 8.0, 16.3, 0.26],
    [-8.0, 0, 0.26, 16.3],
    [8.0, 0, 0.26, 16.3],
  ].forEach(([x, z, w, d]) => {
    const curb = new THREE.Mesh(new THREE.BoxGeometry(w, 0.16, d), sidewalkMat);
    curb.position.set(x, -0.06, z);
    curb.receiveShadow = true;
    city.add(curb);
  });

  // Hero Block Sidewalk Pads around the 4 Corner Landmarks inside block (0,0) (out to +-21.5)
  [
    [-16.2, -16.2, 11.6, 11.6],
    [16.2, -16.2, 11.6, 11.6],
    [-16.2, 16.2, 11.6, 11.6],
    [16.2, 16.2, 11.6, 11.6],
  ].forEach(([x, z, w, d]) => {
    const p = new THREE.Mesh(new THREE.BoxGeometry(w, 0.14, d), sidewalkMat);
    p.position.set(x, -0.06, z);
    p.receiveShadow = true;
    city.add(p);
  });

  // SW Bryant Voxel Park Lawn inside Hero SW Corner
  const swGrass = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.08, 10.8), grassMat);
  swGrass.position.set(-16.2, -0.015, 16.2);
  swGrass.receiveShadow = true;
  city.add(swGrass);

  // Crisp Zebra Crosswalks around Hero Times Plaza
  for (let off = -2.1; off <= 2.1; off += 0.7) {
    [-4.2, 4.2].forEach((pos) => {
      const zN = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.34), stripeMat);
      zN.rotation.x = -Math.PI / 2;
      zN.position.set(pos, 0.009, -10.5 + off);
      const zS = zN.clone();
      zS.position.z = 10.5 + off;
      const zW = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 1.5), stripeMat);
      zW.rotation.x = -Math.PI / 2;
      zW.position.set(-10.5 + off, 0.009, pos);
      const zE = zW.clone();
      zE.position.x = 10.5 + off;
      city.add(zN, zS, zW, zE);
    });
  }

  // Helper to build a sleek Hero Landmark Tower
  const makeHeroTower = (w, h, d, bodyMat, trimMat) => {
    const g = new THREE.Group();
    const core = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), bodyMat);
    core.position.y = h / 2;
    core.castShadow = true;
    core.receiveShadow = true;
    const win = new THREE.Mesh(new THREE.BoxGeometry(w - 0.3, h - 1.2, d + 0.08), windowMat);
    win.position.y = h / 2 + 0.2;
    const winS = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, h - 1.2, d - 0.3), windowMat);
    winS.position.y = h / 2 + 0.2;
    g.add(core, win, winS);
    for (let y = 3.8; y < h; y += 3.8) {
      const ledge = new THREE.Mesh(new THREE.BoxGeometry(w + 0.22, 0.24, d + 0.22), trimMat);
      ledge.position.y = y;
      g.add(ledge);
    }
    return g;
  };

  // Hero NW: BLOCK CAFE + Espresso Counter
  const cafeGroup = new THREE.Group();
  cafeGroup.position.set(-17.4, 0, -17.4);
  const cafeBase = new THREE.Mesh(new THREE.BoxGeometry(7.6, 3.8, 7.6), quartzMat);
  cafeBase.position.y = 1.9;
  cafeBase.castShadow = true;
  cafeBase.receiveShadow = true;
  const cafeTop = makeHeroTower(7.2, 16.5, 7.2, darkConcreteMat, quartzMat);
  cafeTop.position.y = 3.8;
  const cafeWinE = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.3, 5.4), warmGlassMat);
  cafeWinE.position.set(3.82, 1.5, 0);
  const cafeWinS = new THREE.Mesh(new THREE.BoxGeometry(5.4, 2.3, 0.18), warmGlassMat);
  cafeWinS.position.set(0, 1.5, 3.82);
  const awnE = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.22, 6.0), awningMat);
  awnE.position.set(4.4, 2.9, 0);
  awnE.rotation.z = -0.22;
  const awnS = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.22, 1.4), awningMat);
  awnS.position.set(0, 2.9, 4.4);
  awnS.rotation.x = 0.22;
  const cafeSign = new THREE.Mesh(
    new THREE.BoxGeometry(3.1, 0.8, 0.16),
    new THREE.MeshBasicMaterial({ map: createVoxelSignTexture('BLOCK CAFE', '#181c24', '#ffe2a8', '#d99b43'), toneMapped: false })
  );
  cafeSign.position.set(0, 3.55, 3.92);
  cafeGroup.add(cafeBase, cafeTop, cafeWinE, cafeWinS, awnE, awnS, cafeSign);
  city.add(cafeGroup);
  addHeroCollider(-17.4, -17.4, 8.0, 8.0);

  const coffeeBar = new THREE.Group();
  coffeeBar.position.set(-13.8, 0, -12.6);
  const cBase = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.0, 0.85), oakMat);
  cBase.position.y = 0.5;
  cBase.castShadow = true;
  const cMach = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.5, 0.46), ironMat);
  cMach.position.set(-0.35, 1.25, 0);
  const cCup = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.32, 0.24), quartzMat);
  cCup.position.set(0.5, 1.16, 0);
  coffeeBar.add(cBase, cMach, cCup);
  tagPropMeshes(coffeeBar, 'cafe-counter');
  city.add(coffeeBar);
  addHeroCollider(-13.8, -12.6, 2.2, 1.0);
  registerHeroProp({
    id: 'cafe-counter',
    type: 'coffee',
    label: 'Grab hot coffee',
    pos: new THREE.Vector3(-13.8, 0, -12.6),
    radius: 2.8,
  });

  // Hero NE: METRO 02 TECH TOWER + Arcade
  const neTower = makeHeroTower(7.8, 24.0, 7.8, darkConcreteMat, quartzMat);
  neTower.position.set(17.4, 0, -17.4);
  const neSign = new THREE.Mesh(
    new THREE.BoxGeometry(3.2, 0.85, 0.16),
    new THREE.MeshBasicMaterial({ map: createVoxelSignTexture('METRO 02', '#101622', '#cde6ff', '#4da3ff'), toneMapped: false })
  );
  neSign.position.set(17.4, 3.7, -13.38);
  const neGlass = new THREE.Mesh(new THREE.BoxGeometry(5.6, 2.4, 0.18), coolGlassMat);
  neGlass.position.set(17.4, 1.45, -13.45);
  city.add(neTower, neSign, neGlass);
  addHeroCollider(17.4, -17.4, 8.2, 8.2);

  const arcade = buildArcadeCabinet(ironMat);
  arcade.group.position.set(12.6, 0, -13.5);
  arcade.group.rotation.y = 0.28;
  tagPropMeshes(arcade.group, 'metro-arcade');
  city.add(arcade.group);
  addHeroCollider(12.6, -13.5, 1.1, 1.1);
  registerHeroProp({
    id: 'metro-arcade',
    type: 'arcade',
    label: 'Play Metro Arcade',
    pos: new THREE.Vector3(12.6, 0, -13.5),
    radius: 2.7,
    screenMat: arcade.screenMat,
  });

  // Hero SW: BRYANT FOUNTAIN PARK + Lo-Fi Boombox
  const fountain = buildParkFountain(solidStoneMat);
  fountain.group.position.set(-16.2, 0, 16.2);
  tagPropMeshes(fountain.group, 'park-fountain');
  city.add(fountain.group);
  addHeroCollider(-16.2, 16.2, 5.0, 5.0);
  registerHeroProp({
    id: 'park-fountain',
    type: 'fountain',
    label: 'Toss coin in fountain',
    pos: new THREE.Vector3(-16.2, 0, 16.2),
    radius: 4.1,
    jet: fountain.jet,
  });

  const boombox = buildParkBoombox(ironMat);
  boombox.group.position.set(-12.4, 0, 14.6);
  boombox.group.rotation.y = 0.65;
  tagPropMeshes(boombox.group, 'park-boombox');
  city.add(boombox.group);
  addHeroCollider(-12.4, 14.6, 1.0, 0.8);
  const boomboxProp = registerHeroProp({
    id: 'park-boombox',
    type: 'boombox',
    label: 'Play lo-fi street beat',
    pos: new THREE.Vector3(-12.4, 0, 14.6),
    radius: 2.9,
    ledMat: boombox.ledMat,
    active: false,
  });

  // Hero SE: 24H MART + Cold Soda Vending Machine
  const seTower = makeHeroTower(7.6, 20.0, 7.6, darkConcreteMat, quartzMat);
  seTower.position.set(17.4, 0, 17.4);
  const seSign = new THREE.Mesh(
    new THREE.BoxGeometry(3.0, 0.82, 0.16),
    new THREE.MeshBasicMaterial({ map: createVoxelSignTexture('24H MART', '#121b22', '#fff0c4', '#48c48c'), toneMapped: false })
  );
  seSign.position.set(17.4, 3.6, 13.48);
  seSign.rotation.y = Math.PI;
  const seGlass = new THREE.Mesh(new THREE.BoxGeometry(5.2, 2.3, 0.18), warmGlassMat);
  seGlass.position.set(17.4, 1.4, 13.55);
  const vending = buildVendingMachine(ironMat, coolGlassMat);
  vending.position.set(13.0, 0, 13.8);
  vending.rotation.y = Math.PI;
  tagPropMeshes(vending, 'mart-vending');
  city.add(seTower, seSign, seGlass, vending);
  addHeroCollider(17.4, 17.4, 8.0, 8.0);
  addHeroCollider(13.0, 13.8, 1.2, 0.95);
  registerHeroProp({
    id: 'mart-vending',
    type: 'vending',
    label: 'Buy cold soda',
    pos: new THREE.Vector3(13.0, 0, 13.8),
    radius: 2.7,
  });

  // Hero Plaza Sittable Benches + Crosswalk Signals + Glowing Bollards
  const heroBenches = [
    { id: 'bench-toby', x: 5.4, z: -1.6, rotY: -Math.PI / 2, sittable: false },
    { id: 'bench-plaza-west', x: -5.4, z: 1.6, rotY: Math.PI / 2, sittable: true, label: 'Sit on plaza bench' },
    { id: 'bench-plaza-south', x: -1.8, z: 5.8, rotY: Math.PI, sittable: true, label: 'Sit on south bench' },
    { id: 'bench-plaza-north', x: 1.8, z: -5.8, rotY: 0, sittable: true, label: 'Sit on north bench' },
    { id: 'bench-fountain', x: -16.2, z: 12.0, rotY: 0, sittable: true, label: 'Sit by the fountain' },
  ];
  heroBenches.forEach((bs) => {
    const b = buildBench(oakMat, ironMat);
    b.position.set(bs.x, 0, bs.z);
    b.rotation.y = bs.rotY;
    if (bs.sittable) tagPropMeshes(b, bs.id);
    city.add(b);
    const isEW = Math.abs(Math.sin(bs.rotY)) > 0.7;
    addHeroCollider(bs.x, bs.z, isEW ? 0.78 : 1.95, isEW ? 1.95 : 0.78);
    if (bs.sittable) {
      const seatOffset = new THREE.Vector3(0, 0, 0.08).applyAxisAngle(new THREE.Vector3(0, 1, 0), bs.rotY);
      registerHeroProp({
        id: bs.id,
        type: 'bench',
        label: bs.label,
        pos: new THREE.Vector3(bs.x, 0, bs.z),
        seatPos: new THREE.Vector3(bs.x + seatOffset.x, 0, bs.z + seatOffset.z),
        seatYaw: bs.rotY,
        radius: 2.4,
      });
    }
  });

  // 2 Interactive Crosswalk Signals on Hero Plaza Corners
  [
    { id: 'signal-north', x: 6.8, z: -7.5, rotY: 0 },
    { id: 'signal-south', x: -6.8, z: 7.5, rotY: Math.PI },
  ].forEach((ss) => {
    const sig = buildTrafficSignal(ironMat);
    sig.group.position.set(ss.x, 0, ss.z);
    sig.group.rotation.y = ss.rotY;
    tagPropMeshes(sig.group, ss.id);
    city.add(sig.group);
    addHeroCollider(ss.x, ss.z, 0.45, 0.45);
    registerHeroProp({
      id: ss.id,
      type: 'crosswalk',
      label: 'Press crosswalk signal',
      pos: new THREE.Vector3(ss.x, 0, ss.z),
      radius: 2.6,
      redMat: sig.redMat,
      greenMat: sig.greenMat,
      isWalkGreen: false,
    });
  });

  // Glowing Bollards around Hero Central Plaza
  [
    [-2.0, -7.6], [2.0, -7.6], [-2.0, 7.6], [2.0, 7.6],
    [-7.6, -2.0], [-7.6, 2.0], [7.6, -2.0], [7.6, 2.0],
  ].forEach(([bx, bz]) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.76, 0.24), ironMat);
    post.position.set(bx, 0.38, bz);
    post.castShadow = true;
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.1, 0.2), lanternMat);
    cap.position.set(bx, 0.8, bz);
    city.add(post, cap);
    addHeroCollider(bx, bz, 0.38, 0.38);
  });

  // =========================================================================
  // 3. STREAMING 9x9 INSTANCED MANHATTAN METROPOLIS (Spans full 2000x2000!)
  // =========================================================================
  const MAX_BLDG = 260;
  const MAX_BLOCKS = 120;
  const MAX_TREES = 500;
  const MAX_LAMPS = 360;
  const MAX_BENCHES = 160;
  const MAX_DASHES = 900;

  const box1 = new THREE.BoxGeometry(1, 1, 1);

  const makeInstanced = (geo, mat, maxCount, castShadow = true, receiveShadow = true) => {
    const im = new THREE.InstancedMesh(geo, mat, maxCount);
    im.castShadow = castShadow;
    im.receiveShadow = receiveShadow;
    im.frustumCulled = false;
    im.count = 0;
    city.add(im);
    return im;
  };

  const imDarkTower = makeInstanced(box1, darkConcreteMat, MAX_BLDG, true, true);
  const imQuartzTower = makeInstanced(box1, quartzMat, MAX_BLDG, true, true);
  const imBrickTower = makeInstanced(box1, brickMat, MAX_BLDG, true, true);
  const imSandTower = makeInstanced(box1, sandstoneMat, MAX_BLDG, true, true);
  const imGlassWrap = makeInstanced(box1, windowMat, MAX_BLDG * 2, false, false);
  const imRoofCap = makeInstanced(box1, quartzMat, MAX_BLDG, false, true);
  const imSpire = makeInstanced(box1, ironMat, 140, false, false);

  const imSidewalk = makeInstanced(box1, sidewalkMat, MAX_BLOCKS, false, true);
  const imParkLawn = makeInstanced(box1, grassMat, MAX_BLOCKS, false, true);
  const imPlanter = makeInstanced(box1, planterMat, MAX_TREES, true, true);
  const imTrunk = makeInstanced(box1, barkMat, MAX_TREES, true, true);
  const imLeavesLo = makeInstanced(box1, leavesMat, MAX_TREES, true, true);
  const imLeavesHi = makeInstanced(box1, leavesMat, MAX_TREES, false, false);

  const imLampPost = makeInstanced(box1, ironMat, MAX_LAMPS, true, false);
  const imLampArm = makeInstanced(box1, ironMat, MAX_LAMPS, false, false);
  const imLampBulb = makeInstanced(box1, lanternMat, MAX_LAMPS, false, false);

  const imBenchSeat = makeInstanced(box1, oakMat, MAX_BENCHES, true, true);
  const imBenchBack = makeInstanced(box1, oakMat, MAX_BENCHES, true, false);
  const imBenchLeg = makeInstanced(box1, ironMat, MAX_BENCHES * 2, false, false);

  const imRoadStripe = makeInstanced(box1, stripeMat, MAX_DASHES, false, false);
  const imYellowLine = makeInstanced(box1, yellowLineMat, MAX_DASHES, false, false);

  // Active streamed bench props so player can sit on ANY park/street bench anywhere in the 2000x2000 city!
  let streamedProps = [];
  let lastStreamBx = 99999;
  let lastStreamBz = 99999;

  const dummy = new THREE.Object3D();
  const setM = (im, idx, px, py, pz, sx, sy, sz, ry = 0) => {
    if (idx >= im.instanceMatrix.count) return idx;
    dummy.position.set(px, py, pz);
    dummy.rotation.set(0, ry, 0);
    dummy.scale.set(sx, sy, sz);
    dummy.updateMatrix();
    im.setMatrixAt(idx, dummy.matrix);
    return idx + 1;
  };

  function rebuildStreamingGrid(centerBx, centerBz) {
    lastStreamBx = centerBx;
    lastStreamBz = centerBz;

    let cDark = 0, cQuartz = 0, cBrick = 0, cSand = 0;
    let cGlass = 0, cRoof = 0, cSpire = 0;
    let cWalk = 0, cLawn = 0, cTree = 0, cLamp = 0;
    let cBench = 0, cBenchLeg = 0, cStripe = 0, cYellow = 0;
    streamedProps = [];

    // Include 4 corner trees + 4 lamps on Hero Block (0,0) when near center
    const nearHero = Math.abs(centerBx) <= STREAM_RAD && Math.abs(centerBz) <= STREAM_RAD;
    if (nearHero) {
      [[-6.4, -6.4], [6.4, -6.4], [-6.4, 6.4], [6.4, 6.4]].forEach(([tx, tz]) => {
        cTree = setM(imPlanter, cTree, tx, 0.21, tz, 1.45, 0.42, 1.45);
        setM(imTrunk, cTree - 1, tx, 1.95, tz, 0.54, 3.1, 0.54);
        setM(imLeavesLo, cTree - 1, tx, 3.65, tz, 2.25, 1.1, 2.25);
        setM(imLeavesHi, cTree - 1, tx, 4.55, tz, 1.5, 0.85, 1.5);
      });
      [
        [-7.2, -7.2, 0.4], [7.2, -7.2, Math.PI - 0.4],
        [-7.2, 7.2, -0.4], [7.2, 7.2, Math.PI + 0.4],
      ].forEach(([lx, lz, rot]) => {
        cLamp = setM(imLampPost, cLamp, lx, 2.1, lz, 0.2, 4.2, 0.2, rot);
        const ax = lx + Math.cos(rot) * 0.45;
        const az = lz - Math.sin(rot) * 0.45;
        setM(imLampArm, cLamp - 1, ax, 4.25, az, 1.0, 0.16, 0.18, rot);
        setM(imLampBulb, cLamp - 1, lx + Math.cos(rot) * 0.82, 4.08, lz - Math.sin(rot) * 0.82, 0.36, 0.22, 0.26, rot);
      });
    }

    for (let dz = -STREAM_RAD; dz <= STREAM_RAD; dz++) {
      for (let dx = -STREAM_RAD; dx <= STREAM_RAD; dx++) {
        const bx = centerBx + dx;
        const bz = centerBz + dz;
        const cx0 = bx * BLOCK_STEP;
        const cz0 = bz * BLOCK_STEP;

        // Avenue yellow center divider & crosswalk stripes on North & West road edges of every cell
        const roadZ = cz0 - BLOCK_STEP / 2;
        const roadX = cx0 - BLOCK_STEP / 2;
        for (let s = -18; s <= 18; s += 6) {
          cYellow = setM(imYellowLine, cYellow, cx0 + s, 0.008, roadZ, 2.6, 0.02, 0.18);
          cYellow = setM(imYellowLine, cYellow, roadX, 0.008, cz0 + s, 0.18, 0.02, 2.6);
        }
        // Zebra crosswalk bars at intersection corners
        if (Math.abs(dx) <= 2 && Math.abs(dz) <= 2) {
          for (let zOff = -3.0; zOff <= 3.0; zOff += 1.2) {
            cStripe = setM(imRoadStripe, cStripe, roadX + 10.5, 0.01, roadZ + zOff, 2.2, 0.02, 0.46);
            cStripe = setM(imRoadStripe, cStripe, roadX + zOff, 0.01, roadZ + 10.5, 0.46, 0.02, 2.2);
          }
        }

        if (bx === 0 && bz === 0) continue;

        const layout = getBlockLayout(bx, bz);

        // Sidewalk base for block (40 x 40)
        cWalk = setM(imSidewalk, cWalk, cx0, -0.06, cz0, 40, 0.14, 40);

        if (layout.kind === 'park') {
          cLawn = setM(imParkLawn, cLawn, cx0, 0.015, cz0, 34, 0.06, 34);
        }

        // Buildings
        for (let i = 0; i < layout.buildings.length; i++) {
          const b = layout.buildings[i];
          if (b.style === 'dark') {
            cDark = setM(imDarkTower, cDark, b.cx, b.h / 2, b.cz, b.w, b.h, b.d);
          } else if (b.style === 'quartz') {
            cQuartz = setM(imQuartzTower, cQuartz, b.cx, b.h / 2, b.cz, b.w, b.h, b.d);
          } else if (b.style === 'brick') {
            cBrick = setM(imBrickTower, cBrick, b.cx, b.h / 2, b.cz, b.w, b.h, b.d);
          } else {
            cSand = setM(imSandTower, cSand, b.cx, b.h / 2, b.cz, b.w, b.h, b.d);
          }
          // Glowing Manhattan window curtain-wall wraps front/back and left/right cleanly
          cGlass = setM(imGlassWrap, cGlass, b.cx, b.h / 2 + 0.5, b.cz, b.w - 0.5, b.h - 2.6, b.d + 0.12);
          cGlass = setM(imGlassWrap, cGlass, b.cx, b.h / 2 + 0.5, b.cz, b.w + 0.12, b.h - 2.6, b.d - 0.5);
          // Rooftop architectural penthouse cap
          cRoof = setM(imRoofCap, cRoof, b.cx, b.h + 0.75, b.cz, b.w * 0.55, 1.5, b.d * 0.55);
          if (b.spire) {
            cSpire = setM(imSpire, cSpire, b.cx, b.h + 5.5, b.cz, 0.42, 9.5, 0.42);
          }
        }

        // Trees (keep nearby 3x3 cells detailed with trees/lamps/benches for crisp 60fps!)
        if (Math.abs(dx) <= 2 && Math.abs(dz) <= 2) {
          for (let i = 0; i < layout.trees.length; i++) {
            const [tx, tz] = layout.trees[i];
            cTree = setM(imPlanter, cTree, tx, 0.21, tz, 1.45, 0.42, 1.45);
            setM(imTrunk, cTree - 1, tx, 1.95, tz, 0.54, 3.1, 0.54);
            setM(imLeavesLo, cTree - 1, tx, 3.65, tz, 2.3, 1.15, 2.3);
            setM(imLeavesHi, cTree - 1, tx, 4.6, tz, 1.5, 0.85, 1.5);
          }

          // Corner streetlamps framing the avenue
          [
            [cx0 - 18.8, cz0 - 18.8, 0.6],
            [cx0 + 18.8, cz0 + 18.8, -2.5],
          ].forEach(([lx, lz, rot]) => {
            cLamp = setM(imLampPost, cLamp, lx, 2.1, lz, 0.2, 4.2, 0.2, rot);
            setM(imLampArm, cLamp - 1, lx + Math.cos(rot) * 0.45, 4.25, lz - Math.sin(rot) * 0.45, 1.0, 0.16, 0.18, rot);
            setM(imLampBulb, cLamp - 1, lx + Math.cos(rot) * 0.82, 4.08, lz - Math.sin(rot) * 0.82, 0.36, 0.22, 0.26, rot);
          });

          // Sittable street & park benches!
          for (let i = 0; i < layout.benches.length; i++) {
            const bn = layout.benches[i];
            cBench = setM(imBenchSeat, cBench, bn.x, 0.46, bn.z, 1.85, 0.14, 0.6, bn.rotY);
            const backOffX = -Math.sin(bn.rotY) * 0.24;
            const backOffZ = -Math.cos(bn.rotY) * 0.24;
            setM(imBenchBack, cBench - 1, bn.x + backOffX, 0.78, bn.z + backOffZ, 1.85, 0.44, 0.12, bn.rotY);
            const sideX = Math.cos(bn.rotY) * 0.74;
            const sideZ = -Math.sin(bn.rotY) * 0.74;
            cBenchLeg = setM(imBenchLeg, cBenchLeg, bn.x - sideX, 0.23, bn.z - sideZ, 0.14, 0.46, 0.52, bn.rotY);
            cBenchLeg = setM(imBenchLeg, cBenchLeg, bn.x + sideX, 0.23, bn.z + sideZ, 0.14, 0.46, 0.52, bn.rotY);

            const seatOffX = Math.sin(bn.rotY) * 0.08;
            const seatOffZ = Math.cos(bn.rotY) * 0.08;
            streamedProps.push({
              id: bn.id,
              type: 'bench',
              label: layout.kind === 'park' ? 'Sit on park bench' : 'Sit on street bench',
              pos: new THREE.Vector3(bn.x, 0, bn.z),
              seatPos: new THREE.Vector3(bn.x + seatOffX, 0, bn.z + seatOffZ),
              seatYaw: bn.rotY,
              radius: 2.5,
            });
          }
        }
      }
    }

    const finalize = (im, count) => {
      im.count = count;
      im.instanceMatrix.needsUpdate = true;
    };
    finalize(imDarkTower, cDark);
    finalize(imQuartzTower, cQuartz);
    finalize(imBrickTower, cBrick);
    finalize(imSandTower, cSand);
    finalize(imGlassWrap, cGlass);
    finalize(imRoofCap, cRoof);
    finalize(imSpire, cSpire);
    finalize(imSidewalk, cWalk);
    finalize(imParkLawn, cLawn);
    finalize(imPlanter, cTree);
    finalize(imTrunk, cTree);
    finalize(imLeavesLo, cTree);
    finalize(imLeavesHi, cTree);
    finalize(imLampPost, cLamp);
    finalize(imLampArm, cLamp);
    finalize(imLampBulb, cLamp);
    finalize(imBenchSeat, cBench);
    finalize(imBenchBack, cBench);
    finalize(imBenchLeg, cBenchLeg);
    finalize(imRoadStripe, cStripe);
    finalize(imYellowLine, cYellow);
  }

  // =========================================================================
  // 4. INVISIBLE PERIMETER BARRIER AT +-1000 (2000x2000 PLAYABLE METROPOLIS!)
  // =========================================================================
  const barrierMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uOpacity: { value: 0.0 },
      uHitPos: { value: new THREE.Vector3() },
      uTime: { value: 0.0 },
    },
    vertexShader: `
      varying vec3 vWorldPos;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform float uOpacity;
      uniform vec3 uHitPos;
      uniform float uTime;
      varying vec3 vWorldPos;
      varying vec2 vUv;
      void main() {
        float d = distance(vWorldPos.xz, uHitPos.xz);
        float spot = exp(-d * d * 0.14);
        float hFade = smoothstep(0.0, 0.15, vUv.y) * (1.0 - smoothstep(0.55, 1.0, vUv.y));
        float grid = step(0.88, fract(vWorldPos.x * 2.0 + vWorldPos.z * 2.0)) + step(0.88, fract(vWorldPos.y * 2.0 - uTime * 0.8));
        float alpha = spot * hFade * (0.28 + 0.38 * clamp(grid, 0.0, 1.0)) * uOpacity;
        gl_FragColor = vec4(0.85, 0.65, 0.32, alpha);
      }
    `,
  });

  // Barrier follows player's local segment along the +-1000 border so geometry stays small & crisp
  const barrierPlane = new THREE.Mesh(new THREE.PlaneGeometry(36, 5.0), barrierMat);
  barrierPlane.visible = false;
  city.add(barrierPlane);

  // =========================================================================
  // 5. SKY DOME, CLOUDS, PMREM ENVIRONMENT & BSL-STYLE CINEMATIC LIGHTING
  // =========================================================================
  const sky = createSkyDome();
  scene.add(sky.mesh);

  const cloudGroup = new THREE.Group();
  const cloudMat = new THREE.MeshBasicMaterial({ color: '#ffd9bc', transparent: true, opacity: 0.44 });
  [
    [-85, 92, -110, 32, 2.2, 14],
    [35, 102, -130, 38, 2.4, 16],
    [110, 88, 70, 30, 2.0, 12],
    [-90, 96, 95, 36, 2.2, 14],
    [10, 108, 12, 26, 2.0, 12],
  ].forEach(([x, y, z, w, h, d]) => {
    const cl = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), cloudMat);
    cl.position.set(x, y, z);
    cloudGroup.add(cl);
  });
  city.add(cloudGroup);

  const envDusk = createSkyEnvTexture(renderer, 'dusk');
  const envNight = createSkyEnvTexture(renderer, 'night');

  const hemiLight = new THREE.HemisphereLight('#88a8e8', '#2a2636', 1.2);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight('#ffba6b', 3.4);
  sunLight.position.set(28, 30, 18);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 2;
  sunLight.shadow.camera.far = 115;
  sunLight.shadow.camera.left = -30;
  sunLight.shadow.camera.right = 30;
  sunLight.shadow.camera.top = 30;
  sunLight.shadow.camera.bottom = -30;
  sunLight.shadow.bias = -0.0005;
  sunLight.shadow.normalBias = 0.025;
  scene.add(sunLight, sunLight.target);

  // Warm local streetlamp accent lights around Hero Plaza + one player-following warm streetlamp pool
  const plazaLamps = [
    [-6.6, 3.85, -6.6],
    [6.6, 3.85, -6.6],
    [-6.6, 3.85, 6.6],
    [6.6, 3.85, 6.6],
  ].map(([x, y, z]) => {
    const pt = new THREE.PointLight('#ffcf86', 9.5, 22, 1.4);
    pt.position.set(x, y, z);
    scene.add(pt);
    return pt;
  });

  const cafeLight = new THREE.PointLight('#ffbd72', 11, 18, 1.45);
  cafeLight.position.set(-13.4, 2.5, -13.0);
  scene.add(cafeLight);

  const cobaltRim = new THREE.SpotLight('#3b9eff', 12, 11, Math.PI / 3.4, 0.85, 1.4);
  cobaltRim.position.set(-2.6, 2.4, -1.7);
  cobaltRim.target.position.set(-0.32, 1.1, 0);
  scene.add(cobaltRim, cobaltRim.target);

  const violetRim = new THREE.SpotLight('#a078ff', 12, 11, Math.PI / 3.4, 0.85, 1.4);
  violetRim.position.set(2.6, 2.4, -1.7);
  violetRim.target.position.set(0.32, 1.1, 0);
  scene.add(violetRim, violetRim.target);

  let currentMood = 'dusk';
  const sunOffDusk = new THREE.Vector3(28, 28, 18);
  const sunOffNight = new THREE.Vector3(-22, 34, 16);

  function setMood(mood) {
    currentMood = mood === 'night' ? 'night' : 'dusk';
    const isNight = currentMood === 'night';

    scene.environment = isNight ? envNight.texture : envDusk.texture;
    scene.fog = new THREE.FogExp2(isNight ? '#0a1224' : '#3a374c', isNight ? 0.0056 : 0.0044);
    scene.background = new THREE.Color(isNight ? '#080e1d' : '#2b2e44');

    sky.material.uniforms.uTopColor.value.set(isNight ? '#050916' : '#1b2c54');
    sky.material.uniforms.uMidColor.value.set(isNight ? '#101d38' : '#52628b');
    sky.material.uniforms.uHorizonColor.value.set(isNight ? '#213354' : '#e69458');
    sky.material.uniforms.uSunColor.value.set(isNight ? '#a2c6ff' : '#ffe3a8');
    sky.material.uniforms.uStarIntensity.value = isNight ? 0.88 : 0.14;

    sunLight.color.set(isNight ? '#8fb6ff' : '#ffba6b');
    sunLight.intensity = isNight ? 1.6 : 3.4;

    hemiLight.color.set(isNight ? '#4968a6' : '#8eaee8');
    hemiLight.groundColor.set(isNight ? '#171924' : '#322d3a');
    hemiLight.intensity = isNight ? 0.92 : 1.22;

    plazaLamps.forEach((l) => {
      l.intensity = isNight ? 15.5 : 9.5;
    });
    cafeLight.intensity = isNight ? 15 : 11;
    windowMat.emissiveIntensity = isNight ? 1.38 : 0.72;
    cobaltRim.intensity = isNight ? 16 : 11;
    violetRim.intensity = isNight ? 16 : 11;
    cloudMat.color.set(isNight ? '#3a4b6e' : '#ffd8b8');
    cloudMat.opacity = isNight ? 0.3 : 0.48;
  }

  setMood('dusk');
  rebuildStreamingGrid(0, 0);

  // =========================================================================
  // 6. O(1) DETERMINISTIC COLLISION & SURFACE RESOLUTION ACROSS FULL 2000x2000
  // =========================================================================
  function pushOutAABB(x, z, radius, minX, maxX, minZ, maxZ) {
    const closestX = Math.max(minX, Math.min(x, maxX));
    const closestZ = Math.max(minZ, Math.min(z, maxZ));
    const dx = x - closestX;
    const dz = z - closestZ;
    const distSq = dx * dx + dz * dz;
    if (distSq < radius * radius) {
      if (distSq > 0.00001) {
        const d = Math.sqrt(distSq);
        const push = radius - d;
        return [x + (dx / d) * push, z + (dz / d) * push];
      }
      const penL = Math.abs(x - minX);
      const penR = Math.abs(maxX - x);
      const penT = Math.abs(z - minZ);
      const penB = Math.abs(maxZ - z);
      const m = Math.min(penL, penR, penT, penB);
      if (m === penL) return [minX - radius, z];
      if (m === penR) return [maxX + radius, z];
      if (m === penT) return [x, minZ - radius];
      return [x, maxZ + radius];
    }
    return [x, z];
  }

  function resolveMovement(nextX, nextZ, radius = 0.38) {
    let x = nextX;
    let z = nextZ;

    // Hero block colliders when near origin
    if (Math.abs(x) < 28 && Math.abs(z) < 28) {
      for (let i = 0; i < heroColliders.length; i++) {
        const c = heroColliders[i];
        [x, z] = pushOutAABB(x, z, radius, c.minX, c.maxX, c.minZ, c.maxZ);
      }
      // Hero 4 corner trees
      const heroTrees = [[-6.4, -6.4], [6.4, -6.4], [-6.4, 6.4], [6.4, 6.4]];
      for (let i = 0; i < heroTrees.length; i++) {
        const [tx, tz] = heroTrees[i];
        [x, z] = pushOutAABB(x, z, radius, tx - 0.74, tx + 0.74, tz - 0.74, tz + 0.74);
      }
    }

    // Deterministic streaming block colliders (only check the 1 grid cell the player is inside!)
    const bx = Math.round(x / BLOCK_STEP);
    const bz = Math.round(z / BLOCK_STEP);
    if (bx !== 0 || bz !== 0) {
      const layout = getBlockLayout(bx, bz);
      for (let i = 0; i < layout.buildings.length; i++) {
        const b = layout.buildings[i];
        [x, z] = pushOutAABB(x, z, radius, b.cx - b.w / 2, b.cx + b.w / 2, b.cz - b.d / 2, b.cz + b.d / 2);
      }
      for (let i = 0; i < layout.trees.length; i++) {
        const [tx, tz] = layout.trees[i];
        [x, z] = pushOutAABB(x, z, radius, tx - 0.74, tx + 0.74, tz - 0.74, tz + 0.74);
      }
      for (let i = 0; i < layout.benches.length; i++) {
        const bn = layout.benches[i];
        const isEW = Math.abs(Math.sin(bn.rotY)) > 0.7;
        const hw = isEW ? 0.38 : 0.96;
        const hd = isEW ? 0.96 : 0.38;
        [x, z] = pushOutAABB(x, z, radius, bn.x - hw, bn.x + hw, bn.z - hd, bn.z + hd);
      }
    }

    const limit = WORLD_LIMIT - radius;
    let hitBarrier = false;
    if (x < -limit) {
      x = -limit;
      hitBarrier = true;
    } else if (x > limit) {
      x = limit;
      hitBarrier = true;
    }
    if (z < -limit) {
      z = -limit;
      hitBarrier = true;
    } else if (z > limit) {
      z = limit;
      hitBarrier = true;
    }

    const distToEdge = Math.min(limit - Math.abs(x), limit - Math.abs(z));
    return { x, z, groundY: 0, hitBarrier, distToEdge };
  }

  function getSurfaceType(x, z) {
    // SW Hero Park lawn
    if (x >= -21.6 && x <= -10.8 && z >= 10.8 && z <= 21.6) return 'grass';
    const bx = Math.round(x / BLOCK_STEP);
    const bz = Math.round(z / BLOCK_STEP);
    const lx = Math.abs(x - bx * BLOCK_STEP);
    const lz = Math.abs(z - bz * BLOCK_STEP);
    if (bx === 0 && bz === 0) {
      if (lx <= 8.2 && lz <= 8.2) return 'stone';
      if (lx >= 10.4 && lz >= 10.4) return 'stone';
      return 'asphalt';
    }
    if (lx <= 20 && lz <= 20) {
      const layout = getBlockLayout(bx, bz);
      if (layout.kind === 'park' && lx <= 17 && lz <= 17) return 'grass';
      return 'stone';
    }
    return 'asphalt';
  }

  function getDistrictZoneName(x, z) {
    return getDistrictInfo(x, z).name;
  }

  function getAllInteractProps() {
    return heroProps.concat(streamedProps);
  }

  function update(dt, time, motionEnabled, focusPos = null, barrierProximity = 99) {
    const fx = focusPos ? focusPos.x : 0;
    const fz = focusPos ? focusPos.z : 0;

    // Stream new 9x9 Manhattan blocks seamlessly whenever player crosses into a new block cell!
    const curBx = Math.round(fx / BLOCK_STEP);
    const curBz = Math.round(fz / BLOCK_STEP);
    if (curBx !== lastStreamBx || curBz !== lastStreamBz) {
      rebuildStreamingGrid(curBx, curBz);
    }

    // Keep sky dome, endless wet asphalt ground, and crisp 2048 shadow frustum centered on player!
    sky.mesh.position.set(fx, 0, fz);
    groundPlane.position.set(Math.round(fx / 16) * 16, -0.025, Math.round(fz / 16) * 16);

    const sx = Math.round(fx / 2) * 2;
    const sz = Math.round(fz / 2) * 2;
    const sunOff = currentMood === 'night' ? sunOffNight : sunOffDusk;
    sunLight.target.position.set(sx, 0, sz);
    sunLight.position.set(sx + sunOff.x, sunOff.y, sz + sunOff.z);

    // Position the invisible barrier shimmer plane only along the edge the player approaches
    barrierMat.uniforms.uTime.value = time;
    if (focusPos && barrierProximity < 2.2) {
      barrierPlane.visible = true;
      barrierMat.uniforms.uHitPos.value.copy(focusPos);
      barrierMat.uniforms.uOpacity.value = (1 - barrierProximity / 2.2) * 0.95;

      const dxEdge = WORLD_LIMIT - Math.abs(fx);
      const dzEdge = WORLD_LIMIT - Math.abs(fz);
      if (dxEdge < dzEdge) {
        barrierPlane.position.set(fx > 0 ? WORLD_LIMIT : -WORLD_LIMIT, 2.2, fz);
        barrierPlane.rotation.y = Math.PI / 2;
      } else {
        barrierPlane.position.set(fx, 2.2, fz > 0 ? WORLD_LIMIT : -WORLD_LIMIT);
        barrierPlane.rotation.y = 0;
      }
    } else {
      barrierPlane.visible = false;
      barrierMat.uniforms.uOpacity.value = 0;
    }

    if (!motionEnabled) return;

    fountain.jet.scale.y = 0.88 + Math.sin(time * 5.2) * 0.14;
    fountain.jet.rotation.y = time * 0.8;

    if (boomboxProp.active && boomboxProp.ledMat) {
      const pulse = 0.7 + 0.3 * Math.sin(time * 8.5);
      boomboxProp.ledMat.color.setRGB(0.95 * pulse, 0.65 * pulse, 0.25 * pulse);
    }

    cloudGroup.position.set(fx, 0, fz);
    cloudGroup.children.forEach((cl, i) => {
      cl.position.x += dt * (0.45 + i * 0.06);
      if (cl.position.x > 160) cl.position.x = -160;
    });
  }

  return {
    group: city,
    boomboxProp,
    addHeroCollider,
    getAllInteractProps,
    setMood,
    update,
    resolveMovement,
    getSurfaceType,
    getDistrictZoneName,
    getMood: () => currentMood,
  };
}
