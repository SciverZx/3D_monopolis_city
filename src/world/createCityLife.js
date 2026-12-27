import * as THREE from 'three';
import {
  createMinecraftCharacter,
  createProceduralCitizenSkin,
} from '../characters/createMinecraftCharacter.js';
import { BLOCK_STEP } from './createMetropolisCity.js';
import { instantiateSportsCar, SPORTS_CAR_MAP } from './createSportsCars.js';

function buildFallbackVoxelCar(bodyColor) {
  const car = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.3, metalness: 0.5 });
  const glassMat = new THREE.MeshStandardMaterial({ color: '#1f2b3a', roughness: 0.14, metalness: 0.72 });
  const wheelMat = new THREE.MeshStandardMaterial({ color: '#16181d', roughness: 0.88 });

  const lowerBody = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.88, 6.2), bodyMat);
  lowerBody.position.y = 0.72;
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.72, 2.8), glassMat);
  cabin.position.set(0, 1.44, -0.2);
  [[-1.25, 1.9], [1.25, 1.9], [-1.25, -1.9], [1.25, -1.9]].forEach(([wx, wz]) => {
    const w = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.82, 0.82), wheelMat);
    w.position.set(wx, 0.41, wz);
    car.add(w);
  });
  car.add(lowerBody, cabin);
  const bodyPivot = new THREE.Group();
  bodyPivot.add(car);
  const driverSeatMount = new THREE.Group();
  driverSeatMount.position.set(0.55, 0.35, -0.15);
  bodyPivot.add(driverSeatMount);
  const root = new THREE.Group();
  root.add(bodyPivot);
  return {
    root,
    bodyPivot,
    driverSeatMount,
    brakeMaterials: [],
    flames: [],
    beamMat: null,
    padRingGroup: null,
    padRingMat: null,
    dimensions: { width: 2.9, height: 1.8, length: 6.3 },
    revTimer: 0,
    revDuration: 4.3,
    shiftFlameTimer: 0,
  };
}

export function createVoxelCoffeeCup() {
  const cup = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.2, 0.14),
    new THREE.MeshStandardMaterial({ color: '#e6dfd4', roughness: 0.7 })
  );
  const sleeve = new THREE.Mesh(
    new THREE.BoxGeometry(0.15, 0.08, 0.15),
    new THREE.MeshStandardMaterial({ color: '#8f5f3c', roughness: 0.85 })
  );
  const lid = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.04, 0.16),
    new THREE.MeshStandardMaterial({ color: '#2a2624', roughness: 0.6 })
  );
  lid.position.y = 0.11;
  cup.add(body, sleeve, lid);
  return cup;
}

export function createVoxelSodaCan() {
  const can = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.22, 0.12),
    new THREE.MeshStandardMaterial({ color: '#2ea8d9', roughness: 0.25, metalness: 0.55 })
  );
  const stripe = new THREE.Mesh(
    new THREE.BoxGeometry(0.126, 0.06, 0.126),
    new THREE.MeshStandardMaterial({ color: '#f2f6fa', roughness: 0.35 })
  );
  const top = new THREE.Mesh(
    new THREE.BoxGeometry(0.11, 0.03, 0.11),
    new THREE.MeshStandardMaterial({ color: '#bfc6d0', roughness: 0.2, metalness: 0.8 })
  );
  top.position.y = 0.12;
  can.add(body, stripe, top);
  return can;
}

function tagInteractable(group, interactId) {
  group.traverse((obj) => {
    obj.userData.interactId = interactId;
  });
}

function tagShowcaseCar(group, showcaseId) {
  group.traverse((obj) => {
    obj.userData.carShowcaseId = showcaseId;
  });
}

function lerpAngle(current, target, alpha) {
  let diff = target - current;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  return current + diff * alpha;
}

/**
 * Populates the 2000x2000 Metropolis with:
 * - 12 voiced interactive named citizens (42 neural human MP3 voice files)
 * - 4 full-scale driveable showcase sports cars around Times Plaza (Aventador Roadster, Audi R8 V10, 2024 & 2025 KUHL GR Supras)
 * - 4 dynamic cruising sports cars gliding cleanly along the 16-unit wide Manhattan Grid Boulevards!
 */
