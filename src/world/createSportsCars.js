import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

/**
 * Authentic 4-car sports car catalog scaled proportionally for 2.0-unit-tall Minecraft characters:
 * - Measured LHD cockpit wheel & eye coordinates for all 4 GLBs (bolted in car-local space!)
 * - Photorealistic Fresnel soft volumetric headlight shafts + Xenon optical lens flares + 3-SpotLight road rig
 * - MeshPhysicalMaterial clearcoat paint & max anisotropic textures
 * - Blistering supercar physics (up to 348 km/h Sport+)
 */
export const SPORTS_CAR_CATALOG = [
  {
    id: 'aventador',
    name: 'Lamborghini Aventador Roadster',
    shortName: 'Aventador V12',
    url: './cars/aventador-roadster.glb',
    targetLength: 6.9,
    accentColor: '#ff7a2e',
    engineSpec: '6.5L NA L539 V12 | 8,500 RPM | 7-Speed ISR Crackle',
    idleRate: 0.44,
    cruiseRate: 1.0,
    driverSeat: [0.54, 0.42, 0.05],
    cockpit: {
      wheelPos: [0.54, 1.05, 0.53], // Exact measured GLB steering wheel center!
      eyePos: [0.54, 1.32, -0.02], // Ergonomic 55cm behind wheel, panoramic hood & street view
      staticWheelKeywords: ['steer_circle', 'steer_fengxian', '51.001', '199.001', '201.001', '202.001', '203.001', '204.001'],
    },
    driving: {
      maxSpeed: 68.0,
      sportSpeed: 96.0, // ~348 km/h Sport+
      accel: 34.5,
      brake: 58.0,
      reverseMax: 16.0,
      turnRate: 2.1,
      gears: 7,
      redlineRpm: 8500,
    },
    headlightMounts: [
      [-1.04, 0.81, 2.86],
      [1.04, 0.81, 2.86],
    ],
    exhaustOffsets: [
      [-0.31, 0.49, -3.40],
      [0.31, 0.49, -3.40],
    ],
    flameTimings: [
      [0.72, 0.92],
      [2.26, 2.58],
      [2.72, 2.86],
    ],
  },
  {
    id: 'audi-r8',
    name: 'Audi R8 V10',
    shortName: 'Audi R8 V10',
    url: './cars/audi-r8.glb',
    targetLength: 6.45,
    accentColor: '#66b8ff',
    engineSpec: '5.2L NA FSI V10 | 8,700 RPM | S-Tronic Tenor Howl',
    idleRate: 0.46,
    cruiseRate: 1.0,
    driverSeat: [0.60, 0.44, -0.05],
    cockpit: {
      wheelPos: [0.63, 1.18, 0.42], // Exact measured R8 steering wheel center!
      eyePos: [0.63, 1.44, -0.10],
      staticWheelKeywords: ['circle.006'],
    },
    driving: {
      maxSpeed: 65.0,
      sportSpeed: 91.0, // ~330 km/h Sport+
      accel: 32.5,
      brake: 56.0,
      reverseMax: 15.0,
      turnRate: 2.18,
      gears: 7,
      redlineRpm: 8700,
    },
    headlightMounts: [
      [-1.02, 0.81, 2.58],
      [1.02, 0.81, 2.58],
    ],
    exhaustOffsets: [
      [-0.92, 0.46, -3.16],
      [0.92, 0.46, -3.16],
    ],
    flameTimings: [
      [0.74, 0.88],
      [2.28, 2.48],
    ],
  },
  {
    id: 'supra-2024',
    name: '2024 KUHL GR Supra 90R-GTWR Spec-D',
    shortName: '2024 KUHL Supra',
    url: './cars/supra-2024.glb',
    targetLength: 6.4,
    accentColor: '#48c4ff',
    engineSpec: '3.0L B58 Turbo I6 | Twin-Scroll Spool & BOV Flutter',
    idleRate: 0.48,
    cruiseRate: 1.0,
    driverSeat: [0.55, 0.44, -0.58], // Confirmed LHD (+X) matching KUHL:SeatBelt!
    cockpit: {
      wheelPos: [0.55, 1.16, 0.06], // Bolted cleanly at Supra LHD gauge binnacle!
      eyePos: [0.55, 1.44, -0.46],
      staticWheelKeywords: [],
    },
    driving: {
      maxSpeed: 61.5,
      sportSpeed: 85.0, // ~308 km/h Sport+
      accel: 30.5,
      brake: 54.0,
      reverseMax: 14.5,
      turnRate: 2.32,
      gears: 6,
      redlineRpm: 7000,
    },
    headlightMounts: [
      [-0.96, 0.78, 2.66],
      [0.96, 0.78, 2.66],
    ],
    exhaustOffsets: [
      [-0.80, 0.40, -3.16],
      [0.80, 0.40, -3.16],
    ],
    flameTimings: [
      [0.74, 0.86],
      [2.28, 2.46],
    ],
  },
  {
    id: 'supra-2025',
    name: '2025 KUHL Racing A90 GR Supra Spec-D',
    shortName: '2025 KUHL A90 Supra',
    url: './cars/supra-2025.glb',
    targetLength: 6.4,
    accentColor: '#b580ff',
    engineSpec: '3.0L B58 Titanium Spec-D | High-Boost Flutter & Pops',
    idleRate: 0.50,
    cruiseRate: 1.0,
    driverSeat: [0.55, 0.44, -0.58], // Confirmed LHD (+X)!
    cockpit: {
      wheelPos: [0.55, 1.18, 0.06],
      eyePos: [0.55, 1.46, -0.46],
      staticWheelKeywords: [],
    },
    driving: {
      maxSpeed: 63.0,
      sportSpeed: 88.0, // ~318 km/h Sport+
      accel: 31.5,
      brake: 55.0,
      reverseMax: 14.5,
      turnRate: 2.36,
      gears: 6,
      redlineRpm: 7200,
    },
    headlightMounts: [
      [-0.96, 0.78, 2.66],
      [0.96, 0.78, 2.66],
    ],
    exhaustOffsets: [
      [-0.80, 0.40, -3.16],
      [0.80, 0.40, -3.16],
    ],
    flameTimings: [
      [0.72, 0.90],
      [2.28, 2.55],
    ],
  },
];

