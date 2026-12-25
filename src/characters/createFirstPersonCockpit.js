import * as THREE from 'three';

const TEX_SIZE = 64;
const UV_EPS = 0.0005;

function setFaceUV(uvAttr, faceIndex, x, y, w, h) {
  const u0 = (x + UV_EPS) / TEX_SIZE;
  const u1 = (x + w - UV_EPS) / TEX_SIZE;
  const vTop = 1 - (y + UV_EPS) / TEX_SIZE;
  const vBottom = 1 - (y + h - UV_EPS) / TEX_SIZE;
  const off = faceIndex * 4;
  uvAttr.setXY(off + 0, u0, vTop);
  uvAttr.setXY(off + 1, u1, vTop);
  uvAttr.setXY(off + 2, u0, vBottom);
  uvAttr.setXY(off + 3, u1, vBottom);
}

function makeMinecraftArmBox(w, h, d, u, v) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const uv = geo.attributes.uv;
  setFaceUV(uv, 0, u + 8, v + 4, 4, 12);
  setFaceUV(uv, 1, u, v + 4, 4, 12);
  setFaceUV(uv, 2, u + 4, v, 4, 4);
  setFaceUV(uv, 3, u + 8, v, 4, 4);
  setFaceUV(uv, 4, u + 4, v + 4, 4, 12);
  setFaceUV(uv, 5, u + 12, v + 4, 4, 12);
  uv.needsUpdate = true;
  return geo;
}

function buildSkinnedArmMesh(skinAsset, isLeft) {
  const matBase = new THREE.MeshStandardMaterial({
    map: skinAsset.map,
    bumpMap: skinAsset.bumpMap,
    bumpScale: 0.014,
    roughnessMap: skinAsset.roughnessMap,
    roughness: 0.86,
    metalness: 0.04,
    envMapIntensity: 0.42,
  });
  const matOverlay = new THREE.MeshStandardMaterial({
    map: skinAsset.map,
    transparent: true,
    alphaTest: 0.45,
    roughness: 0.82,
    metalness: 0.06,
    envMapIntensity: 0.45,
  });

  // Minecraft 64x64 UV coords: Right Arm (40,16)/(40,32), Left Arm (32,48)/(48,48)
  const baseU = isLeft ? 32 : 40;
  const baseV = isLeft ? 48 : 16;
  const ovU = isLeft ? 48 : 40;
  const ovV = isLeft ? 48 : 32;

  const armGroup = new THREE.Group();

  // Oriented along +Z (fist/hand at +Z grip, sleeve running back to driver shoulder along -Z!)
  const baseGeo = makeMinecraftArmBox(0.11, 0.56, 0.11, baseU, baseV);
  baseGeo.rotateX(-Math.PI / 2);
  const ovGeo = makeMinecraftArmBox(0.124, 0.576, 0.124, ovU, ovV);
  ovGeo.rotateX(-Math.PI / 2);

  const baseMesh = new THREE.Mesh(baseGeo, matBase);
  const ovMesh = new THREE.Mesh(ovGeo, matOverlay);
  baseMesh.position.z = -0.26;
  ovMesh.position.z = -0.26;

  armGroup.add(baseMesh, ovMesh);
  return armGroup;
}

/**
 * World-Bolted Car-Local First-Person Cockpit Rig!
 * Mounted directly inside the active car's `bodyPivot` at the car's exact measured steering column
 * (car-local frame: +Z forward toward hood, +Y up, +X driver's LEFT, -X driver's RIGHT).
 *
 * Because it is physically bolted to the car (NOT the camera!):
 * - Dragging the camera freely turns your head inside the cabin while the steering wheel,
 *   lower-left gear shifter, and Cobalt/Violet's gripping hands stay locked solidly to the car!
 * - Both hands stay anchored to the steering wheel rim as you steer A/D.
 * - On every gear shift (upshift/downshift/R/G), the LEFT hand drops down-left onto the
 *   car-bolted sport gear shifter, shifts it cleanly, and returns to the wheel!
 */