export function createCityLife(scene, carTemplates = {}) {
  const lifeGroup = new THREE.Group();
  scene.add(lifeGroup);

  const npcDefs = [
    {
      id: 'mina',
      name: 'Mina',
      role: 'Block Cafe Barista',
      behavior: 'chatterA',
      pos: new THREE.Vector3(-12.0, 0, -13.0),
      rotY: 0.85,
      hasCup: true,
      palette: { skin: '#e8bc9d', hair: '#4a3224', hairHi: '#6b4a36', eye: '#2e4036', jacket: '#3d342f', jacketTrim: '#9e744e', shirt: '#ede8df', pants: '#242730' },
      lines: [
        'Welcome to Block Cafe! Step up to the espresso counter right beside me and press E for a hot cup.',
        'You and your partner really own the center plaza. Half my regulars thought it was a photo shoot.',
        'Switch the city to Night if you want to see the wet plaza tiles light up like mirrors.'
      ],
    },
    {
      id: 'devon',
      name: 'Devon',
      role: 'Street Photographer',
      behavior: 'chatterB',
      pos: new THREE.Vector3(-11.2, 0, -13.8),
      rotY: -2.25,
      palette: { skin: '#dfad8c', hair: '#231f28', hairHi: '#3d3647', eye: '#352b4a', jacket: '#37616b', jacketTrim: '#528794', shirt: '#e0e2e6', pants: '#232730' },
      lines: [
        'That rain left the whole boulevard glossy. Best reflections in District 02.',
        'Head down to Fountain Park on the southwest block. Someone left a boombox playing chill beats there!',
        'You can sit on any empty wooden bench across the city to take in the skyline.'
      ],
    },
    {
      id: 'toby',
      name: 'Toby',
      role: 'Plaza Regular',
      behavior: 'sitter',
      pos: new THREE.Vector3(5.35, 0, -1.6),
      rotY: -Math.PI / 2,
      palette: { skin: '#e6b898', hair: '#2a201a', hairHi: '#4a382e', eye: '#2a3342', jacket: '#a68238', jacketTrim: '#c7a052', shirt: '#e8e4dc', pants: '#2b3240' },
      lines: [
        'Best bench in Central Plaza. Feel free to take the empty bench across from me anytime!',
        'Try hitting the crosswalk signal button by the street corners to flip the traffic lights.',
        'I love listening to the evening cars hum down North and South Avenue.'
      ],
    },
    {
      id: 'sora',
      name: 'Sora',
      role: 'West Walk Commuter',
      behavior: 'walker',
      waypoints: [
        new THREE.Vector3(-11.2, 0, -9.5),
        new THREE.Vector3(-11.2, 0, 10.5),
        new THREE.Vector3(-11.2, 0, -9.5),
      ],
      speed: 1.35,
      progress: 0.2,
      phaseOffset: 0.0,
      palette: { skin: '#e6ba9a', hair: '#2c221c', hairHi: '#45362c', eye: '#243548', jacket: '#4d6b57', jacketTrim: '#72947d', shirt: '#e2dfd8', pants: '#272c36' },
      lines: [
        'Heading down to Voxel Books and Fountain Park before dusk turns to midnight!',
        'Hold Shift to sprint across the boulevards. The district goes way further out now.',
        'Grass in the park feels way softer underfoot than the plaza stone tiles.'
      ],
    },
    {
      id: 'marcus',
      name: 'Marcus',
      role: 'Night-Shift Engineer',
      behavior: 'walker',
      waypoints: [
        new THREE.Vector3(11.4, 0, 11.0),
        new THREE.Vector3(11.4, 0, -11.0),
        new THREE.Vector3(11.4, 0, 11.0),
      ],
      speed: 1.4,
      progress: 0.35,
      phaseOffset: 1.9,
      palette: { skin: '#c48f6e', hair: '#18181c', hairHi: '#2f3038', eye: '#1e242e', jacket: '#314461', jacketTrim: '#4c678f', shirt: '#d8dde6', pants: '#21242b' },
      lines: [
        'Just wired up the retro arcade cabinet outside Metro 02 Tower. Give it a play!',
        'The invisible district barrier sits way out past the outer avenues, keeping the megacity skyline intact.',
        'Good jacket weather out here tonight.'
      ],
    },
    {
      id: 'hana',
      name: 'Hana',
      role: 'Plaza Stroller',
      behavior: 'walker',
      waypoints: [
        new THREE.Vector3(-4.2, 0, -4.4),
        new THREE.Vector3(4.0, 0, -4.4),
        new THREE.Vector3(4.0, 0, 4.4),
        new THREE.Vector3(-4.2, 0, 4.4),
        new THREE.Vector3(-4.2, 0, -4.4),
      ],
      speed: 1.15,
      progress: 0.12,
      phaseOffset: 3.1,
      palette: { skin: '#eac2a4', hair: '#3b2820', hairHi: '#5c4034', eye: '#23362e', jacket: '#8c3b3b', jacketTrim: '#b55656', shirt: '#d9d8d4', pants: '#252830' },
      lines: [
        'Doing my evening lap around Central Plaza. Every block has something cool to interact with!',
        'Grab a cold soda from 24H Mart or hot coffee at Block Cafe so you can walk around holding a drink.',
        'Click your partner or use the top bar anytime to switch between Cobalt and Violet.'
      ],
    },
    {
      id: 'leo',
      name: 'Leo',
      role: 'South Avenue Walker',
      behavior: 'walker',
      waypoints: [
        new THREE.Vector3(-10.5, 0, 11.4),
        new THREE.Vector3(10.5, 0, 11.4),
        new THREE.Vector3(-10.5, 0, 11.4),
      ],
      speed: 1.32,
      progress: 0.58,
      phaseOffset: 4.5,
      palette: { skin: '#d8a684', hair: '#1d1c22', hairHi: '#34323d', eye: '#2b241f', jacket: '#9a7a56', jacketTrim: '#b8966e', shirt: '#2b2e38', pants: '#1f232c' },
      lines: [
        'Hey! Are you two shooting a music video in the plaza or just exploring the city?',
        'South Gate Promenade opens right onto the outer ring boulevard if you keep walking south.',
        '24H Mart on the southeast corner has the coldest voxel soda in town.'
      ],
    },
    {
      id: 'kira',
      name: 'Kira',
      role: 'Fountain Park Browser',
      behavior: 'idle',
      pos: new THREE.Vector3(-19.2, 0, 12.6),
      rotY: 0.35,
      palette: { skin: '#e8c2a6', hair: '#282538', hairHi: '#484366', eye: '#3d335c', jacket: '#57466b', jacketTrim: '#7e6999', shirt: '#ebe7e0', pants: '#23242c' },
      lines: [
        'Voxel Books always keeps its warm lanterns glowing well past dusk.',
        'Right behind this shop is Fountain Park. Toss a coin in the fountain for good luck!',
        'It feels peaceful standing on this corner while the skyline stretches to the horizon.'
      ],
    },
    {
      id: 'arlo',
      name: 'Arlo',
      role: '24H Mart Visitor',
      behavior: 'idle',
      pos: new THREE.Vector3(14.5, 0, 12.6),
      rotY: -0.45,
      palette: { skin: '#d49d7a', hair: '#241e18', hairHi: '#3d3228', eye: '#212c38', jacket: '#395e52', jacketTrim: '#578c7b', shirt: '#e6e3dc', pants: '#22262e' },
      lines: [
        'Go ahead and use the blue vending machine right next to me! Press E for a chilled soda.',
        'East Courtyard Garden is just north of here if you want a quiet bench under the trees.',
        'Nice outfit by the way. Matches the evening lights out here.'
      ],
    },
    {
      id: 'kai',
      name: 'Kai',
      role: 'Fountain Park Beatmaker',
      behavior: 'idle',
      pos: new THREE.Vector3(-13.4, 0, 13.6),
      rotY: 0.72,
      palette: { skin: '#dca886', hair: '#1c202a', hairHi: '#343c4f', eye: '#2c425c', jacket: '#7d4b3a', jacketTrim: '#b0715b', shirt: '#e8e4da', pants: '#242730' },
      lines: [
        'Brought my boombox out to Fountain Park! Press E on the speaker to toggle the lo-fi beat.',
        'Notice how the music fades gently as you walk away down the street.',
        'Grab a bench by the water and chill for a minute.'
      ],
    },
    {
      id: 'nina',
      name: 'Nina',
      role: 'Arcade Challenger',
      behavior: 'idle',
      pos: new THREE.Vector3(14.0, 0, -13.0),
      rotY: -0.65,
      palette: { skin: '#e8c0a2', hair: '#382236', hairHi: '#5e3b5b', eye: '#422c4a', jacket: '#404f78', jacketTrim: '#667db8', shirt: '#f0ece6', pants: '#20242e' },
      lines: [
        'Trying to beat the high score on the Metro 02 street arcade cabinet!',
        'Step up to the arcade machine and press E if you want to hear the retro 8-bit synth.',
        'North Gallery is just west of here if you are exploring the whole block.'
      ],
    },
    {
      id: 'owen',
      name: 'Owen',
      role: 'Midtown Avenue Stroller',
      behavior: 'walker',
      waypoints: [
        new THREE.Vector3(38.0, 0, -16.0),
        new THREE.Vector3(38.0, 0, 16.0),
        new THREE.Vector3(38.0, 0, -16.0),
      ],
      speed: 1.24,
      progress: 0.25,
      phaseOffset: 2.4,
      palette: { skin: '#cf9b7c', hair: '#26221e', hairHi: '#423b34', eye: '#26303b', jacket: '#575c46', jacketTrim: '#7e8566', shirt: '#e2dfd7', pants: '#24272e' },
      lines: [
        'East Courtyard Garden is my favorite hidden spot in Block District 02.',
        'Walk all the way out to the outer avenue if you want to see how huge the skyline really is.',
        'Nice evening for a walk around town!'
      ],
    },
  ];

  const npcs = npcDefs.map((def) => {
    const asset = createProceduralCitizenSkin(def.palette);
    const rig = createMinecraftCharacter(asset, {
      extrudeOverlay: true,
      bumpScale: 0.012,
      envMapIntensity: 0.78,
    });
    tagInteractable(rig.root, def.id);

    if (def.pos) rig.root.position.copy(def.pos);
    if (typeof def.rotY === 'number') rig.root.rotation.y = def.rotY;
    if (def.hasCup) {
      const cup = createVoxelCoffeeCup();
      cup.position.set(0, -0.36, 0.14);
      rig.rightElbow.add(cup);
    }
    if (def.behavior === 'sitter') {
      rig.pelvis.position.y = 0.56;
      rig.leftLeg.rotation.x = -1.42;
      rig.leftKnee.rotation.x = 1.38;
      rig.rightLeg.rotation.x = -1.36;
      rig.rightKnee.rotation.x = 1.28;
      rig.leftArm.rotation.set(-0.35, 0, -0.18);
      rig.leftElbow.rotation.x = -0.55;
      rig.rightArm.rotation.set(-0.28, 0, 0.18);
      rig.rightElbow.rotation.x = -0.48;
    }

    lifeGroup.add(rig.root);

    return {
      ...def,
      rig,
      baseRotY: def.rotY || 0,
      lineIndex: 0,
    };
  });

  const spawnCarInstance = (carId, options = {}) => {
    const tpl = carTemplates[carId];
    if (tpl) {
      return instantiateSportsCar(tpl, options);
    }
    const spec = SPORTS_CAR_MAP[carId];
    return buildFallbackVoxelCar(spec?.accentColor || '#3b5169');
  };

  // =========================================================================
  // 1. TIMES PLAZA DRIVEABLE SUPERCAR SHOWCASE (Full-scale 6.4 - 6.9m cars!)
  //    Press E to Drive across the 2000x2000 city, or R / Click to Rev!
  // =========================================================================
  const parkedSlots = [
    {
      id: 'showcase-aventador',
      carId: 'aventador',
      pos: new THREE.Vector3(-5.4, 0, -17.4),
      rotY: 0.24,
    },
    {
      id: 'showcase-supra2024',
      carId: 'supra-2024',
      pos: new THREE.Vector3(5.4, 0, -17.4),
      rotY: -0.24,
    },
    {
      id: 'showcase-audir8',
      carId: 'audi-r8',
      pos: new THREE.Vector3(-5.4, 0, 17.4),
      rotY: Math.PI - 0.24,
    },
    {
      id: 'showcase-supra2025',
      carId: 'supra-2025',
      pos: new THREE.Vector3(5.4, 0, 17.4),
      rotY: Math.PI + 0.24,
    },
  ];

  const parkedCars = parkedSlots.map((slot, idx) => {
    const spec = SPORTS_CAR_MAP[slot.carId];
    const inst = spawnCarInstance(slot.carId, { isParked: true, showcaseIndex: idx });
    inst.root.position.copy(slot.pos);
    inst.root.rotation.y = slot.rotY;
    tagShowcaseCar(inst.root, slot.id);
    lifeGroup.add(inst.root);

    return {
      id: slot.id,
      carId: slot.carId,
      name: spec.name,
      shortName: spec.shortName,
      engineSpec: spec.engineSpec,
      drivingSpec: spec.driving,
      label: `Drive ${spec.shortName}`,
      pos: slot.pos.clone(),
      rotY: slot.rotY,
      spawnPos: slot.pos.clone(),
      spawnRotY: slot.rotY,
      radius: 5.4,
      instance: inst,
      isDriven: false,
      // Live vehicle dynamics state
      speed: 0,
      steerAngle: 0,
      driftSlip: 0,
      pitch: 0,
      roll: 0,
      gear: 1,
      rpmNorm: 0.14,
      braking: false,
    };
  });

  // =========================================================================
  // 2. LIVE CRUISING AI SPORTS CARS ON 16-UNIT WIDE MANHATTAN BOULEVARDS
  //    All 4 full-size models cruising cleanly without clipping narrow curbs!
  // =========================================================================
  const cruiseDefs = [
    { carId: 'audi-r8', mode: 'gridX', offsetBlock: -0.5, laneOff: 3.8, t: -28, speed: 14.5, dir: 1 },
    { carId: 'supra-2025', mode: 'gridX', offsetBlock: 0.5, laneOff: -3.8, t: 32, speed: 14.0, dir: -1 },
    { carId: 'aventador', mode: 'gridZ', offsetBlock: -0.5, laneOff: 3.8, t: -38, speed: 15.2, dir: 1 },
    { carId: 'supra-2024', mode: 'gridZ', offsetBlock: 0.5, laneOff: -3.8, t: 42, speed: 13.8, dir: -1 },
  ];

  const cars = cruiseDefs.map((def) => {
    const inst = spawnCarInstance(def.carId, { isParked: false });
    lifeGroup.add(inst.root);
    return {
      ...def,
      instance: inst,
      mesh: inst.root,
      vx: 0,
      vz: 0,
    };
  });

  function triggerCarRev(slotId) {
    const target = parkedCars.find((p) => p.id === slotId);
    if (!target) return null;
    target.instance.revTimer = target.instance.revDuration;
    return target;
  }

  function triggerShiftFlame(slotId, duration = 0.18) {
    const target = parkedCars.find((p) => p.id === slotId);
    if (!target) return;
    target.instance.shiftFlameTimer = Math.max(target.instance.shiftFlameTimer || 0, duration);
  }

  function setDrivenSlot(slotId) {
    parkedCars.forEach((p) => {
      const driven = p.id === slotId;
      p.isDriven = driven;
      if (p.instance.padRingGroup) {
        p.instance.padRingGroup.visible = !driven && p.pos.distanceTo(p.spawnPos) < 2.2;
      }
    });
  }

  function clearCenterPlazaCars() {
    parkedCars.forEach((p) => {
      if (!p.isDriven && Math.hypot(p.pos.x, p.pos.z) < 10.5) {
        p.pos.copy(p.spawnPos);
        p.rotY = p.spawnRotY;
        p.speed = 0;
        p.instance.root.position.copy(p.pos);
        p.instance.root.rotation.y = p.rotY;
        if (p.instance.padRingGroup) p.instance.padRingGroup.visible = true;
      }
    });
  }

  /**
   * Dynamic OBB-style collision check against the live positions of the 4 driveable sports cars
   * (automatically skips whichever car the player is currently driving -> zero ghost boxes!).
   */
  function resolveCarObstacles(x, z, radius, excludeSlotId = null) {
    let rx = x;
    let rz = z;
    let hit = false;

    for (let i = 0; i < parkedCars.length; i++) {
      const p = parkedCars[i];
      if (p.id === excludeSlotId) continue;

      const dx = rx - p.pos.x;
      const dz = rz - p.pos.z;
      const cosR = Math.cos(-p.rotY);
      const sinR = Math.sin(-p.rotY);
      // Transform point into car's local frame (nose along +Z)
      const lx = dx * cosR + dz * sinR;
      const lz = -dx * sinR + dz * cosR;

      const halfW = p.instance.dimensions.width * 0.48 + radius;
      const halfL = p.instance.dimensions.length * 0.48 + radius;

      if (Math.abs(lx) < halfW && Math.abs(lz) < halfL) {
        hit = true;
        const penX = halfW - Math.abs(lx);
        const penZ = halfL - Math.abs(lz);
        let nlx = lx;
        let nlz = lz;
        if (penX < penZ) {
          nlx = lx >= 0 ? halfW : -halfW;
        } else {
          nlz = lz >= 0 ? halfL : -halfL;
        }
        // Transform pushed point back into world space
        const cosW = Math.cos(p.rotY);
        const sinW = Math.sin(p.rotY);
        rx = p.pos.x + nlx * cosW + nlz * sinW;
        rz = p.pos.z - nlx * sinW + nlz * cosW;
      }
    }

    return { x: rx, z: rz, hit };
  }

  function setMood(mood) {
    const isNight = mood === 'night';
    parkedCars.forEach((p) => {
      if (p.instance.fresnelBeamMat) p.instance.fresnelBeamMat.uniforms.uOpacity.value = isNight ? 0.18 : 0.08;
      if (p.instance.flareMat) p.instance.flareMat.opacity = isNight ? 0.76 : 0.48;
      if (p.instance.padRingMat) p.instance.padRingMat.opacity = isNight ? 0.68 : 0.36;
      if (p.instance.headMaterials) {
        p.instance.headMaterials.forEach((m) => {
          m.emissiveIntensity = isNight ? 4.2 : 2.6;
        });
      }
    });
    cars.forEach((c) => {
      if (c.instance.fresnelBeamMat) c.instance.fresnelBeamMat.uniforms.uOpacity.value = isNight ? 0.22 : 0.11;
      if (c.instance.flareMat) c.instance.flareMat.opacity = isNight ? 0.85 : 0.56;
    });
  }

  function updateWalker(npc, dt, time, motionEnabled, isTalking, playerPos) {
    const pts = npc.waypoints;
    const segCount = pts.length - 1;
    const totalDist = pts.reduce((acc, p, idx) => (idx === 0 ? 0 : acc + p.distanceTo(pts[idx - 1])), 0);

    if (isTalking && playerPos) {
      const lookYaw = Math.atan2(playerPos.x - npc.rig.root.position.x, playerPos.z - npc.rig.root.position.z);
      npc.rig.root.rotation.y = lerpAngle(npc.rig.root.rotation.y, lookYaw, Math.min(1, dt * 8));
      npc.rig.pelvis.position.y = THREE.MathUtils.lerp(npc.rig.pelvis.position.y, 0.75, dt * 8);
      npc.rig.leftLeg.rotation.x = THREE.MathUtils.lerp(npc.rig.leftLeg.rotation.x, 0, dt * 8);
      npc.rig.rightLeg.rotation.x = THREE.MathUtils.lerp(npc.rig.rightLeg.rotation.x, 0, dt * 8);
      const gesture = Math.sin(time * 4.2) * 0.22;
      npc.rig.rightArm.rotation.set(-0.42 + gesture, 0.16, 0.18);
      npc.rig.rightElbow.rotation.x = -0.68 - Math.abs(gesture) * 0.4;
      npc.rig.leftArm.rotation.set(-0.18 - gesture * 0.5, -0.1, -0.12);
      npc.rig.leftElbow.rotation.x = -0.35;
      npc.rig.head.rotation.set(0.04 + Math.sin(time * 3.8) * 0.07, 0, 0);
      return;
    }

    // Keep pedestrians from walking straight through any active driven sports car
    const activeDriven = parkedCars.find((p) => p.isDriven);
    if (activeDriven) {
      const dxC = npc.rig.root.position.x - activeDriven.pos.x;
      const dzC = npc.rig.root.position.z - activeDriven.pos.z;
      const dC = Math.hypot(dxC, dzC);
      if (dC < 4.8) {
        const pushX = dC > 0.05 ? dxC / dC : 1;
        const pushZ = dC > 0.05 ? dzC / dC : 0;
        npc.rig.root.position.x += pushX * dt * 6.5;
        npc.rig.root.position.z += pushZ * dt * 6.5;
        npc.rig.root.rotation.y = lerpAngle(
          npc.rig.root.rotation.y,
          Math.atan2(-dxC, -dzC),
          Math.min(1, dt * 8)
        );
        return;
      }
    }

    if (motionEnabled) {
      npc.progress = (npc.progress + (dt * npc.speed) / Math.max(0.1, totalDist)) % 1;
    }

    let distTarget = npc.progress * totalDist;
    let pA = pts[0];
    let pB = pts[1];
    for (let i = 0; i < segCount; i++) {
      const segLen = pts[i].distanceTo(pts[i + 1]);
      if (distTarget <= segLen || i === segCount - 1) {
        pA = pts[i];
        pB = pts[i + 1];
        const frac = segLen > 0 ? distTarget / segLen : 0;
        npc.rig.root.position.lerpVectors(pA, pB, frac);
        break;
      }
      distTarget -= segLen;
    }

    const targetYaw = Math.atan2(pB.x - pA.x, pB.z - pA.z);
    npc.rig.root.rotation.y = lerpAngle(npc.rig.root.rotation.y, targetYaw, Math.min(1, dt * 8));

    const stride = time * npc.speed * 4.4 + npc.phaseOffset;
    const swing = motionEnabled ? Math.sin(stride) : 0.3;
    const bob = motionEnabled ? Math.abs(Math.cos(stride)) * 0.035 : 0;

    npc.rig.pelvis.position.y = 0.75 + bob;
    npc.rig.leftLeg.rotation.x = swing * 0.58;
    npc.rig.leftKnee.rotation.x = Math.max(0, -swing * 0.38);
    npc.rig.rightLeg.rotation.x = -swing * 0.58;
    npc.rig.rightKnee.rotation.x = Math.max(0, swing * 0.38);
    npc.rig.leftArm.rotation.set(-swing * 0.46, 0, -0.06);
    npc.rig.leftElbow.rotation.x = -0.18 - Math.max(0, swing * 0.25);
    npc.rig.rightArm.rotation.set(swing * 0.46, 0, 0.06);
    npc.rig.rightElbow.rotation.x = -0.18 - Math.max(0, -swing * 0.25);
    npc.rig.head.rotation.set(0.04, motionEnabled ? Math.sin(time * 0.7 + npc.phaseOffset) * 0.22 : 0, 0);
  }

  function update(dt, time, motionEnabled, activeTalkerId = null, playerPos = null) {
    const t = motionEnabled ? time : 1.2;

    npcs.forEach((npc, idx) => {
      const isTalking = activeTalkerId === npc.id;

      if (npc.behavior === 'walker') {
        updateWalker(npc, dt, time, motionEnabled, isTalking, playerPos);
        return;
      }

      if (isTalking && playerPos && npc.behavior !== 'sitter') {
        const lookYaw = Math.atan2(playerPos.x - npc.rig.root.position.x, playerPos.z - npc.rig.root.position.z);
        npc.rig.root.rotation.y = lerpAngle(npc.rig.root.rotation.y, lookYaw, Math.min(1, dt * 8));
      } else if (npc.behavior !== 'sitter') {
        npc.rig.root.rotation.y = lerpAngle(npc.rig.root.rotation.y, npc.baseRotY, Math.min(1, dt * 4));
      }

      if (npc.behavior === 'chatterA') {
        const talkWave = Math.sin(t * 2.2);
        npc.rig.head.rotation.set(0.08 + Math.sin(t * 3.1) * 0.09, Math.sin(t * 0.9) * 0.14, 0.04);
        npc.rig.rightArm.rotation.set(-0.72 + Math.sin(t * 1.6) * 0.08, 0.18, 0.15);
        npc.rig.rightElbow.rotation.x = -0.82;
        npc.rig.leftArm.rotation.set(-0.22 + Math.max(0, talkWave) * 0.34, -0.12, -0.16);
        npc.rig.leftElbow.rotation.x = -0.45 - Math.max(0, talkWave) * 0.35;
        npc.rig.torso.rotation.y = Math.sin(t * 0.8) * 0.06;
      } else if (npc.behavior === 'chatterB') {
        const talkWave = Math.sin(t * 2.2);
        const listenWave = Math.sin(t * 1.4 + 1.1);
        npc.rig.head.rotation.set(0.05 + Math.cos(t * 2.6) * 0.08, -Math.sin(t * 0.85) * 0.16, -0.04);
        npc.rig.rightArm.rotation.set(-0.48 + Math.max(0, -talkWave) * 0.42, 0.2, 0.22);
        npc.rig.rightElbow.rotation.x = -0.78 - Math.max(0, -talkWave) * 0.38;
        npc.rig.leftArm.rotation.set(-0.32 + Math.max(0, listenWave) * 0.26, -0.18, -0.18);
        npc.rig.leftElbow.rotation.x = -0.62;
        npc.rig.torso.rotation.y = -Math.sin(t * 0.9) * 0.07;
      } else if (npc.behavior === 'sitter') {
        let headYaw = Math.sin(t * 0.55) * 0.42;
        if (isTalking && playerPos) {
          const toPlayer = Math.atan2(playerPos.x - npc.rig.root.position.x, playerPos.z - npc.rig.root.position.z);
          headYaw = THREE.MathUtils.clamp(toPlayer - npc.baseRotY, -0.95, 0.95);
        }
        npc.rig.head.rotation.set(0.05 + (isTalking ? Math.sin(t * 4) * 0.07 : 0), headYaw, Math.sin(t * 0.4) * 0.05);
        npc.rig.torso.rotation.x = -0.08 + Math.sin(t * 1.2) * 0.02;
        npc.rig.rightKnee.rotation.x = 1.28 + Math.sin(t * 1.9) * 0.08;
      } else {
        const wave = Math.sin(t * 1.6 + idx);
        npc.rig.head.rotation.set(0.04 + (isTalking ? Math.sin(t * 4.2) * 0.08 : 0), isTalking ? 0 : wave * 0.28, 0);
        npc.rig.rightArm.rotation.set(isTalking ? -0.45 + Math.sin(t * 4) * 0.18 : -0.16, 0.08, 0.14);
        npc.rig.rightElbow.rotation.x = isTalking ? -0.75 : -0.35;
        npc.rig.leftArm.rotation.set(0.1, -0.05, -0.14);
        npc.rig.leftElbow.rotation.x = -0.25;
      }
    });

    // Update the 4 driveable/parked supercars (chassis pitch/roll, brake lights, idle hum, rev & shift flames!)
    parkedCars.forEach((p, idx) => {
      const inst = p.instance;
      inst.root.position.copy(p.pos);
      inst.root.rotation.y = p.rotY + (p.isDriven ? p.driftSlip * 0.36 : 0);

      // Update native taillight brightness when braking (vivid bloom flare!)
      const targetBrakeEmissive = p.isDriven && p.braking ? 8.2 : 2.9;
      for (let m = 0; m < inst.brakeMaterials.length; m++) {
        inst.brakeMaterials[m].emissiveIntensity = targetBrakeEmissive;
      }

      if (p.isDriven) {
        // Active driving suspension pitch (squat under accel, dive under brake) + corner roll
        const roadVib = motionEnabled ? Math.sin(time * 28 + idx) * Math.min(0.012, Math.abs(p.speed) * 0.0004) : 0;
        inst.bodyPivot.rotation.x = THREE.MathUtils.lerp(inst.bodyPivot.rotation.x, p.pitch, Math.min(1, dt * 9));
        inst.bodyPivot.rotation.z = THREE.MathUtils.lerp(inst.bodyPivot.rotation.z, p.roll, Math.min(1, dt * 9));
        inst.bodyPivot.position.y = Math.abs(roadVib);

        // Gear shift / high-RPM exhaust flame pops while driving
        if (inst.shiftFlameTimer > 0) {
          inst.shiftFlameTimer = Math.max(0, inst.shiftFlameTimer - dt);
        }
        const flameOn = inst.shiftFlameTimer > 0;
        inst.flames.forEach((fg, fi) => {
          fg.visible = flameOn;
          if (flameOn) {
            const flicker = 0.78 + Math.abs(Math.sin(time * 105 + fi * 2.1)) * 0.65;
            fg.scale.set(0.95 + flicker * 0.2, 0.95 + flicker * 0.2, 0.85 + flicker * 0.55);
          }
        });
      } else if (inst.revTimer > 0) {
        inst.revTimer = Math.max(0, inst.revTimer - dt);
        const revElapsed = inst.revDuration - inst.revTimer;
        const spec = SPORTS_CAR_MAP[p.carId];

        const blip1 = Math.exp(-Math.pow((revElapsed - 0.56) / 0.18, 2));
        const blip2 = Math.exp(-Math.pow((revElapsed - 1.95) / 0.34, 2));
        const throttleEnv = Math.min(1, blip1 * 0.85 + blip2 * 1.1);
        const jitter = motionEnabled ? Math.sin(time * 58 + idx) * 0.005 * throttleEnv : 0;
        inst.bodyPivot.rotation.x = THREE.MathUtils.lerp(inst.bodyPivot.rotation.x, 0, Math.min(1, dt * 8));
        inst.bodyPivot.rotation.z = throttleEnv * 0.022 + jitter;
        inst.bodyPivot.position.y = motionEnabled ? Math.abs(Math.sin(time * 42 + idx)) * 0.009 * throttleEnv : 0;

        const timings = spec?.flameTimings || [];
        const flameOn = timings.some(([t0, t1]) => revElapsed >= t0 && revElapsed <= t1);
        inst.flames.forEach((fg, fi) => {
          fg.visible = flameOn;
          if (flameOn) {
            const flicker = 0.72 + Math.abs(Math.sin(time * 95 + fi * 2.1)) * 0.65;
            fg.scale.set(0.9 + flicker * 0.2, 0.9 + flicker * 0.2, 0.8 + flicker * 0.55);
          }
        });
      } else {
        inst.bodyPivot.rotation.x = THREE.MathUtils.lerp(inst.bodyPivot.rotation.x, p.pitch || 0, Math.min(1, dt * 8));
        inst.bodyPivot.rotation.z = THREE.MathUtils.lerp(inst.bodyPivot.rotation.z, p.roll || 0, Math.min(1, dt * 8));
        inst.bodyPivot.position.y = motionEnabled ? Math.sin(time * 24 + idx * 1.7) * 0.0024 : 0;
        if (inst.shiftFlameTimer > 0) {
          inst.shiftFlameTimer = Math.max(0, inst.shiftFlameTimer - dt);
        }
        const flameOn = inst.shiftFlameTimer > 0;
        inst.flames.forEach((fg, fi) => {
          fg.visible = flameOn;
          if (flameOn) {
            const flicker = 0.78 + Math.abs(Math.sin(time * 105 + fi * 2.1)) * 0.65;
            fg.scale.set(0.95 + flicker * 0.2, 0.95 + flicker * 0.2, 0.85 + flicker * 0.55);
          }
        });
      }
    });

    // Update dynamic 16-unit Manhattan Boulevard AI cruising sports cars
    const px = playerPos ? playerPos.x : 0;
    const pz = playerPos ? playerPos.z : 0;
    const curBx = Math.round(px / BLOCK_STEP);
    const curBz = Math.round(pz / BLOCK_STEP);

    cars.forEach((c, idx) => {
      const bounce = motionEnabled ? Math.abs(Math.sin(time * 14 + idx * 1.4)) * 0.008 : 0;
      if (c.mode === 'gridX') {
        if (motionEnabled) {
          c.t += dt * c.speed * c.dir;
          if (c.t > 130) c.t = -130;
          if (c.t < -130) c.t = 130;
        }
        const aveZ = (curBz + c.offsetBlock) * BLOCK_STEP + c.laneOff;
        c.mesh.position.set(curBx * BLOCK_STEP + c.t, bounce, aveZ);
        c.mesh.rotation.y = c.dir === 1 ? Math.PI / 2 : -Math.PI / 2;
        c.vx = motionEnabled ? c.speed * c.dir : 0;
        c.vz = 0;
      } else if (c.mode === 'gridZ') {
        if (motionEnabled) {
          c.t += dt * c.speed * c.dir;
          if (c.t > 130) c.t = -130;
          if (c.t < -130) c.t = 130;
        }
        const aveX = (curBx + c.offsetBlock) * BLOCK_STEP + c.laneOff;
        c.mesh.position.set(aveX, bounce, curBz * BLOCK_STEP + c.t);
        c.mesh.rotation.y = c.dir === 1 ? 0 : Math.PI;
        c.vx = 0;
        c.vz = motionEnabled ? c.speed * c.dir : 0;
      }
    });
  }

  return {
    group: lifeGroup,
    npcs,
    cars,
    parkedCars,
    triggerCarRev,
    triggerShiftFlame,
    setDrivenSlot,
    clearCenterPlazaCars,
    resolveCarObstacles,
    setMood,
    update,
  };
}