export const SPORTS_CAR_MAP = Object.fromEntries(SPORTS_CAR_CATALOG.map((c) => [c.id, c]));

let sharedShadowTex = null;
let sharedLensFlareTex = null;

function getContactShadowTexture() {
  if (sharedShadowTex) return sharedShadowTex;
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 256;
  const ctx = c.getContext('2d');
  const grad = ctx.createRadialGradient(64, 128, 18, 64, 128, 62);
  grad.addColorStop(0.0, 'rgba(3, 5, 9, 0.88)');
  grad.addColorStop(0.58, 'rgba(5, 7, 13, 0.56)');
  grad.addColorStop(1.0, 'rgba(5, 7, 13, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 256);
  sharedShadowTex = new THREE.CanvasTexture(c);
  return sharedShadowTex;
}

/**
 * Generates a photorealistic soft Xenon LED optical halo + subtle anamorphic horizontal lens flare
 * (fades smoothly to 0.0 well inside the texture boundary -> zero hard square/triangle edges!).
 */
function getHeadlightFlareTexture() {
  if (sharedLensFlareTex) return sharedLensFlareTex;
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const half = size / 2;

  // Soft Gaussian outer optical bloom
  const halo = ctx.createRadialGradient(half, half, 2, half, half, half * 0.92);
  halo.addColorStop(0.0, 'rgba(255, 255, 255, 0.95)');
  halo.addColorStop(0.12, 'rgba(232, 246, 255, 0.62)');
  halo.addColorStop(0.34, 'rgba(170, 214, 255, 0.22)');
  halo.addColorStop(0.68, 'rgba(135, 192, 255, 0.045)');
  halo.addColorStop(1.0, 'rgba(120, 180, 255, 0.0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, size, size);

  // Crisp subtle anamorphic horizontal Xenon headlight streak
  ctx.save();
  ctx.translate(half, half);
  ctx.scale(1.0, 0.14);
  const streak = ctx.createRadialGradient(0, 0, 2, 0, 0, half * 0.95);
  streak.addColorStop(0.0, 'rgba(245, 252, 255, 0.72)');
  streak.addColorStop(0.35, 'rgba(190, 228, 255, 0.26)');
  streak.addColorStop(1.0, 'rgba(150, 200, 255, 0.0)');
  ctx.fillStyle = streak;
  ctx.beginPath();
  ctx.arc(0, 0, half * 0.95, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  sharedLensFlareTex = new THREE.CanvasTexture(c);
  sharedLensFlareTex.colorSpace = THREE.SRGBColorSpace;
  return sharedLensFlareTex;
}

/**
 * Creates a Fresnel-faded atmospheric volumetric headlight shaft ShaderMaterial.
 * Unlike raw transparent ConeGeometry, opacity smoothly dissolves to 0.0 at all silhouette edges
 * and along the beam length -> ZERO sharp chalky white triangles from ANY camera angle!
 */
function createFresnelBeamMaterial(initialOpacity = 0.14) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.FrontSide,
    uniforms: {
      uColor: { value: new THREE.Color('#dceeff') },
      uOpacity: { value: initialOpacity },
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        // vUv.y = 1.0 at lens apex, 0.0 at far open mouth of Three.js ConeGeometry
        float along = 1.0 - vUv.y;
        float startFade = smoothstep(0.0, 0.14, along);
        float endFade = pow(clamp(1.0 - along, 0.0, 1.0), 2.5);
        // Edge-softening Fresnel: fades cleanly to 0.0 at silhouette edges -> zero hard polygon lines!
        float ndotv = abs(dot(normalize(vNormalView), normalize(vViewDir)));
        float softEdge = pow(ndotv, 2.8);
        float alpha = startFade * endFade * softEdge * uOpacity;
        if (alpha < 0.002) discard;
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
  });
}

function isTaillightMaterialName(name) {
  return (
    name.includes('red_lights') ||
    name.includes('r_light_int') ||
    name.includes('r_turn') ||
    name.includes('red_glass') ||
    name.includes('taillight') ||
    name.includes('brake_light')
  );
}

function isHeadlightMaterialName(name) {
  return (
    name.includes('white_lights') ||
    name.includes('f_light') ||
    name.includes('headlight') ||
    name.includes('lighta_material')
  );
}

function isWindshieldGlassName(matName, meshName) {
  const combined = `${matName} ${meshName}`.toLowerCase();
  if (combined.includes('light') || combined.includes('red_glass')) return false;
  return (
    combined.includes('wind') ||
    combined.includes('window') ||
    matName === 'glass' ||
    matName.includes('glass_surr')
  );
}

function upgradeCarMaterial(mat, maxAnisotropy = 8) {
  if (!mat) return mat;
  const name = (mat.name || '').toLowerCase();

  ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'aoMap', 'emissiveMap'].forEach((slot) => {
    if (mat[slot]) {
      mat[slot].anisotropy = Math.min(maxAnisotropy, 16);
      mat[slot].needsUpdate = true;
    }
  });

  if (!mat.isMeshStandardMaterial && !mat.isMeshPhysicalMaterial) return mat;

  const isPaint =
    name.includes('body') ||
    name.includes('paint') ||
    name.includes('carpaint') ||
    name.includes('kit2_paint') ||
    name.includes('hood');
  const isGlass = (name.includes('glass') || name.includes('window') || name.includes('wind')) && !name.includes('light');
  const isMetal =
    name.includes('chrome') ||
    name.includes('rim') ||
    name.includes('caliper') ||
    name.includes('disc') ||
    name.includes('metal');
  const isTire = name.includes('tire') || name.includes('tyre') || name.includes('rubber');
  const isCarbon = name.includes('carbon') || name.includes('grille');

  let out = mat;
  if ((isPaint || isGlass) && !mat.isMeshPhysicalMaterial) {
    out = new THREE.MeshPhysicalMaterial();
    THREE.MeshStandardMaterial.prototype.copy.call(out, mat);
    out.name = mat.name;
  }

  out.envMapIntensity = Math.max(out.envMapIntensity || 1.0, 1.55);

  if (isPaint) {
    out.roughness = Math.min(out.roughness, 0.19);
    out.metalness = Math.max(out.metalness, 0.42);
    out.envMapIntensity = 2.35;
    if (out.isMeshPhysicalMaterial) {
      out.clearcoat = 1.0;
      out.clearcoatRoughness = 0.045;
      out.reflectivity = 1.0;
    }
  } else if (isGlass) {
    out.roughness = 0.05;
    out.metalness = Math.max(out.metalness, 0.15);
    out.envMapIntensity = 2.4;
    if (out.isMeshPhysicalMaterial) {
      out.clearcoat = 1.0;
      out.clearcoatRoughness = 0.02;
    }
  } else if (isMetal) {
    out.roughness = Math.min(out.roughness, 0.18);
    out.metalness = Math.max(out.metalness, 0.86);
    out.envMapIntensity = 2.45;
  } else if (isCarbon) {
    out.roughness = Math.min(out.roughness, 0.30);
    out.metalness = Math.max(out.metalness, 0.35);
    out.envMapIntensity = 1.85;
  } else if (isTire) {
    out.roughness = 0.88;
    out.metalness = 0.04;
    out.envMapIntensity = 0.72;
  }

  if (isHeadlightMaterialName(name)) {
    out.emissive = new THREE.Color('#eef6ff');
    out.emissiveIntensity = Math.max(out.emissiveIntensity || 0, 3.0);
  } else if (isTaillightMaterialName(name)) {
    out.emissive = new THREE.Color('#ff221a');
    out.emissiveIntensity = Math.max(out.emissiveIntensity || 0, 2.9);
  }

  out.needsUpdate = true;
  return out;
}

