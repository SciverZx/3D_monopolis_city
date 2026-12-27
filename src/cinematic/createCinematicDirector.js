import * as THREE from 'three';
import { DUO_POSES, updateCharacterPose } from '../characters/createMinecraftCharacter.js';
import { setFirstPersonCarInterior } from '../world/createSportsCars.js';

/**
 * Exact millisecond beat map extracted from the reference audio track (23.313s, ~118.8 BPM):
 * - 0.00s - 5.64s : Airy vocal build ("I was down but now I'm...") -> Kinetic titles + duo silhouette + car pass
 * - 5.64s - 7.16s : Huge 5.70s sub-bass slam ("UP!") + 8 rapid 150ms CapCut strip/collage hits
 * - 7.16s - 18.53s: Full heavy drop montage locked to exact kicks, snares, 4-hit bass stabs & Night switch
 * - 18.53s - 20.04s: Second 4-hit heavy bass cascade ("up, up, up, up") -> Rapid collage burst
 * - 20.04s - 23.31s: Hero finale pullback on Cobalt & Violet + Golden Dusk resolve
 */
export const CINEMATIC_DURATION = 23.32;

// Exact heavy kick & snare timestamps (seconds) from waveform FFT/flux analysis for FOV/bloom/roll punches
const BEAT_HITS = [
  { t: 5.70, strength: 1.0, flash: 0.42 },
  { t: 7.16, strength: 0.95, flash: 0.36 },
  { t: 7.92, strength: 0.55, flash: 0.08 },
  { t: 8.16, strength: 0.92, flash: 0.28 },
  { t: 8.67, strength: 0.72, flash: 0.14 },
  { t: 9.68, strength: 0.85, flash: 0.22 },
  { t: 10.45, strength: 0.82, flash: 0.24 },
  { t: 10.69, strength: 0.90, flash: 0.28 },
  { t: 10.95, strength: 0.84, flash: 0.24 },
  { t: 11.20, strength: 0.94, flash: 0.32 },
  { t: 11.96, strength: 0.68, flash: 0.14 },
  { t: 12.20, strength: 1.0, flash: 0.50 },
  { t: 12.71, strength: 0.65, flash: 0.10 },
  { t: 12.97, strength: 0.86, flash: 0.24 },
  { t: 13.72, strength: 0.70, flash: 0.12 },
  { t: 14.22, strength: 0.94, flash: 0.36 },
  { t: 14.49, strength: 0.65, flash: 0.10 },
  { t: 14.73, strength: 0.92, flash: 0.26 },
  { t: 14.99, strength: 0.68, flash: 0.12 },
  { t: 15.24, strength: 0.94, flash: 0.32 },
  { t: 16.00, strength: 0.72, flash: 0.14 },
  { t: 16.24, strength: 0.92, flash: 0.34 },
  { t: 17.78, strength: 0.74, flash: 0.14 },
  { t: 18.53, strength: 1.0, flash: 0.42 },
  { t: 18.77, strength: 0.86, flash: 0.22 },
  { t: 19.03, strength: 0.88, flash: 0.24 },
  { t: 19.28, strength: 0.92, flash: 0.28 },
  { t: 20.04, strength: 0.95, flash: 0.38 },
  { t: 20.79, strength: 0.78, flash: 0.16 },
  { t: 21.05, strength: 0.70, flash: 0.12 },
  { t: 21.80, strength: 0.90, flash: 0.34 },
];

// Rapid CapCut-style horizontal strip & collage pop-ins locked to the two "up, up, up, up" cascades
const CASCADE_1_CARDS = [
  { t: 5.70, src: './cinematic/c4.jpg', layout: 'strip-1', caption: 'AVENTADOR V12' },
  { t: 5.90, src: './cinematic/c3.jpg', layout: 'strip-2', caption: 'AUDI R8 V10' },
  { t: 6.07, src: './cinematic/c8.jpg', layout: 'strip-3', caption: 'KUHL GR SUPRA' },
  { t: 6.24, src: './cinematic/c5.jpg', layout: 'strip-4', caption: 'NIGHT XENON' },
  { t: 6.39, src: './cinematic/c7.jpg', layout: 'card-tl', caption: 'COCKPIT VIEW' },
  { t: 6.54, src: './cinematic/c2.jpg', layout: 'card-tr', caption: 'DUAL STANCE' },
  { t: 6.70, src: './cinematic/c9.jpg', layout: 'card-bl', caption: '340 KM/H RUN' },
  { t: 6.84, src: './cinematic/c6.jpg', layout: 'card-br', caption: 'MIDTOWN GRID' },
  { t: 6.98, src: './cinematic/c1.jpg', layout: 'card-center', caption: 'UP!' },
];

const CASCADE_2_CARDS = [
  { t: 18.53, src: './cinematic/c5.jpg', layout: 'strip-1', caption: 'MIDNIGHT RUN' },
  { t: 18.77, src: './cinematic/c7.jpg', layout: 'strip-2', caption: 'V12 COCKPIT' },
  { t: 19.03, src: './cinematic/c8.jpg', layout: 'strip-3', caption: 'GEAR SHIFT' },
  { t: 19.28, src: './cinematic/c9.jpg', layout: 'strip-4', caption: 'FULL THROTTLE' },
  { t: 19.52, src: './cinematic/c4.jpg', layout: 'card-tl', caption: 'TIMES PLAZA' },
  { t: 19.74, src: './cinematic/c2.jpg', layout: 'card-br', caption: 'DUO METROPOLIS' },
];

