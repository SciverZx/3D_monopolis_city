/**
 * Web Audio & Studio Voice engine for Midtown Metropolis:
 * - 42 pre-generated studio neural human English voice MP3s for 12 citizens + Cobalt & Violet
 * - Authentic model-specific sports car audio engine:
 *     * 2024 KUHL GR Supra 90R-GTWR Spec-D (3.0L B58 Twin-Scroll Turbo I6 + BOV flutter)
 *     * 2025 KUHL Racing A90 GR Supra Spec-D (3.0L B58 Titanium Track Exhaust + high-boost flutter & pops)
 *     * Audi R8 V10 (5.2L NA FSI V10 1-6-5-10-2-7-3-8-4-9 F1 tenor howl)
 *     * Lamborghini Aventador Roadster (6.5L NA L539 V12 opera shriek + 7-speed ISR gunshot crackle)
 *   supporting BOTH spatial Doppler AI traffic AND full live player driving (RPM-mapped pitch,
 *   valvetronic throttle filter, ISR gunshot shifts, Supra BOV flutter, tire drift screech & horn!)
 * - Surface-aware footsteps (stone, asphalt, grass) + jump & land
 * - Spatial lo-fi park boombox + interactive prop SFX
 */
const CAR_AUDIO_IDS = ['aventador', 'audi-r8', 'supra-2024', 'supra-2025'];

const CAR_AUDIO_TUNING = {
  aventador: { idleRate: 0.44, cruiseBaseRate: 0.98, maxGain: 0.34, idleGain: 0.14, driveMinRate: 0.42, driveMaxRate: 1.72 },
  'audi-r8': { idleRate: 0.46, cruiseBaseRate: 1.0, maxGain: 0.32, idleGain: 0.13, driveMinRate: 0.44, driveMaxRate: 1.68 },
  'supra-2024': { idleRate: 0.48, cruiseBaseRate: 0.96, maxGain: 0.30, idleGain: 0.13, driveMinRate: 0.45, driveMaxRate: 1.56 },
  'supra-2025': { idleRate: 0.50, cruiseBaseRate: 1.04, maxGain: 0.31, idleGain: 0.13, driveMinRate: 0.47, driveMaxRate: 1.62 },
};

export class CityAudio {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.breezeFilter = null;
    this.carTireGain = null;
    this.boomboxGain = null;
    this.noiseBuffer = null;
    this.enabled = false;
    this.userMuted = false;
    this.lastHornTime = 0;
    this.boomboxOn = false;
    this.boomboxStep = 0;
    this.boomboxTimer = 0;
    this.voiceAudio = null;
    this.voiceCache = new Map();
    this.onVoiceStateChange = null;

    // Authentic 4-model sports car audio buffers & spatial channels
    this.carAudioLoading = false;
    this.carCruiseBuffers = new Map();
    this.carRevBuffers = new Map();
    this.carChannels = new Map();
    this.activeRevSource = null;
    this.revvingCarId = null;
    this.revEndTime = 0;

    // Player live driving audio state
    this.drivingCarId = null;
    this.driveChannel = null; // { source, filter, gain }
    this.driveScreechGain = null;
    this.driveScreechFilter = null;
    this.driveWindGain = null;
    this.driveWindFilter = null;
    this.driveDipUntil = 0;