function normalizeCarTemplate(rawScene, spec, maxAnisotropy = 8) {
  rawScene.updateMatrixWorld(true);
  const upgradedCache = new Map();

  const processMat = (m) => {
    if (!m) return m;
    if (!upgradedCache.has(m)) {
      upgradedCache.set(m, upgradeCarMaterial(m, maxAnisotropy));
    }
    return upgradedCache.get(m);
  };

  rawScene.traverse((obj) => {
    if (!obj.isMesh) return;
    const n = (obj.name || '').toLowerCase();
    const mName = (obj.material?.name || '').toLowerCase();
    if (
      n.includes('shadow_plane') ||
      n.includes('ground_ao') ||
      mName.includes('ground_ao') ||
      mName.includes('shadowplane')
    ) {
      obj.visible = false;
      return;
    }
    obj.castShadow = false;
    obj.receiveShadow = true;
    if (Array.isArray(obj.material)) {
      obj.material = obj.material.map(processMat);
    } else {
      obj.material = processMat(obj.material);
    }
  });

  const box = new THREE.Box3().setFromObject(rawScene);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);

  const lengthAxis = Math.max(size.z, 0.0001);
  const scale = spec.targetLength / lengthAxis;

  const wrapper = new THREE.Group();
  wrapper.name = `car_template_${spec.id}`;

  rawScene.scale.multiplyScalar(scale);
  rawScene.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale);
  wrapper.add(rawScene);

  const normW = Math.max(2.6, Math.min(3.55, size.x * scale));
  const normH = Math.max(1.45, Math.min(2.05, size.y * scale));
  const normL = spec.targetLength;

  return {
    spec,
    visualTemplate: wrapper,
    dimensions: { width: normW, height: normH, length: normL },
  };
}