// Kinetic intro & outro titles matching the reference CapCut travel/city aesthetic
const TITLE_CUES = [
  { start: 0.30, end: 1.56, kicker: 'CHAPTER 01', main: 'A CITY IN MOTION', sub: 'TIMES PLAZA / BLOCK 02' },
  { start: 1.59, end: 3.06, kicker: 'COBALT & VIOLET', main: 'EXPLORE THE CITY', sub: '12 VOICED CITIZENS / 4 SUPERCARS' },
  { start: 3.11, end: 5.56, kicker: '2000x2000 BLOCKS', main: 'MIDTOWN METROPOLIS', sub: 'AVENTADOR V12 / AUDI R8 / KUHL SUPRA' },
  { start: 12.22, end: 13.95, kicker: 'MIDNIGHT SWITCH', main: 'NEON HORIZON', sub: 'WET ASPHALT / XENON HIGH BEAMS' },
  { start: 21.80, end: 23.32, kicker: 'PLAYABLE 3D SHOWCASE', main: 'DUO METROPOLIS', sub: 'EXPLORE / INTERACT / DRIVE' },
];

// Named beat sections shown subtly in the bottom letterbox status readout
const CHAPTER_LABELS = [
  { t: 0.00, label: '01 / INTRO SILHOUETTE' },
  { t: 5.68, label: '02 / UP CASCADE' },
  { t: 7.16, label: '03 / SKYLINE DROP' },
  { t: 8.16, label: '04 / SUPERCAR ROW' },
  { t: 9.68, label: '05 / STREET LIFE' },
  { t: 10.45, label: '06 / 4-CAR STROBE' },
  { t: 11.20, label: '07 / R8 V10 CHASE' },
  { t: 12.20, label: '08 / NIGHT DROP' },
  { t: 14.22, label: '09 / COCKPIT SHIFT' },
  { t: 15.24, label: '10 / XENON DRIFT' },
  { t: 16.24, label: '11 / AERIAL GRID' },
  { t: 18.53, label: '12 / FINALE CASCADE' },
  { t: 20.04, label: '13 / DUO RESOLVE' },
];

function easeOutCubic(x) {
  const c = Math.max(0, Math.min(1, x));
  return 1 - Math.pow(1 - c, 3);
}

function easeInOutQuad(x) {
  const c = Math.max(0, Math.min(1, x));
  return c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2;
}

function lerpVec(out, a, b, alpha) {
  out.set(
    THREE.MathUtils.lerp(a[0], b[0], alpha),
    THREE.MathUtils.lerp(a[1], b[1], alpha),
    THREE.MathUtils.lerp(a[2], b[2], alpha)
  );
  return out;
}