    // Beat-synced Cinematic Mode Web Audio track state
    this.cinematicBuffer = null;
    this.cinematicLoading = null;
    this.cinematicSource = null;
    this.cinematicGain = null;
    this.cinematicStartCtxTime = 0;
    this.cinematicPlaying = false;
  }

  init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.0001;
    this.masterGain.connect(this.ctx.destination);

    // Reusable 2s filtered noise buffer for breeze, footsteps, fizz, tires & drift screech
    const bufferSize = this.ctx.sampleRate * 2;
    this.noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = this.noiseBuffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < bufferSize; i++) {
      const w = Math.random() * 2 - 1;
      data[i] = (last + 0.06 * w) / 1.06;
      last = data[i];
      data[i] *= 2.8;
    }

    // 1. Evening City Breeze + Subtle Ambient Pad
    const padFilter = this.ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.value = 210;
    const padGain = this.ctx.createGain();
    padGain.gain.value = 0.036;
    padFilter.connect(padGain);
    padGain.connect(this.masterGain);

    [73.42, 110.0].forEach((f) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = f;
      osc.connect(padFilter);
      osc.start();
    });

    const breezeSrc = this.ctx.createBufferSource();
    breezeSrc.buffer = this.noiseBuffer;
    breezeSrc.loop = true;
    this.breezeFilter = this.ctx.createBiquadFilter();
    this.breezeFilter.type = 'lowpass';
    this.breezeFilter.frequency.value = 340;
    const breezeGain = this.ctx.createGain();
    breezeGain.gain.value = 0.095;
    breezeSrc.connect(this.breezeFilter);
    this.breezeFilter.connect(breezeGain);
    breezeGain.connect(this.masterGain);
    breezeSrc.start();

    // 2. Wet-Asphalt High-Speed Tire Whoosh
    const tireSrc = this.ctx.createBufferSource();
    tireSrc.buffer = this.noiseBuffer;
    tireSrc.loop = true;
    const tireFilter = this.ctx.createBiquadFilter();
    tireFilter.type = 'bandpass';
    tireFilter.frequency.value = 540;
    tireFilter.Q.value = 0.9;
    this.carTireGain = this.ctx.createGain();
    this.carTireGain.gain.value = 0.0001;
    tireSrc.connect(tireFilter);
    tireFilter.connect(this.carTireGain);
    this.carTireGain.connect(this.masterGain);
    tireSrc.start();

    // 3. Dedicated Tire Drift Screech Synth Bus (for Space handbrake drifts!)
    const screechSrc = this.ctx.createBufferSource();
    screechSrc.buffer = this.noiseBuffer;
    screechSrc.loop = true;
    this.driveScreechFilter = this.ctx.createBiquadFilter();
    this.driveScreechFilter.type = 'bandpass';
    this.driveScreechFilter.frequency.value = 1380;
    this.driveScreechFilter.Q.value = 6.2;
    this.driveScreechGain = this.ctx.createGain();
    this.driveScreechGain.gain.value = 0.0001;
    screechSrc.connect(this.driveScreechFilter);
    this.driveScreechFilter.connect(this.driveScreechGain);
    this.driveScreechGain.connect(this.masterGain);
    screechSrc.start();

    // 3b. High-Speed Aerodynamic Wind Rush Bus (>140 km/h speed sensation!)
    const windSrc = this.ctx.createBufferSource();
    windSrc.buffer = this.noiseBuffer;
    windSrc.loop = true;
    this.driveWindFilter = this.ctx.createBiquadFilter();
    this.driveWindFilter.type = 'bandpass';
    this.driveWindFilter.frequency.value = 680;
    this.driveWindFilter.Q.value = 0.65;
    this.driveWindGain = this.ctx.createGain();
    this.driveWindGain.gain.value = 0.0001;
    windSrc.connect(this.driveWindFilter);
    this.driveWindFilter.connect(this.driveWindGain);
    this.driveWindGain.connect(this.masterGain);
    windSrc.start();

    // 4. Dedicated Spatial Boombox Bus
    this.boomboxGain = this.ctx.createGain();
    this.boomboxGain.gain.value = 0.0001;
    this.boomboxGain.connect(this.masterGain);

    // 4b. Dedicated Cinematic Soundtrack Bus (bypasses ambient masterGain so music stays crystal clear!)
    this.cinematicGain = this.ctx.createGain();
    this.cinematicGain.gain.value = 0.88;
    this.cinematicGain.connect(this.ctx.destination);

    // 5. Kick off non-blocking fetch & decode of all 8 authentic sports car WAVs
    this.preloadSportsCarAudio();
  }

  async preloadSportsCarAudio() {
    if (!this.ctx || this.carAudioLoading) return;
    this.carAudioLoading = true;

    const loadBuf = async (url) => {
      const resp = await fetch(url);
      if (!resp.ok) throw new Error(`HTTP ${resp.status} for ${url}`);
      const arr = await resp.arrayBuffer();
      return await this.ctx.decodeAudioData(arr);
    };

    await Promise.allSettled(
      CAR_AUDIO_IDS.map(async (carId) => {
        try {
          const [cruiseBuf, revBuf] = await Promise.all([
            loadBuf(`./cars/audio/${carId}_cruise.wav`),
            loadBuf(`./cars/audio/${carId}_rev.wav`),
          ]);
          this.carCruiseBuffers.set(carId, cruiseBuf);
          this.carRevBuffers.set(carId, revBuf);
          this.setupCarChannel(carId, cruiseBuf);
          // If player already entered this car while buffers were decoding, start driving bus seamlessly!
          if (this.drivingCarId === carId && !this.driveChannel) {
            this.attachDrivingSource(carId, cruiseBuf);
          }
        } catch (err) {
          console.warn(`Sports car audio skipped for ${carId}:`, err);
        }
      })
    );
  }

  setupCarChannel(carId, buffer) {
    if (!this.ctx || this.carChannels.has(carId)) return;
    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    source.playbackRate.value = 1.0;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1600;
    filter.Q.value = 0.7;

    const panner = typeof this.ctx.createStereoPanner === 'function' ? this.ctx.createStereoPanner() : null;
    const gain = this.ctx.createGain();
    gain.gain.value = 0.0001;

    source.connect(filter);
    if (panner) {
      filter.connect(panner);
      panner.connect(gain);
    } else {
      filter.connect(gain);
    }
    gain.connect(this.masterGain);
    source.start(0, Math.random() * Math.max(0.1, buffer.duration - 0.1));

    this.carChannels.set(carId, { source, filter, panner, gain });
  }

  attachDrivingSource(carId, buffer) {
    if (!this.ctx || !buffer) return;
    this.detachDrivingSource();
    const tune = CAR_AUDIO_TUNING[carId] || CAR_AUDIO_TUNING.aventador;

    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    source.playbackRate.value = tune.driveMinRate;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 650;
    filter.Q.value = 0.8;

    const gain = this.ctx.createGain();
    gain.gain.value = 0.0001;

    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    source.start(0);

    this.driveChannel = { source, filter, gain };
  }

  detachDrivingSource() {
    if (this.driveChannel) {
      try {
        this.driveChannel.source.stop();
        this.driveChannel.source.disconnect();
        this.driveChannel.filter.disconnect();
        this.driveChannel.gain.disconnect();
      } catch (_) {}
      this.driveChannel = null;
    }
    if (this.ctx && this.driveScreechGain) {
      this.driveScreechGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.08);
    }
    if (this.ctx && this.driveWindGain) {
      this.driveWindGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.1);
    }
  }

  /**
   * Starts live RPM-driven engine audio + crisp ignition startup bark when entering a sports car.
   */
  startDrivingAudio(carId) {
    this.drivingCarId = carId;
    this.stopCarRev();
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();

    const buf = this.carCruiseBuffers.get(carId);
    if (buf) {
      this.attachDrivingSource(carId, buf);
    }
    this.playEngineStartBark(carId);
  }

  stopDrivingAudio() {
    this.drivingCarId = null;
    this.detachDrivingSource();
  }

  playEngineStartBark(carId) {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const revBuf = this.carRevBuffers.get(carId);
    if (revBuf) {
      // Play the first 0.72s aggressive ignition bark from the car's real rev WAV!
      const src = this.ctx.createBufferSource();
      src.buffer = revBuf;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.55, now + 0.08);
      g.gain.setValueAtTime(0.55, now + 0.45);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.74);
      src.connect(g);
      g.connect(this.masterGain);
      src.start(now, 0.16, 0.76);
    }
  }

  /**
   * Continuously modulates the player-driven car's real engine WAV with live RPM, throttle,
   * Sport+ exhaust valve opening, and tire drift screech!
   */
  updateDrivingAudio(carId, rpmNorm, throttle, speedAbs, driftSlip, sportPlus, motionEnabled) {
    if (!this.enabled || !this.ctx || !this.drivingCarId) return;
    const now = this.ctx.currentTime;

    if (!this.driveChannel) {
      const buf = this.carCruiseBuffers.get(carId);
      if (buf) this.attachDrivingSource(carId, buf);
      else return;
    }

    if (!motionEnabled) {
      this.driveChannel.gain.gain.setTargetAtTime(0.0001, now, 0.12);
      if (this.driveScreechGain) this.driveScreechGain.gain.setTargetAtTime(0.0001, now, 0.08);
      if (this.driveWindGain) this.driveWindGain.gain.setTargetAtTime(0.0001, now, 0.08);
      return;
    }

    const tune = CAR_AUDIO_TUNING[carId] || CAR_AUDIO_TUNING.aventador;
    const clampedRpm = Math.max(0, Math.min(1.08, rpmNorm));
    const targetRate = tune.driveMinRate + clampedRpm * (tune.driveMaxRate - tune.driveMinRate);
    const openValve = sportPlus ? 1.28 : 1.0;
    const cutoff = Math.min(7200, (540 + clampedRpm * 4200 + throttle * 1600) * openValve);

    // Brief torque-cut dip during Aventador ISR shift
    const shiftDip = now < this.driveDipUntil ? 0.24 : 1.0;
    const targetGain = (0.20 + clampedRpm * 0.22 + throttle * 0.18) * (sportPlus ? 1.15 : 1.0) * shiftDip;

    this.driveChannel.source.playbackRate.setTargetAtTime(targetRate, now, 0.045);
    this.driveChannel.filter.frequency.setTargetAtTime(cutoff, now, 0.06);
    this.driveChannel.gain.gain.setTargetAtTime(Math.min(0.62, targetGain), now, 0.05);

    // Wet road speed whoosh & high-speed aerodynamic wind rush (>130 km/h)
    if (this.carTireGain) {
      const spRatio = Math.min(1, speedAbs / 68);
      this.carTireGain.gain.setTargetAtTime(0.0001 + spRatio * spRatio * 0.25, now, 0.08);
    }
    if (this.driveWindGain && this.driveWindFilter) {
      const windAmt = Math.max(0, Math.min(1, (speedAbs - 34) / 56));
      this.driveWindFilter.frequency.setTargetAtTime(520 + windAmt * 980, now, 0.1);
      this.driveWindGain.gain.setTargetAtTime(0.0001 + windAmt * windAmt * 0.28, now, 0.1);
    }

    // Tire drift screech during handbrake / hard high-speed slides
    if (this.driveScreechGain && this.driveScreechFilter) {
      const screechAmt = Math.max(0, Math.min(1, (driftSlip - 0.18) * 1.45)) * Math.min(1, speedAbs / 10);
      this.driveScreechFilter.frequency.setTargetAtTime(1240 + Math.min(480, speedAbs * 11), now, 0.06);
      this.driveScreechGain.gain.setTargetAtTime(0.0001 + screechAmt * 0.19, now, 0.05);
    }
  }

  /**
   * Fires authentic model-specific gear shift & throttle-lift acoustic events while driving:
   * - Aventador: violent 7-speed ISR ignition-cut gunshot POP
   * - KUHL Supras: crisp twin-scroll turbo BOV flutter ("psshh-stu-tu-tu") + exhaust burble
   * - Audi R8 V10: razor-sharp S-Tronic upshift bark
   */
  playGearShift(carId, isUpshift = true, sportPlus = false) {
    if (!this.enabled || !this.ctx || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;
    const boost = sportPlus ? 1.25 : 0.95;

    if (carId === 'aventador') {
      // 42ms ISR torque cut + explosive single-clutch exhaust gunshot crack!
      this.driveDipUntil = now + 0.045;
      const shock = this.ctx.createOscillator();
      shock.type = 'triangle';
      shock.frequency.setValueAtTime(155, now + 0.03);
      shock.frequency.exponentialRampToValueAtTime(42, now + 0.19);
      const sg = this.ctx.createGain();
      sg.gain.setValueAtTime(0.001, now + 0.028);
      sg.gain.linearRampToValueAtTime(0.42 * boost, now + 0.036);
      sg.gain.exponentialRampToValueAtTime(0.001, now + 0.21);
      shock.connect(sg);
      sg.connect(this.masterGain);
      shock.start(now + 0.028);
      shock.stop(now + 0.22);

      const crack = this.ctx.createBufferSource();
      crack.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1550;
      bp.Q.value = 0.85;
      const cg = this.ctx.createGain();
      cg.gain.setValueAtTime(0.001, now + 0.03);
      cg.gain.linearRampToValueAtTime(0.54 * boost, now + 0.036);
      cg.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      crack.connect(bp);
      bp.connect(cg);
      cg.connect(this.masterGain);
      crack.start(now + 0.03, Math.random() * 0.8, 0.24);
      return;
    }

    if (carId === 'supra-2024' || carId === 'supra-2025') {
      // Twin-scroll turbo blow-off valve flutter ("stu-tu-tu") + tuned B58 exhaust pop!
      const isTi = carId === 'supra-2025';
      const flutCount = isTi ? 4 : 3;
      const step = isTi ? 0.056 : 0.068;
      for (let i = 0; i < flutCount; i++) {
        const t0 = now + i * step;
        const amp = (0.28 - i * 0.055) * boost;
        const bov = this.ctx.createBufferSource();
        bov.buffer = this.noiseBuffer;
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = (isTi ? 3600 : 2950) - i * 240;
        bp.Q.value = 2.6;
        const bg = this.ctx.createGain();
        bg.gain.setValueAtTime(0.001, t0);
        bg.gain.linearRampToValueAtTime(Math.max(0.04, amp), t0 + 0.012);
        bg.gain.exponentialRampToValueAtTime(0.001, t0 + step * 0.92);
        bov.connect(bp);
        bp.connect(bg);
        bg.connect(this.masterGain);
        bov.start(t0, Math.random() * 0.9, step);
      }
      // Subtle B58 exhaust overrun pop
      const pop = this.ctx.createOscillator();
      pop.type = 'sine';
      pop.frequency.setValueAtTime(165, now + 0.02);
      pop.frequency.exponentialRampToValueAtTime(52, now + 0.12);
      const pg = this.ctx.createGain();
      pg.gain.setValueAtTime(0.24 * boost, now + 0.02);
      pg.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      pop.connect(pg);
      pg.connect(this.masterGain);
      pop.start(now + 0.02);
      pop.stop(now + 0.14);
      return;
    }

    // Audi R8 V10: razor-sharp S-Tronic upshift bark / downshift blip
    this.driveDipUntil = now + 0.028;
    const bark = this.ctx.createBufferSource();
    bark.buffer = this.noiseBuffer;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = isUpshift ? 1850 : 1280;
    bp.Q.value = 1.25;
    const bg = this.ctx.createGain();
    bg.gain.setValueAtTime(0.001, now + 0.015);
    bg.gain.linearRampToValueAtTime(0.36 * boost, now + 0.024);
    bg.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    bark.connect(bp);
    bp.connect(bg);
    bg.connect(this.masterGain);
    bark.start(now + 0.015, Math.random() * 0.8, 0.18);
  }

  playCarBump(intensity = 0.5) {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(115, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.14);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(Math.min(0.36, 0.14 + intensity * 0.22), now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.17);
  }

  unlockOnInteraction() {
    if (this.userMuted) return false;
    if (!this.enabled) {
      this.setEnabled(true, false);
      return true;
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return false;
  }

  setMood(mood) {
    if (!this.ctx || !this.breezeFilter) return;
    this.breezeFilter.frequency.setTargetAtTime(mood === 'night' ? 230 : 370, this.ctx.currentTime, 0.3);
  }

  setEnabled(next, fromToggle = true) {
    this.enabled = next;
    if (fromToggle) {
      this.userMuted = !next;
    }
    if (next) {
      this.init();
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.masterGain.gain.setTargetAtTime(0.62, this.ctx.currentTime, 0.12);
      }
      if (this.drivingCarId && !this.driveChannel) {
        const buf = this.carCruiseBuffers.get(this.drivingCarId);
        if (buf) this.attachDrivingSource(this.drivingCarId, buf);
      }
    } else if (this.masterGain && this.ctx) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.09);
      this.stopVoiceLine();
      this.stopCarRev();
    }
  }

  playCarRev(carId, carPos = null, listenerPos = null) {
    if (!this.enabled) return false;
    this.init();
    if (!this.ctx) return false;
    if (this.ctx.state === 'suspended') this.ctx.resume();

    this.stopCarRev();
    const buf = this.carRevBuffers.get(carId);
    if (!buf) {
      const el = new Audio(`./cars/audio/${carId}_rev.wav`);
      el.volume = 0.72;
      el.play().catch(() => {});
      return true;
    }

    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;

    const gain = this.ctx.createGain();
    let distFactor = 1.0;
    let panVal = 0;
    if (carPos && listenerPos) {
      const dx = carPos.x - listenerPos.x;
      const dz = carPos.z - listenerPos.z;
      const d = Math.hypot(dx, dz);
      distFactor = Math.max(0.32, Math.min(1.0, 1.0 - Math.max(0, d - 6) / 30));
      panVal = Math.max(-0.65, Math.min(0.65, dx / 12));
    }
    gain.gain.setValueAtTime(0.68 * distFactor, now);

    const panner = typeof this.ctx.createStereoPanner === 'function' ? this.ctx.createStereoPanner() : null;
    if (panner) {
      panner.pan.value = panVal;
      src.connect(panner);
      panner.connect(gain);
    } else {
      src.connect(gain);
    }
    gain.connect(this.masterGain);

    this.activeRevSource = src;
    this.revvingCarId = carId;
    this.revEndTime = now + buf.duration;
    src.onended = () => {
      if (this.activeRevSource === src) {
        this.activeRevSource = null;
        this.revvingCarId = null;
      }
    };
    src.start(now);
    return true;
  }

  stopCarRev() {
    if (this.activeRevSource) {
      try {
        this.activeRevSource.stop();
      } catch (_) {}
      this.activeRevSource = null;
      this.revvingCarId = null;
      this.revEndTime = 0;
    }
  }

  playFootstep(surface = 'stone', sprinting = false) {
    if (!this.enabled || !this.ctx || !this.noiseBuffer) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();
    const now = this.ctx.currentTime;
    const vol = sprinting ? 0.36 : 0.24;

    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    const baseCenter = surface === 'stone' ? 1150 : surface === 'grass' ? 420 : 660;
    filter.frequency.value = baseCenter * (0.9 + Math.random() * 0.22);
    filter.Q.value = surface === 'stone' ? 2.1 : 1.1;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + (surface === 'grass' ? 0.11 : 0.085));

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    src.start(now, Math.random() * 1.2, 0.12);

    const thump = this.ctx.createOscillator();
    thump.type = 'sine';
    const f0 = surface === 'stone' ? 175 : surface === 'grass' ? 95 : 130;
    thump.frequency.setValueAtTime(f0 * (0.94 + Math.random() * 0.12), now);
    thump.frequency.exponentialRampToValueAtTime(48, now + 0.06);

    const tGain = this.ctx.createGain();
    tGain.gain.setValueAtTime(vol * 0.6, now);
    tGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.065);

    thump.connect(tGain);
    tGain.connect(this.masterGain);
    thump.start(now);
    thump.stop(now + 0.072);
  }

  playJump() {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(175, now);
    osc.frequency.exponentialRampToValueAtTime(360, now + 0.12);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.15);
  }

  playLand(surface = 'stone') {
    this.playFootstep(surface, true);
  }

  playVoiceLine(actorId, lineIdx, fallbackText = '') {
    this.stopVoiceLine();
    if (!this.enabled) return;

    const url = `./voices/${actorId}_${lineIdx}.mp3`;
    let audioEl = this.voiceCache.get(url);
    if (!audioEl) {
      audioEl = new Audio(url);
      audioEl.preload = 'auto';
      this.voiceCache.set(url, audioEl);
    }

    audioEl.currentTime = 0;
    audioEl.volume = 0.96;
    this.voiceAudio = audioEl;

    const notify = (playing) => {
      if (typeof this.onVoiceStateChange === 'function') {
        this.onVoiceStateChange(playing);
      }
    };

    audioEl.onplay = () => notify(true);
    audioEl.onended = () => {
      if (this.voiceAudio === audioEl) {
        this.voiceAudio = null;
        notify(false);
      }
    };
    audioEl.onerror = () => {
      notify(false);
      this.speakFallback(fallbackText);
    };

    const playPromise = audioEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        notify(false);
      });
    }
  }

  stopVoiceLine() {
    if (this.voiceAudio) {
      try {
        this.voiceAudio.pause();
        this.voiceAudio.currentTime = 0;
      } catch (_) {}
      this.voiceAudio = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (typeof this.onVoiceStateChange === 'function') {
      this.onVoiceStateChange(false);
    }
  }

  speakFallback(text) {
    if (!this.enabled || !text || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(text);
      utt.lang = 'en-US';
      utt.rate = 1.0;
      window.speechSynthesis.speak(utt);
    } catch (_) {}
  }

  playPropSfx(kind) {
    if (!this.enabled || !this.ctx) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();
    const now = this.ctx.currentTime;

    if (kind === 'sit') {
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.exponentialRampToValueAtTime(105, now + 0.14);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.24, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.17);
      return;
    }

    if (kind === 'vending') {
      const coin = this.ctx.createOscillator();
      coin.type = 'sine';
      coin.frequency.setValueAtTime(1180, now);
      coin.frequency.setValueAtTime(1560, now + 0.06);
      const cg = this.ctx.createGain();
      cg.gain.setValueAtTime(0.18, now);
      cg.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      coin.connect(cg);
      cg.connect(this.masterGain);
      coin.start(now);
      coin.stop(now + 0.2);

      const clunk = this.ctx.createOscillator();
      clunk.type = 'square';
      clunk.frequency.setValueAtTime(140, now + 0.16);
      clunk.frequency.exponentialRampToValueAtTime(62, now + 0.28);
      const kg = this.ctx.createGain();
      kg.gain.setValueAtTime(0.001, now + 0.15);
      kg.gain.linearRampToValueAtTime(0.22, now + 0.17);
      kg.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      clunk.connect(kg);
      kg.connect(this.masterGain);
      clunk.start(now + 0.15);
      clunk.stop(now + 0.31);
      return;
    }

    if (kind === 'coffee') {
      const bell = this.ctx.createOscillator();
      bell.type = 'sine';
      bell.frequency.setValueAtTime(880, now);
      const bg = this.ctx.createGain();
      bg.gain.setValueAtTime(0.22, now);
      bg.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      bell.connect(bg);
      bg.connect(this.masterGain);
      bell.start(now);
      bell.stop(now + 0.36);

      if (this.noiseBuffer) {
        const steam = this.ctx.createBufferSource();
        steam.buffer = this.noiseBuffer;
        const hp = this.ctx.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.value = 1800;
        const sg = this.ctx.createGain();
        sg.gain.setValueAtTime(0.001, now + 0.06);
        sg.gain.linearRampToValueAtTime(0.16, now + 0.14);
        sg.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
        steam.connect(hp);
        hp.connect(sg);
        sg.connect(this.masterGain);
        steam.start(now + 0.06, 0, 0.38);
      }
      return;
    }

    if (kind === 'crosswalk') {
      [0, 0.13].forEach((offset) => {
        const osc = this.ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1046, now + offset);
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.18, now + offset);
        g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.09);
        osc.connect(g);
        g.connect(this.masterGain);
        osc.start(now + offset);
        osc.stop(now + offset + 0.1);
      });
      return;
    }

    if (kind === 'arcade') {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((f, idx) => {
        const osc = this.ctx.createOscillator();
        osc.type = 'square';
        osc.frequency.value = f;
        const lp = this.ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 2200;
        const g = this.ctx.createGain();
        const t0 = now + idx * 0.07;
        g.gain.setValueAtTime(0.14, t0);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.085);
        osc.connect(lp);
        lp.connect(g);
        g.connect(this.masterGain);
        osc.start(t0);
        osc.stop(t0 + 0.09);
      });
      return;
    }

    if (kind === 'fountain') {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(980, now);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.14);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.18, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.17);
      return;
    }

    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    const gain = this.ctx.createGain();
    if (kind === 'barrier') {
      osc.frequency.setValueAtTime(145, now);
      osc.frequency.exponentialRampToValueAtTime(92, now + 0.14);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    } else {
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.setValueAtTime(560, now + 0.055);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    }
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.22);
  }

  playUiChime(kind = 'select') {
    this.playPropSfx(kind);
  }

  setBoomboxEnabled(on) {
    this.boomboxOn = on;
    if (this.ctx && this.boomboxGain && !on) {
      this.boomboxGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.12);
    }
  }

  updateBoombox(dt, listenerPos, boomboxPos, motionEnabled) {
    if (!this.enabled || !this.ctx || !this.boomboxGain || !this.boomboxOn || !motionEnabled || !boomboxPos) {
      return;
    }
    const now = this.ctx.currentTime;
    const dist = Math.hypot(listenerPos.x - boomboxPos.x, listenerPos.z - boomboxPos.z);
    const prox = Math.max(0, 1 - dist / 26);
    this.boomboxGain.gain.setTargetAtTime(0.0001 + prox * prox * 0.42, now, 0.1);

    if (prox <= 0.02) return;

    this.boomboxTimer += dt;
    const stepDur = 0.28;
    if (this.boomboxTimer >= stepDur) {
      this.boomboxTimer -= stepDur;
      const step = this.boomboxStep % 16;
      this.boomboxStep++;

      const chords = [
        [220.0, 261.63, 329.63],
        [174.61, 220.0, 261.63],
        [196.0, 246.94, 293.66],
        [164.81, 196.0, 246.94],
      ];
      if (step === 0 || step === 6 || step === 8 || step === 14) {
        const chord = chords[Math.floor(this.boomboxStep / 16) % chords.length];
        chord.forEach((f) => {
          const osc = this.ctx.createOscillator();
          osc.type = 'triangle';
          osc.frequency.value = f;
          const lp = this.ctx.createBiquadFilter();
          lp.type = 'lowpass';
          lp.frequency.value = 900;
          const g = this.ctx.createGain();
          g.gain.setValueAtTime(0.001, now);
          g.gain.linearRampToValueAtTime(0.14, now + 0.02);
          g.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
          osc.connect(lp);
          lp.connect(g);
          g.connect(this.boomboxGain);
          osc.start(now);
          osc.stop(now + 0.45);
        });
      }

      if (step === 0 || step === 8 || step === 10) {
        const kick = this.ctx.createOscillator();
        kick.type = 'sine';
        kick.frequency.setValueAtTime(118, now);
        kick.frequency.exponentialRampToValueAtTime(42, now + 0.11);
        const kg = this.ctx.createGain();
        kg.gain.setValueAtTime(0.32, now);
        kg.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        kick.connect(kg);
        kg.connect(this.boomboxGain);
        kick.start(now);
        kick.stop(now + 0.15);
      }

      if ((step === 4 || step === 12) && this.noiseBuffer) {
        const sn = this.ctx.createBufferSource();
        sn.buffer = this.noiseBuffer;
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 1400;
        const sg = this.ctx.createGain();
        sg.gain.setValueAtTime(0.14, now);
        sg.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
        sn.connect(bp);
        bp.connect(sg);
        sg.connect(this.boomboxGain);
        sn.start(now, Math.random() * 0.8, 0.1);
      }
    }
  }

  /**
   * Drives simultaneous per-model spatial AI sports car acoustics (ducks player's driven car channel!).
   */
  updateTrafficAudio(listenerPos, movingCars, parkedCars = [], motionEnabled = true, drivenSlotId = null) {
    if (!this.enabled || !this.ctx || !listenerPos) return;
    const now = this.ctx.currentTime;

    if (!motionEnabled) {
      this.carChannels.forEach((ch) => {
        ch.gain.gain.setTargetAtTime(0.0001, now, 0.15);
      });
      if (this.carTireGain && !this.drivingCarId) {
        this.carTireGain.gain.setTargetAtTime(0.0001, now, 0.15);
      }
      return;
    }

    let closestMovingDist = 999;
    let closestApproaching = false;

    CAR_AUDIO_IDS.forEach((carId) => {
      const ch = this.carChannels.get(carId);
      if (!ch) return;
      const tune = CAR_AUDIO_TUNING[carId];

      // Duck ambient loop if this model is currently revving or driven by player
      if ((this.revvingCarId === carId && now < this.revEndTime) || this.drivingCarId === carId) {
        ch.gain.gain.setTargetAtTime(0.0001, now, 0.06);
        return;
      }

      let bestGain = 0.0001;
      let bestRate = tune.cruiseBaseRate;
      let bestCutoff = 1200;
      let bestPan = 0;

      for (let i = 0; i < movingCars.length; i++) {
        const c = movingCars[i];
        if (c.carId !== carId) continue;
        const pos = c.mesh.position;
        const dx = pos.x - listenerPos.x;
        const dz = pos.z - listenerPos.z;
        const d = Math.hypot(dx, dz);

        const vx = c.vx || 0;
        const vz = c.vz || 0;
        const radialVel = d > 0.05 ? -(dx * vx + dz * vz) / d : 0;

        if (d < closestMovingDist) {
          closestMovingDist = d;
          closestApproaching = radialVel > 1.5;
        }

        const prox = Math.max(0, 1 - d / 42);
        const sq = prox * prox;
        const g = 0.0001 + sq * tune.maxGain;
        if (g > bestGain) {
          bestGain = g;
          const speedRatio = Math.max(0.72, Math.min(1.38, (c.speed || 12) / 12.2));
          const doppler = Math.max(-0.18, Math.min(0.22, radialVel / 58));
          bestRate = tune.cruiseBaseRate * speedRatio * (1 + doppler);
          bestCutoff = 480 + sq * 4600;
          bestPan = Math.max(-0.72, Math.min(0.72, dx / 14));
        }
      }

      for (let i = 0; i < parkedCars.length; i++) {
        const p = parkedCars[i];
        if (p.carId !== carId || p.id === drivenSlotId) continue;
        const pos = p.pos;
        const dx = pos.x - listenerPos.x;
        const dz = pos.z - listenerPos.z;
        const d = Math.hypot(dx, dz);
        if (d < 9.5) {
          const prox = Math.max(0, 1 - d / 9.5);
          const g = 0.0001 + prox * prox * tune.idleGain;
          if (g > bestGain) {
            bestGain = g;
            bestRate = tune.idleRate;
            bestCutoff = 420 + prox * 620;
            bestPan = Math.max(-0.55, Math.min(0.55, dx / 7));
          }
        }
      }

      const voiceDuck = this.voiceAudio ? 0.36 : 1.0;
      const driveDuck = this.drivingCarId ? 0.45 : 1.0;
      ch.gain.gain.setTargetAtTime(bestGain * voiceDuck * driveDuck, now, 0.09);
      ch.source.playbackRate.setTargetAtTime(bestRate, now, 0.11);
      ch.filter.frequency.setTargetAtTime(bestCutoff, now, 0.1);
      if (ch.panner) {
        ch.panner.pan.setTargetAtTime(bestPan, now, 0.1);
      }
    });

    if (this.carTireGain && !this.drivingCarId) {
      const tireProx = Math.max(0, 1 - closestMovingDist / 20);
      this.carTireGain.gain.setTargetAtTime(0.0001 + tireProx * tireProx * 0.22, now, 0.08);
    }

    if (!this.drivingCarId && closestMovingDist < 4.2 && closestApproaching && now - this.lastHornTime > 7.5) {
      this.lastHornTime = now;
      this.playSoftHorn();
    }
  }

  async preloadCinematicTrack() {
    this.init();
    if (!this.ctx) return null;
    if (this.cinematicBuffer) return this.cinematicBuffer;
    if (!this.cinematicLoading) {
      this.cinematicLoading = (async () => {
        const resp = await fetch('./audio/cinematic-track.mp3');
        if (!resp.ok) throw new Error(`HTTP ${resp.status} for cinematic-track.mp3`);
        const arr = await resp.arrayBuffer();
        const decoded = await this.ctx.decodeAudioData(arr);
        this.cinematicBuffer = decoded;
        return decoded;
      })().catch((err) => {
        console.warn('Cinematic track preload failed:', err);
        this.cinematicLoading = null;
        return null;
      });
    }
    return this.cinematicLoading;
  }

  async startCinematicTrack(onEnded = null) {
    this.stopCinematicTrack();
    this.stopVoiceLine();
    this.stopCarRev();
    this.init();
    if (!this.ctx) return false;
    if (this.ctx.state === 'suspended') {
      try {
        await this.ctx.resume();
      } catch (_) {}
    }

    const buf = await this.preloadCinematicTrack();
    if (!buf || !this.ctx) return false;

    // Duck city ambient bus while cinematic soundtrack plays
    const now = this.ctx.currentTime;
    if (this.masterGain) {
      this.masterGain.gain.setTargetAtTime(0.0001, now, 0.08);
    }

    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.connect(this.cinematicGain);
    this.cinematicSource = src;
    this.cinematicPlaying = true;
    this.cinematicStartCtxTime = now + 0.03;

    src.onended = () => {
      if (this.cinematicSource === src) {
        this.cinematicSource = null;
        this.cinematicPlaying = false;
        if (onEnded) onEnded();
      }
    };
    src.start(this.cinematicStartCtxTime);
    return true;
  }

  stopCinematicTrack() {
    if (this.cinematicSource) {
      const old = this.cinematicSource;
      this.cinematicSource = null;
      old.onended = null;
      try {
        old.stop();
        old.disconnect();
      } catch (_) {}
    }
    this.cinematicPlaying = false;
    if (this.ctx && this.masterGain) {
      const targetGain = this.enabled ? 0.56 : 0.0001;
      this.masterGain.gain.setTargetAtTime(targetGain, this.ctx.currentTime, 0.14);
    }
  }

  getCinematicTime() {
    if (!this.cinematicPlaying || !this.ctx) return null;
    return Math.max(0, this.ctx.currentTime - this.cinematicStartCtxTime);
  }

  playSoftHorn() {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    // Crisp European dual-tone sports car horn (G#4 + C5)
    [415.3, 523.25].forEach((freq) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.value = freq;
      const filt = this.ctx.createBiquadFilter();
      filt.type = 'lowpass';
      filt.frequency.value = 1280;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.085, now + 0.018);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(filt);
      filt.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.2);
    });
  }
}
