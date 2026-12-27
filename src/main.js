import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import {
  createMinecraftCharacter,
  loadSkinAsset,
  DUO_POSES,
  updateCharacterPose,
} from './characters/createMinecraftCharacter.js';
import { createFirstPersonCockpit } from './characters/createFirstPersonCockpit.js';
import { createMetropolisCity } from './world/createMetropolisCity.js';
import {
  createCityLife,
  createVoxelCoffeeCup,
  createVoxelSodaCan,
} from './world/createCityLife.js';
import {
  loadSportsCarTemplates,
  createActiveCarLightRig,
  setFirstPersonCarInterior,
} from './world/createSportsCars.js';
import { CityAudio } from './audio/studioAudio.js';
import { createCinematicDirector } from './cinematic/createCinematicDirector.js';

const appEl = document.getElementById('app');
const canvas = document.getElementById('stage-canvas');
const brandZone = document.getElementById('brand-zone');
const loadingOverlay = document.getElementById('loading-overlay');
const loadingDesc = document.getElementById('loading-desc');
const errorOverlay = document.getElementById('error-overlay');
const errorMessage = document.getElementById('error-message');
const retryBtn = document.getElementById('retry-btn');
const menuToggle = document.getElementById('menu-toggle');
const mobileDrawer = document.getElementById('mobile-drawer');
const poseGroup = document.getElementById('pose-group');
const stageHint = document.getElementById('stage-hint');
const editorialNote = document.getElementById('editorial-note');
const statusNotice = document.getElementById('status-notice');
const interactPrompt = document.getElementById('interact-prompt');
const interactPromptText = document.getElementById('interact-prompt-text');
const dialoguePanel = document.getElementById('dialogue-panel');
const dialogueSpeaker = document.getElementById('dialogue-speaker');
const dialogueRole = document.getElementById('dialogue-role');
const dialogueSpeaking = document.getElementById('dialogue-speaking');
const dialogueCounter = document.getElementById('dialogue-counter');
const dialogueText = document.getElementById('dialogue-text');
const dialogueNextBtn = document.getElementById('dialogue-next');
const dialogueCloseBtn = document.getElementById('dialogue-close');
const touchControls = document.getElementById('touch-controls');
const touchJumpBtn = document.getElementById('touch-jump');
const driveHud = document.getElementById('drive-hud');
const driveTopPill = document.getElementById('drive-top-pill');
const drivePillKmh = document.getElementById('drive-pill-kmh');
const drivePillGear = document.getElementById('drive-pill-gear');
const drivePillRpmFill = document.getElementById('drive-pill-rpm-fill');
const drivePillSport = document.getElementById('drive-pill-sport');
const driveHudToggleBtn = document.getElementById('drive-hud-toggle');
const driveCarName = document.getElementById('drive-car-name');
const driveSportBadge = document.getElementById('drive-sport-badge');
const driveSpeedEl = document.getElementById('drive-speed');
const driveGearEl = document.getElementById('drive-gear');
const driveRpmFill = document.getElementById('drive-rpm-fill');
const driveRpmText = document.getElementById('drive-rpm-text');
const driveCamBtn = document.getElementById('drive-cam-btn');
const driveBeamsBtn = document.getElementById('drive-beams-btn');
const driveHornBtn = document.getElementById('drive-horn-btn');
const driveExitBtn = document.getElementById('drive-exit-btn');
const speedLinesEl = document.getElementById('speed-lines');
const cinematicOverlay = document.getElementById('cinematic-overlay');
const cineCollage = document.getElementById('cine-collage');
const cineFlash = document.getElementById('cine-flash');
const cineTitleWrap = document.getElementById('cine-title-wrap');
const cineTitleKicker = document.getElementById('cine-title-kicker');
const cineTitleMain = document.getElementById('cine-title-main');
const cineTitleSub = document.getElementById('cine-title-sub');
const cineProgressFill = document.getElementById('cine-progress-fill');
const cineTimecode = document.getElementById('cine-timecode');
const cineChapter = document.getElementById('cine-chapter');
const cineReplayBtn = document.getElementById('cine-replay-btn');
const cineCleanBtn = document.getElementById('cine-clean-btn');
const cineExitBtn = document.getElementById('cine-exit-btn');

const cinematicButtons = [document.getElementById('cinematic-btn'), document.getElementById('mobile-cinematic-btn')];
const motionButtons = [document.getElementById('motion-btn'), document.getElementById('mobile-motion-btn')];
const soundButtons = [document.getElementById('sound-btn'), document.getElementById('mobile-sound-btn')];
const selectButtons = Array.from(document.querySelectorAll('button[data-select]'));
const poseButtons = Array.from(document.querySelectorAll('button[data-pose]'));
const moodButtons = Array.from(document.querySelectorAll('button[data-mood]'));
const touchMoveButtons = Array.from(document.querySelectorAll('button[data-move]'));

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const PARTNER_PROFILES = {
  cobalt: {
    id: 'cobalt',
    name: 'Cobalt',
    role: 'Duo Partner',
    voice: { baseFreq: 275, wave: 'sawtooth', pitchSpread: 0.07 },
    lines: [
      'Holding down Central Plaza while you explore the expanded district. Check out Fountain Park to the southwest!',
      'Try sitting on any empty wooden bench, or grab a hot coffee at Block Cafe.',
      'Whenever you want to swap back to me, pick Play Cobalt up top.'
    ],
    lineIndex: 0,
  },
  violet: {
    id: 'violet',
    name: 'Violet',
    role: 'Duo Partner',
    voice: { baseFreq: 375, wave: 'triangle', pitchSpread: 0.08 },
    lines: [
      'Take a stroll past Block Cafe, Metro 02 Arcade, Voxel Books, and 24H Mart. The whole district is open!',
      'Press E near benches to sit down, or flip the crosswalk signals and park boombox.',
      'Ready to strike the back-to-back pose again? Tap Duo Pose whenever you like.'
    ],
    lineIndex: 0,
  },
};

const state = {
  activeChar: 'duo', // 'duo' | 'cobalt' | 'violet'
  poseKey: 'standoff',
  mood: 'dusk',
  motionEnabled: !prefersReducedMotion,
  soundEnabled: false,
  orbitYaw: 0.06,
  targetYaw: 0.06,
  orbitPitch: 0.16,
  targetPitch: 0.16,
  orbitDist: 5.4,
  targetDist: 5.4,
  pointerX: 0,
  pointerY: 0,
  isOrbiting: false,
  pointerDownX: 0,
  pointerDownY: 0,
  pointerMoved: false,
  lastPointerX: 0,
  lastPointerY: 0,
  // Player locomotion & sitting state
  playerPos: new THREE.Vector3(-0.95, 0, 0.85),
  playerYaw: 0,
  playerVelY: 0,
  isGrounded: true,
  walkCycle: 0,
  lastStepHalf: 0,
  sittingProp: null, // active bench prop if seated
  drivingCar: null, // active driveable sports car slot if driving
  driveViewMode: 'third', // 'third' | 'first'
  driveHudMinimized: false,
  highBeams: false,
  fpLookYaw: 0,
  fpLookPitch: 0,
  currentFov: 44,
  heldItemType: null, // 'coffee' | 'soda' | null
  noticeTimer: 0,
  barrierCooldown: 0,
  bumpCooldown: 0,
  currentZone: 'Central Plaza',
  keys: {
    forward: false,
    backward: false,
    left: false,
    right: false,
    sprint: false,
    handbrake: false,
  },
  // Nearby interactable target: { kind: 'npc' | 'prop', data }
  nearbyTarget: null,
  activeDialogue: null,
};

const audio = new CityAudio();
audio.onVoiceStateChange = (playing) => {
  if (dialogueSpeaking) {
    dialogueSpeaking.hidden = !playing;
  }
};
let cityRef = null;
let lifeRef = null;
let cobaltRig = null;
let violetRig = null;
let heldMesh = null;
let heldOwnerRig = null;
let selectionRing = null;
let sceneCamera = null;
let sceneRoot = null;
let fpCockpit = null;
let activeCarLightRig = null;
let rendererRef = null;
let cinematicDirector = null;

function lerpAngle(current, target, alpha) {
  let diff = target - current;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  return current + diff * alpha;
}

function tagHeroMeshes(rig, actorId) {
  rig.root.traverse((obj) => {
    obj.userData.heroId = actorId;
    obj.userData.interactId = actorId;
  });
}

function showStatusNotice(text, duration = 2.4) {
  statusNotice.textContent = text;
  statusNotice.hidden = false;
  state.noticeTimer = duration;
}

function syncSoundButtonUI() {
  const label = state.soundEnabled ? 'Sound on' : 'Sound off';
  soundButtons.forEach((btn) => {
    if (!btn) return;
    btn.textContent = label;
    btn.setAttribute('aria-pressed', String(state.soundEnabled));
    btn.classList.toggle('is-active', state.soundEnabled);
  });
}

function ensureAudioUnlocked() {
  if (audio.unlockOnInteraction()) {
    state.soundEnabled = true;
    audio.setMood(state.mood);
    syncSoundButtonUI();
  }
}

function clearHeldItem() {
  if (heldMesh && heldOwnerRig) {
    heldOwnerRig.rightElbow.remove(heldMesh);
  }
  heldMesh = null;
  heldOwnerRig = null;
  state.heldItemType = null;
}

function equipHeldItem(rig, type) {
  clearHeldItem();
  const mesh = type === 'soda' ? createVoxelSodaCan() : createVoxelCoffeeCup();
  mesh.position.set(0, -0.36, 0.14);
  rig.rightElbow.add(mesh);
  heldMesh = mesh;
  heldOwnerRig = rig;
  state.heldItemType = type;
}

function standUpFromBench() {
  if (!state.sittingProp) return;
  const prop = state.sittingProp;
  // Step cleanly just in front of the bench along its facing direction
  const forward = new THREE.Vector3(0, 0, 0.95).applyAxisAngle(new THREE.Vector3(0, 1, 0), prop.seatYaw);
  state.playerPos.set(prop.pos.x + forward.x, 0, prop.pos.z + forward.z);
  state.sittingProp = null;
  audio.playPropSfx('sit');
}

