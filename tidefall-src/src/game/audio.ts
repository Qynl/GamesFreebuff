import { clamp, mulberry32, smoothstep } from './noise';
import { Ride, RideEvent } from './physics';

export type SceneName = 'title' | 'playing' | 'wiping' | 'ended';

const BPM = 82;
const BEAT = 60 / BPM;
const CHORD_DUR = BEAT * 8; // two bars per chord
const ARP_STEP = BEAT / 2;

const CHORDS: number[][] = [
  [50, 57, 61, 66, 69], // Dmaj9
  [47, 54, 57, 62, 66], // Bm9
  [43, 50, 54, 59, 66], // Gmaj7
  [45, 52, 59, 61, 64], // Aadd9
];

const ARP_PATTERN: Array<[number, number, boolean]> = [
  // chord index + octave lift, pan, play
  [2, 12, true],
  [4, 12, false],
  [1, 12, true],
  [3, 24, true],
  [2, 12, false],
  [0, 12, true],
  [3, 12, true],
  [4, 24, true],
  [1, 24, false],
  [2, 12, true],
  [4, 12, true],
  [3, 24, false],
  [0, 24, true],
  [2, 12, true],
  [1, 12, true],
  [3, 24, true],
];

const midi = (n: number): number => 440 * Math.pow(2, (n - 69) / 12);

export class AudioEngine {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private comp!: DynamicsCompressorNode;
  private noiseBuffer!: AudioBuffer;

  private oceanGain!: GainNode;
  private foamGain!: GainNode;
  private windGain!: GainNode;
  private windFilter!: BiquadFilterNode;
  private railGain!: GainNode;
  private railFilter!: BiquadFilterNode;
  private barrelGain!: GainNode;
  private tubeAirGain!: GainNode;
  private subGain!: GainNode;
  private subOsc!: OscillatorNode;
  private dangerGain!: GainNode;

  private musicGain!: GainNode;
  private arpBus!: GainNode;
  private delay!: DelayNode;

  private initialized = false;
  private muted = false;
  private paused = false;
  private scene: SceneName = 'title';
  private nextChord = 0;
  private nextArp = 0;
  private chordIdx = 0;
  private arpStep = 0;
  private rand = mulberry32(0xa11ce);

  get isInitialized(): boolean {
    return this.initialized;
  }

  get isMuted(): boolean {
    return this.muted;
  }

  /** Must be first called from a user gesture. */
  async unlock(): Promise<void> {
    this.ensure();
    if (this.ctx && this.ctx.state === 'suspended' && !this.paused) {
      try {
        await this.ctx.resume();
      } catch {
        /* audio resume can fail before a gesture; next gesture retries */
      }
    }
  }

