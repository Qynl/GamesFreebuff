/** Fully synthesized WebAudio soundscape: adaptive score, ambience, field pulse, the Still, scares and UI. */

import { clamp } from './rng';

type Bus = 'amb' | 'sfx' | 'fear' | 'ui' | 'music';

export type MusicMode = 'off' | 'title' | 'explore' | 'chase' | 'ended-good' | 'ended-bad';

interface ToneOpts {
  freq: number;
  endFreq?: number;
  type?: OscillatorType;
  dur: number;
  gain?: number;
  attack?: number;
  delay?: number;
  bus?: Bus;
  pan?: number;
  reverb?: number;
}

interface NoiseOpts {
  dur: number;
  gain?: number;
  type?: BiquadFilterType;
  freq: number;
  endFreq?: number;
  q?: number;
  attack?: number;
  delay?: number;
  color?: 'white' | 'brown';
  bus?: Bus;
  pan?: number;
  reverb?: number;
}

interface MelodyNote {
  /** Beat offset inside the phrase. */
  b: number;
  /** MIDI pitch. */
  m: number;
  /** Length in beats. */
  d: number;
  /** Velocity 0..1. */
  v: number;
}

interface Chord {
  /** Cello root, MIDI. */
  root: number;
  /** Pad voicing, MIDI. */
  pad: number[];
}

const mtof = (m: number): number => 440 * Math.pow(2, (m - 69) / 12);

// ---------------------------------------------------------------------------
// Original score in D minor. One motif family carries title, explore, chase and endings,
// so the music feels written for the place instead of generated at random.
// ---------------------------------------------------------------------------

const TITLE_BPM = 64;
const EXPLORE_BPM = 60;
const CHASE_BPM = 126;

const TITLE_CHORDS: Chord[] = [
  { root: 38, pad: [50, 57, 62, 65] }, // Dm
  { root: 34, pad: [46, 53, 58, 62] }, // Bb
  { root: 41, pad: [48, 53, 57, 60] }, // F
  { root: 36, pad: [48, 52, 55, 60] }, // C
  { root: 38, pad: [50, 57, 62, 65] }, // Dm
  { root: 34, pad: [46, 53, 58, 62] }, // Bb
  { root: 31, pad: [43, 50, 58, 62] }, // Gm
  { root: 33, pad: [45, 52, 57, 62] }, // Asus4
];

const TITLE_MELODY: MelodyNote[] = [
  { b: 0, m: 62, d: 2, v: 0.8 },
  { b: 2, m: 65, d: 1, v: 0.6 },
  { b: 3, m: 69, d: 1, v: 0.62 },
  { b: 4, m: 74, d: 1.5, v: 0.85 },
  { b: 5.5, m: 72, d: 0.5, v: 0.6 },
  { b: 6, m: 69, d: 1.5, v: 0.72 },
  { b: 7.5, m: 65, d: 0.5, v: 0.55 },
  { b: 8, m: 67, d: 1, v: 0.62 },
  { b: 9, m: 69, d: 1.5, v: 0.72 },
  { b: 10.5, m: 70, d: 1, v: 0.62 },
  { b: 11.5, m: 69, d: 1, v: 0.62 },
  { b: 12, m: 65, d: 1.5, v: 0.68 },
  { b: 13.5, m: 64, d: 0.5, v: 0.55 },
  { b: 14, m: 62, d: 2, v: 0.78 },
  { b: 16, m: 69, d: 1, v: 0.62 },
  { b: 17, m: 72, d: 1, v: 0.68 },
  { b: 18, m: 74, d: 1.5, v: 0.82 },
  { b: 19.5, m: 76, d: 0.5, v: 0.62 },
  { b: 20, m: 77, d: 2, v: 0.88 },
  { b: 22, m: 76, d: 1, v: 0.68 },
  { b: 23, m: 74, d: 1, v: 0.68 },
  { b: 24, m: 72, d: 1, v: 0.68 },
  { b: 25, m: 69, d: 1.5, v: 0.72 },
  { b: 26.5, m: 70, d: 1, v: 0.62 },
  { b: 27.5, m: 67, d: 0.5, v: 0.55 },
  { b: 28, m: 69, d: 2, v: 0.78 },
  { b: 30.5, m: 64, d: 1.5, v: 0.62 },
];

const TITLE_BELLS: Array<{ b: number; m: number }> = [
  { b: 0.5, m: 86 },
  { b: 4.5, m: 81 },
  { b: 8.5, m: 84 },
  { b: 12.5, m: 79 },
  { b: 16.5, m: 81 },
  { b: 20.5, m: 86 },
  { b: 24.5, m: 82 },
  { b: 28.5, m: 81 },
];

const EXPLORE_CHORDS: Chord[] = [
  { root: 38, pad: [50, 57, 62, 65] }, // Dm(add9)
  { root: 34, pad: [46, 53, 57, 62] }, // Bbmaj7
  { root: 31, pad: [43, 50, 58, 62] }, // Gm(add9)
  { root: 33, pad: [45, 52, 57, 62] }, // Asus4
];

const LOCKDOWN_CHORDS: Chord[] = [
  { root: 38, pad: [50, 57, 62, 65] }, // Dm
  { root: 34, pad: [46, 53, 58, 62] }, // Bb
  { root: 39, pad: [51, 55, 58, 62] }, // Ebmaj7 (Neapolitan)
  { root: 33, pad: [45, 52, 57, 61] }, // A
];

const EXPLORE_MELODY: MelodyNote[] = [
  { b: 0, m: 69, d: 3, v: 0.9 },
  { b: 1.5, m: 65, d: 1.5, v: 0.55 },
  { b: 2.5, m: 64, d: 1.2, v: 0.5 },
  { b: 3, m: 62, d: 2.5, v: 0.72 },
  { b: 4, m: 65, d: 2, v: 0.6 },
  { b: 5.5, m: 69, d: 1.5, v: 0.55 },
  { b: 6.5, m: 72, d: 1.5, v: 0.68 },
  { b: 7, m: 69, d: 2.5, v: 0.65 },
  { b: 8, m: 67, d: 2, v: 0.6 },
  { b: 9.5, m: 70, d: 1.5, v: 0.55 },
  { b: 10.5, m: 69, d: 1.5, v: 0.55 },
  { b: 11, m: 65, d: 2.5, v: 0.65 },
  { b: 12, m: 64, d: 2, v: 0.55 },
  { b: 13.5, m: 69, d: 3, v: 0.72 },
  { b: 16, m: 62, d: 1.5, v: 0.55 },
  { b: 17, m: 65, d: 1.5, v: 0.55 },
  { b: 18, m: 69, d: 2.5, v: 0.72 },
  { b: 19.5, m: 72, d: 1.5, v: 0.6 },
  { b: 20, m: 69, d: 1.5, v: 0.55 },
  { b: 21.5, m: 67, d: 1.5, v: 0.5 },
  { b: 22, m: 65, d: 2.5, v: 0.68 },
  { b: 23.5, m: 62, d: 1.5, v: 0.55 },
  { b: 24, m: 64, d: 2.5, v: 0.65 },
  { b: 25.5, m: 67, d: 1.5, v: 0.55 },
  { b: 26.5, m: 70, d: 1.5, v: 0.6 },
  { b: 27, m: 69, d: 2, v: 0.6 },
  { b: 28, m: 69, d: 1, v: 0.5 },
  { b: 29, m: 65, d: 1.5, v: 0.5 },
  { b: 30, m: 64, d: 1.5, v: 0.55 },
  { b: 31, m: 62, d: 3.2, v: 0.75 },
];

const EXPLORE_BELLS: Array<{ b: number; m: number }> = [
  { b: 7.5, m: 81 },
  { b: 15, m: 74 },
  { b: 23.5, m: 77 },
  { b: 31.5, m: 74 },
];

/** Low string ostinato for the chase, one bar of eight eighth-notes per pattern. */
const CHASE_PATTERNS: number[][] = [
  [38, 38, 50, 38, 45, 38, 50, 41],
  [38, 38, 50, 38, 46, 38, 50, 41],
  [38, 38, 50, 38, 48, 38, 50, 39],
  [38, 38, 50, 38, 49, 50, 39, 37],
];

export class AudioEngine {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private buses!: Record<Bus, GainNode>;
  private reverb!: ConvolverNode;
  private reverbSend!: GainNode;
  private analyser: AnalyserNode | null = null;
  private meterBuf: Float32Array<ArrayBuffer> | null = null;
  private noiseWhite: AudioBuffer | null = null;
  private noiseBrown: AudioBuffer | null = null;
  private started = false;
  private masterVolume = 0.85;
  private windGain: GainNode | null = null;
  private droneGain: GainNode | null = null;
  private fearGain: GainNode | null = null;
  private dreadGain: GainNode | null = null;
  private airGain: GainNode | null = null;
  private heartTimer = 0;
  private stepTimer = 0;
  private entityStepTimer = 0;
  private fear = 0;
  private dread = 0;
  private dreadTarget = 0;
  private toneDensity = 0.3;
  private booted = false;

  // Adaptive score state.
  private musicMode: MusicMode = 'off';
  private musicBeat = 0;
  private musicNextTime = 0;
  private musicTimer: number | null = null;
  private musicSection: GainNode | null = null;
  private musicSections = 0;
  private musicTension = 0;
  private musicLockdown = false;
  private musicSilence = false;
  private musicDuck = 1;
  private musicScheduled = 0;
  private pendingEnding: 'ended-good' | 'ended-bad' | null = null;
  private ambTimer = 4.5;
  private rareTimer = 15;
  private sceneTheme = '';
  private sceneFeature = '';

  get ready(): boolean {
    return this.started && this.ctx !== null;
  }

  get context(): AudioContext | null {
    return this.ctx;
  }

  get mode(): MusicMode {
    return this.musicMode;
  }