function interactWithProp(prop) {
  if (!prop) return;
  ensureAudioUnlocked();
  const activeRig = state.activeChar === 'cobalt' ? cobaltRig : violetRig;

  if (prop.type === 'bench') {
    if (state.sittingProp && state.sittingProp.id === prop.id) {
      standUpFromBench();
      showStatusNotice('Stood up from bench.', 1.5);
    } else {
      state.sittingProp = prop;
      state.playerPos.copy(prop.seatPos);
      state.playerYaw = prop.seatYaw;
      state.playerVelY = 0;
      state.isGrounded = true;
      audio.playPropSfx('sit');
      showStatusNotice('Relaxing on the bench. Press E or move WASD to stand up.', 2.8);
    }
    return;
  }

  if (prop.type === 'coffee') {
    if (activeRig) equipHeldItem(activeRig, 'coffee');
    audio.playPropSfx('coffee');
    showStatusNotice('Grabbed a hot espresso from Block Cafe!', 2.6);
    return;
  }

  if (prop.type === 'vending') {
    if (activeRig) equipHeldItem(activeRig, 'soda');
    audio.playPropSfx('vending');
    showStatusNotice('Bought a chilled voxel soda from 24H Mart!', 2.6);
    return;
  }

  if (prop.type === 'boombox') {
    prop.active = !prop.active;
    prop.label = prop.active ? 'Stop lo-fi street beat' : 'Play lo-fi street beat';
    audio.setBoomboxEnabled(prop.active);
    audio.playPropSfx('select');
    if (!prop.active) {
      prop.ledMat.color.set('#525866');
    }
    showStatusNotice(
      prop.active ? 'Park boombox playing chill lo-fi street beat!' : 'Park boombox paused.',
      2.6
    );
    return;
  }

  if (prop.type === 'crosswalk') {
    prop.isWalkGreen = !prop.isWalkGreen;
    if (prop.isWalkGreen) {
      prop.redMat.color.set('#4a1c1c');
      prop.greenMat.color.set('#3dff9e').multiplyScalar(1.7);
      showStatusNotice('Crosswalk signal turned GREEN. Safe to cross!', 2.4);
    } else {
      prop.redMat.color.set('#ff4040').multiplyScalar(1.7);
      prop.greenMat.color.set('#224234');
      showStatusNotice('Crosswalk signal switched back to RED.', 2.2);
    }
    audio.playPropSfx('crosswalk');
    return;
  }

  if (prop.type === 'arcade') {
    const palette = ['#5ef0ff', '#ff70d9', '#ffe159', '#6eff8d'];
    const nextColor = palette[Math.floor(Math.random() * palette.length)];
    prop.screenMat.color.set(nextColor).multiplyScalar(1.35);
    audio.playPropSfx('arcade');
    showStatusNotice('Metro Arcade: New high-score chime unlocked!', 2.4);
    return;
  }

  if (prop.type === 'fountain') {
    audio.playPropSfx('fountain');
    if (prop.jet) prop.jet.scale.y = 1.6;
    showStatusNotice('Tossed a lucky coin into Fountain Park!', 2.4);
  }
}