  private ensure(): void {
    if (this.initialized) return;
    const AC: typeof AudioContext | undefined =
      window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    let ctx: AudioContext;
    try {
      ctx = new AC({ latencyHint: 'interactive' });
    } catch {
      try {
        ctx = new AC();
      } catch {
        return;
      }
    }
    this.ctx = ctx;
    this.initialized = true;

    // Noise source buffer (3 seconds of stereo-decorrelated mono noise).
    const len = Math.floor(ctx.sampleRate * 3);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    const rng = mulberry32(0x5eed);
    for (let i = 0; i < len; i++) data[i] = rng() * 2 - 1;
    this.noiseBuffer = buf;

    this.comp = ctx.createDynamicsCompressor();
    this.comp.threshold.value = -14;
    this.comp.knee.value = 18;
    this.comp.ratio.value = 4;
    this.comp.attack.value = 0.006;
    this.comp.release.value = 0.24;
    this.comp.connect(ctx.destination);

    this.master = ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.86;
    this.master.connect(this.comp);

    // ------------------------------------------------------------- ambience
    const ocean = this.loopNoise();
    const oceanLp = ctx.createBiquadFilter();
    oceanLp.type = 'lowpass';
    oceanLp.frequency.value = 300;
    oceanLp.Q.value = 0.45;
    this.oceanGain = ctx.createGain();
    this.oceanGain.gain.value = 0.3;
    ocean.connect(oceanLp).connect(this.oceanGain).connect(this.master);
    // Slow swell breathing.
    const swellLfo = ctx.createOscillator();
    swellLfo.type = 'sine';
    swellLfo.frequency.value = 0.085;
    const swellDepth = ctx.createGain();
    swellDepth.gain.value = 0.09;
    swellLfo.connect(swellDepth).connect(this.oceanGain.gain);
    swellLfo.start();
    const swellLfo2 = ctx.createOscillator();
    swellLfo2.type = 'sine';
    swellLfo2.frequency.value = 0.13;
    const swellDepth2 = ctx.createGain();
    swellDepth2.gain.value = 60;
    swellLfo2.connect(swellDepth2).connect(oceanLp.frequency);
    swellLfo2.start();

    const foam = this.loopNoise();
    const foamBp = ctx.createBiquadFilter();
    foamBp.type = 'bandpass';
    foamBp.frequency.value = 1400;
    foamBp.Q.value = 0.55;
    this.foamGain = ctx.createGain();
    this.foamGain.gain.value = 0.035;
    foam.connect(foamBp).connect(this.foamGain).connect(this.master);

    const wind = this.loopNoise();
    this.windFilter = ctx.createBiquadFilter();
    this.windFilter.type = 'bandpass';
    this.windFilter.frequency.value = 520;
    this.windFilter.Q.value = 0.7;
    this.windGain = ctx.createGain();
    this.windGain.gain.value = 0.04;
    wind.connect(this.windFilter).connect(this.windGain).connect(this.master);

    // --------------------------------------------------------------- surfing
    const rail = this.loopNoise();
    this.railFilter = ctx.createBiquadFilter();
    this.railFilter.type = 'bandpass';
    this.railFilter.frequency.value = 1300;
    this.railFilter.Q.value = 0.95;
    this.railGain = ctx.createGain();
    this.railGain.gain.value = 0.006;
    rail.connect(this.railFilter).connect(this.railGain).connect(this.master);

    const barrel = this.loopNoise();
    const barrelLp = ctx.createBiquadFilter();
    barrelLp.type = 'lowpass';
    barrelLp.frequency.value = 165;
    barrelLp.Q.value = 1.8;
    this.barrelGain = ctx.createGain();
    this.barrelGain.gain.value = 0;
    barrel.connect(barrelLp).connect(this.barrelGain).connect(this.master);

    const tubeAir = this.loopNoise();
    const tubeBp = ctx.createBiquadFilter();
    tubeBp.type = 'bandpass';
    tubeBp.frequency.value = 380;
    tubeBp.Q.value = 0.8;
    this.tubeAirGain = ctx.createGain();
    this.tubeAirGain.gain.value = 0;
    tubeAir.connect(tubeBp).connect(this.tubeAirGain).connect(this.master);

    this.subOsc = ctx.createOscillator();
    this.subOsc.type = 'sine';
    this.subOsc.frequency.value = 54;
    this.subGain = ctx.createGain();
    this.subGain.gain.value = 0;
    this.subOsc.connect(this.subGain).connect(this.master);
    this.subOsc.start();

    const danger = this.loopNoise();
    const dangerBp = ctx.createBiquadFilter();
    dangerBp.type = 'bandpass';
    dangerBp.frequency.value = 240;
    dangerBp.Q.value = 1.5;
    this.dangerGain = ctx.createGain();
    this.dangerGain.gain.value = 0;
    danger.connect(dangerBp).connect(this.dangerGain).connect(this.master);

    // ----------------------------------------------------------------- music
    this.musicGain = ctx.createGain();
    this.musicGain.gain.value = 0;
    this.musicGain.connect(this.master);

    this.arpBus = ctx.createGain();
    this.arpBus.gain.value = 1;
    this.arpBus.connect(this.musicGain);
    this.delay = ctx.createDelay(1.2);
    this.delay.delayTime.value = BEAT * 0.75;
    const fb = ctx.createGain();
    fb.gain.value = 0.34;
    const wet = ctx.createGain();
    wet.gain.value = 0.42;
    const delayLp = ctx.createBiquadFilter();
    delayLp.type = 'lowpass';
    delayLp.frequency.value = 1900;
    this.arpBus.connect(this.delay);
    this.delay.connect(delayLp).connect(fb).connect(this.delay);
    delayLp.connect(wet).connect(this.musicGain);
  }

  private loopNoise(): AudioBufferSourceNode {
    const ctx = this.ctx as AudioContext;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;
    src.start(0, this.rand() * 2);
    return src;
  }

  setScene(scene: SceneName, opts: { restartMusic?: boolean } = {}): void {
    this.scene = scene;
    const ctx = this.ctx;
    if (!ctx) return;
    if (opts.restartMusic && (scene === 'playing' || scene === 'wiping')) {
      const now = ctx.currentTime;
      this.nextChord = now + 0.3;
      this.nextArp = now + BEAT;
      this.chordIdx = 0;
      this.arpStep = 0;
    }
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(t);
    this.master.gain.setTargetAtTime(muted ? 0 : 0.86, t, 0.04);
  }

  setPaused(paused: boolean): void {
    this.paused = paused;
    const ctx = this.ctx;
    if (!ctx) return;
    if (paused) {
      void ctx.suspend().catch(() => undefined);
    } else {
      void ctx.resume().catch(() => undefined);
    }
  }