  async init(): Promise<void> {
    if (this.booted) {
      await this.resume();
      return;
    }
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC({ latencyHint: 'interactive' });
    } catch {
      return;
    }
    this.booted = true;
    const ctx = this.ctx;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.knee.value = 14;
    comp.ratio.value = 5;
    comp.attack.value = 0.006;
    comp.release.value = 0.22;
    comp.connect(ctx.destination);
    this.analyser = ctx.createAnalyser();
    this.analyser.fftSize = 2048;
    comp.connect(this.analyser);
    this.master = ctx.createGain();
    this.master.gain.value = this.masterVolume;
    this.master.connect(comp);
    this.buses = {
      amb: ctx.createGain(),
      sfx: ctx.createGain(),
      fear: ctx.createGain(),
      ui: ctx.createGain(),
      music: ctx.createGain(),
    };
    this.buses.amb.gain.value = 0.9;
    this.buses.sfx.gain.value = 1.0;
    this.buses.fear.gain.value = 1.0;
    this.buses.ui.gain.value = 0.75;
    this.buses.music.gain.value = 0.68;
    for (const key of Object.keys(this.buses) as Bus[]) this.buses[key].connect(this.master);

    // Shared synthesized reverb (dark, long concrete room).
    this.reverb = ctx.createConvolver();
    this.reverb.buffer = this.makeImpulse(3.2, 2.6);
    this.reverbSend = ctx.createGain();
    this.reverbSend.gain.value = 0.55;
    const wet = ctx.createGain();
    wet.gain.value = 0.5;
    this.reverbSend.connect(this.reverb).connect(wet).connect(this.master);
    // The score has its own hall: voices feed a replaceable section gain, and both the dry
    // and wet signal pass through the music bus, so scene silence and pause duck the tail too.
    const musicSend = ctx.createGain();
    musicSend.gain.value = 0.6;
    const musicConv = ctx.createConvolver();
    musicConv.buffer = this.makeImpulse(3.2, 2.6);
    const musicWet = ctx.createGain();
    musicWet.gain.value = 0.5;
    this.rotateMusicSection(0);
    this.musicSection!.connect(musicSend).connect(musicConv).connect(musicWet).connect(this.buses.music);