function setPose(poseKey) {
  if (!DUO_POSES[poseKey]) return;
  state.poseKey = poseKey;
  poseButtons.forEach((btn) => {
    const active = btn.dataset.pose === poseKey;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function setMood(moodKey) {
  const next = moodKey === 'night' ? 'night' : 'dusk';
  state.mood = next;
  appEl.dataset.mood = next;
  if (cityRef) cityRef.setMood(next);
  if (lifeRef) lifeRef.setMood(next);
  if (rendererRef) {
    rendererRef.toneMappingExposure = next === 'night' ? 1.08 : 1.14;
  }
  audio.setMood(next);

  moodButtons.forEach((btn) => {
    const active = btn.dataset.mood === next;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function closeDialogue() {
  audio.stopVoiceLine();
  state.activeDialogue = null;
  dialoguePanel.hidden = true;
}

function openDialogue(actor) {
  if (!actor || !actor.lines || actor.lines.length === 0) return;
  ensureAudioUnlocked();

  const lineIdx = actor.lineIndex % actor.lines.length;
  const line = actor.lines[lineIdx];

  // Play real neural human voice acting MP3 for this character & line
  audio.playVoiceLine(actor.id, lineIdx, line);

  state.activeDialogue = {
    actor,
    fullText: line,
    shownChars: 0,
    charTimer: 0,
  };

  dialogueSpeaker.textContent = actor.name;
  dialogueRole.textContent = actor.role;
  dialogueCounter.textContent = `${lineIdx + 1} / ${actor.lines.length}`;
  dialogueText.textContent = '';
  dialogueNextBtn.textContent = lineIdx + 1 < actor.lines.length ? 'Next [E]' : 'Done [E]';
  dialoguePanel.hidden = false;
  interactPrompt.hidden = true;
}

function advanceDialogue() {
  const d = state.activeDialogue;
  if (!d) return;

  if (d.shownChars < d.fullText.length) {
    d.shownChars = d.fullText.length;
    dialogueText.textContent = d.fullText;
    return;
  }

  d.actor.lineIndex = (d.actor.lineIndex + 1) % d.actor.lines.length;
  if (d.actor.lineIndex === 0) {
    closeDialogue();
  } else {
    openDialogue(d.actor);
  }
}

function revShowcaseCar(carSlot) {
  if (!carSlot || !lifeRef) return;
  ensureAudioUnlocked();
  lifeRef.triggerCarRev(carSlot.id);
  const listener = state.activeChar === 'duo' ? new THREE.Vector3(0, 1.2, 0) : state.playerPos;
  audio.playCarRev(carSlot.carId, carSlot.pos, listener);
  showStatusNotice(`${carSlot.name} (${carSlot.engineSpec})`, 3.6);
}

function setDriveViewMode(mode) {
  const next = mode === 'first' ? 'first' : 'third';
  state.driveViewMode = next;
  state.fpLookYaw = 0;
  state.fpLookPitch = 0;

  const isFirst = next === 'first';
  if (driveCamBtn) {
    driveCamBtn.textContent = isFirst ? '3rd Person [C]' : '1st Person [C]';
    driveCamBtn.setAttribute('aria-pressed', String(isFirst));
    driveCamBtn.classList.toggle('is-active', isFirst);
  }

  if (state.drivingCar) {
    const car = state.drivingCar;
    const activeRig = state.activeChar === 'cobalt' ? cobaltRig : violetRig;
    if (activeRig) {
      activeRig.root.visible = !isFirst;
    }
    setFirstPersonCarInterior(car.instance, isFirst);
    if (fpCockpit) {
      if (isFirst) {
        // Bolt steering wheel, gear shifter & hands directly to the car's real steering column!
        const wp = car.instance.spec.cockpit.wheelPos;
        car.instance.bodyPivot.add(fpCockpit.root);
        fpCockpit.root.position.set(wp[0], wp[1], wp[2]);
        fpCockpit.root.rotation.set(0, 0, 0);
        fpCockpit.setCharacter(state.activeChar);
        fpCockpit.setDriveSide(wp[0] >= 0); // LHD (+X) shifts with RIGHT hand; RHD (-X) shifts with LEFT hand!
        fpCockpit.setCarAccent(car.instance.spec.accentColor);
        fpCockpit.root.visible = true;
      } else {
        fpCockpit.root.visible = false;
        if (fpCockpit.root.parent) fpCockpit.root.parent.remove(fpCockpit.root);
      }
    }
  } else if (fpCockpit) {
    fpCockpit.root.visible = false;
    if (fpCockpit.root.parent) fpCockpit.root.parent.remove(fpCockpit.root);
  }
}

function toggleDriveViewMode() {
  if (!state.drivingCar) return;
  setDriveViewMode(state.driveViewMode === 'first' ? 'third' : 'first');
  audio.playUiChime('select');
  showStatusNotice(
    state.driveViewMode === 'first'
      ? 'First-Person Cockpit view active. Drag to glance around, press C for 3rd person.'
      : 'Third-Person Chase view active. Press C for cockpit view.',
    2.2
  );
}

function setDriveHudMinimized(minimized) {
  state.driveHudMinimized = Boolean(minimized);
  if (driveHud && state.drivingCar) {
    driveHud.hidden = state.driveHudMinimized;
  }
  if (driveHudToggleBtn) {
    driveHudToggleBtn.textContent = state.driveHudMinimized ? 'Show UI [U]' : 'Hide UI [U]';
    driveHudToggleBtn.setAttribute('aria-expanded', String(!state.driveHudMinimized));
    driveHudToggleBtn.classList.toggle('is-active', state.driveHudMinimized);
  }
}

function toggleDriveHudMinimized() {
  if (!state.drivingCar) return;
  setDriveHudMinimized(!state.driveHudMinimized);
  audio.playUiChime('select');
}

function toggleHighBeams() {
  if (!state.drivingCar) return;
  ensureAudioUnlocked();
  state.highBeams = !state.highBeams;
  if (driveBeamsBtn) {
    driveBeamsBtn.textContent = state.highBeams ? 'High Beams [L]' : 'Beams [L]';
    driveBeamsBtn.setAttribute('aria-pressed', String(state.highBeams));
    driveBeamsBtn.classList.toggle('is-active', state.highBeams);
  }
  audio.playUiChime('select');
  showStatusNotice(state.highBeams ? 'Xenon High Beams ON.' : 'Low Beams active.', 1.8);
}

function enterCar(carSlot) {
  if (!carSlot || !lifeRef || state.activeChar === 'duo') return;
  const activeRig = state.activeChar === 'cobalt' ? cobaltRig : violetRig;
  if (!activeRig) return;

  ensureAudioUnlocked();
  closeDialogue();
  if (state.sittingProp) standUpFromBench();
  clearHeldItem();

  state.drivingCar = carSlot;
  state.highBeams = state.mood === 'night';
  carSlot.speed = 0;
  carSlot.steerAngle = 0;
  carSlot.driftSlip = 0;
  carSlot.pitch = 0;
  carSlot.roll = 0;
  carSlot.gear = 1;
  carSlot.rpmNorm = 0.14;
  carSlot.braking = false;
  lifeRef.setDrivenSlot(carSlot.id);

  // Seat Cobalt or Violet inside the cockpit so they ride and steer with the car!
  carSlot.instance.driverSeatMount.add(activeRig.root);
  activeRig.root.position.set(0, 0, 0);
  activeRig.root.rotation.set(0, 0, 0);
  activeRig.root.scale.setScalar(0.64);
  activeRig.root.visible = true;

  if (selectionRing) selectionRing.visible = false;
  interactPrompt.hidden = true;
  if (driveTopPill) {
    drivePillKmh.textContent = '0';
    drivePillGear.textContent = 'N';
    drivePillRpmFill.style.width = '14%';
    drivePillSport.hidden = true;
    driveTopPill.hidden = false;
  }
  if (driveHud) {
    driveCarName.textContent = `${carSlot.name} (${carSlot.engineSpec.split('|')[0].trim()})`;
    driveSpeedEl.textContent = '0';
    driveGearEl.textContent = 'N';
    driveRpmFill.style.width = '14%';
    driveRpmText.textContent = '900 RPM';
    driveSportBadge.hidden = true;
  }
  // Auto-minimize bottom panel on narrow/touch viewports so car stays 100% unobstructed (1-click Show UI anytime!)
  setDriveHudMinimized(window.innerWidth <= 1140 ? true : state.driveHudMinimized);
  if (driveBeamsBtn) {
    driveBeamsBtn.textContent = state.highBeams ? 'High Beams [L]' : 'Beams [L]';
    driveBeamsBtn.setAttribute('aria-pressed', String(state.highBeams));
    driveBeamsBtn.classList.toggle('is-active', state.highBeams);
  }
  if (touchJumpBtn) {
    touchJumpBtn.textContent = 'Drift';
    touchJumpBtn.setAttribute('aria-label', 'Handbrake drift');
  }

  // Pull camera into sleek chase view right behind the supercar tail (or preserve 1st person if already set)
  state.targetYaw = carSlot.rotY + Math.PI;
  state.orbitYaw = lerpAngle(state.orbitYaw, state.targetYaw, 0.45);
  state.targetDist = 8.9;
  state.targetPitch = 0.22;
  setDriveViewMode(state.driveViewMode);

  const charName = state.activeChar === 'cobalt' ? 'Cobalt' : 'Violet';
  stageHint.textContent = `Driving ${carSlot.shortName} as ${charName}: W/S gas, A/D steer, Shift Sport+, Space drift, C 1st person, L beams, E exit`;
  audio.startDrivingAudio(carSlot.carId);
  showStatusNotice(`Driving ${carSlot.name}. Press C for 1st-Person Cockpit, Shift for Sport+, L for High Beams.`, 3.4);
}

function exitCar(silent = false) {
  if (!state.drivingCar) return;
  const car = state.drivingCar;
  const activeRig = state.activeChar === 'cobalt' ? cobaltRig : violetRig;

  // Restore interior glass/wheel & detach car-bolted FP cockpit cleanly before exiting
  setFirstPersonCarInterior(car.instance, false);
  if (fpCockpit) {
    fpCockpit.root.visible = false;
    if (fpCockpit.root.parent) fpCockpit.root.parent.remove(fpCockpit.root);
  }
  if (activeCarLightRig) activeCarLightRig.syncToCar(null, state.mood, false);
  if (speedLinesEl) speedLinesEl.style.opacity = '0';

  car.speed = 0;
  car.steerAngle = 0;
  car.driftSlip = 0;
  car.pitch = 0;
  car.roll = 0;
  car.braking = false;
  state.drivingCar = null;
  state.keys.handbrake = false;
  if (lifeRef) lifeRef.setDrivenSlot(null);
  audio.stopDrivingAudio();

  if (driveHud) driveHud.hidden = true;
  if (driveTopPill) driveTopPill.hidden = true;
  if (touchJumpBtn) {
    touchJumpBtn.textContent = 'Jump';
    touchJumpBtn.setAttribute('aria-label', 'Jump');
  }

  if (activeRig && sceneRoot) {
    sceneRoot.add(activeRig.root);
    activeRig.root.scale.setScalar(1.0);
    activeRig.root.visible = true;

    const sideDist = car.instance.dimensions.width * 0.5 + 1.05;
    const candidates = [
      [Math.cos(car.rotY) * sideDist, -Math.sin(car.rotY) * sideDist],
      [-Math.cos(car.rotY) * sideDist, Math.sin(car.rotY) * sideDist],
      [-Math.sin(car.rotY) * (car.instance.dimensions.length * 0.5 + 1.2), -Math.cos(car.rotY) * (car.instance.dimensions.length * 0.5 + 1.2)],
    ];
    let chosen = { x: car.pos.x + candidates[0][0], z: car.pos.z + candidates[0][1] };
    for (let i = 0; i < candidates.length; i++) {
      const tx = car.pos.x + candidates[i][0];
      const tz = car.pos.z + candidates[i][1];
      const cityRes = cityRef ? cityRef.resolveMovement(tx, tz, 0.42) : { x: tx, z: tz };
      const carRes = lifeRef ? lifeRef.resolveCarObstacles(cityRes.x, cityRes.z, 0.42, null) : cityRes;
      if (Math.hypot(carRes.x - tx, carRes.z - tz) < 0.35) {
        chosen = carRes;
        break;
      }
      chosen = carRes;
    }

    state.playerPos.set(chosen.x, 0, chosen.z);
    state.playerYaw = car.rotY;
    state.playerVelY = 0;
    state.isGrounded = true;
    activeRig.root.position.copy(state.playerPos);
    activeRig.root.rotation.y = state.playerYaw;
  }

  if (state.activeChar !== 'duo') {
    if (selectionRing) selectionRing.visible = true;
    state.targetDist = 5.4;
    state.targetPitch = 0.24;
    const charName = state.activeChar === 'cobalt' ? 'Cobalt' : 'Violet';
    stageHint.textContent = `Playing ${charName}: WASD move, Shift sprint, Space jump, E drive car or interact, R rev nearby car`;
  }

  if (!silent) {
    audio.playPropSfx('select');
    showStatusNotice(`Parked ${car.shortName}. Press E nearby to drive again.`, 2.2);
  }
}

function triggerNearbyInteraction() {
  if (state.drivingCar) {
    exitCar(false);
    return;
  }
  if (state.activeDialogue) {
    advanceDialogue();
    return;
  }
  if (state.sittingProp) {
    standUpFromBench();
    showStatusNotice('Stood up from bench.', 1.5);
    return;
  }
  if (!state.nearbyTarget) return;

  if (state.nearbyTarget.kind === 'npc') {
    openDialogue(state.nearbyTarget.data);
  } else if (state.nearbyTarget.kind === 'prop') {
    interactWithProp(state.nearbyTarget.data);
  } else if (state.nearbyTarget.kind === 'car') {
    enterCar(state.nearbyTarget.data);
  }
}

function selectCharacterMode(mode) {
  ensureAudioUnlocked();
  closeDialogue();
  if (state.drivingCar) exitCar(true);
  state.sittingProp = null;
  clearHeldItem();
  state.activeChar = mode;

  const isExplore = mode === 'cobalt' || mode === 'violet';
  appEl.dataset.mode = isExplore ? 'explore' : 'showcase';

  selectButtons.forEach((btn) => {
    const active = btn.dataset.select === mode;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  if (poseGroup) {
    poseGroup.classList.toggle('is-dimmed', isExplore);
  }
  touchControls.hidden = !isExplore;

  if (isExplore) {
    const rig = mode === 'cobalt' ? cobaltRig : violetRig;
    const otherRig = mode === 'cobalt' ? violetRig : cobaltRig;
    if (rig) {
      const spawnX = mode === 'cobalt' ? -0.95 : 0.95;
      const spawnZ = 0.85;
      state.playerPos.set(spawnX, 0, spawnZ);
      state.playerYaw = 0;
      state.playerVelY = 0;
      state.isGrounded = true;
      rig.root.position.copy(state.playerPos);
      rig.root.rotation.y = state.playerYaw;
    }
    if (otherRig) {
      const otherPose = mode === 'cobalt' ? DUO_POSES[state.poseKey].purple : DUO_POSES[state.poseKey].blue;
      otherRig.root.position.set(otherPose.pos[0], 0, otherPose.pos[2]);
    }
    state.targetDist = 5.2;
    state.targetPitch = 0.24;
    state.targetYaw = Math.PI;
    state.orbitYaw = state.targetYaw;
    if (selectionRing) {
      selectionRing.visible = true;
      selectionRing.material.color.set(mode === 'cobalt' ? '#3b9eff' : '#a078ff');
    }
    const charName = mode === 'cobalt' ? 'Cobalt' : 'Violet';
    state.currentZone = 'Times Plaza Center';
    brandZone.innerHTML = `Times Plaza Center (0, 0)<br />Exploring as ${charName}`;
    stageHint.textContent = `Playing ${charName}: WASD move, Shift sprint, Space jump, E drive car or interact, R rev nearby car`;
    editorialNote.textContent = `Explore or drive Aventador V12, Audi R8 V10, and KUHL GR Supras across the 2000x2000 Manhattan metropolis as ${charName}.`;
    audio.playUiChime('select');
  } else {
    if (lifeRef) lifeRef.clearCenterPlazaCars();
    state.targetYaw = 0.06;
    state.targetPitch = 0.16;
    state.targetDist = 5.4;
    if (selectionRing) selectionRing.visible = false;
    interactPrompt.hidden = true;
    statusNotice.hidden = true;
    brandZone.innerHTML = 'Midtown Metropolis 2000x2000<br />Select Cobalt or Violet to explore';
    stageHint.textContent = 'Drag to orbit 360 deg, click Cobalt or Violet to explore & drive, or click a parked supercar to rev it';
    editorialNote.textContent =
      'Manhattan-inspired 2000x2000 metropolis with driveable Aventador V12, Audi R8 V10, and KUHL GR Supras plus authentic engine acoustics.';
    audio.playUiChime('select');
  }
}

function toggleMotion() {
  state.motionEnabled = !state.motionEnabled;
  const label = state.motionEnabled ? 'Pause motion' : 'Resume motion';
  motionButtons.forEach((btn) => {
    if (!btn) return;
    btn.textContent = label;
    btn.setAttribute('aria-pressed', String(!state.motionEnabled));
    btn.classList.toggle('is-active', !state.motionEnabled);
  });
}

function toggleSound() {
  state.soundEnabled = !state.soundEnabled;
  audio.setEnabled(state.soundEnabled, true);
  audio.setMood(state.mood);
  syncSoundButtonUI();
}

function setDrawerOpen(open) {
  mobileDrawer.hidden = !open;
  menuToggle.setAttribute('aria-expanded', String(open));
}

function triggerJump() {
  if (state.activeChar === 'duo' || state.activeDialogue) return;
  if (state.sittingProp) {
    standUpFromBench();
    return;
  }
  if (!state.isGrounded) return;
  ensureAudioUnlocked();
  state.playerVelY = 6.2;
  state.isGrounded = false;
  audio.playJump();
}

function findActorById(id) {
  if (id === 'cobalt' && cobaltRig) return { ...PARTNER_PROFILES.cobalt, rig: cobaltRig };
  if (id === 'violet' && violetRig) return { ...PARTNER_PROFILES.violet, rig: violetRig };
  if (!lifeRef) return null;
  return lifeRef.npcs.find((n) => n.id === id) || null;
}

function handleCanvasClick(clientX, clientY) {
  if (!sceneCamera || !sceneRoot || cinematicDirector?.isActive()) return;
  const rect = canvas.getBoundingClientRect();
  const ndc = new THREE.Vector2(
    ((clientX - rect.left) / rect.width) * 2 - 1,
    -((clientY - rect.top) / rect.height) * 2 + 1
  );
  const raycaster = new THREE.Raycaster();
  raycaster.setFromCamera(ndc, sceneCamera);

  const hits = raycaster.intersectObjects(sceneRoot.children, true);
  for (let i = 0; i < hits.length; i++) {
    const obj = hits[i].object;
    const heroId = obj.userData?.heroId;
    const interactId = obj.userData?.interactId;
    const propId = obj.userData?.propId;
    const carShowcaseId = obj.userData?.carShowcaseId;

    if (carShowcaseId && lifeRef) {
      const carSlot = lifeRef.parkedCars.find((p) => p.id === carShowcaseId);
      if (carSlot) {
        if (state.activeChar !== 'duo' && !state.drivingCar && carSlot.pos.distanceTo(state.playerPos) < 6.8) {
          enterCar(carSlot);
        } else if (!state.drivingCar) {
          revShowcaseCar(carSlot);
        }
        return;
      }
    }

    if (state.activeChar === 'duo' && (heroId === 'cobalt' || heroId === 'violet')) {
      selectCharacterMode(heroId);
      return;
    }

    if (state.activeChar !== 'duo' && interactId && interactId !== state.activeChar) {
      const actor = findActorById(interactId);
      if (actor && actor.rig.root.position.distanceTo(state.playerPos) < 5.0) {
        openDialogue(actor);
        return;
      }
    }

    if (state.activeChar !== 'duo' && propId && cityRef) {
      const prop = cityRef.getAllInteractProps().find((p) => p.id === propId);
      if (prop && prop.pos.distanceTo(state.playerPos) < prop.radius + 1.5) {
        interactWithProp(prop);
        return;
      }
    }
  }
}

function startCinematicMode() {
  if (!cinematicDirector) return;
  if (!mobileDrawer.hidden) setDrawerOpen(false);
  closeDialogue();
  if (state.sittingProp) standUpFromBench();
  const prevChar = state.activeChar;
  const prevMood = state.mood;
  const prevPose = state.poseKey;
  if (state.drivingCar) exitCar(true);
  if (selectionRing) selectionRing.visible = false;

  appEl.dataset.mode = 'cinematic';
  cinematicButtons.forEach((btn) => {
    if (!btn) return;
    btn.classList.add('is-active');
    btn.setAttribute('aria-pressed', 'true');
  });

  cinematicDirector.start({
    activeChar: prevChar,
    mood: prevMood,
    poseKey: prevPose,
  });
}

function bindUIEvents() {
  selectButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectCharacterMode(btn.dataset.select);
      if (!mobileDrawer.hidden) setDrawerOpen(false);
    });
  });

  poseButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      setPose(btn.dataset.pose);
      if (state.activeChar !== 'duo') selectCharacterMode('duo');
      if (!mobileDrawer.hidden) setDrawerOpen(false);
    });
  });

  moodButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      setMood(btn.dataset.mood);
      if (!mobileDrawer.hidden) setDrawerOpen(false);
    });
  });

  cinematicButtons.forEach((btn) => btn?.addEventListener('click', startCinematicMode));
  motionButtons.forEach((btn) => btn?.addEventListener('click', toggleMotion));
  soundButtons.forEach((btn) => btn?.addEventListener('click', toggleSound));

  if (!state.motionEnabled) {
    motionButtons.forEach((btn) => {
      if (!btn) return;
      btn.textContent = 'Resume motion';
      btn.setAttribute('aria-pressed', 'true');
      btn.classList.add('is-active');
    });
  }

  menuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    setDrawerOpen(mobileDrawer.hidden);
  });

  interactPrompt.addEventListener('click', triggerNearbyInteraction);
  dialogueNextBtn.addEventListener('click', advanceDialogue);
  dialogueCloseBtn.addEventListener('click', closeDialogue);
  driveCamBtn?.addEventListener('click', toggleDriveViewMode);
  driveBeamsBtn?.addEventListener('click', toggleHighBeams);
  driveHudToggleBtn?.addEventListener('click', toggleDriveHudMinimized);
  driveExitBtn?.addEventListener('click', () => exitCar(false));
  driveHornBtn?.addEventListener('click', () => {
    ensureAudioUnlocked();
    audio.playSoftHorn();
  });

  touchMoveButtons.forEach((btn) => {
    const dir = btn.dataset.move;
    const setDown = (val) => {
      ensureAudioUnlocked();
      state.keys[dir] = val;
      btn.classList.toggle('is-pressed', val);
    };
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      btn.setPointerCapture(e.pointerId);
      setDown(true);
    });
    btn.addEventListener('pointerup', () => setDown(false));
    btn.addEventListener('pointercancel', () => setDown(false));
  });

  touchJumpBtn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    if (state.drivingCar) {
      ensureAudioUnlocked();
      state.keys.handbrake = true;
      touchJumpBtn.classList.add('is-pressed');
    } else {
      triggerJump();
    }
  });
  touchJumpBtn.addEventListener('pointerup', () => {
    state.keys.handbrake = false;
    touchJumpBtn.classList.remove('is-pressed');
  });
  touchJumpBtn.addEventListener('pointercancel', () => {
    state.keys.handbrake = false;
    touchJumpBtn.classList.remove('is-pressed');
  });

  window.addEventListener('keydown', (e) => {
    const code = e.code;

    if (code === 'Escape') {
      if (cinematicDirector?.isActive()) {
        cinematicDirector.stop();
        return;
      }
      if (state.activeDialogue) {
        closeDialogue();
        return;
      }
      if (!mobileDrawer.hidden) {
        setDrawerOpen(false);
        menuToggle.focus();
      }
      return;
    }

    if (cinematicDirector?.isActive()) {
      if (code === 'KeyR') {
        e.preventDefault();
        cinematicDirector.replay();
      } else if (code === 'KeyH') {
        e.preventDefault();
        cinematicDirector.toggleCleanFrame();
      }
      return;
    }

    if (code === 'KeyE' || (code === 'KeyF' && state.drivingCar)) {
      if (state.drivingCar || state.activeDialogue || state.sittingProp || (state.activeChar !== 'duo' && state.nearbyTarget)) {
        e.preventDefault();
        triggerNearbyInteraction();
      }
      return;
    }

    if (code === 'KeyR' && !state.drivingCar && !state.activeDialogue && state.nearbyTarget?.kind === 'car') {
      e.preventDefault();
      revShowcaseCar(state.nearbyTarget.data);
      return;
    }

    if (code === 'KeyH' && state.drivingCar) {
      e.preventDefault();
      ensureAudioUnlocked();
      audio.playSoftHorn();
      return;
    }

    if (code === 'KeyC' && state.drivingCar) {
      e.preventDefault();
      toggleDriveViewMode();
      return;
    }

    if (code === 'KeyL' && state.drivingCar) {
      e.preventDefault();
      toggleHighBeams();
      return;
    }

    if (code === 'KeyU' && state.drivingCar) {
      e.preventDefault();
      toggleDriveHudMinimized();
      return;
    }

    if (code === 'KeyG' && state.drivingCar) {
      e.preventDefault();
      ensureAudioUnlocked();
      if (fpCockpit) fpCockpit.triggerGearShift(true);
      audio.playGearShift(state.drivingCar.carId, true, state.keys.sprint);
      if (lifeRef) lifeRef.triggerShiftFlame(state.drivingCar.id, 0.22);
      return;
    }

    if (code === 'Space') {
      if (state.drivingCar) {
        e.preventDefault();
        ensureAudioUnlocked();
        state.keys.handbrake = true;
        return;
      }
      if (state.activeDialogue) {
        e.preventDefault();
        advanceDialogue();
        return;
      }
      if (state.activeChar !== 'duo') {
        e.preventDefault();
        triggerJump();
      }
      return;
    }

    if (code === 'KeyW' || code === 'ArrowUp') {
      ensureAudioUnlocked();
      state.keys.forward = true;
    } else if (code === 'KeyS' || code === 'ArrowDown') {
      ensureAudioUnlocked();
      state.keys.backward = true;
    } else if (code === 'KeyA' || code === 'ArrowLeft') {
      ensureAudioUnlocked();
      state.keys.left = true;
    } else if (code === 'KeyD' || code === 'ArrowRight') {
      ensureAudioUnlocked();
      state.keys.right = true;
    } else if (code === 'ShiftLeft' || code === 'ShiftRight') {
      state.keys.sprint = true;
    }
  });

  window.addEventListener('keyup', (e) => {
    const code = e.code;
    if (code === 'KeyW' || code === 'ArrowUp') state.keys.forward = false;
    else if (code === 'KeyS' || code === 'ArrowDown') state.keys.backward = false;
    else if (code === 'KeyA' || code === 'ArrowLeft') state.keys.left = false;
    else if (code === 'KeyD' || code === 'ArrowRight') state.keys.right = false;
    else if (code === 'ShiftLeft' || code === 'ShiftRight') state.keys.sprint = false;
    else if (code === 'Space') state.keys.handbrake = false;
  });

  window.addEventListener('blur', () => {
    state.keys.forward = false;
    state.keys.backward = false;
    state.keys.left = false;
    state.keys.right = false;
    state.keys.sprint = false;
    state.keys.handbrake = false;
  });

  canvas.addEventListener('pointerdown', (e) => {
    if (cinematicDirector?.isActive()) return;
    state.isOrbiting = true;
    state.pointerDownX = e.clientX;
    state.pointerDownY = e.clientY;
    state.lastPointerX = e.clientX;
    state.lastPointerY = e.clientY;
    state.pointerMoved = false;
    canvas.setPointerCapture(e.pointerId);
  });

  window.addEventListener('pointermove', (e) => {
    state.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
    state.pointerY = (e.clientY / window.innerHeight) * 2 - 1;

    if (!state.isOrbiting) return;
    const dx = e.clientX - state.lastPointerX;
    const dy = e.clientY - state.lastPointerY;
    if (Math.hypot(e.clientX - state.pointerDownX, e.clientY - state.pointerDownY) > 6) {
      state.pointerMoved = true;
    }
    state.lastPointerX = e.clientX;
    state.lastPointerY = e.clientY;

    if (state.drivingCar && state.driveViewMode === 'first') {
      state.fpLookYaw = THREE.MathUtils.clamp(state.fpLookYaw - dx * 0.006, -1.45, 1.45);
      state.fpLookPitch = THREE.MathUtils.clamp(state.fpLookPitch - dy * 0.0045, -0.58, 0.42);
    } else {
      state.targetYaw -= dx * 0.0075;
      state.targetPitch = THREE.MathUtils.clamp(state.targetPitch + dy * 0.005, 0.04, 0.72);
    }
  });

  const endOrbit = (e) => {
    if (state.isOrbiting && !state.pointerMoved && e && typeof e.clientX === 'number') {
      handleCanvasClick(e.clientX, e.clientY);
    }
    state.isOrbiting = false;
  };
  canvas.addEventListener('pointerup', endOrbit);
  canvas.addEventListener('pointercancel', () => {
    state.isOrbiting = false;
  });

  window.addEventListener(
    'wheel',
    (e) => {
      state.targetDist = THREE.MathUtils.clamp(state.targetDist + e.deltaY * 0.003, 2.8, 16.0);
    },
    { passive: true }
  );

  retryBtn.addEventListener('click', () => {
    errorOverlay.hidden = true;
    loadingOverlay.classList.remove('is-hidden');
    loadingOverlay.hidden = false;
    bootCityShowcase();
  });
}