export function createCinematicDirector(deps) {
  const {
    overlayEl,
    collageEl,
    flashEl,
    titleWrapEl,
    titleKickerEl,
    titleMainEl,
    titleSubEl,
    progressFillEl,
    timecodeEl,
    chapterEl,
    replayBtn,
    cleanBtn,
    exitBtn,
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
    onSetMood,
    onExitComplete,
  } = deps;

  let active = false;
  let audioReady = false;
  let finished = false;
  let cleanFrame = false;
  let offlineRenderMode = false;
  let simTime = 0;
  let lastBeatIdx = -1;
  let lastTitleIdx = -1;
  let lastChapterIdx = -1;
  let activeCascadeId = 0;
  let shownCascadeCount = 0;
  let cineMood = 'dusk';
  let cinePose = 'standoff';
  let fpAttachedCar = null;
  let firedEvents = new Set();

  // Beat punch envelope state (decays rapidly after each kick/snare)
  let beatPulse = 0;
  let flashAlpha = 0;
  let rollImpulse = 0;

  // Saved world snapshot for zero-artifact restoration on exit
  let snapshot = null;

  const camPos = new THREE.Vector3();
  const camLook = new THREE.Vector3();
  const fpEye = new THREE.Vector3();
  const focusPos = new THREE.Vector3();

  // Preload collage card images quietly in background so cascade frames pop in with 0ms delay
  const preloaded = [];
  function preloadCardImages() {
    if (preloaded.length > 0) return;
    const urls = new Set([
      ...CASCADE_1_CARDS.map((c) => c.src),
      ...CASCADE_2_CARDS.map((c) => c.src),
    ]);
    urls.forEach((src) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
      preloaded.push(img);
    });
  }

  function findSlot(id) {
    return lifeRef?.parkedCars?.find((p) => p.id === id) || null;
  }

  function detachCinematicFpCockpit() {
    if (fpAttachedCar) {
      setFirstPersonCarInterior(fpAttachedCar.instance, false);
      fpAttachedCar = null;
    }
    if (fpCockpit) {
      fpCockpit.root.visible = false;
      if (fpCockpit.root.parent) fpCockpit.root.parent.remove(fpCockpit.root);
    }
  }

  function attachCinematicFpCockpit(carSlot) {
    if (!carSlot || !fpCockpit || fpAttachedCar === carSlot) return;
    detachCinematicFpCockpit();
    setFirstPersonCarInterior(carSlot.instance, true);
    const wp = carSlot.instance.spec.cockpit.wheelPos;
    carSlot.instance.bodyPivot.add(fpCockpit.root);
    fpCockpit.root.position.set(wp[0], wp[1], wp[2]);
    fpCockpit.root.rotation.set(0, 0, 0);
    fpCockpit.setCharacter('cobalt');
    fpCockpit.setDriveSide(wp[0] >= 0);
    fpCockpit.setCarAccent(carSlot.instance.spec.accentColor);
    fpCockpit.root.visible = true;
    fpAttachedCar = carSlot;
  }

  function clearCollage() {
    if (collageEl) {
      collageEl.innerHTML = '';
      collageEl.classList.remove('is-active');
    }
    activeCascadeId = 0;
    shownCascadeCount = 0;
  }

  function syncCascade(t) {
    if (!collageEl) return;
    let list = null;
    let id = 0;
    if (t >= 5.66 && t < 7.16) {
      list = CASCADE_1_CARDS;
      id = 1;
    } else if (t >= 18.50 && t < 20.04) {
      list = CASCADE_2_CARDS;
      id = 2;
    }

    if (id === 0) {
      if (activeCascadeId !== 0) clearCollage();
      return;
    }

    if (id !== activeCascadeId) {
      collageEl.innerHTML = '';
      collageEl.classList.add('is-active');
      activeCascadeId = id;
      shownCascadeCount = 0;
    }

    while (shownCascadeCount < list.length && t >= list[shownCascadeCount].t) {
      const card = list[shownCascadeCount];
      const item = document.createElement('figure');
      item.className = `cine-card cine-${card.layout}`;
      item.dataset.appearAt = String(card.t);
      item.innerHTML = `<img src="${card.src}" alt="" loading="eager" /><figcaption>${card.caption}</figcaption>`;
      collageEl.appendChild(item);
      shownCascadeCount++;
    }

    // In deterministic frame-by-frame render mode, drive exact card slam progress from simTime!
    if (offlineRenderMode) {
      const children = collageEl.children;
      for (let i = 0; i < children.length; i++) {
        const el = children[i];
        const t0 = Number(el.dataset.appearAt || 0);
        const age = Math.max(0, t - t0);
        const p = easeOutCubic(Math.min(1, age / 0.21));
        const isCenter = el.classList.contains('cine-card-center');
        const rot = getComputedStyle(el).getPropertyValue('--cine-rot').trim() || '0deg';
        el.style.animation = 'none';
        el.style.opacity = String(Math.min(1, p * 1.4));
        if (isCenter) {
          const sc = THREE.MathUtils.lerp(1.18, 1.0, p);
          el.style.transform = `translate(-50%, -50%) scale(${sc.toFixed(4)})`;
        } else {
          const sc = THREE.MathUtils.lerp(1.14, 1.0, p);
          const ty = THREE.MathUtils.lerp(22, 0, p);
          el.style.transform = `scale(${sc.toFixed(4)}) translateY(${ty.toFixed(2)}px) rotate(${rot})`;
        }
      }
    }
  }

  function syncTitle(t) {
    if (!titleWrapEl) return;
    let foundIdx = -1;
    for (let i = 0; i < TITLE_CUES.length; i++) {
      if (t >= TITLE_CUES[i].start && t <= TITLE_CUES[i].end) {
        foundIdx = i;
        break;
      }
    }
    if (foundIdx === lastTitleIdx) return;
    lastTitleIdx = foundIdx;

    if (foundIdx === -1) {
      titleWrapEl.classList.remove('is-visible');
      if (offlineRenderMode) {
        titleWrapEl.style.opacity = '0';
      }
      return;
    }

    const cue = TITLE_CUES[foundIdx];
    titleKickerEl.textContent = cue.kicker;
    titleMainEl.textContent = cue.main;
    titleSubEl.textContent = cue.sub;
    titleWrapEl.classList.remove('is-visible');
    void titleWrapEl.offsetWidth;
    titleWrapEl.classList.add('is-visible');
  }

  function syncTitleOfflineEnvelope(t) {
    if (!offlineRenderMode || !titleWrapEl || lastTitleIdx === -1) return;
    const cue = TITLE_CUES[lastTitleIdx];
    const inP = easeOutCubic(Math.min(1, Math.max(0, (t - cue.start) / 0.24)));
    const outP = cue.end >= CINEMATIC_DURATION - 0.05
      ? 1
      : easeOutCubic(Math.min(1, Math.max(0, (cue.end - t) / 0.18)));
    const alpha = Math.min(inP, outP);
    const sc = THREE.MathUtils.lerp(0.95, 1.0, inP);
    titleWrapEl.style.transition = 'none';
    titleWrapEl.style.opacity = alpha.toFixed(4);
    titleWrapEl.style.transform = `scale(${sc.toFixed(4)})`;
  }

  function syncChapter(t) {
    if (!chapterEl) return;
    let idx = 0;
    for (let i = CHAPTER_LABELS.length - 1; i >= 0; i--) {
      if (t >= CHAPTER_LABELS[i].t) {
        idx = i;
        break;
      }
    }
    if (idx !== lastChapterIdx) {
      lastChapterIdx = idx;
      chapterEl.textContent = CHAPTER_LABELS[idx].label;
    }
  }

  function setCinematicMood(mood) {
    if (cineMood === mood) return;
    cineMood = mood;
    onSetMood(mood);
  }

  function resetParkedCarsToShowcase() {
    if (!lifeRef) return;
    lifeRef.parkedCars.forEach((p) => {
      p.pos.copy(p.spawnPos);
      p.rotY = p.spawnRotY;
      p.speed = 0;
      p.steerAngle = 0;
      p.driftSlip = 0;
      p.pitch = 0;
      p.roll = 0;
      p.braking = false;
      p.instance.root.position.copy(p.pos);
      p.instance.root.rotation.y = p.rotY;
      if (p.instance.padRingGroup) p.instance.padRingGroup.visible = true;
    });
  }

  function setCleanFrame(next) {
    cleanFrame = Boolean(next);
    if (overlayEl) overlayEl.classList.toggle('is-clean-frame', cleanFrame);
    if (cleanBtn) {
      cleanBtn.textContent = cleanFrame ? 'Show Bar [H]' : 'Clean Frame [H]';
      cleanBtn.setAttribute('aria-pressed', String(cleanFrame));
      cleanBtn.classList.toggle('is-active', cleanFrame);
    }
  }

  function resetPlaybackState() {
    finished = false;
    simTime = 0;
    lastBeatIdx = -1;
    lastTitleIdx = -1;
    lastChapterIdx = -1;
    beatPulse = 0;
    flashAlpha = 0;
    rollImpulse = 0;
    cinePose = 'standoff';
    firedEvents.clear();
    clearCollage();
    detachCinematicFpCockpit();
    resetParkedCarsToShowcase();

    if (cobaltRig && violetRig) {
      cobaltRig.root.visible = true;
      violetRig.root.visible = true;
      cobaltRig.root.scale.setScalar(1.0);
      violetRig.root.scale.setScalar(1.0);
      updateCharacterPose(cobaltRig, DUO_POSES.standoff.blue, 1, 0, false);
      updateCharacterPose(violetRig, DUO_POSES.standoff.purple, 1, 0, false);
    }

    cineMood = 'dusk';
    onSetMood('dusk');

    if (overlayEl) overlayEl.classList.remove('is-finished');
    if (titleWrapEl) titleWrapEl.classList.remove('is-visible');
    if (flashEl) flashEl.style.opacity = '0';
    if (speedLinesEl) speedLinesEl.style.opacity = '0';
  }

  async function start(userSnapshot) {
    if (active) {
      replay();
      return;
    }

    preloadCardImages();

    // Save exact car coordinates so stopping cinematic restores the world untouched
    const savedCars = (lifeRef?.parkedCars || []).map((p) => ({
      id: p.id,
      pos: p.pos.clone(),
      rotY: p.rotY,
      padVisible: p.instance.padRingGroup ? p.instance.padRingGroup.visible : true,
    }));
    snapshot = { ...userSnapshot, savedCars };

    active = true;
    audioReady = false;
    setCleanFrame(false);
    resetPlaybackState();
    if (chapterEl) chapterEl.textContent = 'SYNCING AUDIO TRACK...';

    if (overlayEl) {
      overlayEl.hidden = false;
      requestAnimationFrame(() => overlayEl.classList.add('is-open'));
    }

    // Start exact audio track locked to Web Audio clock before advancing beat timeline
    if (audio) {
      await audio.startCinematicTrack(() => {
        if (active) {
          finished = true;
          if (overlayEl) overlayEl.classList.add('is-finished');
        }
      });
    }
    if (active) {
      simTime = 0;
      audioReady = true;
    }
  }

  async function replay() {
    if (!active) return;
    audioReady = false;
    resetPlaybackState();
    if (audio) {
      await audio.startCinematicTrack(() => {
        if (active) {
          finished = true;
          if (overlayEl) overlayEl.classList.add('is-finished');
        }
      });
    }
    if (active) {
      simTime = 0;
      audioReady = true;
    }
  }

  function stop() {
    if (!active) return;
    active = false;
    audioReady = false;
    finished = false;

    if (audio) audio.stopCinematicTrack();
    clearCollage();
    detachCinematicFpCockpit();
    if (activeCarLightRig) activeCarLightRig.syncToCar(null, snapshot?.mood || 'dusk', false, false);
    if (speedLinesEl) speedLinesEl.style.opacity = '0';
    if (flashEl) flashEl.style.opacity = '0';
    if (titleWrapEl) titleWrapEl.classList.remove('is-visible');

    if (overlayEl) {
      overlayEl.classList.remove('is-open', 'is-finished', 'is-clean-frame');
      overlayEl.hidden = true;
    }

    // Restore parked supercars to exact pre-cinematic spots
    if (snapshot?.savedCars && lifeRef) {
      snapshot.savedCars.forEach((sc) => {
        const slot = findSlot(sc.id);
        if (!slot) return;
        slot.pos.copy(sc.pos);
        slot.rotY = sc.rotY;
        slot.speed = 0;
        slot.steerAngle = 0;
        slot.driftSlip = 0;
        slot.pitch = 0;
        slot.roll = 0;
        slot.braking = false;
        slot.instance.root.position.copy(slot.pos);
        slot.instance.root.rotation.y = slot.rotY;
        if (slot.instance.padRingGroup) slot.instance.padRingGroup.visible = sc.padVisible;
      });
    }

    if (cobaltRig) cobaltRig.root.visible = true;
    if (violetRig) violetRig.root.visible = true;
    camera.rotation.z = 0;

    const snap = snapshot;
    snapshot = null;
    if (onExitComplete) onExitComplete(snap);
  }

  function fireOnce(key, fn) {
    if (firedEvents.has(key)) return;
    firedEvents.add(key);
    fn();
  }

  function update(dt, elapsed) {
    if (!active) return false;

    // Sample-accurate time from Web Audio when playing; clean dt fallback if audio unavailable
    if (audioReady && !finished) {
      const audioTime = audio ? audio.getCinematicTime() : null;
      if (typeof audioTime === 'number') {
        simTime = audioTime;
      } else {
        simTime += dt;
      }
    }

    if (simTime >= CINEMATIC_DURATION) {
      simTime = CINEMATIC_DURATION;
      if (!finished) {
        finished = true;
        if (overlayEl) overlayEl.classList.add('is-finished');
      }
    }

    const t = simTime;

    // 1. Trigger exact beat punches (FOV kick, bloom flash, crisp micro camera roll)
    while (lastBeatIdx + 1 < BEAT_HITS.length && t >= BEAT_HITS[lastBeatIdx + 1].t) {
      lastBeatIdx++;
      const hit = BEAT_HITS[lastBeatIdx];
      beatPulse = Math.max(beatPulse, hit.strength);
      flashAlpha = Math.max(flashAlpha, prefersReducedMotion ? hit.flash * 0.25 : hit.flash);
      rollImpulse = (lastBeatIdx % 2 === 0 ? 1 : -1) * hit.strength * (prefersReducedMotion ? 0.004 : 0.022);
    }

    beatPulse = Math.max(0, beatPulse - dt * 4.8);
    flashAlpha = Math.max(0, flashAlpha - dt * 3.4);
    rollImpulse = THREE.MathUtils.lerp(rollImpulse, 0, Math.min(1, dt * 10));

    if (flashEl) {
      flashEl.style.opacity = flashAlpha.toFixed(3);
    }

    // 2. Sync CapCut cascade strips, kinetic titles, chapter label & progress bar
    syncCascade(t);
    syncTitle(t);
    syncTitleOfflineEnvelope(t);
    syncChapter(t);

    if (progressFillEl) {
      progressFillEl.style.width = `${Math.min(100, (t / CINEMATIC_DURATION) * 100).toFixed(2)}%`;
    }
    if (timecodeEl) {
      const mm = Math.floor(t / 60);
      const ss = (t % 60).toFixed(1).padStart(4, '0');
      timecodeEl.textContent = `${String(mm).padStart(2, '0')}:${ss} / 00:23.3`;
    }

    // 3. Choreographed 3D world lighting, poses, live supercar stunts, and camera cuts!
    const aventador = findSlot('showcase-aventador');
    const supra24 = findSlot('showcase-supra2024');
    const audiR8 = findSlot('showcase-audir8');
    const supra25 = findSlot('showcase-supra2025');

    let targetFov = 44;
    let streakAlpha = 0;
    let activeLightCar = null;
    let activeLightHigh = false;
    let activeLightFirst = false;

    // Default hero pose
    if (t >= 12.20 && t < 20.04) {
      cinePose = 'guard';
    } else {
      cinePose = 'standoff';
    }

    // Mood switching locked right onto the 12.20s snare & 21.80s golden finale beat!
    if (t < 12.20) {
      setCinematicMood('dusk');
    } else if (t < 21.80) {
      setCinematicMood('night');
    } else {
      setCinematicMood('dusk');
    }

    // Keep characters posed & alive
    if (cobaltRig && violetRig) {
      const poseSpec = DUO_POSES[cinePose];
      const poseLerp = 1 - Math.exp(-dt * 10);
      updateCharacterPose(cobaltRig, poseSpec.blue, poseLerp, elapsed, true);
      updateCharacterPose(violetRig, poseSpec.purple, poseLerp, elapsed + 1.2, true);
    }

    // Manage First-Person cockpit attachment strictly during Shot 8 (14.22s - 15.24s)
    const inCockpitShot = t >= 14.22 && t < 15.24 && Boolean(supra25);
    if (!inCockpitShot && fpAttachedCar) {
      detachCinematicFpCockpit();
    }

    // === SHOT TIMELINE ===
    if (t < 5.68) {
      // SHOT 0 (0.00 - 5.68s): Moody wide dark silhouette behind Cobalt & Violet + supercar streak behind!
      const u = easeInOutQuad(t / 5.68);
      lerpVec(camPos, [-1.4, 1.38, 7.6], [1.25, 1.52, 4.45], u);
      lerpVec(camLook, [0, 1.32, -4.0], [0, 1.28, -0.4], u);
      targetFov = THREE.MathUtils.lerp(42, 46, u);

      // Choreograph Audi R8 rocketing across the background crosswalk right around 2.1s - 4.8s
      if (audiR8 && t >= 1.9 && t <= 5.4) {
        const passU = (t - 1.9) / 3.5;
        audiR8.pos.set(THREE.MathUtils.lerp(-52, 52, passU), 0, -28);
        audiR8.rotY = Math.PI / 2;
        audiR8.speed = 32;
        audiR8.instance.root.position.copy(audiR8.pos);
        audiR8.instance.root.rotation.y = audiR8.rotY;
        if (audiR8.instance.padRingGroup) audiR8.instance.padRingGroup.visible = false;
        activeLightCar = audiR8;
        activeLightHigh = true;
      }
      focusPos.set(0, 1.2, 0);
    } else if (t < 7.16) {
      // SHOT 1 (5.68 - 7.16s): Fast upward crane behind Cascade 1 ("up, up, up, up")
      const u = easeOutCubic((t - 5.68) / 1.48);
      lerpVec(camPos, [0.4, 1.2, 5.2], [9.5, 14.5, 16.0], u);
      lerpVec(camLook, [0, 3.2, -16], [0, 11.0, -34], u);
      targetFov = 54 + beatPulse * 6;
      focusPos.set(0, 4, -10);
    } else if (t < 8.16) {
      // SHOT 2 (7.16 - 8.16s): MAIN DROP HIT 1 - Dramatic swoop dive down Times Plaza skyscrapers!
      const u = easeOutCubic((t - 7.16) / 1.0);
      lerpVec(camPos, [-14.0, 17.5, 22.0], [-4.8, 2.6, 8.8], u);
      lerpVec(camLook, [0, 4.5, -6.0], [0, 1.5, -12.0], u);
      targetFov = 50 - u * 6 + beatPulse * 8;
      streakAlpha = 0.28 * (1 - u);
      focusPos.set(0, 2, -4);
    } else if (t < 9.68) {
      // SHOT 3 (8.16 - 9.68s): Low hero tracking sweep across Aventador Roadster & 2024 KUHL GR Supra!
      fireOnce('reset-show-3', () => {
        if (audiR8) {
          audiR8.pos.copy(audiR8.spawnPos);
          audiR8.rotY = audiR8.spawnRotY;
          audiR8.speed = 0;
          audiR8.instance.root.position.copy(audiR8.pos);
          audiR8.instance.root.rotation.y = audiR8.rotY;
          if (audiR8.instance.padRingGroup) audiR8.instance.padRingGroup.visible = true;
        }
      });
      if (t >= 8.66) {
        fireOnce('flame-867', () => {
          if (aventador) {
            lifeRef.triggerCarRev(aventador.id);
            lifeRef.triggerShiftFlame(aventador.id, 0.42);
          }
          if (supra24) {
            lifeRef.triggerCarRev(supra24.id);
            lifeRef.triggerShiftFlame(supra24.id, 0.38);
          }
        });
      }
      const u = easeInOutQuad((t - 8.16) / 1.52);
      lerpVec(camPos, [-11.5, 1.38, -7.8], [10.8, 1.48, -8.2], u);
      lerpVec(camLook, [-3.4, 0.96, -17.4], [3.6, 0.96, -17.4], u);
      targetFov = 42 + beatPulse * 7;
      focusPos.set(0, 1, -17.4);
    } else if (t < 10.45) {
      // SHOT 4 (9.68 - 10.45s): Street-level glide past Block Cafe & voiced citizens
      const u = easeOutCubic((t - 9.68) / 0.77);
      lerpVec(camPos, [-16.8, 1.55, -8.5], [-8.8, 1.48, -11.6], u);
      lerpVec(camLook, [-11.5, 1.25, -13.4], [-11.6, 1.32, -13.4], u);
      targetFov = 42 + beatPulse * 6;
      focusPos.set(-11.5, 1.2, -13.4);
    } else if (t < 11.20) {
      // SHOT 5 (10.45 - 11.20s): 4-BEAT SUPERCAR STROBE LOCKED TO 10.45 / 10.69 / 10.95 / 11.20!
      if (t < 10.69) {
        const u = (t - 10.45) / 0.24;
        lerpVec(camPos, [-8.9, 0.96, -13.2], [-8.2, 0.98, -13.8], u);
        camLook.set(-5.4, 0.86, -17.4);
        activeLightCar = aventador;
        activeLightHigh = true;
        targetFov = 36 + beatPulse * 8;
      } else if (t < 10.95) {
        fireOnce('flame-1069', () => {
          if (supra24) lifeRef.triggerShiftFlame(supra24.id, 0.28);
        });
        const u = (t - 10.69) / 0.26;
        lerpVec(camPos, [9.2, 1.02, -13.4], [8.5, 1.05, -14.1], u);
        camLook.set(5.4, 0.88, -17.4);
        activeLightCar = supra24;
        activeLightHigh = true;
        targetFov = 36 + beatPulse * 8;
      } else {
        fireOnce('flame-1095', () => {
          if (audiR8) lifeRef.triggerShiftFlame(audiR8.id, 0.28);
        });
        const u = (t - 10.95) / 0.25;
        lerpVec(camPos, [-8.9, 0.98, 13.4], [-8.2, 1.02, 14.0], u);
        camLook.set(-5.4, 0.86, 17.4);
        activeLightCar = audiR8;
        activeLightHigh = true;
        targetFov = 36 + beatPulse * 8;
      }
      focusPos.copy(camLook);
    } else if (t < 12.20) {
      // SHOT 6 (11.20 - 12.20s): High-speed Audi R8 V10 Manhattan Avenue canyon chase!
      const u = (t - 11.20) / 1.0;
      if (audiR8) {
        const zRun = THREE.MathUtils.lerp(24, -44, u);
        audiR8.pos.set(-28.0, 0, zRun);
        audiR8.rotY = Math.PI;
        audiR8.speed = 68;
        audiR8.roll = -0.024;
        audiR8.pitch = -0.025;
        audiR8.instance.root.position.copy(audiR8.pos);
        audiR8.instance.root.rotation.y = audiR8.rotY;
        if (audiR8.instance.padRingGroup) audiR8.instance.padRingGroup.visible = false;
        if (t >= 11.94) {
          fireOnce('flame-1196', () => lifeRef.triggerShiftFlame(audiR8.id, 0.30));
        }
        camPos.set(-28.0 + 3.2 - u * 0.8, 1.32, zRun + 7.4);
        camLook.set(-28.0, 1.05, zRun - 8.0);
        activeLightCar = audiR8;
        activeLightHigh = true;
        focusPos.copy(audiR8.pos);
      }
      targetFov = 58 + beatPulse * 7;
      streakAlpha = 0.44;
    } else if (t < 13.03) {
      // SHOT 7A (12.20 - 13.03s): HARD SNARE NIGHT MODE SWITCH! Cobalt & Violet Guard pose on mirror-wet Times Plaza!
      fireOnce('restore-r8-1220', () => {
        if (audiR8) {
          audiR8.pos.copy(audiR8.spawnPos);
          audiR8.rotY = audiR8.spawnRotY;
          audiR8.speed = 0;
          audiR8.pitch = 0;
          audiR8.roll = 0;
          audiR8.instance.root.position.copy(audiR8.pos);
          audiR8.instance.root.rotation.y = audiR8.rotY;
          if (audiR8.instance.padRingGroup) audiR8.instance.padRingGroup.visible = true;
        }
      });
      const u = easeOutCubic((t - 12.20) / 0.83);
      const ang = THREE.MathUtils.lerp(-0.42, 0.36, u);
      const rad = THREE.MathUtils.lerp(4.6, 3.6, u);
      camPos.set(Math.sin(ang) * rad, 1.15 + u * 0.25, Math.cos(ang) * rad);
      camLook.set(0, 1.24, 0);
      targetFov = 42 + beatPulse * 9;
      focusPos.set(0, 1.2, 0);
    } else if (t < 14.22) {
      // SHOT 7B (13.03 - 14.22s): Night Times Plaza low-angle wet reflection tilt-up to illuminated skyline!
      const u = easeInOutQuad((t - 13.03) / 1.19);
      lerpVec(camPos, [5.6, 0.82, 11.2], [-3.8, 3.4, 15.8], u);
      lerpVec(camLook, [0, 1.8, -6.0], [0, 14.5, -28.0], u);
      targetFov = 48 + beatPulse * 6;
      focusPos.set(0, 3, -6);
    } else if (t < 15.24) {
      // SHOT 8 (14.22 - 15.24s): FIRST-PERSON COCKPIT NIGHT RUN + RIGHT-HAND GEAR SHIFT RIGHT ON 14.73s BEAT!!
      const u = (t - 14.22) / 1.02;
      if (supra25) {
        const zRun = THREE.MathUtils.lerp(56, -34, u);
        const steerCurve = Math.sin(u * Math.PI * 2.1) * 0.42;
        supra25.pos.set(28.0 + Math.sin(u * Math.PI) * 1.4, 0, zRun);
        supra25.rotY = Math.PI + steerCurve * 0.08;
        supra25.speed = 86;
        supra25.steerAngle = steerCurve;
        supra25.rpmNorm = 0.58 + (u * 0.42);
        supra25.pitch = -0.024;
        supra25.roll = -steerCurve * 0.03;
        supra25.instance.root.position.copy(supra25.pos);
        supra25.instance.root.rotation.y = supra25.rotY;
        if (supra25.instance.padRingGroup) supra25.instance.padRingGroup.visible = false;

        attachCinematicFpCockpit(supra25);
        if (t >= 14.68) {
          fireOnce('fp-shift-1473', () => {
            fpCockpit?.triggerGearShift(true);
            lifeRef.triggerShiftFlame(supra25.id, 0.35);
          });
        }
        fpCockpit?.update(dt, elapsed, steerCurve, supra25.rpmNorm, 0.92, !prefersReducedMotion, 'night');

        supra25.instance.root.updateMatrixWorld(true);
        supra25.instance.fpCameraMount.getWorldPosition(fpEye);
        const vib = prefersReducedMotion ? 0 : Math.sin(elapsed * 48) * 0.005;
        camPos.set(fpEye.x, fpEye.y + vib, fpEye.z);
        const lookYaw = supra25.rotY;
        camLook.set(
          fpEye.x + Math.sin(lookYaw) * 20,
          fpEye.y - 2.1,
          fpEye.z + Math.cos(lookYaw) * 20
        );
        activeLightCar = supra25;
        activeLightHigh = true;
        activeLightFirst = true;
        focusPos.copy(supra25.pos);
      }
      targetFov = 70 + beatPulse * 7;
      streakAlpha = 0.55;
    } else if (t < 16.24) {
      // SHOT 9 (15.24 - 16.24s): Night Xenon Low Rear-3/4 Drift Chase of 2025 KUHL Supra!
      const u = (t - 15.24) / 1.0;
      if (supra25) {
        const zRun = THREE.MathUtils.lerp(-34, -106, u);
        supra25.pos.set(28.0, 0, zRun);
        supra25.rotY = Math.PI + Math.sin(u * Math.PI) * 0.14;
        supra25.speed = 76;
        supra25.driftSlip = Math.sin(u * Math.PI) * 0.45;
        supra25.instance.root.position.copy(supra25.pos);
        supra25.instance.root.rotation.y = supra25.rotY;
        if (t >= 15.96) {
          fireOnce('flame-1600', () => lifeRef.triggerShiftFlame(supra25.id, 0.34));
        }
        camPos.set(28.0 - 3.6 + u * 1.4, 1.38, zRun + 7.2);
        camLook.set(28.0, 1.02, zRun - 9.0);
        activeLightCar = supra25;
        activeLightHigh = true;
        focusPos.copy(supra25.pos);
      }
      targetFov = 60 + beatPulse * 7;
      streakAlpha = 0.48;
    } else if (t < 18.53) {
      // SHOT 10 (16.24 - 18.53s): Grand Night Midtown Aerial Skyline Swoop over the 2000x2000 Manhattan Grid!
      fireOnce('restore-supra25-1624', () => {
        if (supra25) {
          supra25.pos.copy(supra25.spawnPos);
          supra25.rotY = supra25.spawnRotY;
          supra25.speed = 0;
          supra25.driftSlip = 0;
          supra25.pitch = 0;
          supra25.roll = 0;
          supra25.instance.root.position.copy(supra25.pos);
          supra25.instance.root.rotation.y = supra25.rotY;
          if (supra25.instance.padRingGroup) supra25.instance.padRingGroup.visible = true;
        }
      });
      const u = easeInOutQuad((t - 16.24) / 2.29);
      lerpVec(camPos, [-34, 29, 34], [24, 18, 28], u);
      lerpVec(camLook, [0, 3.5, -14], [0, 2.0, -4], u);
      targetFov = 50 + beatPulse * 6;
      focusPos.set(0, 4, 0);
    } else if (t < 20.04) {
      // SHOT 11 (18.53 - 20.04s): Fast high-energy orbital zoom behind Cascade 2 ("up, up, up, up!")
      const u = easeOutCubic((t - 18.53) / 1.51);
      const ang = THREE.MathUtils.lerp(0.65, -0.35, u);
      const rad = THREE.MathUtils.lerp(18.0, 6.2, u);
      camPos.set(Math.sin(ang) * rad, THREE.MathUtils.lerp(11.0, 1.9, u), Math.cos(ang) * rad);
      camLook.set(0, 1.3, 0);
      targetFov = 54 + beatPulse * 7;
      focusPos.set(0, 1.2, 0);
    } else {
      // SHOT 12 (20.04 - 23.32s): HERO FINALE PULLBACK on Cobalt & Violet + Golden Dusk Resolve!
      const u = easeOutCubic(Math.min(1, (t - 20.04) / 3.28));
      if (t >= 20.78) {
        fireOnce('finale-flame-1', () => {
          if (aventador) lifeRef.triggerShiftFlame(aventador.id, 0.35);
          if (supra24) lifeRef.triggerShiftFlame(supra24.id, 0.35);
        });
      }
      if (t >= 21.78) {
        fireOnce('finale-flame-2', () => {
          if (aventador) lifeRef.triggerCarRev(aventador.id);
          if (supra24) lifeRef.triggerCarRev(supra24.id);
        });
      }
      lerpVec(camPos, [-0.55, 1.42, 4.15], [0.48, 2.15, 7.25], u);
      lerpVec(camLook, [0, 1.25, 0], [0, 1.32, -4.5], u);
      targetFov = THREE.MathUtils.lerp(42, 45, u) + beatPulse * 5;
      focusPos.set(0, 1.2, 0);
    }

    // 4. Update streaming city, traffic, NPCs, bloom pulse & active headlight rig
    cityRef.update(dt, elapsed, true, focusPos, 99);
    lifeRef.update(dt, elapsed, true, null, focusPos);
    if (activeCarLightRig) {
      activeCarLightRig.syncToCar(activeLightCar, cineMood, activeLightHigh, activeLightFirst);
    }

    const baseBloom = cineMood === 'night' ? 0.44 : 0.34;
    bloomPass.strength = baseBloom + beatPulse * (prefersReducedMotion ? 0.12 : 0.36);

    if (speedLinesEl) {
      const finalStreak = prefersReducedMotion ? 0 : streakAlpha;
      speedLinesEl.style.opacity = finalStreak.toFixed(3);
    }

    // Apply camera transform + portrait 9:16 FOV compensation + subtle beat-synced FOV & roll punch
    const isPortrait = camera.aspect < 0.85;
    const portraitBoost = isPortrait ? (inCockpitShot ? 16 : 21) : 0;
    const desiredFov = targetFov + portraitBoost;
    if (offlineRenderMode) {
      camera.fov = desiredFov;
      camera.updateProjectionMatrix();
    } else if (Math.abs(camera.fov - desiredFov) > 0.04) {
      camera.fov = THREE.MathUtils.lerp(camera.fov, desiredFov, Math.min(1, dt * 16));
      camera.updateProjectionMatrix();
    }
    camera.position.copy(camPos);
    camera.lookAt(camLook);
    camera.rotateZ(rollImpulse);

    return true;
  }

  /**
   * Deterministic offline render mode for lossless 1080x1920 TikTok MP4 export:
   * locks timeline clock, disables interactive chrome, and advances exact 1/30s frames.
   */
  function enterOfflineRenderMode() {
    preloadCardImages();
    offlineRenderMode = true;
    active = true;
    audioReady = true;
    setCleanFrame(true);
    resetPlaybackState();
    if (overlayEl) {
      overlayEl.hidden = false;
      overlayEl.classList.add('is-open', 'is-clean-frame', 'is-tiktok-export');
    }
  }

  function stepOfflineFrame(targetSec, stepDt = 1 / 30) {
    if (!offlineRenderMode) enterOfflineRenderMode();
    simTime = Math.max(0, Math.min(CINEMATIC_DURATION, targetSec));
    audioReady = false; // prevent update() from double-advancing simTime
    update(stepDt, simTime);
  }

  // Bind cinematic bar buttons
  replayBtn?.addEventListener('click', () => replay());
  cleanBtn?.addEventListener('click', () => setCleanFrame(!cleanFrame));
  exitBtn?.addEventListener('click', () => stop());

  // Exposed read-only visual overlay state for ultra-fast GPU 2D-canvas MP4 compositing
  function getExportOverlayState() {
    const t = simTime;
    let activeTitle = null;
    if (lastTitleIdx !== -1) {
      const cue = TITLE_CUES[lastTitleIdx];
      const inP = easeOutCubic(Math.min(1, Math.max(0, (t - cue.start) / 0.24)));
      const outP = cue.end >= CINEMATIC_DURATION - 0.05
        ? 1
        : easeOutCubic(Math.min(1, Math.max(0, (cue.end - t) / 0.18)));
      activeTitle = {
        kicker: cue.kicker,
        main: cue.main,
        sub: cue.sub,
        alpha: Math.min(inP, outP),
        scale: THREE.MathUtils.lerp(0.95, 1.0, inP),
      };
    }

    let cards = [];
    let list = null;
    if (t >= 5.66 && t < 7.16) list = CASCADE_1_CARDS;
    else if (t >= 18.50 && t < 20.04) list = CASCADE_2_CARDS;
    if (list) {
      for (let i = 0; i < list.length; i++) {
        const c = list[i];
        if (t < c.t) break;
        const p = easeOutCubic(Math.min(1, (t - c.t) / 0.21));
        cards.push({
          src: c.src,
          layout: c.layout,
          caption: c.caption,
          progress: p,
        });
      }
    }

    return {
      t,
      flashAlpha,
      streakAlpha: speedLinesEl ? parseFloat(speedLinesEl.style.opacity || '0') : 0,
      title: activeTitle,
      cards,
    };
  }

  return {
    start,
    replay,
    stop,
    update,
    enterOfflineRenderMode,
    stepOfflineFrame,
    getExportOverlayState,
    toggleCleanFrame: () => setCleanFrame(!cleanFrame),
    isActive: () => active,
  };
}