export function instantiateSportsCar(template, options = {}) {
  const { spec, visualTemplate, dimensions } = template;
  const { isParked = false, showcaseIndex = -1 } = options;

  const root = new THREE.Group();
  root.name = `car_${spec.id}_${isParked ? 'driveable' : 'cruise'}`;

  const bodyPivot = new THREE.Group();
  const visual = visualTemplate.clone(true);
  bodyPivot.add(visual);
  root.add(bodyPivot);

  // Driver seated body mount (3rd-person) & exact First-Person eye mount inside bodyPivot
  const driverSeatMount = new THREE.Group();
  driverSeatMount.position.set(spec.driverSeat[0], spec.driverSeat[1], spec.driverSeat[2]);
  bodyPivot.add(driverSeatMount);

  const fpCameraMount = new THREE.Group();
  fpCameraMount.position.set(spec.cockpit.eyePos[0], spec.cockpit.eyePos[1], spec.cockpit.eyePos[2]);
  bodyPivot.add(fpCameraMount);

  // Collect brake materials, headlight materials, windshield meshes, and static GLB steering wheel meshes
  const brakeMaterials = [];
  const headMaterials = [];
  const windshieldMeshes = [];
  const staticWheelMeshes = [];
  const wheelKeys = spec.cockpit.staticWheelKeywords || [];

  if (isParked) {
    const clonedMap = new Map();
    visual.traverse((obj) => {
      if (!obj.isMesh || !obj.material) return;
      const meshName = (obj.name || '').toLowerCase();
      const firstMatName = (Array.isArray(obj.material) ? obj.material[0]?.name : obj.material?.name || '').toLowerCase();
      if (wheelKeys.length > 0 && wheelKeys.some((kw) => meshName.includes(kw) || firstMatName.includes(kw))) {
        staticWheelMeshes.push({ mesh: obj, origVisible: obj.visible });
      }

      const handleMat = (m) => {
        const mn = (m.name || '').toLowerCase();
        const isBrake = isTaillightMaterialName(mn);
        const isHead = isHeadlightMaterialName(mn);
        const isGlass = isWindshieldGlassName(mn, meshName);
        if ((isBrake || isHead || isGlass) && (m.isMeshStandardMaterial || m.isMeshPhysicalMaterial)) {
          if (!clonedMap.has(m)) {
            const copy = m.clone();
            clonedMap.set(m, copy);
            if (isBrake) brakeMaterials.push(copy);
            if (isHead) headMaterials.push(copy);
          }
          if (isGlass) {
            windshieldMeshes.push({ mesh: obj, origVisible: obj.visible });
          }
          return clonedMap.get(m);
        }
        return m;
      };
      if (Array.isArray(obj.material)) {
        obj.material = obj.material.map(handleMat);
      } else {
        obj.material = handleMat(obj.material);
      }
    });
  }

  // Soft wet-asphalt contact shadow directly underneath tires
  const contactPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(dimensions.width * 1.18, dimensions.length * 1.10),
    new THREE.MeshBasicMaterial({
      map: getContactShadowTexture(),
      transparent: true,
      depthWrite: false,
      opacity: 0.94,
    })
  );
  contactPlane.rotation.x = -Math.PI / 2;
  contactPlane.position.y = 0.016;
  root.add(contactPlane);

  // Sculpted 2-part low-poly shadow caster (lower chassis + cabin profile)
  const invisibleShadowMat = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
  const lowerHull = new THREE.Mesh(
    new THREE.BoxGeometry(dimensions.width * 0.84, dimensions.height * 0.42, dimensions.length * 0.88),
    invisibleShadowMat
  );
  lowerHull.position.y = dimensions.height * 0.34;
  lowerHull.castShadow = true;
  const cabinHull = new THREE.Mesh(
    new THREE.BoxGeometry(dimensions.width * 0.64, dimensions.height * 0.38, dimensions.length * 0.42),
    invisibleShadowMat
  );
  cabinHull.position.set(0, dimensions.height * 0.72, -dimensions.length * 0.05);
  cabinHull.castShadow = true;
  root.add(lowerHull, cabinHull);

  // =========================================================================
  // PHOTOREALISTIC XENON HEADLIGHTS (Fresnel Soft Shafts + Optical Lens Flares!)
  // Zero flat triangle planes, zero sharp rectangular cutoffs!
  // =========================================================================
  const fresnelBeamMat = createFresnelBeamMaterial(isParked ? 0.14 : 0.20);
  const coneGeo = new THREE.ConeGeometry(1.45, 9.2, 24, 1, true);
  coneGeo.translate(0, -4.6, 0);
  coneGeo.rotateX(-Math.PI / 2);

  const flareMat = new THREE.SpriteMaterial({
    map: getHeadlightFlareTexture(),
    color: new THREE.Color('#eef7ff'),
    transparent: true,
    opacity: isParked ? 0.58 : 0.78,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const volumetricCones = [];
  const headFlares = [];
  spec.headlightMounts.forEach(([hx, hy, hz]) => {
    const cone = new THREE.Mesh(coneGeo, fresnelBeamMat);
    cone.position.set(hx, hy, hz);
    cone.rotation.x = 0.04;
    bodyPivot.add(cone);
    volumetricCones.push(cone);

    const flare = new THREE.Sprite(flareMat);
    flare.position.set(hx, hy, hz + 0.14);
    flare.scale.set(1.55, 0.92, 1);
    bodyPivot.add(flare);
    headFlares.push(flare);
  });

  // Dual exhaust backfire flame cones
  const flames = [];
  const flameOuterGeo = new THREE.ConeGeometry(0.14, 0.92, 7);
  flameOuterGeo.rotateX(-Math.PI / 2);
  const flameCoreGeo = new THREE.ConeGeometry(0.072, 0.58, 6);
  flameCoreGeo.rotateX(-Math.PI / 2);

  const flameOuterMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#ff7b1c').multiplyScalar(3.0),
    toneMapped: false,
    transparent: true,
    opacity: 0.94,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const flameCoreMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#70d4ff').multiplyScalar(3.4),
    toneMapped: false,
    transparent: true,
    opacity: 0.96,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  spec.exhaustOffsets.forEach(([ex, ey, ez]) => {
    const fg = new THREE.Group();
    const outer = new THREE.Mesh(flameOuterGeo, flameOuterMat);
    outer.position.z = -0.42;
    const core = new THREE.Mesh(flameCoreGeo, flameCoreMat);
    core.position.z = -0.28;
    fg.add(outer, core);
    fg.position.set(ex, ey, ez);
    fg.visible = false;
    bodyPivot.add(fg);
    flames.push(fg);
  });

  // Subtle glowing parking bay frame (hidden while driving)
  let padRingGroup = null;
  let padRingMat = null;
  if (isParked) {
    const padW = dimensions.width + 0.62;
    const padL = dimensions.length + 0.72;
    const edgeGeo = new THREE.PlaneGeometry(padW, 0.09);
    const sideGeo = new THREE.PlaneGeometry(0.09, padL);
    padRingMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(spec.accentColor).multiplyScalar(1.35),
      toneMapped: false,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    padRingGroup = new THREE.Group();
    const frontLine = new THREE.Mesh(edgeGeo, padRingMat);
    frontLine.rotation.x = -Math.PI / 2;
    frontLine.position.set(0, 0.019, padL / 2);
    const backLine = frontLine.clone();
    backLine.position.z = -padL / 2;
    const leftLine = new THREE.Mesh(sideGeo, padRingMat);
    leftLine.rotation.x = -Math.PI / 2;
    leftLine.position.set(-padW / 2, 0.019, 0);
    const rightLine = leftLine.clone();
    rightLine.position.x = padW / 2;
    padRingGroup.add(frontLine, backLine, leftLine, rightLine);
    root.add(padRingGroup);
  }

  return {
    id: spec.id,
    spec,
    root,
    bodyPivot,
    driverSeatMount,
    fpCameraMount,
    brakeMaterials,
    headMaterials,
    windshieldMeshes,
    staticWheelMeshes,
    volumetricCones,
    fresnelBeamMat,
    flareMat,
    headFlares,
    flames,
    padRingGroup,
    padRingMat,
    dimensions,
    isParked,
    showcaseIndex,
    revTimer: 0,
    revDuration: spec.id === 'aventador' ? 4.5 : 4.3,
    shiftFlameTimer: 0,
  };
}

/**
 * Configures a car cleanly for First-Person mode:
 * - Clears interior windshield glass so outward road view is crystal sharp
 * - Hides the car's static non-rotating GLB steering wheel mesh so our bolted animated wheel sits cleanly in its exact spot!
 */
export function setFirstPersonCarInterior(instance, isFirstPerson) {
  if (!instance) return;
  if (instance.windshieldMeshes) {
    instance.windshieldMeshes.forEach((entry) => {
      entry.mesh.visible = isFirstPerson ? false : entry.origVisible;
    });
  }
  if (instance.staticWheelMeshes) {
    instance.staticWheelMeshes.forEach((entry) => {
      entry.mesh.visible = isFirstPerson ? false : entry.origVisible;
    });
  }
}

/**
 * Shared real-time 3-SpotLight Xenon projector + Crimson Brake Spill automotive rig
 * dynamically synced to whichever supercar the player is driving.
 * Produces creamy, realistic organic road lighting with ZERO flat polygon cutoffs!
 */
export function createActiveCarLightRig(scene) {
  const rig = new THREE.Group();
  rig.visible = false;
  scene.add(rig);

  // Dual long-range Xenon projector headlights (ultra-soft penumbra = 0.90!)
  const leftSpot = new THREE.SpotLight('#eef6ff', 0, 88, 0.56, 0.90, 1.5);
  const leftTarget = new THREE.Object3D();
  rig.add(leftSpot, leftTarget);
  leftSpot.target = leftTarget;

  const rightSpot = new THREE.SpotLight('#eef6ff', 0, 88, 0.56, 0.90, 1.5);
  const rightTarget = new THREE.Object3D();
  rig.add(rightSpot, rightTarget);
  rightSpot.target = rightTarget;

  // Wide seamless near-road low-apron fill light (connects left & right beams cleanly on asphalt!)
  const apronFill = new THREE.SpotLight('#dcecff', 0, 32, 0.95, 1.0, 1.6);
  const apronTarget = new THREE.Object3D();
  rig.add(apronFill, apronTarget);
  apronFill.target = apronTarget;

  // Real crimson rear brake/taillight spill onto wet asphalt
  const brakeGlow = new THREE.PointLight('#ff2018', 0, 15, 1.6);
  rig.add(brakeGlow);

  // Soft overhead rim fill (disabled in First-Person)
  const hoodKeyGlow = new THREE.PointLight('#dbe8ff', 0, 11, 1.8);
  rig.add(hoodKeyGlow);

  function syncToCar(car, mood, highBeams, isFirstPerson = false) {
    if (!car) {
      rig.visible = false;
      leftSpot.intensity = 0;
      rightSpot.intensity = 0;
      apronFill.intensity = 0;
      brakeGlow.intensity = 0;
      hoodKeyGlow.intensity = 0;
      return;
    }

    rig.visible = true;
    const isNight = mood === 'night';
    const mounts = car.instance.spec.headlightMounts;
    const len = car.instance.dimensions.length;

    rig.position.copy(car.pos);
    rig.rotation.y = car.rotY + car.driftSlip * 0.36;

    const beamIntensity = highBeams ? (isNight ? 135 : 75) : isNight ? 78 : 42;
    const beamDist = highBeams ? 112 : 76;
    const beamAngle = highBeams ? 0.64 : 0.54;

    leftSpot.position.set(mounts[0][0], mounts[0][1] + 0.08, mounts[0][2]);
    leftTarget.position.set(mounts[0][0] * 1.15, -0.45, mounts[0][2] + (highBeams ? 36 : 24));
    leftSpot.intensity = beamIntensity;
    leftSpot.distance = beamDist;
    leftSpot.angle = beamAngle;

    rightSpot.position.set(mounts[1][0], mounts[1][1] + 0.08, mounts[1][2]);
    rightTarget.position.set(mounts[1][0] * 1.15, -0.45, mounts[1][2] + (highBeams ? 36 : 24));
    rightSpot.intensity = beamIntensity;
    rightSpot.distance = beamDist;
    rightSpot.angle = beamAngle;

    apronFill.position.set(0, mounts[0][1] + 0.12, mounts[0][2] - 0.15);
    apronTarget.position.set(0, -1.2, mounts[0][2] + 9.5);
    apronFill.intensity = highBeams ? (isNight ? 58 : 34) : isNight ? 36 : 20;

    brakeGlow.position.set(0, 0.78, -len * 0.5 - 0.55);
    brakeGlow.intensity = car.braking ? (isNight ? 26 : 14) : isNight ? 7.0 : 2.6;

    hoodKeyGlow.position.set(0, 3.2, 0.8);
    hoodKeyGlow.intensity = isFirstPerson ? 0 : isNight ? 1.8 : 1.1;

    // Smooth Fresnel volumetric shaft & lens flare intensity scaling
    if (car.instance.fresnelBeamMat) {
      car.instance.fresnelBeamMat.uniforms.uOpacity.value = isFirstPerson
        ? 0.06
        : highBeams
          ? isNight
            ? 0.28
            : 0.15
          : isNight
            ? 0.17
            : 0.09;
    }
    if (car.instance.volumetricCones) {
      const lenScale = highBeams ? 1.35 : 1.0;
      car.instance.volumetricCones.forEach((c) => {
        c.scale.set(highBeams ? 1.18 : 1.0, highBeams ? 1.18 : 1.0, lenScale);
      });
    }
    if (car.instance.flareMat) {
      car.instance.flareMat.opacity = isFirstPerson ? 0.0 : highBeams ? (isNight ? 0.95 : 0.72) : isNight ? 0.78 : 0.52;
    }
  }

  return { group: rig, syncToCar };
}

export async function loadSportsCarTemplates(onProgress = null, maxAnisotropy = 8) {
  const loader = new GLTFLoader();
  let loadedCount = 0;
  const total = SPORTS_CAR_CATALOG.length;

  const results = await Promise.allSettled(
    SPORTS_CAR_CATALOG.map(
      (spec) =>
        new Promise((resolve, reject) => {
          loader.load(
            spec.url,
            (gltf) => {
              loadedCount += 1;
              if (typeof onProgress === 'function') {
                onProgress(loadedCount, total, spec.name);
              }
              resolve(normalizeCarTemplate(gltf.scene, spec, maxAnisotropy));
            },
            undefined,
            (err) => reject(new Error(`Failed to load ${spec.name}: ${err?.message || err}`))
          );
        })
    )
  );

  const templates = {};
  results.forEach((res, idx) => {
    const spec = SPORTS_CAR_CATALOG[idx];
    if (res.status === 'fulfilled') {
      templates[spec.id] = res.value;
    } else {
      console.warn(res.reason);
    }
  });
  return templates;
}