function animateControlledCharacter(rig, dt, elapsed, speedRatio, sprinting) {
  const alpha = Math.min(1, dt * 12);
  const holdingDrink = Boolean(state.heldItemType);

  // Seated bench pose
  if (state.sittingProp) {
    const sway = state.motionEnabled ? Math.sin(elapsed * 1.3) * 0.025 : 0;
    const look = state.motionEnabled ? Math.sin(elapsed * 0.65) * 0.25 : 0;
    rig.pelvis.position.y = THREE.MathUtils.lerp(rig.pelvis.position.y, 0.56, alpha);
    rig.torso.rotation.set(THREE.MathUtils.lerp(rig.torso.rotation.x, -0.08 + sway, alpha), 0, 0);
    rig.head.rotation.set(0.04, look, 0);
    rig.leftLeg.rotation.x = THREE.MathUtils.lerp(rig.leftLeg.rotation.x, -1.42, alpha);
    rig.leftKnee.rotation.x = THREE.MathUtils.lerp(rig.leftKnee.rotation.x, 1.38, alpha);
    rig.rightLeg.rotation.x = THREE.MathUtils.lerp(rig.rightLeg.rotation.x, -1.36, alpha);
    rig.rightKnee.rotation.x = THREE.MathUtils.lerp(rig.rightKnee.rotation.x, 1.28 + sway * 2, alpha);
    rig.leftArm.rotation.set(-0.32, 0, -0.18);
    rig.leftElbow.rotation.x = -0.52;
    rig.rightArm.rotation.set(holdingDrink ? -0.78 : -0.28, holdingDrink ? 0.16 : 0, 0.18);
    rig.rightElbow.rotation.x = holdingDrink ? -0.82 : -0.48;
    return;
  }

  if (!state.isGrounded) {
    rig.pelvis.position.y = THREE.MathUtils.lerp(rig.pelvis.position.y, 0.78, alpha);
    rig.torso.rotation.set(THREE.MathUtils.lerp(rig.torso.rotation.x, 0.08, alpha), 0, 0);
    rig.head.rotation.set(0.04, 0, 0);
    rig.leftLeg.rotation.x = THREE.MathUtils.lerp(rig.leftLeg.rotation.x, -0.42, alpha);
    rig.leftKnee.rotation.x = THREE.MathUtils.lerp(rig.leftKnee.rotation.x, 0.65, alpha);
    rig.rightLeg.rotation.x = THREE.MathUtils.lerp(rig.rightLeg.rotation.x, 0.28, alpha);
    rig.rightKnee.rotation.x = THREE.MathUtils.lerp(rig.rightKnee.rotation.x, 0.32, alpha);
    rig.leftArm.rotation.set(THREE.MathUtils.lerp(rig.leftArm.rotation.x, -0.55, alpha), 0, -0.25);
    rig.rightArm.rotation.set(holdingDrink ? -0.75 : THREE.MathUtils.lerp(rig.rightArm.rotation.x, -0.55, alpha), 0, 0.22);
    rig.leftElbow.rotation.x = -0.35;
    rig.rightElbow.rotation.x = holdingDrink ? -0.82 : -0.35;
    return;
  }

  if (speedRatio > 0.05) {
    const freq = sprinting ? 11.4 : 8.0;
    state.walkCycle += dt * freq;
    const swing = Math.sin(state.walkCycle);
    const amp = sprinting ? 0.85 : 0.62;
    const bob = Math.abs(Math.cos(state.walkCycle)) * (sprinting ? 0.055 : 0.032);

    const halfStep = Math.floor(state.walkCycle / Math.PI);
    if (halfStep !== state.lastStepHalf) {
      state.lastStepHalf = halfStep;
      const surf = cityRef ? cityRef.getSurfaceType(state.playerPos.x, state.playerPos.z) : 'stone';
      audio.playFootstep(surf, sprinting);
    }

    rig.pelvis.position.y = THREE.MathUtils.lerp(rig.pelvis.position.y, 0.75 + bob, alpha);
    rig.torso.rotation.set(THREE.MathUtils.lerp(rig.torso.rotation.x, sprinting ? 0.14 : 0.05, alpha), swing * 0.06, 0);
    rig.head.rotation.set(0.02, -swing * 0.04, 0);

    rig.leftLeg.rotation.x = swing * amp;
    rig.leftKnee.rotation.x = Math.max(0, -swing * amp * 0.72);
    rig.rightLeg.rotation.x = -swing * amp;
    rig.rightKnee.rotation.x = Math.max(0, swing * amp * 0.72);

    rig.leftArm.rotation.set(-swing * amp * 0.85, 0, -0.08);
    rig.leftElbow.rotation.x = -0.2 - Math.max(0, swing * 0.35);

    if (holdingDrink) {
      rig.rightArm.rotation.set(-0.62 + swing * 0.12, 0.12, 0.14);
      rig.rightElbow.rotation.x = -0.82;
    } else {
      rig.rightArm.rotation.set(swing * amp * 0.85, 0, 0.08);
      rig.rightElbow.rotation.x = -0.2 - Math.max(0, -swing * 0.35);
    }
  } else {
    const breath = state.motionEnabled ? Math.sin(elapsed * 1.7) * 0.014 : 0;
    rig.pelvis.position.y = THREE.MathUtils.lerp(rig.pelvis.position.y, 0.75 + breath * 0.3, alpha);
    rig.torso.rotation.set(THREE.MathUtils.lerp(rig.torso.rotation.x, breath, alpha), THREE.MathUtils.lerp(rig.torso.rotation.y, 0, alpha), 0);
    rig.head.rotation.set(0.02, state.motionEnabled ? Math.sin(elapsed * 0.8) * 0.08 : 0, 0);

    rig.leftLeg.rotation.x = THREE.MathUtils.lerp(rig.leftLeg.rotation.x, -0.04, alpha);
    rig.leftKnee.rotation.x = THREE.MathUtils.lerp(rig.leftKnee.rotation.x, 0.06, alpha);
    rig.rightLeg.rotation.x = THREE.MathUtils.lerp(rig.rightLeg.rotation.x, 0.04, alpha);
    rig.rightKnee.rotation.x = THREE.MathUtils.lerp(rig.rightKnee.rotation.x, 0.06, alpha);

    rig.leftArm.rotation.set(THREE.MathUtils.lerp(rig.leftArm.rotation.x, 0.04 + breath, alpha), 0, -0.1);
    rig.leftElbow.rotation.x = THREE.MathUtils.lerp(rig.leftElbow.rotation.x, -0.22, alpha);

    if (holdingDrink) {
      rig.rightArm.rotation.set(-0.68 - breath, 0.14, 0.14);
      rig.rightElbow.rotation.x = -0.84;
    } else {
      rig.rightArm.rotation.set(THREE.MathUtils.lerp(rig.rightArm.rotation.x, -0.04 - breath, alpha), 0, 0.1);
      rig.rightElbow.rotation.x = THREE.MathUtils.lerp(rig.rightElbow.rotation.x, -0.22, alpha);
    }
  }
}