    this.noiseWhite = this.makeNoise(2.5, 'white');
    this.noiseBrown = this.makeNoise(3.5, 'brown');
    await this.resume();
  }

  async resume(): Promise<void> {
    if (!this.ctx) return;
    if (this.ctx.state !== 'running') {
      try {
        await this.ctx.resume();
      } catch {
        // Needs another gesture.
      }
    }
    if (!this.started && this.ctx.state === 'running') {
      this.started = true;
      this.startAmbience();
    }
  }

  setVolume(v: number): void {
    this.masterVolume = clamp(v, 0, 1);
    if (this.ctx) this.master.gain.setTargetAtTime(this.masterVolume, this.ctx.currentTime, 0.05);
  }

  setPaused(paused: boolean): void {
    if (!this.ctx) return;
    if (paused) this.buses.sfx.gain.setTargetAtTime(0.25, this.ctx.currentTime, 0.15);
    else this.buses.sfx.gain.setTargetAtTime(1.0, this.ctx.currentTime, 0.15);
  }

  /** Duck the score under a pause or reading modal without stopping the beat clock. */
  setMusicDuck(ducked: boolean): void {
    this.musicDuck = ducked ? 0.42 : 1;
    this.applyMusicGain();
  }

  private makeNoise(seconds: number, color: 'white' | 'brown'): AudioBuffer {
    const ctx = this.ctx!;
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      if (color === 'brown') {
        last = (last + 0.02 * white) / 1.02;
        data[i] = last * 3.2;
      } else data[i] = white;
    }
    return buf;
  }

  private makeImpulse(seconds: number, decay: number): AudioBuffer {
    const ctx = this.ctx!;
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < len; i++) {
        const t = i / len;
        const white = Math.random() * 2 - 1;
        lp += 0.32 * (white - lp);
        d[i] = lp * Math.pow(1 - t, decay) * (i < 300 ? i / 300 : 1);
      }
    }
    return buf;
  }

  private startAmbience(): void {
    const ctx = this.ctx!;
    // Wind: looped brown noise through a slowly moving lowpass.
    const wind = ctx.createBufferSource();
    wind.buffer = this.noiseBrown;
    wind.loop = true;
    const wf = ctx.createBiquadFilter();
    wf.type = 'lowpass';
    wf.frequency.value = 320;
    wf.Q.value = 0.7;
    const wg = ctx.createGain();
    wg.gain.value = 0.075;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 150;
    lfo.connect(lfoGain).connect(wf.frequency);
    wind.connect(wf).connect(wg).connect(this.buses.amb);
    wind.start();
    lfo.start();
    this.windGain = wg;

    // A thin, cold air band above the wind: the sound of a large sealed room.
    const air = ctx.createBufferSource();
    air.buffer = this.noiseBrown;
    air.loop = true;
    const af = ctx.createBiquadFilter();
    af.type = 'bandpass';
    af.frequency.value = 620;
    af.Q.value = 0.55;
    const ag = ctx.createGain();
    ag.gain.value = 0.03;
    const alfo = ctx.createOscillator();
    alfo.frequency.value = 0.045;
    const alfoGain = ctx.createGain();
    alfoGain.gain.value = 190;
    alfo.connect(alfoGain).connect(af.frequency);
    air.connect(af).connect(ag).connect(this.buses.amb);
    air.start();
    alfo.start();
    this.airGain = ag;

    // Low room drone with slow beating.
    const drone = ctx.createGain();
    drone.gain.value = 0.035;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 150;
    for (const [freq, gain] of [
      [38, 0.6],
      [57.3, 0.32],
      [76.1, 0.18],
    ] as Array<[number, number]>) {
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.value = freq;
      const g = ctx.createGain();
      g.gain.value = gain;
      osc.connect(g).connect(lp);
      osc.start();
    }
    lp.connect(drone).connect(this.buses.amb);
    this.droneGain = drone;

    // High tension layer (only audible near the Still).
    const fear = ctx.createGain();
    fear.gain.value = 0;
    const fbp = ctx.createBiquadFilter();
    fbp.type = 'bandpass';
    fbp.frequency.value = 1120;
    fbp.Q.value = 2.5;
    for (const [freq, gain] of [
      [196, 0.08],
      [207.7, 0.07],
      [415.3, 0.05],
      [622.3, 0.035],
    ] as Array<[number, number]>) {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      const g = ctx.createGain();
      g.gain.value = gain;
      osc.connect(g).connect(fbp);
      osc.start();
    }
    fbp.connect(fear).connect(this.buses.fear);
    this.fearGain = fear;

    // A steady, barely audible electrical hum for the survival feeling.
    const hum = ctx.createOscillator();
    hum.type = 'sine';
    hum.frequency.value = 100;
    const hg = ctx.createGain();
    hg.gain.value = 0.012;
    hum.connect(hg).connect(this.buses.amb);
    hum.start();

    // Dread bed: sub-bass swell that rises during the build of a scare, then cuts to silence.
    const dread = ctx.createGain();
    dread.gain.value = 0;
    const dlp = ctx.createBiquadFilter();
    dlp.type = 'lowpass';
    dlp.frequency.value = 130;
    dlp.Q.value = 1.4;
    for (const [freq, gain, type] of [
      [36.7, 0.5, 'sawtooth'],
      [55.0, 0.3, 'sine'],
      [73.4, 0.16, 'triangle'],
      [110.0, 0.05, 'sine'],
    ] as Array<[number, number, OscillatorType]>) {
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.value = freq;
      const g = ctx.createGain();
      g.gain.value = gain;
      osc.connect(g).connect(dlp);
      osc.start();
    }
    dlp.connect(dread).connect(this.buses.fear);
    this.dreadGain = dread;

    // Start the score scheduler on a wall clock timer, so a slow frame cannot drop the beat.
    if (this.musicTimer === null) {
      this.musicNextTime = ctx.currentTime + 0.35;
      this.musicTimer = window.setInterval(() => this.musicPump(), 40);
    }
    if (this.pendingEnding) {
      const ending = this.pendingEnding;
      this.pendingEnding = null;
      this.playEnding(ending === 'ended-good');
    }
  }

  /** Drive the sub-bass dread swell: 0 = silent, 1 = about to break. */
  setDread(level: number): void {
    this.dreadTarget = clamp(level, 0, 1);
  }

  /** Room tone follows the room's fog density: dense rooms feel heavier and boomier. */
  setRoomTone(density: number): void {
    this.toneDensity = clamp((density - 0.026) / 0.03, 0, 1);
  }

  /** Room identity for the scattered ambience: theme and structural feature pick the sounds. */
  setRoomScene(theme: string, feature: string): void {
    this.sceneTheme = theme;
    this.sceneFeature = feature;
  }

  // ===========================================================================
  // Adaptive score
  // ===========================================================================

  /** Open a fresh section gain for the current score mode and fade the old one out. */
  private rotateMusicSection(fade = 0.22): void {
    if (!this.ctx) return;
    const old = this.musicSection;
    if (old) {
      const now = this.ctx.currentTime;
      old.gain.cancelScheduledValues(now);
      old.gain.setValueAtTime(Math.max(0.0001, old.gain.value), now);
      old.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.005, fade));
      window.setTimeout(() => {
        try {
          old.disconnect();
        } catch {
          // Already disconnected.
        }
      }, (fade + 0.35) * 1000);
    }
    const section = this.ctx.createGain();
    section.gain.value = 1;
    section.connect(this.buses.music);
    this.musicSection = section;
    this.musicSections++;
  }

  setMusicMode(mode: MusicMode): void {
    if (this.musicMode === mode) return;
    this.musicMode = mode;
    this.musicBeat = 0;
    if (this.ctx) {
      // Fade out the previous mode's scheduled voices on their own section gain.
      this.rotateMusicSection();
      this.musicNextTime = this.ctx.currentTime + 0.18;
    }
    if (mode === 'ended-good' || mode === 'ended-bad') {
      if (this.started && this.ctx) this.playEnding(mode === 'ended-good');
      else this.pendingEnding = mode;
      return;
    }
    this.pendingEnding = null;
    if (mode === 'chase' && this.started && this.ctx) {
      const t = this.ctx.currentTime + 0.03;
      this.mKick(t, 0.2);
      this.mBell(38, t, 0.24, -0.1, 4.0);
      this.mBell(50, t + 0.012, 0.1, 0.12, 3.0);
      this.scheduleCount(3);
    }
  }

  /** Per-frame music mix: tension shapes the explore layers, silence ducks the whole score. */
  updateMusic(dt: number, opts: { tension: number; lockdown: boolean; silence: boolean }): void {
    this.musicTension = clamp(Math.max(opts.tension, this.dreadTarget * 0.9), 0, 1);
    this.musicLockdown = opts.lockdown;
    this.musicSilence = opts.silence;
    this.applyMusicGain();
    this.updateScatter(dt, opts.silence);
  }

  private applyMusicGain(): void {
    if (!this.ctx || !this.buses) return;
    const k = this.musicSilence ? 0.022 : 1;
    const target = 0.68 * this.musicDuck * k;
    this.buses.music.gain.setTargetAtTime(target, this.ctx.currentTime, this.musicSilence ? 0.045 : 0.3);
  }

  private musicBpm(): number {
    if (this.musicMode === 'title') return TITLE_BPM;
    if (this.musicMode === 'chase') return CHASE_BPM;
    return EXPLORE_BPM;
  }

  private musicStepDur(): number {
    return 30 / this.musicBpm();
  }

  private musicBeatDur(): number {
    return 60 / this.musicBpm();
  }

  private scheduleCount(n: number): void {
    this.musicScheduled += n;
  }

  private musicPump(): void {
    if (!this.started || !this.ctx) return;
    const mode = this.musicMode;
    if (mode === 'off' || mode === 'ended-good' || mode === 'ended-bad') return;
    if (this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    if (this.musicNextTime < now - 0.3) this.musicNextTime = now + 0.05;
    const horizon = now + 0.28;
    let guard = 0;
    const stepDur = this.musicStepDur();
    while (this.musicNextTime < horizon && guard++ < 10) {
      this.scheduleMusicStep(this.musicBeat, this.musicNextTime);
      this.musicBeat += 0.5;
      this.musicNextTime += stepDur;
    }
  }

  private scheduleMusicStep(beat: number, t: number): void {
    const mode = this.musicMode;
    const beatDur = this.musicBeatDur();
    const beatInBar = ((beat % 4) + 4) % 4;
    const barAbs = Math.floor(beat / 4);
    const near = (a: number, b: number): boolean => Math.abs(a - b) < 0.01;
    if (mode === 'title') {
      const bar = barAbs % TITLE_CHORDS.length;
      if (near(beatInBar, 0)) {
        const chord = TITLE_CHORDS[bar];
        this.mPad(chord.pad.map(mtof), t, beatDur * 4, 0.041, 540, 2.3);
        this.mCello(mtof(chord.root), t, beatDur * 4, 0.062);
        this.scheduleCount(1 + chord.pad.length * 2 + 2);
      }
      for (const n of TITLE_MELODY) {
        if (near(n.b % 32, beatInBar + (barAbs % 8) * 4)) {
          this.mPiano(n.m, t, n.d * beatDur + 1.3, n.v, n.m % 2 === 0 ? -0.14 : 0.14);
          this.scheduleCount(1);
        }
      }
      for (const n of TITLE_BELLS) {
        if (near(n.b % 32, beatInBar + (barAbs % 8) * 4)) {
          this.mBell(n.m, t, 0.085, n.m % 2 === 0 ? 0.18 : -0.18, 3.8);
          this.scheduleCount(1);
        }
      }
      return;
    }
    if (mode === 'explore') {
      const chords = this.musicLockdown ? LOCKDOWN_CHORDS : EXPLORE_CHORDS;
      const chord = chords[barAbs % chords.length];
      const tension = this.musicTension;
      const k = clamp((tension - 0.2) / 0.8, 0, 1);
      if (near(beatInBar, 0)) {
        this.mPad(chord.pad.map(mtof), t, beatDur * 4, 0.036, 470, 2.4);
        if (this.musicLockdown && barAbs % 2 === 0) {
          this.mCello(mtof(chord.root), t, beatDur * 4, 0.05);
          this.mBell(38, t, 0.13, -0.12, 5.6);
          this.mBell(44, t + 0.02, 0.038, 0.16, 4.6);
        } else {
          this.mCello(mtof(chord.root), t, beatDur * 4, 0.056);
        }
        this.scheduleCount(1 + chord.pad.length * 2 + 2);
        if (k > 0.01) {
          // Tension layer: low sub swell and a thin, trembling minor-second string bed.
          this.mSub(36.71, t, beatDur * 3.6, 0.03 + 0.05 * k);
          this.mTremolo([64, 65], t, beatDur * 4, 0.011 + 0.032 * k);
          if (k > 0.45) this.mTremolo([76, 77], t, beatDur * 4, 0.005 + 0.015 * k);
          if (k > 0.72) this.mTremolo([81, 82], t, beatDur * 4, 0.004 + 0.009 * k, 900);
          this.scheduleCount(1);
        }
      }
      if (k > 0.15 && (near(beatInBar, 1) || near(beatInBar, 3))) {
        this.mSub(49, t, 0.34, 0.018 + 0.042 * k);
        this.mSub(43.65, t + 0.17, 0.28, 0.011 + 0.026 * k);
        this.scheduleCount(2);
      }
      const loopBeat = barAbs % 8 * 4 + beatInBar;
      for (const n of EXPLORE_MELODY) {
        if (near(n.b, loopBeat)) {
          this.mPiano(n.m, t, n.d * beatDur + 1.4, n.v * (0.9 + 0.1 * tension), n.m % 2 === 0 ? -0.16 : 0.16);
          this.scheduleCount(1);
        }
      }
      for (const n of EXPLORE_BELLS) {
        if (near(n.b, loopBeat)) {
          this.mBell(n.m, t, 0.055, n.m % 2 === 0 ? 0.22 : -0.22, 3.8);
          this.scheduleCount(1);
        }
      }
      return;
    }
    // Chase: low string ostinato, kick on the beat, a wailing cluster every other bar, riser every 4th.
    if (mode === 'chase') {
      const bar = barAbs % CHASE_PATTERNS.length;
      const pat = CHASE_PATTERNS[bar];
      const stepIdx = Math.round(beatInBar / 0.5) % 8;
      const accent = stepIdx === 0 || stepIdx === 4;
      const vel = (accent ? 0.125 : 0.085) + 0.025 * this.musicTension;
      this.mPluck(pat[stepIdx], t, beatDur * 0.4, vel);
      if (accent) this.mPluck(pat[stepIdx] + 12, t, beatDur * 0.34, vel * 0.42);
      this.scheduleCount(accent ? 2 : 1);
      if (accent) {
        this.mKick(t, 0.18);
        this.scheduleCount(1);
      }
      if (stepIdx === 2 || stepIdx === 6) {
        this.mTick(t, 0.04);
        this.scheduleCount(1);
      }
      if (near(beatInBar, 0)) {
        this.mSub(36.71, t, beatDur * 3.8, 0.085);
        this.scheduleCount(1);
        if (barAbs % 2 === 0) {
          this.mWail([76, 77, 81], t, beatDur * 4, 0.06 + 0.025 * this.musicTension);
          this.scheduleCount(1);
        }
        if (barAbs % 4 === 3) {
          this.mRiser(t, beatDur * 4, 0.06);
          this.scheduleCount(1);
        }
      }
    }
  }

  private playEnding(good: boolean): void {
    if (!this.started || !this.ctx) return;
    // Endings play even while the summary modal is open, so restore the full score level.
    this.musicDuck = 1;
    this.musicSilence = false;
    this.applyMusicGain();
    const t0 = this.ctx.currentTime + 0.1;
    if (good) {
      // Picardy bloom: D major resolution of the D minor title theme.
      this.mPad([38, 50, 57, 62, 66, 69].map(mtof), t0, 4.2, 0.05, 640, 3.0);
      this.mCello(mtof(38), t0, 4.4, 0.072);
      const notes = [62, 66, 69, 74, 78, 81];
      notes.forEach((m, i) => this.mBell(m, t0 + 0.35 + i * 0.42, 0.11, Math.max(0.05, 0.25 - i * 0.035), 4.6));
      this.mPiano(69, t0 + 0.35, 3.8, 0.55, -0.1);
      this.mPiano(74, t0 + 1.2, 3.8, 0.5, 0.1);
      this.mPiano(78, t0 + 2.1, 4.2, 0.55, 0);
      this.mBell(86, t0 + 3.0, 0.085, 0, 5.0);
      this.scheduleCount(6 + 8);
    } else {
      // Composure lost: a low minor-second cluster, a slow toll, three falling notes.
      this.mPad([26, 38, 39, 45, 50].map(mtof), t0, 4.8, 0.05, 320, 3.2);
      this.mCello(mtof(38), t0, 5.0, 0.07);
      this.mBell(38, t0 + 0.05, 0.22, 0, 6.0);
      this.mBell(44, t0 + 0.13, 0.075, 0.2, 5.0);
      this.mTremolo([62, 63, 69], t0 + 0.4, 4.4, 0.034, 820);
      this.mPiano(62, t0 + 1.1, 3.4, 0.4, -0.15);
      this.mPiano(61, t0 + 2.3, 3.6, 0.38, 0.15);
      this.mPiano(58, t0 + 3.4, 4.0, 0.4, 0);
      this.scheduleCount(10 + 6);
    }
  }

  // ---- Music voices ---------------------------------------------------------

  private mPiano(midi: number, t: number, dur: number, vel: number, pan = 0): void {
    if (!this.started || !this.ctx) return;
    const ctx = this.ctx;
    const f = mtof(midi);
    const v = Math.max(0.01, vel);
    const d = Math.max(0.7, dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.15 * v, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(1500 + 1400 * v, t);
    lp.frequency.exponentialRampToValueAtTime(520, t + d);
    const o1 = ctx.createOscillator();
    o1.type = 'triangle';
    o1.frequency.value = f;
    const o2 = ctx.createOscillator();
    o2.type = 'sine';
    o2.frequency.value = f * 2.003;
    const g2 = ctx.createGain();
    g2.gain.value = 0.24;
    const o3 = ctx.createOscillator();
    o3.type = 'sine';
    o3.frequency.value = f * 3.01;
    const g3 = ctx.createGain();
    g3.gain.value = 0.065;
    const o4 = ctx.createOscillator();
    o4.type = 'sawtooth';
    o4.frequency.value = f * 0.999;
    const g4 = ctx.createGain();
    g4.gain.value = 0.05;
    o1.connect(lp);
    o2.connect(g2).connect(lp);
    o3.connect(g3).connect(lp);
    o4.connect(g4).connect(lp);
    lp.connect(g);
    this.route(g, 'music', pan, 0);
    for (const o of [o1, o2, o3, o4]) {
      o.start(t);
      o.stop(t + d + 0.08);
    }
  }

  private mBell(midi: number, t: number, vel: number, pan = 0, decay = 3.4): void {
    if (!this.started || !this.ctx) return;
    const ctx = this.ctx;
    const f = mtof(midi);
    const v = Math.max(0.01, vel);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.11 * v * 3, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
    const parts: Array<[number, number, OscillatorType]> = [
      [1, 1.0, 'sine'],
      [2.756, 0.24, 'sine'],
      [5.404, 0.065, 'sine'],
    ];
    const oscs: OscillatorNode[] = [];
    for (const [ratio, amp, type] of parts) {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.value = f * ratio;
      const pg = ctx.createGain();
      pg.gain.value = amp;
      o.connect(pg).connect(g);
      oscs.push(o);
    }
    this.route(g, 'music', pan, 0);
    for (const o of oscs) {
      o.start(t);
      o.stop(t + decay + 0.1);
    }
  }

  private mPad(freqs: number[], t: number, dur: number, gain: number, cutoff = 480, release = 2.4): void {
    if (!this.started || !this.ctx) return;
    const ctx = this.ctx;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.Q.value = 0.6;
    lp.frequency.setValueAtTime(cutoff * 0.68, t);
    lp.frequency.linearRampToValueAtTime(cutoff, t + dur * 0.5);
    lp.frequency.linearRampToValueAtTime(cutoff * 0.72, t + dur + release);
    const g = ctx.createGain();
    const atk = Math.min(2.1, dur * 0.45);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + atk);
    g.gain.setValueAtTime(gain, t + Math.max(atk, dur - 0.2));
    g.gain.linearRampToValueAtTime(0.0001, t + dur + release);
    const oscs: OscillatorNode[] = [];
    for (const f of freqs) {
      for (const cents of [-5.5, 5.5]) {
        const o = ctx.createOscillator();
        o.type = 'sawtooth';
        o.frequency.value = f;
        o.detune.value = cents;
        const og = ctx.createGain();
        og.gain.value = 0.5;
        o.connect(og).connect(lp);
        oscs.push(o);
      }
    }
    lp.connect(g);
    this.route(g, 'music', 0, 0);
    for (const o of oscs) {
      o.start(t);
      o.stop(t + dur + release + 0.12);
    }
  }

  private mCello(midi: number, t: number, dur: number, gain: number, pan = -0.14): void {
    if (!this.started || !this.ctx) return;
    const ctx = this.ctx;
    const f = mtof(midi);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.9);
    g.gain.setValueAtTime(gain, t + Math.max(0.9, dur - 0.35));
    g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.6);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 390;
    lp.Q.value = 1.2;
    const oscs: OscillatorNode[] = [];
    for (const [ratio, amp, type] of [
      [1, 0.7, 'sawtooth'],
      [1.005, 0.35, 'sawtooth'],
      [0.5, 0.3, 'sine'],
    ] as Array<[number, number, OscillatorType]>) {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.value = f * ratio;
      const og = ctx.createGain();
      og.gain.value = amp;
      o.connect(og).connect(lp);
      oscs.push(o);
    }
    // Slow finger vibrato, shallow enough to read as a bowed string.
    const vib = ctx.createOscillator();
    vib.frequency.value = 4.6;
    const vibDepth = ctx.createGain();
    vibDepth.gain.value = 4.2;
    vib.connect(vibDepth);
    for (const o of oscs) {
      if (o.type === 'sawtooth') vibDepth.connect(o.detune);
    }
    lp.connect(g);
    this.route(g, 'music', pan, 0);
    for (const o of oscs) {
      o.start(t);
      o.stop(t + dur + 0.72);
    }
    vib.start(t);
    vib.stop(t + dur + 0.72);
  }

  private mSub(freq: number, t: number, dur: number, gain: number): void {
    if (!this.started || !this.ctx) return;
    const ctx = this.ctx;
    const d = Math.max(0.2, dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    for (const [ratio, amp, type] of [
      [1, 1, 'sine'],
      [2, 0.18, 'triangle'],
    ] as Array<[number, number, OscillatorType]>) {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.value = freq * ratio;
      const og = ctx.createGain();
      og.gain.value = amp;
      o.connect(og).connect(g);
      o.start(t);
      o.stop(t + d + 0.06);
    }
    this.route(g, 'music', 0, 0);
  }

  private mTremolo(midis: number[], t: number, dur: number, gain: number, center = 880): void {
    if (!this.started || !this.ctx) return;
    const ctx = this.ctx;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = center;
    bp.Q.value = 1.15;
    const g = ctx.createGain();
    const atk = Math.min(1.0, dur * 0.35);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + atk);
    g.gain.setValueAtTime(gain, t + Math.max(atk, dur - 0.15));
    g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.55);
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 7.4 + Math.random() * 1.2;
    const depth = ctx.createGain();
    depth.gain.value = gain * 0.55;
    lfo.connect(depth).connect(g.gain);
    const oscs: OscillatorNode[] = [];
    for (const m of midis) {
      for (const cents of [-7, 7]) {
        const o = ctx.createOscillator();
        o.type = 'sawtooth';
        o.frequency.value = mtof(m);
        o.detune.value = cents;
        const og = ctx.createGain();
        og.gain.value = 0.42 / midis.length;
        o.connect(og).connect(bp);
        oscs.push(o);
      }
    }
    bp.connect(g);
    this.route(g, 'music', 0, 0);
    for (const o of oscs) {
      o.start(t);
      o.stop(t + dur + 0.65);
    }
    lfo.start(t);
    lfo.stop(t + dur + 0.65);
  }

  private mPluck(midi: number, t: number, dur: number, gain: number): void {
    if (!this.started || !this.ctx) return;
    const ctx = this.ctx;
    const f = mtof(midi);
    const d = Math.max(0.14, dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.Q.value = 2.2;
    lp.frequency.setValueAtTime(1500, t);
    lp.frequency.exponentialRampToValueAtTime(240, t + d * 1.25);
    for (const [ratio, amp, type] of [
      [1, 0.55, 'sawtooth'],
      [1.003, 0.4, 'square'],
      [0.5, 0.5, 'sine'],
    ] as Array<[number, number, OscillatorType]>) {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.value = f * ratio;
      const og = ctx.createGain();
      og.gain.value = amp;
      o.connect(og).connect(lp);
      o.start(t);
      o.stop(t + d + 0.06);
    }
    lp.connect(g);
    this.route(g, 'music', 0, 0);
  }

  private mKick(t: number, gain: number): void {
    if (!this.started || !this.ctx) return;
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(128, t);
    o.frequency.exponentialRampToValueAtTime(42, t + 0.14);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.26);
    o.connect(g);
    this.route(g, 'music', 0, 0);
    o.start(t);
    o.stop(t + 0.3);
    if (this.noiseBrown) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBrown;
      src.loop = true;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(190, t);
      lp.frequency.exponentialRampToValueAtTime(70, t + 0.09);
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.0001, t);
      ng.gain.linearRampToValueAtTime(gain * 0.3, t + 0.004);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
      src.connect(lp).connect(ng);
      this.route(ng, 'music', 0, 0);
      src.start(t);
      src.stop(t + 0.14);
    }
  }

  private mTick(t: number, gain: number): void {
    if (!this.started || !this.ctx) return;
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    if (!this.noiseWhite) return;
    src.buffer = this.noiseWhite;
    src.loop = true;
    const filt = ctx.createBiquadFilter();
    filt.type = 'bandpass';
    filt.frequency.value = 2400;
    filt.Q.value = 3;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    src.connect(filt).connect(g);
    this.route(g, 'music', 0.16, 0);
    src.start(t);
    src.stop(t + 0.08);
  }

  private mWail(midis: number[], t: number, dur: number, gain: number): void {
    if (!this.started || !this.ctx) return;
    const ctx = this.ctx;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(760, t);
    bp.frequency.linearRampToValueAtTime(1180, t + dur * 0.6);
    bp.frequency.linearRampToValueAtTime(880, t + dur);
    bp.Q.value = 2.4;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + dur * 0.28);
    g.gain.setValueAtTime(gain, t + dur * 0.72);
    g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.5);
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 5.6;
    const depth = ctx.createGain();
    depth.gain.value = gain * 0.4;
    lfo.connect(depth).connect(g.gain);
    const oscs: OscillatorNode[] = [];
    for (const m of midis) {
      for (const cents of [-9, 9]) {
        const o = ctx.createOscillator();
        o.type = 'sawtooth';
        o.frequency.value = mtof(m);
        o.detune.value = cents;
        const og = ctx.createGain();
        og.gain.value = 0.38 / midis.length;
        o.connect(og).connect(bp);
        oscs.push(o);
      }
    }
    bp.connect(g);
    this.route(g, 'music', 0, 0);
    for (const o of oscs) {
      o.start(t);
      o.stop(t + dur + 0.62);
    }
    lfo.start(t);
    lfo.stop(t + dur + 0.62);
  }

  private mRiser(t: number, dur: number, gain: number): void {
    if (!this.started || !this.ctx || !this.noiseWhite) return;
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseWhite;
    src.loop = true;
    const filt = ctx.createBiquadFilter();
    filt.type = 'bandpass';
    filt.Q.value = 2.0;
    filt.frequency.setValueAtTime(220, t);
    filt.frequency.exponentialRampToValueAtTime(4200, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + dur * 0.94);
    g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.08);
    src.connect(filt).connect(g);
    this.route(g, 'music', 0, 0);
    src.start(t);
    src.stop(t + dur + 0.15);
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(82, t);
    o.frequency.exponentialRampToValueAtTime(330, t + dur);
    const og = ctx.createGain();
    og.gain.setValueAtTime(0.0001, t);
    og.gain.linearRampToValueAtTime(gain * 0.5, t + dur * 0.94);
    og.gain.linearRampToValueAtTime(0.0001, t + dur + 0.08);
    o.connect(og);
    this.route(og, 'music', 0, 0);
    o.start(t);
    o.stop(t + dur + 0.15);
  }

  // ---- Metering (used by the audio QA script; harmless in production) ------

  meter(): { ready: boolean; state: string; mode: MusicMode; rms: number; peak: number; beat: number; scheduled: number; tension: number; duck: number; musicGain: number; sections: number } {
    let rms = 0;
    let peak = 0;
    if (this.analyser) {
      if (!this.meterBuf) this.meterBuf = new Float32Array(this.analyser.fftSize);
      this.analyser.getFloatTimeDomainData(this.meterBuf);
      let sum = 0;
      for (let i = 0; i < this.meterBuf.length; i++) {
        const v = this.meterBuf[i];
        sum += v * v;
        const a = Math.abs(v);
        if (a > peak) peak = a;
      }
      rms = Math.sqrt(sum / this.meterBuf.length);
    }
    return {
      ready: this.ready,
      state: this.ctx?.state ?? 'none',
      mode: this.musicMode,
      rms: +rms.toFixed(4),
      peak: +peak.toFixed(4),
      beat: +this.musicBeat.toFixed(2),
      scheduled: this.musicScheduled,
      tension: +this.musicTension.toFixed(2),
      duck: +this.musicDuck.toFixed(2),
      musicGain: +(this.ctx && this.buses ? this.buses.music.gain.value : 0).toFixed(4),
      sections: this.musicSections,
    };
  }

  // ===========================================================================
  // Scattered ambience: small sounds that belong to the room you stand in
  // ===========================================================================

  private updateScatter(dt: number, silent: boolean): void {
    if (!this.started) return;
    const mode = this.musicMode;
    const inScore = mode === 'title' || mode === 'explore';
    this.ambTimer -= dt;
    if (this.ambTimer <= 0) {
      this.ambTimer = 4.5 + Math.random() * 5.5;
      if (inScore && !silent) this.playAmbientOneShot();
    }
    this.rareTimer -= dt;
    if (this.rareTimer <= 0) {
      this.rareTimer = 22 + Math.random() * 24;
      if (inScore && !silent && this.musicTension < 0.34 && Math.random() < 0.72) {
        const pan = Math.random() * 1.4 - 0.7;
        const r = Math.random();
        if (r < 0.32) this.breath(pan, 0.028);
        else if (r < 0.55) this.farWhisper(pan, 0.036);
        else if (r < 0.8) this.stepsBehind(pan * 0.5, 0.028);
        else this.distantMetal(pan, 0.042);
      }
    }
  }

  private playAmbientOneShot(): void {
    const pan = Math.random() * 1.6 - 0.8;
    const theme = this.sceneTheme;
    const feat = this.sceneFeature;
    const roll = Math.random();
    if (feat === 'flooded' || theme === 'hydro') {
      if (roll < 0.46) {
        this.drip(pan, 0.04 + Math.random() * 0.03);
        this.drip(-pan * 0.6, 0.028, 0.35 + Math.random() * 0.5);
      } else if (roll < 0.76) this.waterLap(pan, 0.032);
      else if (roll < 0.9) this.pipeKnock(pan * 0.7, 0.04);
      else this.distantMetal(pan * 0.7, 0.032);
    } else if (theme === 'lab') {
      if (roll < 0.36) this.labHum(0.35 + Math.random() * 0.35);
      else if (roll < 0.64) this.glassPing(pan, 0.03);
      else if (roll < 0.84) this.electricBuzz(0.25 + Math.random() * 0.25, pan * 0.4);
      else this.knock(pan * 0.6, 0.055, 0);
    } else if (theme === 'dorm') {
      if (roll < 0.4) this.woodCreak(pan, 0.042);
      else if (roll < 0.62) this.breath(pan * 0.5, 0.024);
      else if (roll < 0.8) this.distantMetal(pan * 0.6, 0.03);
      else this.windGust(pan, 0.03);
    } else if (theme === 'chapel') {
      if (roll < 0.44) this.choirSwell(0.026);
      else if (roll < 0.7) this.bellToll(pan * 0.4, 0.03);
      else if (roll < 0.86) this.woodCreak(-pan, 0.036);
      else this.windGust(pan, 0.028);
    } else if (theme === 'utility') {
      if (roll < 0.38) this.steam(pan, 0.035 + Math.random() * 0.03);
      else if (roll < 0.68) this.pipeKnock(pan, 0.05);
      else if (roll < 0.86) this.electricBuzz(0.25 + Math.random() * 0.3, pan);
      else this.drip(-pan, 0.03);
    } else if (theme === 'intake') {
      if (roll < 0.36) this.intercomStatic(pan, 0.028);
      else if (roll < 0.66) this.distantMetal(pan * 0.6, 0.032);
      else if (roll < 0.84) this.breath(pan * 0.5, 0.022);
      else this.woodCreak(pan, 0.032);
    } else {
      if (roll < 0.38) this.distantMetal(pan, 0.036);
      else if (roll < 0.68) this.windGust(pan, 0.03);
      else if (roll < 0.86) this.woodCreak(pan, 0.036);
      else this.drip(pan * 0.7, 0.03);
    }
  }

  private waterLap(pan = 0, gain = 0.035): void {
    this.noise({ dur: 0.85, freq: 520, endFreq: 240, q: 0.6, gain, color: 'brown', pan, reverb: 0.6, attack: 0.28 });
    this.noise({ dur: 0.5, freq: 380, endFreq: 200, q: 0.7, gain: gain * 0.55, color: 'brown', pan: -pan * 0.6, reverb: 0.55, attack: 0.2, delay: 0.42 });
  }

  private labHum(gain = 0.4): void {
    this.tone({ freq: 60, dur: 1.5, gain: gain * 0.06, type: 'sawtooth', attack: 0.45, reverb: 0.25, bus: 'amb' });
    this.tone({ freq: 120.5, dur: 1.3, gain: gain * 0.03, type: 'sine', attack: 0.35, reverb: 0.2, bus: 'amb' });
    this.noise({ dur: 0.2, freq: 3800, q: 3, gain: gain * 0.016, color: 'white', reverb: 0.15, delay: 0.5 });
  }

  private glassPing(pan = 0, gain = 0.03): void {
    const f = 1650 + Math.random() * 500;
    this.tone({ freq: f, dur: 0.65, gain, type: 'sine', pan, reverb: 1.0, attack: 0.004 });
    this.tone({ freq: f * 2.67, dur: 0.35, gain: gain * 0.3, type: 'sine', pan, reverb: 0.9, delay: 0.004 });
  }

  private woodCreak(pan = 0, gain = 0.04): void {
    this.tone({ freq: 62, endFreq: 44, dur: 0.85, gain, type: 'sawtooth', pan, reverb: 0.55, attack: 0.25 });
    this.noise({ dur: 0.7, freq: 320, endFreq: 190, q: 4.2, gain: gain * 0.55, color: 'brown', pan, reverb: 0.5, attack: 0.28, delay: 0.08 });
  }

  private choirSwell(gain = 0.026): void {
    this.tone({ freq: 146.8, dur: 3.6, gain: gain, type: 'triangle', attack: 1.7, reverb: 1.0, bus: 'fear' });
    this.tone({ freq: 220, dur: 3.4, gain: gain * 0.62, type: 'triangle', attack: 1.5, reverb: 1.0, bus: 'fear', delay: 0.12 });
    this.tone({ freq: 293.7, dur: 3.2, gain: gain * 0.34, type: 'sine', attack: 1.6, reverb: 1.0, bus: 'fear', delay: 0.24 });
  }

  private bellToll(pan = 0, gain = 0.035): void {
    for (const [f, g, d] of [
      [98, 1, 0],
      [196.6, 0.42, 0.004],
      [293.2, 0.2, 0.008],
      [416, 0.1, 0.014],
    ] as Array<[number, number, number]>) {
      this.tone({ freq: f, endFreq: f * 0.994, dur: 3.8, gain: gain * g, type: 'triangle', pan, reverb: 1.0, delay: d, attack: 0.006 });
    }
  }

  private pipeKnock(pan = 0, gain = 0.05): void {
    for (const [f, g, d] of [
      [224, 0.6, 0],
      [359, 0.32, 0.006],
      [523, 0.16, 0.012],
    ] as Array<[number, number, number]>) {
      this.tone({ freq: f, endFreq: f * 0.99, dur: 1.0, gain: gain * g, type: 'triangle', pan, reverb: 0.85, delay: d, attack: 0.004 });
    }
    this.tone({ freq: 70, endFreq: 46, dur: 0.32, gain: gain * 0.8, type: 'sine', pan, reverb: 0.6 });
    this.noise({ dur: 0.14, freq: 520, endFreq: 240, q: 2, gain: gain * 0.4, color: 'brown', pan, reverb: 0.7 });
  }

  private electricBuzz(gain = 0.3, pan = 0): void {
    this.tone({ freq: 100, dur: 0.16 + gain * 0.3, gain: gain * 0.1, type: 'sawtooth', pan, reverb: 0.1, bus: 'amb' });
    this.noise({ dur: 0.12 + gain * 0.16, freq: 3400, q: 3, gain: gain * 0.045, color: 'white', pan, reverb: 0.1 });
    this.noise({ dur: 0.04, freq: 5200, q: 2, gain: gain * 0.03, color: 'white', pan, reverb: 0.15, delay: 0.07 });
  }

  private intercomStatic(pan = 0, gain = 0.028): void {
    this.noise({ dur: 0.28, freq: 1900, endFreq: 1400, q: 1.8, gain, color: 'white', pan, reverb: 0.55 });
    this.tone({ freq: 840, dur: 0.09, gain: gain * 0.35, type: 'square', pan, reverb: 0.45, delay: 0.26 });
  }

  private windGust(pan = 0, gain = 0.03): void {
    this.noise({ dur: 2.1, freq: 240, endFreq: 470, q: 0.8, gain, color: 'brown', pan, reverb: 0.55, attack: 0.85 });
    this.noise({ dur: 1.4, freq: 470, endFreq: 210, q: 0.9, gain: gain * 0.6, color: 'brown', pan, reverb: 0.5, attack: 0.5, delay: 0.9 });
  }

  private farWhisper(pan = 0, gain = 0.036): void {
    if (!this.started) return;
    const syllables = 2 + Math.floor(Math.random() * 2);
    let d = 0;
    for (let i = 0; i < syllables; i++) {
      const f = 760 + Math.random() * 420;
      this.noise({ dur: 0.1 + Math.random() * 0.08, freq: f, endFreq: f * 0.78, q: 6, gain: gain * (0.7 + Math.random() * 0.4), color: 'white', pan, reverb: 0.85, delay: d, attack: 0.03 });
      d += 0.13 + Math.random() * 0.1;
    }
  }

  // ===========================================================================
  // Per-frame update: adaptive fear layer and heartbeat.
  // ===========================================================================

  update(
    dt: number,
    opts: { playing: boolean; fear: number; danger: number; moving: boolean; sprinting: boolean; crouching: boolean; hidden: boolean; silence: boolean },
  ): void {
    if (!this.started || !this.ctx) return;
    const t = this.ctx.currentTime;
    const activeFear = opts.playing ? clamp(opts.fear, 0, 1) : 0.08;
    this.fear = activeFear;
    // The silence comes from the director's sim state every frame, so a modal or chase
    // cannot leave the duck running after the visual phase ended (or miss it when it resumes).
    const silent = opts.silence;
    const k = silent ? 0.035 : 1;
    if (this.buses) {
      this.buses.amb.gain.setTargetAtTime(0.9 * k, t, silent ? 0.045 : 0.1);
      this.buses.fear.gain.setTargetAtTime(1.0 * k, t, silent ? 0.045 : 0.12);
      this.buses.sfx.gain.setTargetAtTime(1.0 * k, t, silent ? 0.04 : 0.1);
    }
    this.dread += (this.dreadTarget - this.dread) * Math.min(1, dt * (this.dreadTarget > this.dread ? 1.3 : 5.5));
    if (this.dreadGain) this.dreadGain.gain.setTargetAtTime(this.dread * (silent ? 0 : 0.2), t, 0.08);
    if (this.fearGain) this.fearGain.gain.setTargetAtTime(activeFear * 0.6, t, 0.5);
    if (this.droneGain) this.droneGain.gain.setTargetAtTime((0.026 + activeFear * 0.045 + this.toneDensity * 0.032 + this.dread * 0.04) * (silent ? 0.15 : 1), t, 0.35);
    if (this.windGain) this.windGain.gain.setTargetAtTime((0.045 + activeFear * 0.03 + this.toneDensity * 0.03) * (silent ? 0.1 : 1), t, 0.4);
    if (this.airGain) this.airGain.gain.setTargetAtTime((0.022 + activeFear * 0.02 + this.toneDensity * 0.022) * (silent ? 0.1 : 1), t, 0.5);
    if (!opts.playing) return;

    // Heartbeat: lub-dub, faster and louder with fear and the dread build.
    const tempo = opts.danger > 0.4 || this.dread > 0.55 ? 0.46 : this.dread > 0.2 || this.fear > 0.55 ? 0.62 : this.fear > 0.3 ? 0.86 : 0;
    this.heartTimer -= dt;
    if (tempo > 0 && this.heartTimer <= 0 && !silent) {
      this.heartTimer = tempo;
      const strength = 0.1 + Math.min(0.24, Math.max(this.fear, this.dread * 0.9) * 0.24);
      this.tone({ freq: 62, endFreq: 42, dur: 0.15, gain: strength, type: 'sine', bus: 'fear', reverb: 0.05 });
      this.tone({ freq: 54, endFreq: 38, dur: 0.13, gain: strength * 0.72, type: 'sine', delay: 0.16, bus: 'fear', reverb: 0.05 });
    } else if (tempo <= 0) this.heartTimer = Math.min(this.heartTimer, 0.3);

    // No random whisper loop: whispers belong to the score's quiet scatter, the directed dread cycle and room events.

    // Own footsteps are driven by the player, but the Still's steps are updated here.
    if (opts.danger > 0.05) {
      this.entityStepTimer -= dt;
      if (this.entityStepTimer <= 0) {
        this.entityStepTimer = (opts.danger > 0.55 ? 0.34 : 0.62) + Math.random() * 0.08;
        this.entityStep(opts.hidden ? 0 : opts.danger, 0.25 + opts.danger * 0.5);
      }
    }
  }

  // ---------------------------------------------------------------------------
  // World and gameplay SFX
  // ---------------------------------------------------------------------------

  pulse(): void {
    this.tone({ freq: 1480, endFreq: 340, dur: 0.16, gain: 0.075, type: 'sine', reverb: 0.5 });
    this.tone({ freq: 2960, endFreq: 880, dur: 0.1, gain: 0.028, type: 'triangle', reverb: 0.5 });
    this.noise({ dur: 0.22, freq: 5200, endFreq: 900, q: 1.2, gain: 0.038, color: 'white', reverb: 0.4 });
    this.tone({ freq: 740, endFreq: 620, dur: 0.9, gain: 0.022, type: 'sine', delay: 0.19, reverb: 0.85, bus: 'fear' });
    this.tone({ freq: 55, endFreq: 38, dur: 0.28, gain: 0.06, type: 'sine', reverb: 0.15 });
    if (this.ctx) this.pingEcho(0.24);
  }

  private pingEcho(delay: number): void {
    this.tone({ freq: 1180, endFreq: 1160, dur: 0.45, gain: 0.012, type: 'sine', delay, reverb: 1.0 });
    this.tone({ freq: 1180, endFreq: 1160, dur: 0.45, gain: 0.006, type: 'sine', delay: delay + 0.28, reverb: 1.0 });
  }

  scanDenied(): void {
    this.tone({ freq: 190, endFreq: 130, dur: 0.14, gain: 0.06, type: 'square', bus: 'ui', reverb: 0.05 });
  }

  torchClick(): void {
    this.tone({ freq: 1900, endFreq: 700, dur: 0.025, gain: 0.035, type: 'square', bus: 'ui', reverb: 0.05 });
    this.noise({ dur: 0.03, freq: 3200, q: 2, gain: 0.02, bus: 'ui', reverb: 0.02 });
  }

  footstep(sprinting: boolean, crouching: boolean, flooded = false): void {
    const base = sprinting ? 0.1 : crouching ? 0.05 : 0.074;
    const g = base * (0.75 + Math.random() * 0.4);
    const pan = (Math.random() - 0.5) * 0.18;
    // Heel weight on concrete.
    this.noise({ dur: 0.085, freq: crouching ? 210 : 280, endFreq: 120, q: 0.8, gain: g, color: 'brown', pan, reverb: 0.22 });
    this.tone({ freq: crouching ? 72 : 80, endFreq: 46, dur: 0.06, gain: g * 0.45, type: 'sine', pan, reverb: 0.08 });
    // Sole and grit, wetter and wider when the floor is flooded.
    this.noise({ dur: 0.09, freq: flooded ? 1500 : 1250, endFreq: flooded ? 420 : 620, q: flooded ? 0.7 : 1.1, gain: g * (flooded ? 0.62 : 0.38), color: 'white', pan, reverb: 0.42, delay: 0.012 });
    if (flooded) this.noise({ dur: 0.17, freq: 900, endFreq: 280, q: 0.6, gain: g * 0.32, color: 'brown', pan, reverb: 0.5, delay: 0.03 });
    if (sprinting) this.tone({ freq: 86, endFreq: 55, dur: 0.07, gain: 0.045, type: 'sine', reverb: 0.05 });
  }

  uiClick(): void {
    this.tone({ freq: 820, endFreq: 620, dur: 0.045, gain: 0.04, type: 'triangle', bus: 'ui', reverb: 0.04 });
  }

  uiHover(): void {
    this.tone({ freq: 1320, endFreq: 1380, dur: 0.025, gain: 0.014, type: 'sine', bus: 'ui', reverb: 0 });
  }

  confirm(): void {
    this.tone({ freq: 520, endFreq: 780, dur: 0.12, gain: 0.055, type: 'triangle', bus: 'ui', reverb: 0.2 });
    this.tone({ freq: 780, endFreq: 1040, dur: 0.2, gain: 0.045, type: 'sine', delay: 0.1, bus: 'ui', reverb: 0.25 });
  }

  deny(): void {
    this.tone({ freq: 180, endFreq: 120, dur: 0.18, gain: 0.07, type: 'square', bus: 'ui', reverb: 0.08 });
  }

  pickup(kind: 'note' | 'cache' | 'core' | 'echo'): void {
    if (kind === 'note') {
      this.noise({ dur: 0.2, freq: 2600, q: 0.7, gain: 0.03, color: 'white', reverb: 0.1 });
      this.tone({ freq: 640, endFreq: 720, dur: 0.12, gain: 0.03, type: 'triangle', bus: 'ui', reverb: 0.1, delay: 0.08 });
    } else if (kind === 'cache') {
      this.noise({ dur: 0.16, freq: 480, q: 1.3, gain: 0.08, color: 'brown', reverb: 0.15 });
      this.tone({ freq: 440, endFreq: 880, dur: 0.25, gain: 0.05, type: 'sine', bus: 'ui', reverb: 0.3, delay: 0.08 });
    } else if (kind === 'core') {
      this.tone({ freq: 98, endFreq: 196, dur: 1.8, gain: 0.12, type: 'sawtooth', reverb: 0.7 });
      this.tone({ freq: 392, endFreq: 587, dur: 1.2, gain: 0.05, type: 'sine', reverb: 0.8, delay: 0.15 });
      this.noise({ dur: 0.9, freq: 900, endFreq: 3200, q: 0.8, gain: 0.04, color: 'white', reverb: 0.6, delay: 0.1 });
    } else {
      this.whisper(0.2, 0.12);
      this.tone({ freq: 196, endFreq: 130, dur: 0.9, gain: 0.045, type: 'sine', reverb: 0.7, delay: 0.2 });
    }
  }

  whisper(pan = 0, gain = 0.08): void {
    if (!this.started) return;
    const syllables = 3 + Math.floor(Math.random() * 3);
    let d = 0;
    for (let i = 0; i < syllables; i++) {
      const f = 620 + Math.random() * 520;
      this.noise({ dur: 0.09 + Math.random() * 0.08, freq: f, endFreq: f * (0.72 + Math.random() * 0.2), q: 5.5, gain: gain * (0.7 + Math.random() * 0.5), color: 'white', pan, reverb: 0.55, delay: d, attack: 0.025 });
      // Lower formant layer gives the whisper a throat instead of a hiss.
      this.noise({ dur: 0.11 + Math.random() * 0.07, freq: f * 0.46, endFreq: f * 0.34, q: 3.4, gain: gain * 0.45, color: 'white', pan, reverb: 0.5, delay: d + 0.012, attack: 0.03 });
      d += 0.11 + Math.random() * 0.09;
    }
    this.noise({ dur: 0.3, freq: 420, endFreq: 230, q: 0.8, gain: gain * 0.32, color: 'brown', pan, reverb: 0.4, delay: d + 0.02, attack: 0.12 });
  }

  radioBurst(pan = 0): void {
    this.noise({ dur: 0.35, freq: 1800, endFreq: 1300, q: 2.2, gain: 0.055, color: 'white', pan, reverb: 0.35 });
    this.tone({ freq: 1200 + Math.random() * 600, dur: 0.09, gain: 0.02, type: 'square', pan, bus: 'sfx', reverb: 0.2, delay: 0.05 });
  }

  bang(pan = 0, gain = 0.14): void {
    this.tone({ freq: 84, endFreq: 36, dur: 0.5, gain, type: 'sine', pan, reverb: 0.75 });
    this.noise({ dur: 0.42, freq: 260, endFreq: 100, q: 0.7, gain: gain * 0.8, color: 'brown', pan, reverb: 0.8 });
    this.noise({ dur: 0.09, freq: 1900, q: 1.5, gain: gain * 0.25, color: 'white', pan, reverb: 0.7, delay: 0.02 });
  }

  flicker(): void {
    this.tone({ freq: 100, endFreq: 98, dur: 0.08, gain: 0.022, type: 'sawtooth', bus: 'amb', reverb: 0.05 });
    this.noise({ dur: 0.03, freq: 3800, q: 3, gain: 0.012, color: 'white', bus: 'amb', reverb: 0.05 });
  }

  doorCreak(pan = 0, gain = 0.08): void {
    this.tone({ freq: 130, endFreq: 88, dur: 0.65, gain, type: 'sawtooth', pan, reverb: 0.5, attack: 0.12 });
    this.noise({ dur: 0.55, freq: 640, endFreq: 330, q: 5, gain: gain * 0.7, pan, reverb: 0.45, attack: 0.15 });
  }

  locker(open: boolean): void {
    this.noise({ dur: 0.15, freq: 520, q: 1.8, gain: 0.07, color: 'brown', pan: 0.1, reverb: 0.35 });
    this.tone({ freq: open ? 330 : 210, endFreq: open ? 420 : 160, dur: 0.22, gain: 0.03, type: 'triangle', pan: 0.1, reverb: 0.4, delay: 0.06 });
    this.noise({ dur: 0.06, freq: 2400, q: 2.5, gain: 0.03, color: 'white', pan: 0.1, reverb: 0.2, delay: 0.14 });
  }

  keypad(code: boolean): void {
    if (code) {
      this.tone({ freq: 880, dur: 0.07, gain: 0.045, type: 'square', bus: 'ui', reverb: 0.05 });
      this.tone({ freq: 1320, dur: 0.12, gain: 0.045, type: 'square', bus: 'ui', reverb: 0.1, delay: 0.08 });
    } else {
      this.tone({ freq: 220, endFreq: 150, dur: 0.16, gain: 0.06, type: 'square', bus: 'ui', reverb: 0.08 });
      this.tone({ freq: 180, endFreq: 140, dur: 0.2, gain: 0.055, type: 'square', bus: 'ui', reverb: 0.08, delay: 0.12 });
    }
  }

  beaconOn(index: number): void {
    this.tone({ freq: 130 + index * 14, endFreq: 390 + index * 30, dur: 0.7, gain: 0.085, type: 'sawtooth', reverb: 0.55 });
    this.tone({ freq: 880 + index * 110, dur: 0.3, gain: 0.04, type: 'sine', reverb: 0.6, delay: 0.32 });
    this.noise({ dur: 0.4, freq: 500, endFreq: 2600, q: 1.1, gain: 0.04, color: 'white', reverb: 0.55, delay: 0.1 });
    this.bang(0, 0.05);
  }

  breakerOn(): void {
    this.bang(0, 0.12);
    this.tone({ freq: 55, dur: 1.8, gain: 0.055, type: 'sawtooth', reverb: 0.35, attack: 0.3 });
    this.tone({ freq: 110, dur: 1.2, gain: 0.03, type: 'square', reverb: 0.25, attack: 0.2, delay: 0.1 });
    this.noise({ dur: 0.22, freq: 3600, endFreq: 900, q: 1.4, gain: 0.05, color: 'white', reverb: 0.45, delay: 0.04 });
    // Relays closing in sequence as the bus comes back up.
    for (let i = 0; i < 4; i++) {
      this.noise({ dur: 0.035, freq: 1900 + i * 160, q: 2.4, gain: 0.03, color: 'white', reverb: 0.35, delay: 0.22 + i * 0.13 });
      this.tone({ freq: 140 + i * 12, dur: 0.05, gain: 0.025, type: 'square', reverb: 0.2, delay: 0.22 + i * 0.13 });
    }
  }

  lockdown(): void {
    this.tone({ freq: 440, dur: 0.55, gain: 0.065, type: 'square', reverb: 0.7 });
    this.tone({ freq: 349, dur: 0.55, gain: 0.065, type: 'square', reverb: 0.7, delay: 0.6 });
    this.tone({ freq: 440, dur: 0.8, gain: 0.06, type: 'square', reverb: 0.8, delay: 1.2 });
    this.tone({ freq: 40, endFreq: 32, dur: 2.5, gain: 0.15, type: 'sine', reverb: 0.3 });
    // Klaxon tail: two falling brass-like tones under the alarm.
    this.tone({ freq: 220, endFreq: 185, dur: 1.6, gain: 0.055, type: 'sawtooth', reverb: 0.8, attack: 0.15, delay: 1.9 });
    this.tone({ freq: 165, endFreq: 138, dur: 1.6, gain: 0.045, type: 'sawtooth', reverb: 0.8, attack: 0.15, delay: 2.0 });
  }

  entityStep(pan: number, vol: number): void {
    const g = 0.025 + vol * 0.09;
    this.tone({ freq: 62, endFreq: 40, dur: 0.16, gain: g, type: 'sine', pan, reverb: 0.35 });
    this.noise({ dur: 0.13, freq: 210, q: 0.8, gain: g * 0.7, color: 'brown', pan, reverb: 0.5, delay: 0.015 });
    // Bone click and a wet drag after the foot lands.
    this.noise({ dur: 0.05, freq: 1700, q: 3.5, gain: g * 0.16, color: 'white', pan, reverb: 0.45, delay: 0.035 });
  }

  stinger(strength = 1): void {
    if (!this.started) return;
    const k = clamp(strength, 0.3, 1);
    this.noise({ dur: 0.6, freq: 1600, endFreq: 180, q: 0.6, gain: 0.22 * k, color: 'white', reverb: 0.7 });
    this.tone({ freq: 92, endFreq: 34, dur: 0.9, gain: 0.25 * k, type: 'sine', reverb: 0.4 });
    for (const [f, d] of [
      [174.6, 0],
      [185, 0.01],
      [261.6, 0.02],
      [369.9, 0.03],
      [554.4, 0.05],
    ] as Array<[number, number]>) {
      this.tone({ freq: f, endFreq: f * 0.94, dur: 0.85, gain: 0.055 * k, type: 'sawtooth', reverb: 0.8, delay: d, attack: 0.015 });
    }
  }

  scream(pan = 0): void {
    this.noise({ dur: 0.8, freq: 2400, endFreq: 160, q: 2.5, gain: 0.22, color: 'white', pan, reverb: 0.75 });
    this.tone({ freq: 460, endFreq: 68, dur: 0.72, gain: 0.15, type: 'sawtooth', pan, reverb: 0.7 });
    this.tone({ freq: 690, endFreq: 100, dur: 0.6, gain: 0.08, type: 'square', pan, reverb: 0.7, delay: 0.02 });
    // Throat overtones so the shout reads as a body, not only noise.
    this.tone({ freq: 1240, endFreq: 240, dur: 0.5, gain: 0.05, type: 'sawtooth', pan, reverb: 0.6, delay: 0.03 });
  }

  /** Full-impact hit layered under the jumpscare scream: sub drop, crash and metal cluster. */
  jumpscareHit(pan = 0): void {
    if (!this.started) return;
    this.tone({ freq: 96, endFreq: 26, dur: 0.78, gain: 0.3, type: 'sine', pan, reverb: 0.3 });
    this.noise({ dur: 0.5, freq: 2800, endFreq: 220, q: 0.7, gain: 0.16, color: 'white', pan, reverb: 0.6 });
    for (const [f, d] of [
      [118, 0],
      [127.3, 0.008],
      [180.5, 0.016],
      [254.2, 0.024],
    ] as Array<[number, number]>) {
      this.tone({ freq: f, endFreq: f * 0.82, dur: 0.7, gain: 0.06, type: 'sawtooth', pan, reverb: 0.65, delay: d, attack: 0.004 });
    }
    this.tone({ freq: 3200, endFreq: 820, dur: 0.3, gain: 0.04, type: 'square', pan, reverb: 0.5, delay: 0.015 });
  }

  /** A short, distant predator sound when the Still begins to chase. */
  growl(pan = 0, gain = 0.11): void {
    if (!this.started) return;
    this.noise({ dur: 0.72, freq: 250, endFreq: 110, q: 2.2, gain: gain * 0.9, color: 'brown', pan, reverb: 0.65, attack: 0.12 });
    this.tone({ freq: 66, endFreq: 45, dur: 0.85, gain: gain * 0.45, type: 'sawtooth', pan, reverb: 0.55, attack: 0.14 });
    this.tone({ freq: 420, endFreq: 260, dur: 0.5, gain: gain * 0.14, type: 'triangle', pan, reverb: 0.7, attack: 0.1, delay: 0.08 });
  }

  /** Electric discharge when a pulse lands on the Still. */
  stunBurst(): void {
    if (!this.started) return;
    this.tone({ freq: 1400, endFreq: 170, dur: 0.3, gain: 0.075, type: 'sawtooth', reverb: 0.45 });
    this.noise({ dur: 0.34, freq: 4400, endFreq: 520, q: 1.3, gain: 0.055, color: 'white', reverb: 0.5 });
    this.tone({ freq: 72, endFreq: 36, dur: 0.42, gain: 0.11, type: 'sine', reverb: 0.3 });
    this.noise({ dur: 0.06, freq: 5600, q: 3, gain: 0.035, color: 'white', reverb: 0.3, delay: 0.11 });
  }

  extraction(): void {
    this.tone({ freq: 65, endFreq: 98, dur: 3.5, gain: 0.1, type: 'sawtooth', reverb: 0.6, attack: 0.4 });
    this.noise({ dur: 3.5, freq: 900, endFreq: 200, q: 0.6, gain: 0.06, color: 'brown', reverb: 0.5 });
    this.tone({ freq: 523.3, dur: 0.7, gain: 0.04, type: 'sine', reverb: 0.8, delay: 1.0 });
    this.tone({ freq: 784, dur: 0.8, gain: 0.035, type: 'sine', reverb: 0.8, delay: 1.3 });
  }

  death(): void {
    this.tone({ freq: 73, endFreq: 24, dur: 2.2, gain: 0.18, type: 'sine', reverb: 0.5 });
    this.noise({ dur: 1.8, freq: 1400, endFreq: 60, q: 0.8, gain: 0.12, color: 'white', reverb: 0.7 });
  }

  scanLock(): void {
    this.tone({ freq: 660, endFreq: 990, dur: 0.09, gain: 0.035, type: 'triangle', bus: 'ui', reverb: 0.25 });
    this.tone({ freq: 990, endFreq: 1320, dur: 0.14, gain: 0.03, type: 'sine', bus: 'ui', reverb: 0.3, delay: 0.08 });
    this.noise({ dur: 0.18, freq: 2400, endFreq: 900, q: 1.2, gain: 0.018, color: 'white', bus: 'ui', reverb: 0.2, delay: 0.02 });
  }

  knock(pan = 0, gain = 0.12, delay = 0): void {
    this.tone({ freq: 110, endFreq: 62, dur: 0.16, gain, type: 'sine', pan, reverb: 0.6, delay });
    this.noise({ dur: 0.12, freq: 420, endFreq: 180, q: 1.4, gain: gain * 0.8, color: 'brown', pan, reverb: 0.65, delay });
    this.noise({ dur: 0.03, freq: 2200, q: 2, gain: gain * 0.25, color: 'white', pan, reverb: 0.5, delay: delay + 0.005 });
  }

  musicBox(pan = 0, gain = 0.07): void {
    // Slow, detuned lullaby phrase in a minor key.
    const notes = [659.3, 587.3, 523.3, 493.9, 440.0, 392.0, 440.0, 493.9];
    notes.forEach((f, i) => {
      const d = i * 0.34;
      this.tone({ freq: f, endFreq: f * 0.985, dur: 0.42, gain: gain * (0.8 + (i % 2) * 0.2), type: 'triangle', pan, reverb: 0.85, delay: d, attack: 0.01 });
      this.tone({ freq: f * 2.01, dur: 0.22, gain: gain * 0.22, type: 'sine', pan, reverb: 0.8, delay: d + 0.01 });
    });
  }

  steam(pan = 0, gain = 0.1): void {
    this.noise({ dur: 1.1, freq: 3200, endFreq: 1400, q: 0.9, gain, color: 'white', pan, reverb: 0.5, attack: 0.08 });
    this.noise({ dur: 0.9, freq: 900, endFreq: 500, q: 0.7, gain: gain * 0.5, color: 'brown', pan, reverb: 0.45, delay: 0.05, attack: 0.1 });
  }

  rustle(pan = 0, gain = 0.08): void {
    for (let i = 0; i < 5; i++) {
      this.noise({ dur: 0.12 + Math.random() * 0.1, freq: 1400 + Math.random() * 1600, endFreq: 700, q: 1.6, gain: gain * (0.5 + Math.random() * 0.5), color: 'white', pan, reverb: 0.45, delay: i * 0.11 + Math.random() * 0.04, attack: 0.03 });
    }
  }

  intercomCrackle(pan = 0, gain = 0.08): void {
    this.noise({ dur: 0.5, freq: 2100, endFreq: 1200, q: 2.4, gain, color: 'white', pan, reverb: 0.5 });
    this.tone({ freq: 880, dur: 0.12, gain: gain * 0.5, type: 'square', pan, reverb: 0.4, delay: 0.04 });
    this.tone({ freq: 660, dur: 0.2, gain: gain * 0.4, type: 'square', pan, reverb: 0.4, delay: 0.2 });
    this.noise({ dur: 0.3, freq: 1500, endFreq: 800, q: 2, gain: gain * 0.6, color: 'white', pan, reverb: 0.45, delay: 0.42 });
  }

  stepsBehind(pan = 0, gain = 0.1): void {
    for (let i = 0; i < 4; i++) {
      const d = i * 0.42;
      this.tone({ freq: 58, endFreq: 38, dur: 0.14, gain: gain * (0.8 + i * 0.08), type: 'sine', pan, reverb: 0.5, delay: d });
      this.noise({ dur: 0.1, freq: 240, q: 0.9, gain: gain * 0.6, color: 'brown', pan, reverb: 0.55, delay: d + 0.01 });
      this.noise({ dur: 0.035, freq: 1600, q: 3, gain: gain * 0.14, color: 'white', pan, reverb: 0.45, delay: d + 0.03 });
    }
  }

  glimpseOut(): void {
    this.tone({ freq: 520, endFreq: 90, dur: 0.5, gain: 0.06, type: 'sine', reverb: 0.7 });
    this.noise({ dur: 0.4, freq: 1800, endFreq: 300, q: 1.2, gain: 0.05, color: 'white', reverb: 0.7, delay: 0.03 });
  }

  /** Far-off metal: a pipe or a door struck somewhere else in the site, with long echoes. */
  distantMetal(pan = 0, gain = 0.06): void {
    if (!this.started) return;
    const parts: Array<[number, number, number]> = [
      [173, 0.5, 0],
      [251, 0.34, 0.004],
      [389, 0.24, 0.008],
      [541, 0.16, 0.014],
      [812, 0.1, 0.02],
    ];
    for (const [f, g, d] of parts) {
      this.tone({ freq: f, endFreq: f * 0.992, dur: 1.9 + Math.random() * 0.7, gain: gain * g, type: 'triangle', pan, reverb: 1.0, delay: d, attack: 0.006 });
    }
    this.tone({ freq: 72, endFreq: 48, dur: 0.6, gain: gain * 0.8, type: 'sine', pan, reverb: 0.8 });
    this.noise({ dur: 0.24, freq: 520, endFreq: 240, q: 2.2, gain: gain * 0.5, color: 'brown', pan, reverb: 0.95, delay: 0.01 });
  }

  /** Slow, quiet breath close to the ear: inhale, pause, exhale. */
  breath(pan = 0, gain = 0.05): void {
    this.noise({ dur: 0.95, freq: 480, endFreq: 980, q: 0.9, gain: gain * 0.7, color: 'brown', pan, reverb: 0.25, attack: 0.5 });
    this.noise({ dur: 1.25, freq: 720, endFreq: 330, q: 1.1, gain, color: 'brown', pan, reverb: 0.3, attack: 0.18, delay: 1.0 });
  }

  /** Water dripping into a flooded room. */
  drip(pan = 0, gain = 0.06, delay = 0): void {
    const f = 1250 + Math.random() * 900;
    this.tone({ freq: f, endFreq: f * 0.56, dur: 0.13, gain, type: 'sine', pan, reverb: 0.9, delay, attack: 0.003 });
    this.noise({ dur: 0.05, freq: f * 1.8, q: 2.4, gain: gain * 0.25, color: 'white', pan, reverb: 0.7, delay });
  }

  stopAllTransient(): void {
    if (!this.ctx) return;
    // No persistent sources to stop except buses; sound events are short lived.
  }

  private panner(pan: number): StereoPannerNode | null {
    if (!this.ctx) return null;
    if (typeof this.ctx.createStereoPanner === 'function') {
      const p = this.ctx.createStereoPanner();
      p.pan.value = clamp(pan, -1, 1);
      return p;
    }
    return null;
  }

  private route(node: AudioNode, bus: Bus, pan: number, reverb: number): void {
    const ctx = this.ctx!;
    let out: AudioNode = node;
    if (pan !== 0) {
      const p = this.panner(pan);
      if (p) {
        node.connect(p);
        out = p;
      }
    }
    out.connect(bus === 'music' && this.musicSection ? this.musicSection : this.buses[bus]);
    if (reverb > 0) {
      const send = ctx.createGain();
      send.gain.value = reverb;
      out.connect(send).connect(this.reverbSend);
    }
  }

  private tone(o: ToneOpts): void {
    if (!this.started || !this.ctx) return;
    const ctx = this.ctx;
    const t0 = ctx.currentTime + (o.delay ?? 0);
    const dur = Math.max(0.02, o.dur);
    const gain = o.gain ?? 0.08;
    const attack = Math.min(dur * 0.5, o.attack ?? 0.01);
    const osc = ctx.createOscillator();
    osc.type = o.type ?? 'sine';
    osc.frequency.setValueAtTime(Math.max(10, o.freq), t0);
    if (o.endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(10, o.endFreq), t0 + dur);
    }
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    if (attack > 0.02) g.gain.linearRampToValueAtTime(Math.max(0.0002, gain), t0 + attack);
    else g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    this.route(g, o.bus ?? 'sfx', o.pan ?? 0, o.reverb ?? 0.15);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  private noise(o: NoiseOpts): void {
    if (!this.started || !this.ctx) return;
    const ctx = this.ctx;
    const t0 = ctx.currentTime + (o.delay ?? 0);
    const dur = Math.max(0.03, o.dur);
    const gain = o.gain ?? 0.06;
    const attack = Math.min(dur * 0.6, o.attack ?? 0.01);
    const src = ctx.createBufferSource();
    const buffer = o.color === 'brown' ? this.noiseBrown : this.noiseWhite;
    if (!buffer) return;
    src.buffer = buffer;
    src.loop = true;
    const filt = ctx.createBiquadFilter();
    filt.type = o.type ?? 'bandpass';
    filt.frequency.setValueAtTime(o.freq, t0);
    if (o.endFreq !== undefined) filt.frequency.exponentialRampToValueAtTime(Math.max(20, o.endFreq), t0 + dur);
    filt.Q.value = o.q ?? 0.9;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(filt).connect(g);
    this.route(g, o.bus ?? 'sfx', o.pan ?? 0, o.reverb ?? 0.2);
    src.start(t0);
    src.stop(t0 + dur + 0.08);
  }
}

export const audio = new AudioEngine();