  update(dt: number, ride: Ride, carveInput: number): void {
    const ctx = this.ctx;
    if (!ctx || this.paused) return;
    const t = ctx.currentTime;
    const active = this.scene === 'playing' || this.scene === 'wiping';
    const b = ride.inBarrel && active ? ride.barrel : 0;
    const speedT = clamp((ride.vx - 8) / 18, 0, 1);
    const danger = active ? smoothstep(7.4, 3.0, ride.d) : 0;
    const carve = active && ride.mode === 'ride' ? Math.abs(carveInput) : 0;

    this.railFilter.frequency.setTargetAtTime(950 + carve * 1350 + speedT * 380, t, 0.07);
    this.railGain.gain.setTargetAtTime(active ? 0.008 + carve * 0.125 + speedT * 0.035 : 0.004, t, 0.07);
    this.windFilter.frequency.setTargetAtTime(430 + speedT * 520, t, 0.22);
    this.windGain.gain.setTargetAtTime(active ? 0.032 + speedT * 0.115 : 0.045, t, 0.22);
    this.barrelGain.gain.setTargetAtTime(active ? 0.035 + b * 0.52 : 0, t, 0.12);
    this.tubeAirGain.gain.setTargetAtTime(active ? b * 0.2 : 0, t, 0.12);
    this.subGain.gain.setTargetAtTime(active ? b * 0.15 : 0, t, 0.15);
    this.subOsc.frequency.setTargetAtTime(53 + b * 9, t, 0.2);
    this.dangerGain.gain.setTargetAtTime(active ? danger * 0.17 : 0, t, 0.16);
    this.foamGain.gain.setTargetAtTime(0.03 + speedT * 0.025 + b * 0.075 + danger * 0.05, t, 0.2);
    const musicTarget = active ? (this.scene === 'wiping' ? 0.28 : ride.inBarrel ? 0.6 : 0.92) : 0.0;
    this.musicGain.gain.setTargetAtTime(musicTarget, t, 0.35);

    if (active) {
      let guard = 0;
      while (this.nextChord < t + 0.4 && guard++ < 4) {
        this.scheduleChord(this.chordIdx, this.nextChord);
        this.chordIdx = (this.chordIdx + 1) % CHORDS.length;
        this.nextChord += CHORD_DUR;
      }
      guard = 0;
      while (this.nextArp < t + 0.16 && guard++ < 8) {
        this.scheduleArp(this.arpStep, this.nextArp);
        this.arpStep++;
        this.nextArp += ARP_STEP;
      }
    }
    void dt;
  }

  private scheduleChord(idx: number, when: number): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const notes = CHORDS[idx];
    const attack = 1.7;
    const release = 2.2;
    const out = ctx.createGain();
    out.gain.setValueAtTime(0.0001, when);
    out.gain.linearRampToValueAtTime(1.0, when + attack);
    out.gain.setValueAtTime(1.0, when + CHORD_DUR);
    out.gain.exponentialRampToValueAtTime(0.0001, when + CHORD_DUR + release);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(560, when);
    lp.frequency.linearRampToValueAtTime(860, when + CHORD_DUR * 0.5);
    lp.frequency.linearRampToValueAtTime(620, when + CHORD_DUR + release);
    lp.Q.value = 0.6;
    lp.connect(out).connect(this.musicGain);