async function bootCityShowcase() {
  const isOfflineTikTok = new URLSearchParams(window.location.search).get('tiktok') === '1';
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: isOfflineTikTok,
    });
  } catch (err) {
    errorMessage.textContent = 'WebGL is unavailable or blocked in this browser.';
    loadingOverlay.hidden = true;
    errorOverlay.hidden = false;
    return;
  }

  renderer.setPixelRatio(isOfflineTikTok ? 1 : Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.14;
  rendererRef = renderer;

  const scene = new THREE.Scene();
  sceneRoot = scene;

  const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.03, 560);
  camera.position.set(0.3, 1.9, 5.4);
  scene.add(camera);
  sceneCamera = camera;

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    0.34,
    0.50,
    0.92
  );
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());

  cityRef = createMetropolisCity(scene, renderer);
  cityRef.setMood(state.mood);
  activeCarLightRig = createActiveCarLightRig(scene);

  let blueAsset;
  let purpleAsset;
  let carTemplates = {};
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  try {
    [blueAsset, purpleAsset, carTemplates] = await Promise.all([
      loadSkinAsset('./skins/character-blue.png'),
      loadSkinAsset('./skins/character-purple.png'),
      loadSportsCarTemplates((done, total, label) => {
        if (loadingDesc) {
          loadingDesc.textContent = `Loading sports cars (${done}/${total}): ${label}`;
        }
      }, maxAniso),
    ]);
  } catch (err) {
    errorMessage.textContent = 'Could not load one or both character skin PNG files.';
    loadingOverlay.hidden = true;
    errorOverlay.hidden = false;
    return;
  }

  fpCockpit = createFirstPersonCockpit({ cobalt: blueAsset, violet: purpleAsset });

  cobaltRig = createMinecraftCharacter(blueAsset, {
    extrudeOverlay: true,
    bumpScale: 0.022,
    envMapIntensity: 1.05,
  });
  violetRig = createMinecraftCharacter(purpleAsset, {
    extrudeOverlay: true,
    bumpScale: 0.022,
    envMapIntensity: 1.05,
  });
  tagHeroMeshes(cobaltRig, 'cobalt');
  tagHeroMeshes(violetRig, 'violet');
  scene.add(cobaltRig.root, violetRig.root);

  updateCharacterPose(cobaltRig, DUO_POSES.standoff.blue, 1, 0, false);
  updateCharacterPose(violetRig, DUO_POSES.standoff.purple, 1, 0, false);

  const ringGeo = new THREE.RingGeometry(0.46, 0.56, 28);
  ringGeo.rotateX(-Math.PI / 2);
  selectionRing = new THREE.Mesh(
    ringGeo,
    new THREE.MeshBasicMaterial({ color: '#3b9eff', transparent: true, opacity: 0.65, depthWrite: false })
  );
  selectionRing.position.y = 0.02;
  selectionRing.visible = false;
  scene.add(selectionRing);

  lifeRef = createCityLife(scene, carTemplates);
  lifeRef.setMood(state.mood);

  cinematicDirector = createCinematicDirector({
    overlayEl: cinematicOverlay,
    collageEl: cineCollage,
    flashEl: cineFlash,
    titleWrapEl: cineTitleWrap,
    titleKickerEl: cineTitleKicker,
    titleMainEl: cineTitleMain,
    titleSubEl: cineTitleSub,
    progressFillEl: cineProgressFill,
    timecodeEl: cineTimecode,
    chapterEl: cineChapter,
    replayBtn: cineReplayBtn,
    cleanBtn: cineCleanBtn,
    exitBtn: cineExitBtn,
    speedLinesEl,
    camera,
    bloomPass,
    cityRef,
    lifeRef,
    cobaltRig,
    violetRig,
    fpCockpit,
    activeCarLightRig,
    audio,
    prefersReducedMotion,
    onSetMood: (m) => setMood(m),
    onExitComplete: (snap) => {
      cinematicButtons.forEach((btn) => {
        if (!btn) return;
        btn.classList.remove('is-active');
        btn.setAttribute('aria-pressed', 'false');
      });
      setMood(snap?.mood || 'dusk');
      setPose(snap?.poseKey || 'standoff');
      selectCharacterMode(snap?.activeChar || 'duo');
    },
  });

  loadingOverlay.classList.add('is-hidden');
  setTimeout(() => {
    loadingOverlay.hidden = true;
  }, 360);

  const onResize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    composer.setSize(w, h);
    bloomPass.setSize(w, h);
  };
  window.addEventListener('resize', onResize);

  const clock = new THREE.Clock();
  const focusPos = new THREE.Vector3();

  function animateDriverInCockpit(rig, steerVal, speedRatio, elapsed) {
    rig.pelvis.position.y = 0.52;
    rig.torso.rotation.set(-0.14, 0, -steerVal * 0.08);
    rig.head.rotation.set(0.02, steerVal * 0.24 + (state.motionEnabled ? Math.sin(elapsed * 1.1) * 0.04 : 0), -steerVal * 0.05);
    rig.leftLeg.rotation.x = -1.35;
    rig.leftKnee.rotation.x = 1.18;
    rig.rightLeg.rotation.x = -1.32;
    rig.rightKnee.rotation.x = 1.14;
    rig.leftArm.rotation.set(-1.12 - steerVal * 0.16, 0.18, -0.14);
    rig.leftElbow.rotation.x = -0.32;
    rig.rightArm.rotation.set(-1.12 + steerVal * 0.16, -0.18, 0.14);
    rig.rightElbow.rotation.x = -0.32;
  }

  function updateDrivingCar(car, activeRig, dt, elapsed) {
    const spec = car.drivingSpec;
    const throttle = state.keys.forward ? 1 : 0;
    const brakeInput = state.keys.backward ? 1 : 0;
    const steerInput = (state.keys.left ? 1 : 0) - (state.keys.right ? 1 : 0);
    const sportPlus = state.keys.sprint;
    const handbrake = state.keys.handbrake;

    const maxSpd = sportPlus ? spec.sportSpeed : spec.maxSpeed;
    const accelForce = spec.accel * (sportPlus ? 1.28 : 1.0);
    car.braking = false;

    if (state.motionEnabled) {
      if (throttle > 0) {
        if (car.speed < -0.6) {
          car.speed = Math.min(0, car.speed + spec.brake * dt);
          car.braking = true;
        } else {
          // True supercar thrust curve that keeps pulling viciously all the way past 300+ km/h!
          const topTaper = Math.max(0.28, 1 - Math.max(0, car.speed) / (maxSpd * 1.32));
          car.speed = Math.min(maxSpd, car.speed + accelForce * (sportPlus ? 1.38 : 1.08) * topTaper * dt);
        }
      } else if (brakeInput > 0) {
        if (car.speed > 0.8) {
          car.speed = Math.max(0, car.speed - spec.brake * dt);
          car.braking = true;
        } else {
          car.speed = Math.max(-spec.reverseMax, car.speed - accelForce * 0.65 * dt);
        }
      } else {
        const drag = (4.6 + Math.abs(car.speed) * 0.14) * dt;
        if (Math.abs(car.speed) <= drag) car.speed = 0;
        else car.speed -= Math.sign(car.speed) * drag;
      }

      if (handbrake) {
        car.braking = true;
        const hbDrag = (16.5 + Math.abs(car.speed) * 0.28) * dt;
        if (Math.abs(car.speed) <= hbDrag) car.speed = 0;
        else car.speed -= Math.sign(car.speed) * hbDrag;
      }

      // Smooth steering & drift slip angle
      car.steerAngle = THREE.MathUtils.lerp(car.steerAngle, steerInput, Math.min(1, dt * 8.5));
      const speedAbs = Math.abs(car.speed);
      const speedTurnFactor = Math.min(1, speedAbs / 6.0) * (1 - Math.min(0.55, speedAbs / 135));
      const driftTurnBoost = handbrake && speedAbs > 8 ? 1.52 : 1.0;
      const revSign = car.speed >= -0.15 ? 1 : -1;
      car.rotY += car.steerAngle * spec.turnRate * speedTurnFactor * driftTurnBoost * revSign * dt;

      const targetSlip =
        handbrake && speedAbs > 7.5
          ? car.steerAngle * 0.84
          : car.steerAngle * Math.min(0.24, speedAbs / 125);
      car.driftSlip = THREE.MathUtils.lerp(car.driftSlip, targetSlip, Math.min(1, dt * 6.5));

      // Sub-stepped multi-point collision so 340+ km/h blasts never tunnel into corners!
      const subSteps = speedAbs > 42 ? 2 : 1;
      const stepDt = dt / subSteps;
      let barrierDist = 99;
      let hitWall = false;
      let hitBarrier = false;

      for (let s = 0; s < subSteps; s++) {
        const moveYaw = car.rotY - car.driftSlip * 0.28;
        let nx = car.pos.x + Math.sin(moveYaw) * car.speed * stepDt;
        let nz = car.pos.z + Math.cos(moveYaw) * car.speed * stepDt;

        const centerRes = cityRef.resolveMovement(nx, nz, 1.55);
        barrierDist = Math.min(barrierDist, centerRes.distToEdge);
        if (centerRes.hitBarrier) hitBarrier = true;
        if (Math.hypot(centerRes.x - nx, centerRes.z - nz) > 0.03) hitWall = true;
        nx = centerRes.x;
        nz = centerRes.z;

        const halfSpan = car.instance.dimensions.length * 0.34;
        const fwdX = Math.sin(car.rotY);
        const fwdZ = Math.cos(car.rotY);
        for (const sgn of [1, -1]) {
          const pxCheck = nx + fwdX * halfSpan * sgn;
          const pzCheck = nz + fwdZ * halfSpan * sgn;
          const ptRes = cityRef.resolveMovement(pxCheck, pzCheck, 1.15);
          barrierDist = Math.min(barrierDist, ptRes.distToEdge);
          const dxP = ptRes.x - pxCheck;
          const dzP = ptRes.z - pzCheck;
          if (Math.hypot(dxP, dzP) > 0.025) {
            nx += dxP * 0.72;
            nz += dzP * 0.72;
            hitWall = true;
          }
        }

        const carObsRes = lifeRef.resolveCarObstacles(nx, nz, 1.55, car.id);
        if (carObsRes.hit) {
          nx = carObsRes.x;
          nz = carObsRes.z;
          hitWall = true;
        }
        car.pos.set(nx, 0, nz);
      }

      if (hitBarrier) {
        showStatusNotice('District perimeter reached. Turn back into Midtown avenues.', 1.8);
        if (state.barrierCooldown <= 0) {
          audio.playUiChime('barrier');
          state.barrierCooldown = 0.7;
        }
      }

      if (hitWall) {
        if (Math.abs(car.speed) > 8 && state.bumpCooldown <= 0) {
          audio.playCarBump(Math.min(1, Math.abs(car.speed) / 48));
          state.bumpCooldown = 0.45;
        }
        car.speed *= 0.64;
      }

      // Dynamic suspension pitch & cornering body roll
      const targetPitch = car.braking && car.speed > 2 ? 0.036 : throttle > 0 && car.speed > 0.5 ? -0.026 * (sportPlus ? 1.25 : 1) : 0;
      const targetRoll = -car.steerAngle * Math.min(1, speedAbs / 34) * 0.046;
      car.pitch = targetPitch;
      car.roll = targetRoll;

      // Realistic 6/7-speed automatic transmission + Left-Hand Cockpit Gear Shift Animation + Shift Flames!
      const prevGear = car.gear;
      let nextGear = prevGear;
      let rpmNorm = 0.12;
      if (car.speed < -0.5) {
        nextGear = -1;
        rpmNorm = Math.min(0.85, 0.18 + (Math.abs(car.speed) / spec.reverseMax) * 0.65);
      } else if (speedAbs < 0.4 && throttle === 0) {
        nextGear = 0;
        rpmNorm = 0.11 + Math.sin(elapsed * 4.5) * 0.015;
      } else {
        const spRatio = Math.min(0.999, speedAbs / maxSpd);
        const gearFloat = spRatio * spec.gears;
        nextGear = Math.max(1, Math.min(spec.gears, Math.floor(gearFloat) + 1));
        const inGearFrac = gearFloat - Math.floor(gearFloat);
        rpmNorm = Math.min(1.0, 0.24 + inGearFrac * 0.72 + (throttle > 0 ? 0.06 : -0.05));
      }

      if (nextGear !== prevGear) {
        const isUpshift = nextGear > prevGear;
        // Animate driver's left hand dropping down-left onto the gear shifter on every gear change!
        if (fpCockpit && (nextGear >= 1 || nextGear === -1)) {
          fpCockpit.triggerGearShift(isUpshift);
        }
        if (isUpshift && prevGear >= 1 && throttle > 0) {
          audio.playGearShift(car.carId, true, sportPlus);
          lifeRef.triggerShiftFlame(car.id, car.carId === 'aventador' ? 0.24 : 0.16);
        } else if (!isUpshift && nextGear >= 1 && speedAbs > 14) {
          audio.playGearShift(car.carId, false, sportPlus);
          if (car.carId === 'aventador' || car.carId === 'supra-2025') {
            lifeRef.triggerShiftFlame(car.id, 0.14);
          }
        }
      }
      car.gear = nextGear;
      car.rpmNorm = THREE.MathUtils.lerp(car.rpmNorm, Math.max(0.1, rpmNorm), Math.min(1, dt * 11));

      // Gently recenter First-Person head glance only when driving forward at speed (free look when parked!)
      if (!state.isOrbiting && speedAbs > 4.5) {
        if (state.driveViewMode === 'first') {
          state.fpLookYaw = THREE.MathUtils.lerp(state.fpLookYaw, 0, Math.min(1, dt * 2.4));
          state.fpLookPitch = THREE.MathUtils.lerp(state.fpLookPitch, 0, Math.min(1, dt * 2.4));
        } else {
          const desiredYaw = car.speed >= 0 ? car.rotY + Math.PI : car.rotY;
          state.targetYaw = lerpAngle(state.targetYaw, desiredYaw, Math.min(1, dt * 4.2));
        }
      } else if (!state.isOrbiting && speedAbs > 1.2 && state.driveViewMode === 'third') {
        const desiredYaw = car.speed >= 0 ? car.rotY + Math.PI : car.rotY;
        state.targetYaw = lerpAngle(state.targetYaw, desiredYaw, Math.min(1, dt * 4.2));
      }
      const speedRatio = Math.min(1, speedAbs / spec.sportSpeed);
      if (!state.isOrbiting && state.driveViewMode === 'third') {
        state.targetDist = THREE.MathUtils.lerp(state.targetDist, 8.6 + speedRatio * 2.2, Math.min(1, dt * 3.8));
      }

      // Sync BOTH always-visible top speedometer pill AND collapsible bottom driving HUD!
      const kmh = Math.round(speedAbs * 3.62);
      const gearLabel = car.gear === -1 ? 'R' : car.gear === 0 ? 'N' : String(car.gear);
      const rpmPct = `${Math.round(Math.max(8, Math.min(100, car.rpmNorm * 100)))}%`;

      if (driveTopPill && !driveTopPill.hidden) {
        drivePillKmh.textContent = String(kmh);
        drivePillGear.textContent = gearLabel;
        drivePillRpmFill.style.width = rpmPct;
        drivePillSport.hidden = !sportPlus;
      }
      if (driveHud && !driveHud.hidden) {
        const rpmVal = Math.round(850 + car.rpmNorm * (spec.redlineRpm - 850));
        driveSpeedEl.textContent = String(kmh);
        driveGearEl.textContent = gearLabel;
        driveRpmFill.style.width = rpmPct;
        driveRpmText.textContent = `${rpmVal.toLocaleString()} RPM`;
        driveSportBadge.hidden = !sportPlus;
      }

      // Subtle peripheral velocity streaks only above ~155 km/h (off when motion paused)
      if (speedLinesEl) {
        const streakAlpha =
          state.motionEnabled && !prefersReducedMotion
            ? Math.max(0, Math.min(0.62, ((speedAbs - 42) / 52) * 0.62))
            : 0;
        speedLinesEl.style.opacity = streakAlpha.toFixed(3);
      }

      audio.updateDrivingAudio(
        car.carId,
        car.rpmNorm,
        throttle,
        speedAbs,
        Math.abs(car.driftSlip),
        sportPlus,
        state.motionEnabled
      );

      state.playerPos.copy(car.pos);
      if (state.driveViewMode === 'third') {
        animateDriverInCockpit(activeRig, car.steerAngle, speedRatio, elapsed);
      }
      if (fpCockpit && state.driveViewMode === 'first') {
        fpCockpit.update(dt, elapsed, car.steerAngle, car.rpmNorm, speedRatio, state.motionEnabled, state.mood);
      }
      return barrierDist;
    }

    audio.updateDrivingAudio(car.carId, 0.1, 0, 0, 0, false, false);
    animateDriverInCockpit(activeRig, 0, 0, elapsed);
    if (fpCockpit && state.driveViewMode === 'first') {
      fpCockpit.update(0, elapsed, 0, 0.12, 0, false, state.mood);
    }
    return 99;
  }

  function animate() {
    requestAnimationFrame(animate);

    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;

    if (cinematicDirector && cinematicDirector.isActive()) {
      cinematicDirector.update(dt, elapsed);
      composer.render();
      return;
    }

    const isExplore = state.activeChar === 'cobalt' || state.activeChar === 'violet';

    // 1. Typewriter dialogue reveal paced smoothly alongside spoken neural human voice line
    if (state.activeDialogue) {
      const d = state.activeDialogue;
      if (d.shownChars < d.fullText.length) {
        d.charTimer += dt * 28;
        const nextChars = Math.min(d.fullText.length, Math.floor(d.charTimer));
        if (nextChars > d.shownChars) {
          d.shownChars = nextChars;
          dialogueText.textContent = d.fullText.slice(0, d.shownChars);
        }
      }
    }

    // 2. Player movement (driving supercar OR walking/sitting on foot) + unified nearby detection
    let barrierProximity = 99;
    if (isExplore) {
      const activeRig = state.activeChar === 'cobalt' ? cobaltRig : violetRig;
      const partnerRig = state.activeChar === 'cobalt' ? violetRig : cobaltRig;
      const partnerPose = state.activeChar === 'cobalt' ? DUO_POSES[state.poseKey].purple : DUO_POSES[state.poseKey].blue;

      updateCharacterPose(partnerRig, partnerPose, 1 - Math.exp(-dt * 7), elapsed + 1.2, state.motionEnabled);

      if (state.drivingCar) {
        barrierProximity = updateDrivingCar(state.drivingCar, activeRig, dt, elapsed);
        interactPrompt.hidden = true;
        focusPos.set(state.drivingCar.pos.x, 1.45, state.drivingCar.pos.z);
      } else {
        let moveSpeedRatio = 0;
        const sprinting = state.keys.sprint;

        if (!state.activeDialogue) {
          const inputZ = (state.keys.forward ? 1 : 0) - (state.keys.backward ? 1 : 0);
          const inputX = (state.keys.right ? 1 : 0) - (state.keys.left ? 1 : 0);

          if (inputX !== 0 || inputZ !== 0) {
            if (state.sittingProp) {
              standUpFromBench();
            }

            const camForwardX = -Math.sin(state.orbitYaw);
            const camForwardZ = -Math.cos(state.orbitYaw);
            const camRightX = Math.cos(state.orbitYaw);
            const camRightZ = -Math.sin(state.orbitYaw);

            let dirX = camForwardX * inputZ + camRightX * inputX;
            let dirZ = camForwardZ * inputZ + camRightZ * inputX;
            const len = Math.hypot(dirX, dirZ) || 1;
            dirX /= len;
            dirZ /= len;

            const moveSpeed = sprinting ? 11.5 : 4.6;
            const cityRes = cityRef.resolveMovement(
              state.playerPos.x + dirX * moveSpeed * dt,
              state.playerPos.z + dirZ * moveSpeed * dt,
              0.38
            );
            const carRes = lifeRef.resolveCarObstacles(cityRes.x, cityRes.z, 0.38, null);
            state.playerPos.x = carRes.x;
            state.playerPos.z = carRes.z;
            barrierProximity = cityRes.distToEdge;

            if (cityRes.hitBarrier) {
              showStatusNotice('District perimeter reached. The outer skyline continues beyond this block.', 1.8);
              if (state.barrierCooldown <= 0) {
                audio.playUiChime('barrier');
                state.barrierCooldown = 0.7;
              }
            }

            const targetFaceYaw = Math.atan2(dirX, dirZ);
            state.playerYaw = lerpAngle(state.playerYaw, targetFaceYaw, Math.min(1, dt * 12));
            moveSpeedRatio = 1;
          } else if (!state.sittingProp) {
            const res = cityRef.resolveMovement(state.playerPos.x, state.playerPos.z, 0.38);
            barrierProximity = res.distToEdge;
          }
        }

        if (!state.isGrounded && !state.sittingProp) {
          state.playerVelY -= 17.5 * dt;
          state.playerPos.y += state.playerVelY * dt;
          const groundCheck = cityRef.resolveMovement(
            state.playerPos.x,
            state.playerPos.z,
            0.36,
            state.playerPos.x,
            state.playerPos.z,
            state.playerPos.y
          );
          const floorY = typeof groundCheck.groundY === 'number' ? groundCheck.groundY : 0;
          if (state.playerPos.y <= floorY) {
            state.playerPos.y = floorY;
            state.playerVelY = 0;
            state.isGrounded = true;
            audio.playLand(cityRef.getSurfaceType(state.playerPos.x, state.playerPos.z, floorY));
          }
        }

        activeRig.root.position.copy(state.playerPos);
        activeRig.root.rotation.y = state.playerYaw;
        animateControlledCharacter(activeRig, dt, elapsed, moveSpeedRatio, sprinting);

        if (selectionRing) {
          selectionRing.visible = !state.sittingProp;
          selectionRing.position.x = state.playerPos.x;
          selectionRing.position.z = state.playerPos.z;
        }

        // Unified closest interactable search (NPCs + Partner + World Props + Driveable Sports Cars)
        let bestTarget = null;
        let bestDist = 3.2;

        if (state.sittingProp) {
          interactPromptText.textContent = 'Stand up';
          interactPrompt.hidden = Boolean(state.activeDialogue);
          state.nearbyTarget = { kind: 'prop', data: state.sittingProp };
        } else {
          for (let i = 0; i < lifeRef.npcs.length; i++) {
            const npc = lifeRef.npcs[i];
            const d = npc.rig.root.position.distanceTo(state.playerPos);
            if (d < bestDist) {
              bestDist = d;
              bestTarget = { kind: 'npc', data: npc, label: `Talk to ${npc.name}` };
            }
          }

          const partnerId = state.activeChar === 'cobalt' ? 'violet' : 'cobalt';
          const partnerDist = partnerRig.root.position.distanceTo(state.playerPos);
          if (partnerDist < bestDist) {
            bestDist = partnerDist;
            const pData = { ...PARTNER_PROFILES[partnerId], rig: partnerRig };
            bestTarget = { kind: 'npc', data: pData, label: `Talk to ${pData.name}` };
          }

          const allProps = cityRef.getAllInteractProps();
          for (let i = 0; i < allProps.length; i++) {
            const prop = allProps[i];
            const d = prop.pos.distanceTo(state.playerPos);
            if (d < prop.radius && d < bestDist) {
              bestDist = d;
              bestTarget = { kind: 'prop', data: prop, label: prop.label };
            }
          }

          for (let i = 0; i < lifeRef.parkedCars.length; i++) {
            const carSlot = lifeRef.parkedCars[i];
            const d = carSlot.pos.distanceTo(state.playerPos);
            if (d < carSlot.radius && (!bestTarget || d < bestDist + 2.2)) {
              bestDist = d;
              bestTarget = { kind: 'car', data: carSlot, label: `${carSlot.label} (R to rev)` };
            }
          }

          state.nearbyTarget = bestTarget;
          if (bestTarget && !state.activeDialogue) {
            interactPromptText.textContent = bestTarget.label;
            interactPrompt.hidden = false;
          } else {
            interactPrompt.hidden = true;
          }
        }

        focusPos.set(state.playerPos.x, state.playerPos.y + (state.sittingProp ? 1.05 : 1.28), state.playerPos.z);
      }

      // Live district zone & coordinates readout across the 2000x2000 metropolis
      const zone = cityRef.getDistrictZoneName(state.playerPos.x, state.playerPos.z);
      const rx = Math.round(state.playerPos.x);
      const rz = Math.round(state.playerPos.z);
      const charName = state.activeChar === 'cobalt' ? 'Cobalt' : 'Violet';
      const activityLine = state.drivingCar ? `Driving ${state.drivingCar.shortName}` : `Exploring as ${charName}`;
      const zoneStamp = `${zone} (${rx}, ${rz})|${activityLine}`;
      if (zoneStamp !== state.currentZone) {
        state.currentZone = zoneStamp;
        brandZone.innerHTML = `${zone} (${rx}, ${rz})<br />${activityLine}`;
      }

      // Status toast & cooldown timers
      if (state.barrierCooldown > 0) state.barrierCooldown -= dt;
      if (state.bumpCooldown > 0) state.bumpCooldown -= dt;
      if (state.noticeTimer > 0) {
        state.noticeTimer -= dt;
        statusNotice.hidden = false;
      } else {
        statusNotice.hidden = true;
      }
    } else {
      const poseSpec = DUO_POSES[state.poseKey];
      const poseLerp = 1 - Math.exp(-dt * 7.5);
      updateCharacterPose(cobaltRig, poseSpec.blue, poseLerp, elapsed, state.motionEnabled);
      updateCharacterPose(violetRig, poseSpec.purple, poseLerp, elapsed + 1.35, state.motionEnabled);
      focusPos.set(0, 1.16, 0);
      if (state.noticeTimer > 0) {
        state.noticeTimer -= dt;
        statusNotice.hidden = false;
      } else {
        statusNotice.hidden = true;
      }
    }

    // 3. Update city shadows, barrier shimmer, NPCs, sports cars, spatial Doppler traffic & park boombox
    cityRef.update(dt, elapsed, state.motionEnabled, isExplore ? state.playerPos : null, barrierProximity);
    const talkingId = state.activeDialogue ? state.activeDialogue.actor.id : null;
    lifeRef.update(dt, elapsed, state.motionEnabled, talkingId, isExplore ? state.playerPos : null);
    audio.updateTrafficAudio(
      isExplore ? state.playerPos : focusPos,
      lifeRef.cars,
      lifeRef.parkedCars,
      state.motionEnabled,
      state.drivingCar ? state.drivingCar.id : null
    );
    audio.updateBoombox(dt, isExplore ? state.playerPos : focusPos, cityRef.boomboxProp.pos, state.motionEnabled);

    bloomPass.strength = state.mood === 'night' ? 0.42 : 0.32;

    // Sync real Xenon SpotLight headlight beams & crimson brake glow to driven supercar
    const isDrivingFirst = Boolean(state.drivingCar && state.driveViewMode === 'first');
    if (activeCarLightRig) {
      activeCarLightRig.syncToCar(state.drivingCar, state.mood, state.highBeams, isDrivingFirst);
    }

    // 4. Camera Placement (First-Person Cockpit OR Smooth Orbit/Chase Camera) + Dynamic Speed FOV Warp!
    const driveSpeedRatio = state.drivingCar
      ? Math.min(1, Math.abs(state.drivingCar.speed) / state.drivingCar.drivingSpec.sportSpeed)
      : 0;
    const targetFov = isDrivingFirst
      ? 62 + driveSpeedRatio * 16
      : state.drivingCar
        ? 45 + driveSpeedRatio * 20
        : 44;
    state.currentFov = THREE.MathUtils.lerp(state.currentFov, targetFov, Math.min(1, dt * 6.5));
    if (Math.abs(camera.fov - state.currentFov) > 0.03) {
      camera.fov = state.currentFov;
      camera.updateProjectionMatrix();
    }

    if (isDrivingFirst) {
      const car = state.drivingCar;
      car.instance.root.updateMatrixWorld(true);
      const fpEye = new THREE.Vector3();
      car.instance.fpCameraMount.getWorldPosition(fpEye);

      // Subtle high-speed cabin vibration & natural driver head look-around (steering wheel stays bolted to car!)
      const vib = state.motionEnabled && driveSpeedRatio > 0.35 ? Math.sin(elapsed * 46) * 0.005 * driveSpeedRatio : 0;
      const carHeading = car.rotY + car.driftSlip * 0.36;
      const lookYaw = carHeading + state.fpLookYaw;
      const lookPitch = -0.11 - car.pitch * 0.65 + state.fpLookPitch;

      camera.position.set(fpEye.x, fpEye.y + vib, fpEye.z);
      const lookDist = 18;
      const lookX = fpEye.x + Math.sin(lookYaw) * Math.cos(lookPitch) * lookDist;
      const lookY = fpEye.y + Math.sin(lookPitch) * lookDist;
      const lookZ = fpEye.z + Math.cos(lookYaw) * Math.cos(lookPitch) * lookDist;
      camera.lookAt(lookX, lookY, lookZ);
    } else {
      const orbitLerp = 1 - Math.exp(-dt * 7.5);
      state.orbitYaw = THREE.MathUtils.lerp(state.orbitYaw, state.targetYaw, orbitLerp);
      state.orbitPitch = THREE.MathUtils.lerp(state.orbitPitch, state.targetPitch, orbitLerp);
      state.orbitDist = THREE.MathUtils.lerp(state.orbitDist, state.targetDist, orbitLerp);

      const px = !isExplore && state.motionEnabled && !state.isOrbiting ? state.pointerX * 0.08 : 0;
      const py = !isExplore && state.motionEnabled && !state.isOrbiting ? state.pointerY * 0.035 : 0;

      const yaw = state.orbitYaw + px;
      const pitch = THREE.MathUtils.clamp(state.orbitPitch - py, 0.04, 0.72);
      const horiz = Math.cos(pitch) * state.orbitDist;
      const chaseVib =
        state.drivingCar && state.motionEnabled && driveSpeedRatio > 0.45
          ? Math.sin(elapsed * 42) * 0.014 * driveSpeedRatio
          : 0;

      camera.position.set(
        focusPos.x + Math.sin(yaw) * horiz,
        focusPos.y + Math.sin(pitch) * state.orbitDist + chaseVib,
        focusPos.z + Math.cos(yaw) * horiz
      );
      camera.lookAt(focusPos);
    }

    composer.render();
  }

  window.__TIKTOK_RENDER__ = {
    ready: true,
    start() {
      appEl.dataset.mode = 'cinematic';
      cinematicDirector.enterOfflineRenderMode();
    },
    step(t, dt = 1 / 30) {
      cinematicDirector.stepOfflineFrame(t, dt);
      composer.render();
      return cinematicDirector.getExportOverlayState();
    },
  };

  if (isOfflineTikTok) {
    window.__TIKTOK_RENDER__.start();
    window.__TIKTOK_RENDER__.step(0, 1 / 30);
    return;
  }

  animate();
}

bindUIEvents();
bootCityShowcase();