export function createFirstPersonCockpit(skinAssets) {
  const root = new THREE.Group();
  root.name = 'car_bolted_cockpit';
  root.visible = false;

  // Soft balanced cabin light mounted slightly above the steering wheel inside the car
  const cabinLight = new THREE.PointLight('#cddfff', 0.65, 2.8, 1.2);
  cabinLight.position.set(0.0, 0.34, -0.25);
  root.add(cabinLight);

  const alcantaraMat = new THREE.MeshPhysicalMaterial({
    color: '#16181f',
    roughness: 0.84,
    metalness: 0.06,
    envMapIntensity: 0.5,
  });
  const carbonMat = new THREE.MeshPhysicalMaterial({
    color: '#1d212b',
    roughness: 0.34,
    metalness: 0.42,
    clearcoat: 0.7,
    clearcoatRoughness: 0.14,
    envMapIntensity: 1.0,
  });
  const metalMat = new THREE.MeshStandardMaterial({
    color: '#aeb8c8',
    roughness: 0.25,
    metalness: 0.88,
    envMapIntensity: 1.25,
  });
  const topStripeMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#ff7a2e').multiplyScalar(1.3),
    toneMapped: false,
  });

  // =========================================================================
  // 1. CAR-BOLTED MOTORSPORT STEERING WHEEL (local origin = real steering column!)
  //    Car-local axes: +Z forward (toward dash), +X left, -X right, +Y up.
  // =========================================================================
  const wheelColumn = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.052, 0.28, 14), alcantaraMat);
  wheelColumn.rotation.x = Math.PI / 2 + 0.24;
  wheelColumn.position.set(0, -0.025, 0.12);
  root.add(wheelColumn);

  const wheelPivot = new THREE.Group();
  // Positive X tilt leans top of wheel forward (+Z) toward dash and bottom back (-Z) toward driver!
  wheelPivot.rotation.x = 0.24;
  root.add(wheelPivot);

  const rimRadius = 0.205;
  const rimMesh = new THREE.Mesh(new THREE.TorusGeometry(rimRadius, 0.024, 14, 38), alcantaraMat);
  wheelPivot.add(rimMesh);

  // 12-o'clock racing center stripe
  const stripeMesh = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.054, 0.054), topStripeMat);
  stripeMesh.position.set(0, rimRadius, 0);
  wheelPivot.add(stripeMesh);

  // Center carbon hub + emblem facing driver (-Z)
  const hubMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.072, 0.048, 18), carbonMat);
  hubMesh.rotation.x = Math.PI / 2;
  hubMesh.position.z = 0.01;
  wheelPivot.add(hubMesh);

  const emblemRing = new THREE.Mesh(new THREE.TorusGeometry(0.034, 0.0045, 8, 20), metalMat);
  emblemRing.position.z = -0.016;
  wheelPivot.add(emblemRing);

  const spokeL = new THREE.Mesh(new THREE.BoxGeometry(0.155, 0.034, 0.02), carbonMat);
  spokeL.position.set(0.098, -0.012, 0.006);
  spokeL.rotation.z = -0.12;
  const spokeR = new THREE.Mesh(new THREE.BoxGeometry(0.155, 0.034, 0.02), carbonMat);
  spokeR.position.set(-0.098, -0.012, 0.006);
  spokeR.rotation.z = 0.12;
  const spokeB = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.15, 0.02), carbonMat);
  spokeB.position.set(0, -0.112, 0.006);
  wheelPivot.add(spokeL, spokeR, spokeB);

  // Live 7-LED RPM shift light bar on the driver-facing (-Z) upper rim
  const shiftLedMats = [];
  const ledColors = ['#35e0ff', '#35e0ff', '#4eff88', '#4eff88', '#ffb830', '#ff4d2e', '#ff1f1f'];
  for (let i = 0; i < 7; i++) {
    const m = new THREE.MeshBasicMaterial({ color: '#1b202a', toneMapped: false });
    shiftLedMats.push({ mat: m, activeColor: new THREE.Color(ledColors[i]).multiplyScalar(1.6) });
    const led = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.01, 0.012), m);
    // Sweep left (+X) -> right (-X) from driver's POV!
    const ang = ((3 - i) / 3) * 0.36;
    led.position.set(Math.sin(ang) * (rimRadius - 0.015), Math.cos(ang) * (rimRadius - 0.015) - 0.01, -0.024);
    led.rotation.z = -ang;
    wheelPivot.add(led);
  }

  // =========================================================================
  // 2. CENTER-CONSOLE SPORT GEAR SHIFTER
  //    Automatically mounts to driver's LOWER-RIGHT (-X) for LHD cars, or LOWER-LEFT (+X) for RHD cars!
  // =========================================================================
  const shifterBase = new THREE.Group();
  shifterBase.position.set(-0.34, -0.22, 0.04);
  root.add(shifterBase);

  const consoleBezel = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.035, 0.18), carbonMat);
  const gateSlot = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.04, 0.11), alcantaraMat);
  shifterBase.add(consoleBezel, gateSlot);

  const shifterStickPivot = new THREE.Group();
  shifterStickPivot.position.set(0, 0.015, 0);
  shifterBase.add(shifterStickPivot);

  const stickShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.014, 0.15, 10), metalMat);
  stickShaft.position.y = 0.075;
  const shiftKnob = new THREE.Mesh(new THREE.SphereGeometry(0.031, 14, 12), carbonMat);
  shiftKnob.position.y = 0.155;
  const shiftKnobRingMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#ff7a2e').multiplyScalar(1.35),
    toneMapped: false,
  });
  const shiftKnobRing = new THREE.Mesh(new THREE.TorusGeometry(0.026, 0.005, 8, 18), shiftKnobRingMat);
  shiftKnobRing.rotation.x = Math.PI / 2;
  shiftKnobRing.position.y = 0.162;
  shifterStickPivot.add(stickShaft, shiftKnob, shiftKnobRing);

  // =========================================================================
  // 3. COBALT & VIOLET REAL SKINNED ARMS (bolted from seated shoulders -> steering rim!)
  // =========================================================================
  const heroArms = {
    cobalt: {
      left: buildSkinnedArmMesh(skinAssets.cobalt, true),
      right: buildSkinnedArmMesh(skinAssets.cobalt, false),
    },
    violet: {
      left: buildSkinnedArmMesh(skinAssets.violet, true),
      right: buildSkinnedArmMesh(skinAssets.violet, false),
    },
  };

  const leftHandHolder = new THREE.Group();
  const rightHandHolder = new THREE.Group();
  leftHandHolder.add(heroArms.cobalt.left, heroArms.violet.left);
  rightHandHolder.add(heroArms.cobalt.right, heroArms.violet.right);
  root.add(leftHandHolder, rightHandHolder);

  let activeHero = 'cobalt';
  let isLhdCar = true; // true = steering wheel on left (+X), so RIGHT hand shifts on center console (-X)!
  let shiftTimer = 0;
  let shiftDuration = 0.72;
  let shiftDirection = 1;

  // Seated driver shoulders behind the steering wheel (-Z) in car-local space (+X left, -X right)
  const leftShoulder = new THREE.Vector3(0.32, -0.14, -0.54);
  const rightShoulder = new THREE.Vector3(-0.32, -0.14, -0.54);
  const leftWheelTarget = new THREE.Vector3();
  const rightWheelTarget = new THREE.Vector3();
  const shifterTarget = new THREE.Vector3();
  const leftFinalPos = new THREE.Vector3();
  const rightFinalPos = new THREE.Vector3();
  const tmpDir = new THREE.Vector3();
  const tmpUp = new THREE.Vector3(0, 1, 0);
  const tmpMat = new THREE.Matrix4();
  const tmpQuat = new THREE.Quaternion();
  const rollQuat = new THREE.Quaternion();
  const zAxis = new THREE.Vector3(0, 0, 1);

  function setCharacter(heroKey) {
    activeHero = heroKey === 'violet' ? 'violet' : 'cobalt';
    heroArms.cobalt.left.visible = activeHero === 'cobalt';
    heroArms.cobalt.right.visible = activeHero === 'cobalt';
    heroArms.violet.left.visible = activeHero === 'violet';
    heroArms.violet.right.visible = activeHero === 'violet';
  }

  function setDriveSide(isLhd) {
    isLhdCar = Boolean(isLhd);
    // LHD (wheel on left +X) -> shifter sits on center console to driver's RIGHT (-X)
    // RHD (wheel on right -X) -> shifter sits on center console to driver's LEFT (+X)
    shifterBase.position.set(isLhdCar ? -0.34 : 0.34, -0.22, 0.04);
  }

  function setCarAccent(hexColor) {
    topStripeMat.color.set(hexColor).multiplyScalar(1.45);
    shiftKnobRingMat.color.set(hexColor).multiplyScalar(1.55);
  }

  function triggerGearShift(isUpshift = true) {
    shiftDuration = 0.72;
    shiftTimer = shiftDuration;
    shiftDirection = isUpshift ? 1 : -1;
  }

  function orientArmFromShoulder(handHolder, handPos, shoulderPos, rollTwist = 0) {
    handHolder.position.copy(handPos);
    tmpDir.copy(handPos).sub(shoulderPos).normalize();
    // Point +Z along shoulder -> hand (so fist at +Z grips target and sleeve extends back to shoulder!)
    tmpMat.lookAt(handPos.clone().add(tmpDir), handPos, tmpUp);
    tmpQuat.setFromRotationMatrix(tmpMat);
    rollQuat.setFromAxisAngle(zAxis, rollTwist);
    handHolder.quaternion.copy(tmpQuat).multiply(rollQuat);
  }

  function update(dt, elapsed, steerAngle, rpmNorm, speedRatio, motionEnabled, mood) {
    cabinLight.intensity = mood === 'night' ? 0.85 : 0.45;

    // 1. Rotate steering wheel around Z: steerAngle > 0 (LEFT) turns wheel CCW from driver POV (-Z rot!)
    const wheelRot = -steerAngle * 0.88;
    const roadJitter = motionEnabled ? Math.sin(elapsed * 38) * 0.008 * speedRatio : 0;
    wheelPivot.rotation.z = wheelRot + roadJitter;

    // 2. Live 7-LED RPM shift lights
    const litCount = Math.floor(Math.max(0, Math.min(1, (rpmNorm - 0.25) / 0.72)) * 7.4);
    const flashRed = rpmNorm > 0.91 && Math.sin(elapsed * 28) > 0;
    shiftLedMats.forEach((entry, idx) => {
      if (flashRed || idx < litCount) {
        entry.mat.color.copy(entry.activeColor);
      } else {
        entry.mat.color.set('#1b202a');
      }
    });

    // 3. Exact 9 o'clock (+X left) & 3 o'clock (-X right) grip points on the rotating rim!
    wheelPivot.updateMatrix();
    leftWheelTarget.set(rimRadius * 0.96, 0.01, -0.025).applyMatrix4(wheelPivot.matrix);
    rightWheelTarget.set(-rimRadius * 0.96, 0.01, -0.025).applyMatrix4(wheelPivot.matrix);

    // 4. Center-console gear shift animation:
    //    - LHD car (wheel on left) -> RIGHT hand drops down-right to center console shifter!
    //    - RHD car (wheel on right) -> LEFT hand drops down-left to center console shifter!
    let shiftBlend = 0;
    let stickTilt = 0;
    if (shiftTimer > 0) {
      if (motionEnabled) {
        shiftTimer = Math.max(0, shiftTimer - dt);
      }
      const p = 1 - shiftTimer / shiftDuration;
      if (p < 0.22) {
        const t = p / 0.22;
        shiftBlend = t * t * (3 - 2 * t);
      } else if (p < 0.72) {
        shiftBlend = 1;
        const t = (p - 0.22) / 0.50;
        stickTilt = Math.sin(t * Math.PI) * 0.38 * shiftDirection;
      } else {
        const t = 1 - (p - 0.72) / 0.28;
        shiftBlend = t * t * (3 - 2 * t);
      }
    }

    shifterStickPivot.rotation.x = THREE.MathUtils.lerp(shifterStickPivot.rotation.x, stickTilt, Math.min(1, dt * 18));
    shifterBase.updateMatrix();
    shifterStickPivot.updateMatrix();
    shifterTarget.set(0, 0.16, -0.02).applyMatrix4(shifterStickPivot.matrix).applyMatrix4(shifterBase.matrix);

    if (isLhdCar) {
      // Left hand stays on steering wheel; RIGHT hand shifts on center console (-X)!
      orientArmFromShoulder(leftHandHolder, leftWheelTarget, leftShoulder, wheelRot * 0.35);
      rightFinalPos.lerpVectors(rightWheelTarget, shifterTarget, shiftBlend);
      rightFinalPos.y -= Math.sin(shiftBlend * Math.PI) * 0.035;
      orientArmFromShoulder(
        rightHandHolder,
        rightFinalPos,
        rightShoulder,
        THREE.MathUtils.lerp(wheelRot * 0.35, -0.32, shiftBlend)
      );
    } else {
      // Right hand stays on steering wheel; LEFT hand shifts on center console (+X)!
      orientArmFromShoulder(rightHandHolder, rightWheelTarget, rightShoulder, wheelRot * 0.35);
      leftFinalPos.lerpVectors(leftWheelTarget, shifterTarget, shiftBlend);
      leftFinalPos.y -= Math.sin(shiftBlend * Math.PI) * 0.035;
      orientArmFromShoulder(
        leftHandHolder,
        leftFinalPos,
        leftShoulder,
        THREE.MathUtils.lerp(wheelRot * 0.35, 0.32, shiftBlend)
      );
    }
  }

  setCharacter('cobalt');
  setDriveSide(true);

  return {
    root,
    setCharacter,
    setDriveSide,
    setCarAccent,
    triggerGearShift,
    update,
  };
}