    for (let i = 0; i < notes.length; i++) {
      const f = midi(notes[i]);
      for (const det of [-6, 5]) {
        const osc = ctx.createOscillator();
        osc.type = i < 2 ? 'triangle' : 'sawtooth';
        osc.frequency.value = f;
        osc.detune.value = det + (i < 2 ? 0 : 2);
        const g = ctx.createGain();
        g.gain.value = i < 2 ? 0.075 : 0.038;
        osc.connect(g).connect(lp);
        osc.start(when);
        osc.stop(when + CHORD_DUR + release + 0.15);
      }
    }
    // Warm sub root, very soft.
    const sub = ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.value = midi(notes[0] - 12);
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0.0001, when);
    sg.gain.linearRampToValueAtTime(0.085, when + 1.4);
    sg.gain.setValueAtTime(0.085, when + CHORD_DUR - 0.4);
    sg.gain.exponentialRampToValueAtTime(0.0001, when + CHORD_DUR + 1.2);
    sub.connect(sg).connect(this.musicGain);
    sub.start(when);
    sub.stop(when + CHORD_DUR + 1.4);
  }

  private scheduleArp(step: number, when: number): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const [noteIdx, lift, play] = ARP_PATTERN[step % ARP_PATTERN.length];
    if (!play || this.rand() < 0.16) return;
    const chordIdx = Math.floor((step * ARP_STEP + 0.05) / CHORD_DUR) % CHORDS.length;
    const chord = CHORDS[chordIdx];
    const note = chord[Math.min(noteIdx, chord.length - 1)];
    const f = midi(note + lift);
    const osc = ctx.createOscillator();
    osc.type = step % 5 === 0 ? 'sine' : 'triangle';
    osc.frequency.value = f;
    const g = ctx.createGain();
    const peak = 0.034 + (step % 4 === 0 ? 0.012 : 0);
    g.gain.setValueAtTime(0.0001, when);
    g.gain.linearRampToValueAtTime(peak, when + 0.014);
    g.gain.exponentialRampToValueAtTime(0.0001, when + 0.85);
    osc.connect(g);
    const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (pan) {
      pan.pan.value = (step % 2 === 0 ? -0.32 : 0.32) * (0.7 + this.rand() * 0.3);
      g.connect(pan).connect(this.arpBus);
    } else {
      g.connect(this.arpBus);
    }
    osc.start(when);
    osc.stop(when + 1.0);
  }

  // ------------------------------------------------------------- one-shots
  private noiseBurst(opts: {
    dur: number;
    gain: number;
    type: BiquadFilterType;
    f0: number;
    f1?: number;
    q?: number;
    attack?: number;
    pan?: number;
  }): void {
    const ctx = this.ctx;
    if (!ctx || this.paused) return;
    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = opts.type;
    filter.Q.value = opts.q ?? 0.8;
    filter.frequency.setValueAtTime(opts.f0, t);
    if (opts.f1 !== undefined) filter.frequency.exponentialRampToValueAtTime(Math.max(20, opts.f1), t + opts.dur);
    const g = ctx.createGain();
    const attack = opts.attack ?? 0.006;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(opts.gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + opts.dur);
    src.connect(filter).connect(g);
    if (opts.pan !== undefined && ctx.createStereoPanner) {
      const pan = ctx.createStereoPanner();
      pan.pan.value = opts.pan;
      g.connect(pan).connect(this.master);
    } else {
      g.connect(this.master);
    }
    src.start(t, this.rand() * 2.2);
    src.stop(t + opts.dur + 0.05);
  }

  private thump(f0: number, f1: number, dur: number, gain: number): void {
    const ctx = this.ctx;
    if (!ctx || this.paused) return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(f0, t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(this.master);
    osc.start(t);
    osc.stop(t + dur + 0.05);
  }

  private chime(notes: number[], gain = 0.06): void {
    const ctx = this.ctx;
    if (!ctx || this.paused) return;
    const t = ctx.currentTime;
    notes.forEach((n, i) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = midi(n);
      const g = ctx.createGain();
      const when = t + i * 0.07;
      g.gain.setValueAtTime(0.0001, when);
      g.gain.linearRampToValueAtTime(gain, when + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, when + 0.9);
      osc.connect(g).connect(this.musicGain);
      osc.start(when);
      osc.stop(when + 1.0);
    });
  }

  event(ev: RideEvent): void {
    if (!this.ctx) return;
    switch (ev.type) {
      case 'jump':
        this.noiseBurst({ dur: 0.36, gain: 0.2, type: 'bandpass', f0: 520, f1: 1900, q: 0.9 });
        this.thump(180, 90, 0.18, 0.16);
        break;
      case 'land':
        this.thump(118, 46, 0.3, 0.4);
        this.noiseBurst({ dur: 0.65, gain: 0.3, type: 'bandpass', f0: 1100, f1: 420, q: 0.55 });
        this.noiseBurst({ dur: 0.32, gain: 0.06, type: 'highpass', f0: 2800, q: 0.5 });
        if ((ev.value ?? 0) >= 100) this.chime([74, 81, 86], 0.045);
        break;
      case 'barrel-enter':
        this.thump(72, 42, 1.25, 0.36);
        this.noiseBurst({ dur: 1.1, gain: 0.2, type: 'lowpass', f0: 300, f1: 130, q: 1.0, attack: 0.2 });
        break;
      case 'barrel-exit':
        this.noiseBurst({ dur: 0.5, gain: 0.13, type: 'bandpass', f0: 760, f1: 1900, q: 0.8 });
        break;
      case 'wipe':
        this.thump(100, 30, 1.15, 0.55);
        this.noiseBurst({ dur: 1.7, gain: 0.52, type: 'lowpass', f0: 1900, f1: 240, q: 0.6 });
        this.noiseBurst({ dur: 0.9, gain: 0.16, type: 'bandpass', f0: 2600, f1: 900, q: 0.6 });
        break;
      case 'exit':
        this.chime([62, 66, 69, 74], 0.05);
        break;
      default:
        break;
    }
  }
}
