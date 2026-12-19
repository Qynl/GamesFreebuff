import { clamp, lerp, mulberry32, smoothstep, TAU } from './utils.js';

// ---------------------------------------------------------------------------
// Sound effects and ambience are procedural (synthesized into AudioBuffers at
// boot). The music is recorded human-composed work by Kevin MacLeod
// (incompetech.com, CC BY 4.0) streamed from ./music/ and mixed through this
// graph so it can loop, crossfade, duck and muffle with the game state.
// ---------------------------------------------------------------------------

function normalize(data, peak = 0.92) {
  let max = 0;
  for (let i = 0; i < data.length; i++) {
    const a = Math.abs(data[i]);
    if (a > max) max = a;
  }
  if (max < 1e-6) return data;
  const k = peak / max;
  for (let i = 0; i < data.length; i++) data[i] *= k;
  return data;
}

function makeNoise(rng) {
  return () => rng() * 2 - 1;
}

function onePoleLP(stateRef, cutoff, sr) {
  const a = Math.exp((-TAU * cutoff) / sr);
  stateRef.v = stateRef.v * a + stateRef.in * (1 - a);
  return stateRef.v;
}

// Saw-like harmonic stack via summed sines for stable pitch sweeps.
function stack(phase, harmonics, tilt = 1.05) {
  let s = 0;
  for (let k = 1; k <= harmonics; k++) s += Math.sin(phase * k) / Math.pow(k, tilt);
  return s;
}

function makeBuffer(ctx, seconds, fn, { peak = 0.92, loopable = false, seam = 0.04 } = {}) {
  const sr = ctx.sampleRate;
  const total = Math.floor(seconds * sr);
  // A loopable buffer is shortened by the crossfade length. Its head blends
  // the opening samples with the tail that used to sit at the very end, so the
  // wrap goes from output[last] = fn[L-1] straight into output[0] = fn[L].
  const xf = loopable ? Math.min(Math.floor(sr * seam), Math.floor(total / 3)) : 0;
  const len = total - xf;
  const buf = ctx.createBuffer(1, len, sr);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = fn(i / sr, i, sr, total);
  if (loopable && xf > 0) {
    for (let i = 0; i < xf; i++) {
      const tail = fn((len + i) / sr, len + i, sr, total);
      const k = (i / xf) * Math.PI * 0.5;
      data[i] = data[i] * Math.sin(k) + tail * Math.cos(k);
    }
  } else if (!loopable) {
    // Tiny fades to stop clicks.
    const fade = Math.min(Math.floor(sr * 0.006), Math.floor(len / 4));
    for (let i = 0; i < fade; i++) {
      data[i] *= i / fade;
      data[len - 1 - i] *= i / fade;
    }
  }
  normalize(data, peak);
  return buf;
}

function makeStereoBuffer(ctx, seconds, fn, peak = 0.9) {
  const sr = ctx.sampleRate;
  const len = Math.floor(seconds * sr);
  const buf = ctx.createBuffer(2, len, sr);
  for (let ch = 0; ch < 2; ch++) {
    const data = buf.getChannelData(ch);
    for (let i = 0; i < len; i++) data[i] = fn(i / sr, i, sr, len, ch);
    normalize(data, peak);
  }
  return buf;
}

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.ready = false;
    this.started = false;
    this.buffers = {};
    this.loops = {};
    this.muted = false;
    this.volume = 0.85;
    this._eventTimer = 9;
    this._stepFlip = 0;
    this._lastZone = 'normal';
    this._tracks = null;
    this._prevMusicMode = null;
    this._preExplore = false;
  }

  async prepare(onProgress = () => {}) {
    if (this.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC({ latencyHint: 'interactive' });
    } catch {
      return;
    }
    onProgress('Synthesizing fluorescent hum');
    await new Promise((r) => setTimeout(r, 0));
    this._buildGraph();
    this._initMusic();
    const steps = [
      ['Wiring the hum', () => this._makeHum()],
      ['Recording corridor air', () => this._makeAmbience()],
      ['Laying damp carpet', () => this._makeFootsteps()],
      ['Distant throat sounds', () => this._makeHoundSounds()],
      ['Tuning the dread', () => this._makeMisc()],
      ['Pressurising Level 2\u2019s pipes', () => this._makeLevel2()],
      ['Scoring the dark', () => this._makeCinema()],
    ];
    for (const [label, fn] of steps) {
      onProgress(label);
      await new Promise((r) => setTimeout(r, 0));
      fn();
    }
    onProgress('Audio ready');
    this.ready = true;
  }

  _buildGraph() {
    const ctx = this.ctx;
    this.master = ctx.createGain();
    this.master.gain.value = this.volume;
    this.compressor = ctx.createDynamicsCompressor();
    this.compressor.threshold.value = -9;
    this.compressor.knee.value = 16;
    this.compressor.ratio.value = 3;
    this.compressor.attack.value = 0.006;
    this.compressor.release.value = 0.25;
    this.master.connect(this.compressor);
    this.compressor.connect(ctx.destination);

    this.sfxBus = ctx.createGain();
    this.sfxBus.gain.value = 0.9;
    this.sfxBus.connect(this.master);

    // Corridor reverb.
    const ir = makeStereoBuffer(ctx, 2.6, (t, i, sr, len, ch) => {
      const rng = mulberry32(9001 + ch * 77);
      const decay = Math.pow(1 - i / len, 2.4);
      return (rng() * 2 - 1) * decay * (0.65 + 0.35 * Math.sin(t * 19 + ch));
    }, 0.7);
    this.convolver = ctx.createConvolver();
    this.convolver.buffer = ir;
    this.wetBus = ctx.createGain();
    this.wetBus.gain.value = 0.62;
    this.wetBus.connect(this.convolver);
    this.convolver.connect(this.master);

    this.humFilter = ctx.createBiquadFilter();
    this.humFilter.type = 'lowpass';
    this.humFilter.frequency.value = 16000;
    this.humFilter.Q.value = 0.4;
    this.humGain = ctx.createGain();
    this.humGain.gain.value = 0;
    this.humFilter.connect(this.humGain);
    this.humGain.connect(this.master);
    this.spikeGain = ctx.createGain();
    this.spikeGain.gain.value = 0;
    this.spikeGain.connect(this.humFilter);

    this.ambGain = ctx.createGain();
    this.ambGain.gain.value = 0;
    this.ambGain.connect(this.master);
    this.chaseGain = ctx.createGain();
    this.chaseGain.gain.value = 0;
    this.chaseGain.connect(this.master);
    this.heartGain = ctx.createGain();
    this.heartGain.gain.value = 0;
    this.heartGain.connect(this.master);
    this.manilaGain = ctx.createGain();
    this.manilaGain.gain.value = 0;
    this.manilaGain.connect(this.master);
    this.l2Gain = ctx.createGain();
    this.l2Gain.gain.value = 0;
    this.l2Gain.connect(this.master);
    this.whisperTap = ctx.createGain();
    this.whisperTap.gain.value = 1;
    this.whisperTap.connect(this.sfxBus);
  }

  _makeHum() {
    const ctx = this.ctx;
    // 60 Hz ballast harmonics; all frequencies complete whole cycles in 4 s.
    // Kept warm and low so it sits under the music instead of whining over it.
    const freqs = [];
    for (let k = 1; k <= 72; k++) {
      const f = 60 * k;
      let amp = 0.16 / Math.pow(k, 0.95);
      if (k % 2 === 0) amp *= 1.12;
      if (f > 1500 && f < 5600) amp *= 0.85;
      if (f > 7000) amp *= 0.28;
      freqs.push({ f, amp, phase: (k * 1.618) % TAU });
    }
    const hum = makeBuffer(ctx, 4.0, (t) => {
      let x = 0;
      for (const p of freqs) x += p.amp * Math.sin(TAU * p.f * t + p.phase);
      const am = 0.84 + 0.1 * Math.sin(TAU * 0.5 * t) + 0.06 * Math.sin(TAU * 7.25 * t + 1.0);
      return x * am;
    }, { peak: 0.85, loopable: true, seam: 0.45 });

    const spike = makeBuffer(ctx, 4.0, (t) => {
      let x = 0;
      for (let k = 2; k <= 110; k += 2) {
        const f = 60 * k;
        const amp = 0.12 / Math.pow(k, 0.5) * (f > 2200 && f < 6200 ? 2.6 : 1);
        x += amp * Math.sin(TAU * f * t + k * 0.7);
      }
      // Screaming whine layers.
      x += 0.14 * Math.sin(TAU * 3540 * t + Math.sin(TAU * 30 * t));
      x += 0.1 * Math.sin(TAU * 4720 * t + Math.sin(TAU * 20 * t + 1));
      x += 0.07 * Math.sin(TAU * 6600 * t + Math.sin(TAU * 31 * t));
      const am = 0.7 + 0.3 * Math.sin(TAU * 30 * t);
      return x * am;
    }, { peak: 0.9, loopable: true, seam: 0.45 });

    this.buffers.hum = hum;
    this.buffers.spike = spike;
  }

  _makeAmbience() {
    const ctx = this.ctx;
    const sr = ctx.sampleRate;
    const rng = mulberry32(31337);
    const state = { v: 0 };
    const amb = makeBuffer(ctx, 6.0, (t) => {
      state.in = rng() * 2 - 1;
      const low = onePoleLP(state, 110, sr);
      const mod = 0.7 + 0.22 * Math.sin(TAU * 0.1666667 * t) + 0.08 * Math.sin(TAU * 0.5 * t + 2);
      // Hollow pressure tones: slow beating minor-second / tritone cluster.
      const tone = 0.11 * Math.sin(TAU * 36 * t + Math.sin(TAU * 0.1666667 * t) * 0.7) +
        0.07 * Math.sin(TAU * 38.2 * t + 0.4) +
        0.05 * Math.sin(TAU * 53.9 * t + Math.sin(TAU * 0.25 * t) * 0.5) +
        0.03 * Math.sin(TAU * 80.6 * t + 1.1);
      return (low * 2.1 * mod + tone) * (0.86 + 0.14 * Math.sin(TAU * 0.3333333 * t));
    }, { peak: 0.62, loopable: true, seam: 1.2 });

    const chase = makeBuffer(ctx, 4.0, (t) => {
      const swell = 0.55 + 0.45 * Math.sin(TAU * 0.25 * t);
      const beat = 0.6 + 0.4 * Math.sin(TAU * 1.0 * t + 0.4);
      const sub = 0.46 * Math.sin(TAU * 41 * t) + 0.34 * Math.sin(TAU * 43.5 * t + 0.7) + 0.2 * Math.sin(TAU * 58.2 * t + 0.3);
      const air = rng() * 2 - 1;
      return sub * beat * swell + air * 0.045 * (0.5 + 0.5 * Math.sin(TAU * 0.5 * t));
    }, { peak: 0.75, loopable: true, seam: 0.8 });

    const manila = makeBuffer(ctx, 4.0, (t) => {
      const swell = 0.75 + 0.25 * Math.sin(TAU * 0.25 * t);
      return swell * (
        0.34 * Math.sin(TAU * 98 * t) +
        0.22 * Math.sin(TAU * 146.75 * t + 0.5) +
        0.16 * Math.sin(TAU * 196 * t + 1.1) +
        0.07 * Math.sin(TAU * 261.75 * t + 0.2)
      );
    }, { peak: 0.55, loopable: true, seam: 0.6 });

    this.buffers.amb = amb;
    this.buffers.chase = chase;
    this.buffers.manila = manila;
  }

  _makeFootsteps() {
    const ctx = this.ctx;
    const steps = [];
    for (let variant = 0; variant < 4; variant++) {
      const rng = mulberry32(500 + variant * 43);
      const lp = { v: 0 };
      const sr = ctx.sampleRate;
      steps.push(makeBuffer(ctx, 0.34, (t, i, _sr) => {
        const env = Math.exp(-t * 28) * (1 - Math.exp(-t * 420));
        const thump = Math.sin(TAU * (64 + variant * 5) * t * (1 - t * 0.6)) * Math.exp(-t * 24);
        lp.in = rng() * 2 - 1;
        const carpet = onePoleLP(lp, 780 + variant * 120, sr) * 2.6;
        // Soft damp-carpet squash.
        const squelch = Math.sin(TAU * (700 + variant * 70) * t + Math.sin(TAU * 45 * t) * 2.2) * Math.exp(-Math.pow((t - 0.06) / 0.05, 2)) * 0.075;
        const grit = (rng() * 2 - 1) * Math.exp(-t * 70) * 0.14;
        return (thump * 0.55 + carpet * 0.55 + squelch + grit) * env;
      }, { peak: 0.64 }));
    }
    this.buffers.steps = steps;
  }

  _makeHoundSounds() {
    const ctx = this.ctx;
    const groans = [];
    const growls = [];
    const howls = [];
    const steps = [];

    // Low growl variants.
    for (let v = 0; v < 3; v++) {
      const rng = mulberry32(700 + v * 17);
      const dur = 1.5 + v * 0.35;
      growls.push(makeBuffer(ctx, dur, (t) => {
        const env = smoothstep(0, 0.14, t) * (1 - smoothstep(dur - 0.3, dur, t));
        const f = 56 + v * 9 + 12 * Math.sin(TAU * 0.9 * t + v) + 14 * smoothstep(0, dur, t);
        const ph = TAU * f * t + Math.sin(TAU * 3.1 * t) * 0.7;
        const rough = 0.52 + 0.48 * Math.sin(TAU * (26 + v * 3) * t + 0.8 * Math.sin(TAU * 2.3 * t));
        const body = stack(ph, 10, 0.95) * 0.42 * rough;
        const noise = (rng() * 2 - 1);
        const breath = noise * 0.16 * (0.4 + 0.6 * Math.sin(TAU * 11 * t + 1) ** 2);
        return Math.tanh((body + breath) * 1.9) * env;
      }, { peak: 0.85 }));
    }

    // Snarl: sharper, higher, built for the stare-down moment.
    {
      const rng = mulberry32(833);
      const dur = 1.25;
      growls.push(makeBuffer(ctx, dur, (t) => {
        const env = smoothstep(0, 0.08, t) * (1 - smoothstep(dur - 0.35, dur, t));
        const f = 86 + 55 * smoothstep(0, 0.4, t) - 25 * smoothstep(0.5, dur, t);
        const ph = TAU * f * t + Math.sin(TAU * 5.6 * t) * 1.4;
        const rough = 0.5 + 0.5 * Math.sin(TAU * 34 * t + 1.2 * Math.sin(TAU * 4 * t));
        const body = stack(ph, 16, 0.9) * 0.36 * rough;
        const hiss = (rng() * 2 - 1) * 0.28 * smoothstep(0.2, 0.5, t) * (1 - smoothstep(0.8, dur, t));
        return Math.tanh((body * 1.6 + hiss * 1.2 + 0.25 * rough) * 2.1) * env;
      }, { peak: 0.9 }));
    }

    // Howls, heard from somewhere far down the halls.
    for (let v = 0; v < 2; v++) {
      const rng = mulberry32(910 + v * 29);
      const dur = 2.7 + v * 0.35;
      howls.push(makeBuffer(ctx, dur, (t) => {
        const rise = smoothstep(0.12, 0.95, t);
        const fall = 1 - smoothstep(dur - 0.85, dur - 0.05, t);
        const f = 118 + v * 26 + 190 * rise * fall + 7 * Math.sin(TAU * 6.2 * t) * rise + 16 * smoothstep(0.15, 0.6, Math.sin(Math.PI * clamp(t / dur))) ;
        const ph1 = TAU * f * t + 0.35 * Math.sin(TAU * 5.7 * t);
        const ph2 = TAU * f * 1.498 * t + 0.5 * Math.sin(TAU * 4.3 * t + 1);
        const tone = stack(ph1, 12, 1.18) * 0.34 + stack(ph2, 7, 1.3) * 0.16;
        const breath = (rng() * 2 - 1) * 0.12 * (0.6 + 0.4 * Math.sin(TAU * 2.6 * t));
        const env = smoothstep(0.05, 0.5, t) * fall * (0.88 + 0.12 * Math.sin(TAU * 7.1 * t));
        return Math.tanh((tone + breath) * 1.35) * env;
      }, { peak: 0.9 }));
    }

    // Chase-start shriek.
    {
      const rng = mulberry32(1201);
      const dur = 1.05;
      const buf = makeBuffer(ctx, dur, (t) => {
        const env = smoothstep(0, 0.045, t) * Math.exp(-Math.max(0, t - 0.3) * 4.4);
        const f = 780 + 720 * smoothstep(0.0, 0.35, t) + 300 * Math.sin(TAU * 15 * t) - 420 * smoothstep(0.45, dur, t);
        const mod = Math.sin(TAU * f * 1.51 * t) * 3.6;
        const car = Math.sin(TAU * f * t + mod) * 0.5 + Math.sin(TAU * f * 0.5 * t + 0.8) * 0.3;
        const trem = 0.65 + 0.35 * Math.sin(TAU * (47 - 18 * t) * t);
        const hiss = (rng() * 2 - 1) * 0.25 * Math.exp(-t * 6);
        return Math.tanh((car * 2.1 + hiss) * (1.2 + 1.6 * trem)) * env * trem;
      }, { peak: 0.92 });
      growls.push(buf);
    }

    // Attack roar/screech.
    {
      const rng = mulberry32(1500);
      const dur = 1.45;
      const buf = makeBuffer(ctx, dur, (t) => {
        const env = smoothstep(0, 0.03, t) * (1 - smoothstep(dur - 0.25, dur, t));
        const fLow = 72 + 24 * Math.sin(TAU * 2.2 * t) + 30 * smoothstep(0, 0.3, t);
        const low = stack(TAU * fLow * t, 12, 0.9) * 0.42 * (0.55 + 0.45 * Math.sin(TAU * 31 * t));
        const fHi = 880 + 520 * smoothstep(0, 0.25, t) - 330 * smoothstep(0.4, dur, t);
        const high = Math.sin(TAU * fHi * t + Math.sin(TAU * fHi * 1.5 * t) * 3.1) * 0.34;
        const hiss = (rng() * 2 - 1) * 0.32 * smoothstep(0.02, 0.12, t);
        return Math.tanh((low + high + hiss) * 2.2) * env;
      }, { peak: 0.94 });
      groans.push(buf);
    }

    // Clawed footfalls.
    for (let v = 0; v < 3; v++) {
      const rng = mulberry32(1700 + v * 31);
      const sr = ctx.sampleRate;
      const lp = { v: 0 };
      steps.push(makeBuffer(ctx, 0.26, (t) => {
        const thump = Math.sin(TAU * (58 + v * 4) * t - t * 34) * Math.exp(-t * 32);
        lp.in = rng() * 2 - 1;
        const pad = onePoleLP(lp, 1200, sr) * Math.exp(-t * 36) * 1.6;
        const click = (rng() * 2 - 1) * Math.exp(-t * 190) * 0.55 + Math.sin(TAU * 2700 * t) * Math.exp(-t * 140) * 0.14;
        return thump * 0.55 + pad * 0.5 + click;
      }, { peak: 0.7 }));
    }

    this.buffers.growl = growls;
    this.buffers.howl = howls;
    this.buffers.houndStep = steps;
    this.buffers.attack = groans;
  }

  _makeMisc() {
    const ctx = this.ctx;
    const sr = ctx.sampleRate;

    // Heartbeat loop (one lub-dub).
    {
      const beat = (t, at, amp) => {
        const x = t - at;
        if (x < 0) return 0;
        return amp * Math.exp(-x * 19) * Math.sin(TAU * (58 - 12 * x) * x) * smoothstep(0, 0.012, x);
      };
      this.buffers.heart = makeBuffer(ctx, 1.0, (t) => beat(t, 0.02, 1.0) + beat(t, 0.29, 0.72), { peak: 0.82, loopable: true, seam: 0.04 });
    }

    // Whispers.
    {
      const whispers = [];
      for (let v = 0; v < 3; v++) {
        const rng = mulberry32(2100 + v * 11);
        let lp = { v: 0 };
        whispers.push(makeBuffer(ctx, 2.1 + v * 0.3, (t, i, _sr, len) => {
          const n = t / (len / sr);
          const env = smoothstep(0.05, 0.22, n) * (1 - smoothstep(0.7, 1, n));
          const syllables = 0.5 + 0.5 * Math.sin(TAU * (3.6 + v * 0.7) * t + 1.7 * Math.sin(TAU * 1.1 * t + v));
          const formant = 0.55 + 0.45 * Math.sin(TAU * (1250 + 420 * Math.sin(TAU * 0.8 * t + v)) * t * 0.0004);
          const breath = rng() * 2 - 1;
          lp.in = breath;
          const f1 = onePoleLP(lp, 2500 + 900 * Math.sin(TAU * 0.6 * t + v), sr);
          return (f1 * 2.4 * formant + breath * 0.05) * Math.pow(syllables, 1.6) * env;
        }, { peak: 0.6 }));
      }
      this.buffers.whisper = whispers;
    }

    // Wall scratches.
    {
      const scratches = [];
      for (let v = 0; v < 2; v++) {
        const rng = mulberry32(2400 + v * 13);
        let lp = { v: 0 }, hp = { v: 0 };
        scratches.push(makeBuffer(ctx, 2.0, (t) => {
          let env = 0;
          const count = 7 + v * 2;
          for (let k = 0; k < count; k++) {
            const at = 0.08 + k * (1.65 / count) + (rng() - 0.5) * 0.04;
            const d = t - at;
            if (d > 0 && d < 0.16) env = Math.max(env, Math.exp(-d * 24) * (1 - Math.exp(-d * 300)));
          }
          const white = rng() * 2 - 1;
          hp.in = white - lp.v;
          lp.in = white;
          const low = onePoleLP(lp, 3800, sr);
          const high = onePoleLP(hp, 1600, sr);
          return (high * 1.6 + low * 0.4) * env;
        }, { peak: 0.62 }));
      }
      this.buffers.scratch = scratches;
    }

    // Distant creaks / building thumps.
    {
      const creaks = [];
      for (let v = 0; v < 2; v++) {
        const rng = mulberry32(2700 + v * 19);
        let lp = { v: 0 };
        creaks.push(makeBuffer(ctx, 1.25, (t) => {
          const env = smoothstep(0, 0.06, t) * (1 - smoothstep(0.5, 1.15, t));
          const f = 42 + v * 11 + 16 * Math.sin(TAU * 1.4 * t + v) + 10 * t;
          const tone = Math.sin(TAU * f * t + Math.sin(TAU * 5 * t) * 0.8) * Math.exp(-t * 3.2);
          lp.in = rng() * 2 - 1;
          return (tone * 0.7 + onePoleLP(lp, 220, sr) * 1.5 * Math.exp(-t * 6)) * env;
        }, { peak: 0.6 }));
      }
      this.buffers.creak = creaks;
    }

    // Paper, bottle pickup, drink, UI click, whoosh.
    {
      const rng = mulberry32(3101);
      let lp = { v: 0 };
      this.buffers.paper = makeBuffer(ctx, 0.5, (t) => {
        const crackle = Math.pow(0.5 + 0.5 * Math.sin(TAU * 47 * t + Math.sin(TAU * 17 * t) * 2), 3);
        lp.in = rng() * 2 - 1;
        return onePoleLP(lp, 4800, sr) * 1.5 * crackle * smoothstep(0, 0.03, t) * (1 - smoothstep(0.3, 0.5, t));
      }, { peak: 0.55 });
    }
    {
      const clink = makeBuffer(ctx, 0.55, (t) => {
        const e = Math.exp(-t * 15);
        return (Math.sin(TAU * 1318 * t) * 0.5 + Math.sin(TAU * 1972 * t + 0.4) * 0.28 + Math.sin(TAU * 2637 * t) * 0.16) * e * smoothstep(0, 0.008, t);
      }, { peak: 0.6 });
      this.buffers.pickup = clink;
    }
    {
      const rng = mulberry32(3201);
      let lp = { v: 0 };
      this.buffers.drink = makeBuffer(ctx, 1.25, (t) => {
        let x = 0;
        for (let g = 0; g < 3; g++) {
          const at = 0.1 + g * 0.36;
          const d = t - at;
          if (d > 0 && d < 0.32) {
            const f = 190 - d * 190;
            x += Math.sin(TAU * f * d + Math.sin(TAU * 28 * d) * 1.2) * Math.exp(-d * 9) * (1 - Math.exp(-d * 90)) * 0.7;
            x += (rng() * 2 - 1) * Math.exp(-d * 34) * 0.16;
          }
        }
        return x;
      }, { peak: 0.6 });
    }
    {
      this.buffers.click = makeBuffer(ctx, 0.07, (t) => Math.sin(TAU * 920 * t) * Math.exp(-t * 90) * 0.6, { peak: 0.4 });
    }
    {
      const rng = mulberry32(3501);
      let lp = { v: 0 };
      this.buffers.whoosh = makeBuffer(ctx, 1.6, (t, i, _sr, len) => {
        const n = t / (len / sr);
        const env = Math.sin(Math.PI * Math.pow(n, 0.7)) ** 1.4;
        lp.in = rng() * 2 - 1;
        const cutoff = 180 + 2600 * Math.pow(n, 1.8);
        const air = onePoleLP(lp, cutoff, sr) * 2.2;
        const sub = Math.sin(TAU * (70 - 42 * n) * t) * 0.55 * (1 - n) * smoothstep(0, 0.1, n);
        return (air * 0.6 + sub) * env;
      }, { peak: 0.8 });
    }
    {
      const rng = mulberry32(3601);
      let lp = { v: 0 };
      this.buffers.drip = makeBuffer(ctx, 0.5, (t) => {
        const e = Math.exp(-t * 18) * (1 - Math.exp(-t * 800));
        const ping = Math.sin(TAU * 1450 * t) * 0.6 + Math.sin(TAU * 2170 * t) * 0.25;
        lp.in = rng() * 2 - 1;
        return (ping + onePoleLP(lp, 1500, sr) * 0.6) * e;
      }, { peak: 0.45 });
    }
  }

  // ---- Level 2: pipes, steam and metal --------------------------------------

  _makeLevel2() {
    const ctx = this.ctx;
    const sr = ctx.sampleRate;
    // Low pipe rumble loop (4 s, loopable): distant pumps and water in pipes.
    {
      const rng = mulberry32(5101);
      const lp1 = { v: 0 };
      const lp2 = { v: 0 };
      this.buffers.l2Rumble = makeBuffer(ctx, 4.0, (t) => {
        lp1.in = rng() * 2 - 1;
        lp2.in = rng() * 2 - 1;
        const low = onePoleLP(lp1, 90, sr) * 2.6;
        const mid = onePoleLP(lp2, 260, sr) * 0.9;
        const am = 0.72 + 0.18 * Math.sin(TAU * 0.5 * t) + 0.1 * Math.sin(TAU * 1.25 * t + 1.3);
        const drone = Math.sin(TAU * 50 * t) * 0.22 + Math.sin(TAU * 75 * t + 0.4) * 0.1;
        return (low + mid + drone) * am;
      }, { peak: 0.8, loopable: true, seam: 0.4 });
    }
    // Warning hiss before a steam burst.
    {
      const rng = mulberry32(5203);
      const hp = { v: 0 };
      this.buffers.steamWarn = makeBuffer(ctx, 1.0, (t, _i, _s, len) => {
        const n = t / (len / sr);
        const env = smoothstep(0, 0.12, n) * (0.65 + 0.35 * n) * (1 - smoothstep(0.9, 1, n));
        const w = rng() * 2 - 1;
        hp.in = w;
        const hi = w - onePoleLP(hp, 2400, sr);
        return hi * env * (0.8 + 0.2 * Math.sin(TAU * 31 * t));
      }, { peak: 0.6 });
    }
    // Steam burst: pressure blow-off roar.
    {
      const rng = mulberry32(5307);
      const lp = { v: 0 };
      this.buffers.steamBurst = makeBuffer(ctx, 1.8, (t, _i, _s, len) => {
        const n = t / (len / sr);
        const env = smoothstep(0, 0.05, n) * (1 - smoothstep(0.55, 1, n)) * (0.85 + 0.15 * Math.sin(TAU * 19 * t));
        const w = rng() * 2 - 1;
        lp.in = w;
        const body = (w - onePoleLP(lp, 900, sr)) * 0.9 + onePoleLP(lp, 3200, sr) * 0.35;
        return body * env;
      }, { peak: 0.85 });
    }
    // Metal clank / pipe knock somewhere in the tunnels.
    {
      const rng = mulberry32(5401);
      this.buffers.clank = makeBuffer(ctx, 1.1, (t) => {
        const env = Math.exp(-t * 6.5);
        const ring = Math.sin(TAU * 392 * t) * 0.5 + Math.sin(TAU * 587 * t + 0.4) * 0.3 + Math.sin(TAU * 931 * t + 1.1) * 0.18 + Math.sin(TAU * 1476 * t) * 0.1;
        const hit = (rng() * 2 - 1) * Math.exp(-t * 90) * 0.7;
        const thud = Math.sin(TAU * 118 * t) * Math.exp(-t * 26) * 0.6;
        return (ring * env * 0.7 + hit + thud) * smoothstep(0, 0.002, t);
      }, { peak: 0.65 });
    }
  }

  // ---- cutscene cue buffers --------------------------------------------------

  _makeCinema() {
    const ctx = this.ctx;
    const sr = ctx.sampleRate;

    // A single dull knock from inside the wall. Fired once per KNOCKS entry so
    // each thump lands exactly on its visual pulse.
    {
      const rng = mulberry32(4101);
      this.buffers.knock = makeBuffer(ctx, 0.55, (t) => {
        const d = t;
        const thump = Math.sin(TAU * 62 * d * (1 - d * 0.35)) * Math.exp(-d * 16);
        const body = Math.sin(TAU * 118 * d) * Math.exp(-d * 30) * 0.4;
        const knockNoise = (rng() * 2 - 1) * Math.exp(-d * 80) * 0.35;
        return (thump + body + knockNoise) * smoothstep(0, 0.004, d);
      }, { peak: 0.82 });
    }

    // Sub-bass rumble under the opening wall.
    {
      const rng = mulberry32(4207);
      const lp1 = { v: 0 };
      const lp2 = { v: 0 };
      this.buffers.rumble = makeBuffer(ctx, 3.4, (t, _i, _sr, len) => {
        const n = t / (len / sr);
        const env = smoothstep(0, 0.22, n) * (1 - smoothstep(0.78, 1, n));
        lp1.in = rng() * 2 - 1;
        const low = onePoleLP(lp1, 64, sr) * 3.0;
        lp2.in = rng() * 2 - 1;
        const mid = onePoleLP(lp2, 180, sr) * 0.8;
        const sub = Math.sin(TAU * 29 * t + Math.sin(TAU * 0.7 * t) * 0.6) * 0.55 + Math.sin(TAU * 43.5 * t + 0.8) * 0.25;
        return (low + mid * 0.5 + sub * (0.55 + 0.45 * Math.sin(TAU * 0.5 * t + 1))) * env;
      }, { peak: 0.85 });
    }

    // Wallpaper and drywall ripping open.
    {
      const rng = mulberry32(4303);
      const lo = { v: 0 };
      const hi = { v: 0 };
      this.buffers.tear = makeBuffer(ctx, 2.8, (t, _i, _sr, len) => {
        const n = t / (len / sr);
        const env = smoothstep(0, 0.05, n) * (0.55 + 0.45 * Math.pow(Math.sin(Math.PI * Math.min(1, n * 1.08)), 0.55)) * (1 - smoothstep(0.9, 1, n));
        const w = rng() * 2 - 1;
        lo.in = w;
        hi.in = w;
        const band = onePoleLP(hi, 2600, sr) - onePoleLP(lo, 420, sr);
        const flutter = Math.pow(0.5 + 0.5 * Math.sin(TAU * 23 * t + Math.sin(TAU * 7 * t) * 2), 1.6);
        const crackle = rng() > 0.965 ? (rng() * 2 - 1) * 1.6 : 0;
        return (band * (1.7 + 2.0 * flutter) + crackle * 0.5) * env;
      }, { peak: 0.88 });
    }

    // Heavy landing on the Lobby carpet.
    {
      const rng = mulberry32(4409);
      const lp = { v: 0 };
      this.buffers.impact = makeBuffer(ctx, 2.4, (t) => {
        const env = smoothstep(0, 0.006, t);
        const f = 78 * Math.exp(-t * 4.2) + 32;
        const boom = Math.sin(TAU * f * t) * Math.exp(-t * 3.6);
        const sub = Math.sin(TAU * 41 * t) * Math.exp(-t * 2.2) * 0.4;
        lp.in = rng() * 2 - 1;
        const thud = onePoleLP(lp, 220, sr) * Math.exp(-t * 8) * 2.4;
        const debris = (rng() * 2 - 1) * Math.exp(-t * 4.5) * smoothstep(0.06, 0.2, t) * 0.16;
        return (boom + sub + thud + debris) * env;
      }, { peak: 0.95 });
    }

    // Jaws closing on the camera: wet crunch, bone clack and a body thump.
    {
      const rng = mulberry32(4417);
      const lp = { v: 0 };
      const bp = { v: 0 };
      this.buffers.killBite = makeBuffer(ctx, 0.7, (t) => {
        const env = smoothstep(0, 0.003, t);
        const clack = Math.sin(TAU * 190 * t) * Math.exp(-t * 55) + Math.sin(TAU * 560 * t + 0.5) * Math.exp(-t * 85) * 0.6;
        lp.in = rng() * 2 - 1;
        const crunch = onePoleLP(lp, 1900, sr) * Math.exp(-t * 24) * 2.2;
        bp.in = rng() * 2 - 1;
        const wet = (bp.in - onePoleLP(bp, 260, sr)) * Math.exp(-t * 15) * 0.9 * (0.5 + 0.5 * Math.sin(TAU * 13 * t));
        const thump = Math.sin(TAU * (72 * Math.exp(-t * 6) + 34) * t) * Math.exp(-t * 11) * 0.9;
        return Math.tanh((clack * 0.8 + crunch * 0.85 + wet + thump) * 1.35) * env;
      }, { peak: 0.95 });
    }

    // Camcorder tracking burst.
    {
      const rng = mulberry32(4513);
      this.buffers.static = makeBuffer(ctx, 0.5, (t) => {
        const env = smoothstep(0, 0.01, t) * (1 - smoothstep(0.38, 0.5, t));
        const gate = Math.sin(TAU * 47 * t) > -0.2 ? 1 : 0.25;
        const w = rng() * 2 - 1;
        return (w * 0.8 + Math.sin(TAU * 118 * t) * 0.25) * gate * env;
      }, { peak: 0.6 });
    }

    // Rising pressure sweep before the pull.
    {
      const rng = mulberry32(4611);
      const lp = { v: 0 };
      this.buffers.riser = makeBuffer(ctx, 3.2, (t, _i, _sr, len) => {
        const n = t / (len / sr);
        const env = Math.pow(n, 1.7) * (1 - smoothstep(0.965, 1, n));
        const f = 92 * Math.pow(2, n * 2.35);
        const trem = 0.7 + 0.3 * Math.sin(TAU * (5 + 16 * n) * t);
        const tone = Math.sin(TAU * f * t + 0.8 * Math.sin(TAU * f * 0.5 * t)) * 0.48 + Math.sin(TAU * f * 1.5 * t + 0.4) * 0.18;
        lp.in = rng() * 2 - 1;
        const air = onePoleLP(lp, 260 + 3600 * n * n, sr) * 2.2;
        return (tone * 0.6 + air * 0.55) * trem * env;
      }, { peak: 0.82 });
    }

    // Ears ringing on the carpet.
    this.buffers.tinnitus = makeBuffer(ctx, 5.2, (t, _i, _sr, len) => {
      const n = t / (len / sr);
      const env = smoothstep(0, 0.15, t) * Math.pow(1 - n, 1.35);
      return (Math.sin(TAU * 3940 * t) * 0.5 + Math.sin(TAU * 5210 * t + 0.6) * 0.26 + Math.sin(TAU * 6170 * t + 1.3) * 0.12) * env;
    }, { peak: 0.32 });

    // Cloth and carpet as you push yourself up.
    {
      const rng = mulberry32(4733);
      const lp = { v: 0 };
      this.buffers.push = makeBuffer(ctx, 1.4, (t) => {
        const rustle = Math.exp(-Math.pow((t - 0.42) / 0.24, 2)) * 0.7 + Math.exp(-Math.pow((t - 0.86) / 0.2, 2)) * 0.45;
        lp.in = rng() * 2 - 1;
        const air = onePoleLP(lp, 1300, sr) * 2.0 * rustle;
        const thump = Math.sin(TAU * 58 * t) * Math.exp(-Math.pow((t - 0.28) / 0.09, 2)) * 0.7;
        return air * 0.55 + thump;
      }, { peak: 0.55 });
    }
  }

  // ---- recorded music -------------------------------------------------------

  _initMusic() {
    if (this._tracks || !this.ctx) return;
    const ctx = this.ctx;
    this.musicBus = ctx.createGain();
    this.musicBus.gain.value = 0.95;
    this.musicBus.connect(this.master);
    this.musicFilter = ctx.createBiquadFilter();
    this.musicFilter.type = 'lowpass';
    this.musicFilter.frequency.value = 20000;
    this.musicFilter.Q.value = 0.5;
    this.musicFilter.connect(this.musicBus);

    this._tracks = {};
    const defs = [
      { key: 'intro', file: 'music/house-of-leaves-intro.mp3', loop: false },
      { key: 'explore', file: 'music/ossuary6-air-loop.mp3', loop: true },
    ];
    for (const d of defs) {
      const el = new Audio();
      el.preload = 'auto';
      el.loop = d.loop;
      el.src = new URL(`./${d.file}`, document.baseURI).href;
      el.setAttribute('playsinline', '');
      const gain = ctx.createGain();
      gain.gain.value = 0;
      try {
        const srcNode = ctx.createMediaElementSource(el);
        srcNode.connect(gain);
        gain.connect(this.musicFilter);
      } catch (err) {
        console.warn('Music graph fallback', err);
      }
      try { el.load(); } catch { /* ignore */ }
      this._tracks[d.key] = { el, gain, wanted: false, stopAt: 0, lastTry: -10 };
    }
  }

  _tryPlayTrack(key) {
    const tr = this._tracks && this._tracks[key];
    if (!tr || !this.ctx) return;
    if (!tr.el.paused) return;
    const now = this.ctx.currentTime;
    if (now - tr.lastTry < 0.35) return;
    tr.lastTry = now;
    try {
      const p = tr.el.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch {
      /* retry on the next frame or user gesture */
    }
  }

  // Called at the intro title card (or on skip) so the exploration loop fades in.
  fadeToExplore() {
    this._preExplore = true;
    const it = this._tracks && this._tracks.intro;
    if (it) {
      it.wanted = false;
      it.stopAt = this._now() + 3.2;
    }
  }

  _updateMusic(dt, state) {
    if (!this.ready || !this.ctx || !this._tracks || !this.started) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const mode = state.musicMode || 'none';
    if (mode !== 'intro' && mode !== 'cutscene') this._preExplore = false;
    const inIntro = mode === 'intro' && !this._preExplore;
    const playish = ['play', 'pause', 'dying', 'sighting'].includes(mode);
    const wantIntro = inIntro;
    const wantExplore = (mode === 'intro' && this._preExplore) || playish;

    const it = this._tracks.intro;
    if (it) {
      if (wantIntro) {
        it.wanted = true;
        it.stopAt = 0;
        const fresh = this._prevMusicMode !== 'intro';
        if (fresh) {
          try { it.el.currentTime = 0; } catch { /* ignore */ }
          this._tryPlayTrack('intro');
          it.gain.gain.setTargetAtTime(0.95, now, 0.45);
        } else if (!it.el.ended) {
          this._tryPlayTrack('intro');
          it.gain.gain.setTargetAtTime(0.95, now, 0.45);
        } else {
          // The cue already finished during a very slow cutscene: never restart it.
          it.gain.gain.setTargetAtTime(0, now, 0.8);
        }
      } else {
        it.wanted = false;
        it.gain.gain.setTargetAtTime(0, now, 0.8);
        if (!it.stopAt) it.stopAt = now + 3.4;
        if (now >= it.stopAt && !it.el.paused) {
          try { it.el.pause(); it.el.currentTime = 0; } catch { /* ignore */ }
        }
      }
    }

    let filterTarget = 20000;
    const ex = this._tracks.explore;
    if (ex) {
      if (wantExplore) {
        ex.wanted = true;
        ex.stopAt = 0;
        this._tryPlayTrack('explore');
        const zone = state.zone || 'normal';
        const danger = clamp(state.danger || 0, 0, 1);
        let g = 0.88;
        if (mode === 'intro') {
          g = 0.9;
        } else if (mode === 'play') {
          g = 0.86 + 0.08 * danger;
          if (zone === 'manila') { g *= 0.55; filterTarget = 6800; }
          else if (zone === 'blackout' || zone === 'dark') { g *= 0.78; filterTarget = 4200; }
          else if (zone === 'red') { g *= 0.95; filterTarget = 9000; }
          else if (zone === 'wet') { g *= 0.92; filterTarget = 11000; }
          else if (zone === 'storage') { g *= 0.9; filterTarget = 10000; }
          else if (zone === 'exit') { g *= 1.0; filterTarget = 15000; }
          else if (zone === 'brownout') { g *= 0.86; filterTarget = 7600; }
          else if (zone === 'hot' || zone === 'pump') { g *= 0.92; filterTarget = 11000; }
          else if (zone === 'camp') { g *= 0.8; filterTarget = 9000; }
          if (danger > 0.55 && filterTarget > 12000) filterTarget = 18000;
        } else if (mode === 'pause') {
          g = 0.34; filterTarget = 1100;
        } else if (mode === 'sighting') {
          g = 0.46; filterTarget = 750;
        } else if (mode === 'dying') {
          g = 0.6; filterTarget = 1400;
        }
        const tc = inIntro ? 0.75 : mode === 'pause' ? 0.3 : mode === 'sighting' ? 0.4 : 0.55;
        ex.gain.gain.setTargetAtTime(g, now, tc);
      } else {
        ex.wanted = false;
        ex.gain.gain.setTargetAtTime(0, now, 0.6);
        if (!ex.stopAt) ex.stopAt = now + 3.0;
        if (now >= ex.stopAt && !ex.el.paused) {
          try { ex.el.pause(); } catch { /* ignore */ }
        }
      }
    }

    if (this.musicFilter) {
      if (inIntro || mode === 'intro' || mode === 'play') {
        if (mode === 'play' && filterTarget === 20000) filterTarget = 16000;
      } else if (mode === 'pause') filterTarget = 1100;
      else if (mode === 'sighting') filterTarget = 750;
      else if (mode === 'dying') filterTarget = 1400;
      else filterTarget = 700;
      this.musicFilter.frequency.setTargetAtTime(clamp(filterTarget, 200, 20000), now, 0.4);
    }
    this._prevMusicMode = mode;
  }

  debugMusic() {
    if (!this._tracks) return null;
    const out = {
      mode: this._prevMusicMode,
      preExplore: this._preExplore,
      ctx: this.ctx ? this.ctx.state : 'none',
      started: this.started,
      filter: this.musicFilter ? Math.round(this.musicFilter.frequency.value) : null,
    };
    for (const [k, tr] of Object.entries(this._tracks)) {
      out[k] = {
        paused: tr.el.paused,
        currentTime: Number(tr.el.currentTime.toFixed(2)),
        duration: Number.isFinite(tr.el.duration) ? Number(tr.el.duration.toFixed(1)) : null,
        gain: Number(tr.gain.gain.value.toFixed(3)),
        wanted: tr.wanted,
        readyState: tr.el.readyState,
        error: tr.el.error ? tr.el.error.code : null,
      };
    }
    return out;
  }

  cue(kind, opts = {}) {
    if (!this.ready) return;
    const buf = this.buffers[kind];
    if (!buf) return;
    this.playBuffer(buf, {
      gain: opts.gain ?? 0.85,
      rate: opts.rate ?? 1,
      pan: opts.pan ?? 0,
      reverb: opts.reverb ?? 0.2,
      when: opts.when ?? 0,
    });
  }

  async start() {
    if (!this.ctx) await this.prepare();
    if (!this.ctx || !this.ready) return false;
    try {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    } catch {
      /* resume will be retried on a later gesture */
    }
    if (!this.started) {
      this.started = true;
      const ctx = this.ctx;
      const mkLoop = (key, dest, gain = 1) => {
        const src = ctx.createBufferSource();
        src.buffer = this.buffers[key];
        src.loop = true;
        const g = ctx.createGain();
        g.gain.value = gain;
        src.connect(g);
        g.connect(dest);
        src.start(0);
        return { src, gain: g };
      };
      this.loops.hum = mkLoop('hum', this.humFilter, 1);
      this.loops.spike = mkLoop('spike', this.spikeGain, 1);
      this.loops.amb = mkLoop('amb', this.ambGain, 1);
      this.loops.chase = mkLoop('chase', this.chaseGain, 1);
      this.loops.heart = mkLoop('heart', this.heartGain, 1);
      this.loops.manila = mkLoop('manila', this.manilaGain, 1);
      this.loops.l2 = mkLoop('l2Rumble', this.l2Gain, 1);
    }
    // If an intro or loop is waiting for a user gesture, start it now.
    for (const tr of Object.values(this._tracks || {})) {
      if (tr.wanted) {
        tr.lastTry = -10;
        this._tryPlayTrack(tr === this._tracks.intro ? 'intro' : 'explore');
      }
    }
    return true;
  }

  setVolume(v) {
    this.volume = clamp(v, 0, 1);
    if (this.master) this.master.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
  }

  _now() {
    return this.ctx ? this.ctx.currentTime : 0;
  }

  _set(param, value, tc = 0.1) {
    if (!param) return;
    param.setTargetAtTime(value, this.ctx.currentTime, tc);
  }

  _makePanner(position) {
    const ctx = this.ctx;
    const p = ctx.createPanner();
    p.panningModel = 'HRTF';
    p.distanceModel = 'inverse';
    p.refDistance = 2.2;
    p.maxDistance = 55;
    p.rolloffFactor = 1.25;
    if (p.positionX) {
      p.positionX.value = position.x;
      p.positionY.value = position.y ?? 1.2;
      p.positionZ.value = position.z;
    } else if (p.setPosition) {
      p.setPosition(position.x, position.y ?? 1.2, position.z);
    }
    return p;
  }

  _connectOut(node, gain, { pan = 0, reverb = 0, bus = null, position = null } = {}) {
    const ctx = this.ctx;
    const g = ctx.createGain();
    g.gain.value = gain;
    node.connect(g);
    let out = g;
    if (position) {
      const p = this._makePanner(position);
      g.connect(p);
      out = p;
    } else if (pan !== 0 && ctx.createStereoPanner) {
      const sp = ctx.createStereoPanner();
      sp.pan.value = clamp(pan, -1, 1);
      g.connect(sp);
      out = sp;
    }
    out.connect(bus || this.sfxBus);
    if (reverb > 0) {
      const wet = ctx.createGain();
      wet.gain.value = reverb;
      out.connect(wet);
      wet.connect(this.wetBus);
    }
    return { gain: g, out };
  }

  playBuffer(buffer, { gain = 1, rate = 1, pan = 0, reverb = 0, position = null, when = 0, bus = null, rateEnd = null } = {}) {
    if (!this.ready || !this.ctx || !buffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    if (rateEnd !== null) {
      src.playbackRate.setValueAtTime(rate, this.ctx.currentTime + when);
      src.playbackRate.linearRampToValueAtTime(rateEnd, this.ctx.currentTime + when + buffer.duration);
    } else {
      src.playbackRate.value = rate;
    }
    this._connectOut(src, gain, { pan, reverb, position, bus });
    src.start(this.ctx.currentTime + when);
  }

  // ---- generic one-shots ----------------------------------------------------

  uiClick() {
    this.playBuffer(this.buffers.click, { gain: 0.7 });
  }

  playStep(kind = 'walk', wet = false) {
    if (!this.ready) return;
    const steps = this.buffers.steps;
    const buf = steps[this._stepFlip++ % steps.length];
    const rate = (kind === 'sprint' ? 1.02 : kind === 'crouch' ? 0.86 : 1.0) * (0.94 + Math.random() * 0.12);
    const gain = (kind === 'sprint' ? 0.38 : kind === 'crouch' ? 0.22 : 0.36) * (wet ? 1.1 : 1);
    this.playBuffer(buf, { gain, rate, pan: (Math.random() - 0.5) * 0.08, reverb: wet ? 0.18 : 0.06 });
  }

  playPaper() {
    this.playBuffer(this.buffers.paper, { gain: 0.7, rate: 0.92 + Math.random() * 0.15, reverb: 0.04 });
  }

  playPickup() {
    this.playBuffer(this.buffers.pickup, { gain: 0.55, rate: 0.95 + Math.random() * 0.1, reverb: 0.1 });
    this.playBuffer(this.buffers.paper, { gain: 0.22, rate: 1.4, when: 0.03 });
  }

  playDrink() {
    this.playBuffer(this.buffers.drink, { gain: 0.7, rate: 1.0, reverb: 0.03 });
  }

  playWhoosh(rate = 1) {
    this.playBuffer(this.buffers.whoosh, { gain: 0.9, rate, reverb: 0.25 });
  }

  playCreak(pan = 0, gain = 0.45) {
    const arr = this.buffers.creak;
    this.playBuffer(arr[Math.floor(Math.random() * arr.length)], { gain, rate: 0.8 + Math.random() * 0.4, pan, reverb: 0.25 });
  }

  playWhisper(pan = 0, gain = 0.4) {
    const arr = this.buffers.whisper;
    this.playBuffer(arr[Math.floor(Math.random() * arr.length)], { gain, rate: 0.85 + Math.random() * 0.3, pan, reverb: 0.3 });
  }

  playScratch(pan = 0, gain = 0.45) {
    const arr = this.buffers.scratch;
    this.playBuffer(arr[Math.floor(Math.random() * arr.length)], { gain, rate: 0.9 + Math.random() * 0.2, pan, reverb: 0.25 });
  }

  playDrip(pan = 0, gain = 0.35) {
    this.playBuffer(this.buffers.drip, { gain, rate: 0.85 + Math.random() * 0.3, pan, reverb: 0.45 });
  }

  playSteamWarn(pan = 0, gain = 0.5) {
    if (!this.ready) return;
    this.playBuffer(this.buffers.steamWarn, { gain, rate: 0.95 + Math.random() * 0.1, pan, reverb: 0.25 });
  }

  playSteamBurst(pan = 0, gain = 0.75) {
    if (!this.ready) return;
    this.playBuffer(this.buffers.steamBurst, { gain, rate: 0.92 + Math.random() * 0.16, pan, reverb: 0.3 });
  }

  playClank(pan = 0, gain = 0.4) {
    if (!this.ready) return;
    this.playBuffer(this.buffers.clank, { gain, rate: 0.8 + Math.random() * 0.45, pan, reverb: 0.4 });
  }

  // ---- Hound ----------------------------------------------------------------

  playHound(kind, position = null, opts = {}) {
    if (!this.ready) return;
    const pos = position ? { x: position.x, y: position.y ?? 1.3, z: position.z } : null;
    if (kind === 'howl' || kind === 'finalHowl') {
      const arr = this.buffers.howl;
      const buf = arr[Math.floor(Math.random() * arr.length)];
      const g = kind === 'finalHowl' ? 1.0 : opts.gain ?? 0.9;
      this.playBuffer(buf, { gain: g, rate: 0.93 + Math.random() * 0.12, reverb: 0.55, position: pos });
      return;
    }
    if (kind === 'shriek') {
      const buf = this.buffers.growl[4];
      this.playBuffer(buf, { gain: 0.95, rate: 0.96 + Math.random() * 0.08, reverb: 0.5, position: pos });
      return;
    }
    if (kind === 'snarl') {
      const buf = this.buffers.growl[3];
      this.playBuffer(buf, { gain: 0.8, rate: 0.86, reverb: 0.4, position: pos });
      return;
    }
    if (kind === 'growl') {
      const soft = opts.soft || opts.state === 'stalk';
      const idx = opts.state === 'chase' ? 1 : Math.floor(Math.random() * 3);
      const buf = this.buffers.growl[idx];
      this.playBuffer(buf, {
        gain: soft ? 0.46 : opts.state === 'eyelock' ? 0.8 : 0.68,
        rate: 0.9 + Math.random() * 0.18,
        reverb: 0.34,
        position: pos,
      });
      return;
    }
    if (kind === 'attack') {
      this.playBuffer(this.buffers.attack[0], { gain: 1.0, rate: 1.0, reverb: 0.2, position: null });
      return;
    }
    if (kind === 'step') {
      const arr = this.buffers.houndStep;
      const buf = arr[Math.floor(Math.random() * arr.length)];
      const fast = (opts.speed || 0) > 2.6;
      this.playBuffer(buf, {
        gain: fast ? 0.62 : 0.42,
        rate: 0.86 + Math.random() * 0.22,
        reverb: 0.2,
        position: pos,
      });
    }
  }

  // ---- per-frame update ------------------------------------------------------

  updateListener(pos, forward) {
    if (!this.ready || !this.ctx) return;
    const l = this.ctx.listener;
    const t = this.ctx.currentTime;
    const p = pos || { x: 0, y: 1.6, z: 0 };
    const f = forward || { x: 0, y: 0, z: -1 };
    try {
      if (l.positionX) {
        l.positionX.setTargetAtTime(p.x, t, 0.02);
        l.positionY.setTargetAtTime(p.y, t, 0.02);
        l.positionZ.setTargetAtTime(p.z, t, 0.02);
        l.forwardX.setTargetAtTime(f.x, t, 0.02);
        l.forwardY.setTargetAtTime(f.y, t, 0.02);
        l.forwardZ.setTargetAtTime(f.z, t, 0.02);
        l.upX.value = 0;
        l.upY.value = 1;
        l.upZ.value = 0;
      } else if (l.setPosition) {
        l.setPosition(p.x, p.y, p.z);
        l.setOrientation(f.x, f.y, f.z, 0, 1, 0);
      }
    } catch {
      /* ignore listener errors on older engines */
    }
  }

  update(dt, state) {
    if (!this.ready || !this.ctx) return;
    if (!this.started) return;
    this._updateMusic(dt, state || {});
    const active = state.active;
    const t = this.ctx.currentTime;
    const zone = state.zone || 'normal';
    const buzz = clamp(state.buzz || 0, 0, 1);
    const ears = !!state.earsCovered;
    const danger = clamp(state.danger || 0, 0, 1);
    const sanity = clamp(state.sanity ?? 100, 0, 100);
    const paused = !!state.paused;
    const pauseMul = paused || !active ? 0.25 : 1;
    const l2 = state.level === 'level2';

    // Hum.
    let humBase = 0.09;
    if (zone === 'blackout') humBase = 0.018;
    else if (zone === 'manila') humBase = 0.035;
    else if (zone === 'red') humBase = 0.075;
    else if (zone === 'exit') humBase = 0.08;
    // Level 1 zones: warm quiet base, dim corridors, loud strip-lit halls.
    else if (zone === 'base') humBase = 0.04;
    else if (zone === 'corridor' || zone === 'office' || zone === 'rubber' || zone === 'brick' || zone === 'infirmary' || zone === 'art') humBase = 0.06;
    else if (zone === 'exit2') humBase = 0.055;
    else if (zone === 'hall') humBase = 0.095;
    if (l2) {
      const H = { arrival: 0.07, tunnel: 0.07, junction: 0.07, brick: 0.065, hot: 0.05, pump: 0.085, cool: 0.08, brownout: 0.022, storage: 0.07, control: 0.09, camp: 0.032, tram: 0.06, exit3: 0.05 };
      humBase = H[zone] ?? 0.07;
    }
    const coverMul = ears ? 0.14 : 1;
    this._set(this.humGain.gain, humBase * (1 + 1.5 * buzz) * coverMul * pauseMul, 0.09);
    this._set(this.spikeGain.gain, buzz * 0.23 * (ears ? 0.06 : 1) * pauseMul, 0.07);
    this._set(this.humFilter.frequency, ears ? 320 : buzz > 0.04 ? 6500 : 15000, 0.08);
    if (this.loops.hum) this._set(this.loops.hum.src.playbackRate, 1.0 + 0.03 * buzz + 0.004 * Math.sin(t * 0.7), 0.15);

    // Bed.
    let ambBase = zone === 'blackout' ? 0.36 : zone === 'red' ? 0.27 : zone === 'manila' ? 0.1 : zone === 'normal' ? 0.2 : 0.21;
    if (zone === 'base') ambBase = 0.1;
    else if (zone === 'corridor' || zone === 'office' || zone === 'rubber' || zone === 'brick' || zone === 'infirmary' || zone === 'art') ambBase = 0.17;
    else if (zone === 'hall') ambBase = 0.24;
    else if (zone === 'exit2') ambBase = 0.26;
    if (l2) {
      const A = { arrival: 0.2, tunnel: 0.2, junction: 0.2, brick: 0.22, hot: 0.32, pump: 0.3, cool: 0.3, brownout: 0.16, storage: 0.18, control: 0.14, camp: 0.2, tram: 0.26, exit3: 0.22 };
      ambBase = A[zone] ?? 0.2;
    }
    this._set(this.ambGain.gain, ambBase * pauseMul, 0.2);
    const l2Bed = l2 ? (zone === 'hot' || zone === 'pump' ? 0.55 : zone === 'cool' ? 0.42 : zone === 'brownout' || zone === 'control' ? 0.2 : zone === 'camp' ? 0.1 : 0.34) : 0;
    this._set(this.l2Gain.gain, l2Bed * pauseMul, 0.35);
    this._set(this.chaseGain.gain, (0.03 + 0.16 * danger) * (paused || !active ? 0 : 1) * smoothstep(0.06, 0.62, danger + 0.02), 0.25);
    this._set(this.manilaGain.gain, (zone === 'manila' ? 0.22 : zone === 'base' ? 0.16 : 0.0) * pauseMul, 0.3);

    // Heartbeat.
    const heartTarget = active && !paused ? clamp((danger * 0.68 + (1 - sanity / 100) * 0.22) * (danger > 0.12 || sanity < 32 ? 1 : 0), 0, 0.58) : 0;
    this._set(this.heartGain.gain, heartTarget, 0.18);
    if (this.loops.heart) this._set(this.loops.heart.src.playbackRate, 0.95 + 0.55 * danger + (sanity < 30 ? 0.12 : 0), 0.3);

    // Occasional environmental voice / scratching.
    if (active && !paused && state.events !== false) {
      this._eventTimer -= dt;
      if (this._eventTimer <= 0) {
        const low = sanity < 45;
        const r = Math.random();
        const pan = (Math.random() - 0.5) * 1.6;
        if (l2) {
          if (r < 0.34) this.playClank(pan, 0.3 + Math.random() * 0.14);
          else if (r < 0.58) this.playSteamWarn(pan, 0.14 + Math.random() * 0.1);
          else if (r < 0.82) this.playDrip(pan, 0.3);
          else this.playCreak(pan, 0.3);
          this._eventTimer = 7 + Math.random() * 8;
        } else if (low && r < 0.42) this.playWhisper(pan, 0.28 + (1 - sanity / 100) * 0.2);
        else if (r < 0.58) this.playScratch(pan, 0.3);
        else if ((zone === 'blackout' || zone === 'hall' || zone === 'exit2' || zone === 'corridor') && r < 0.8) this.playDrip(pan, 0.3);
        else this.playCreak(pan, 0.34);
        const base = low ? 6.5 : 10.5;
        this._eventTimer = base + Math.random() * (zone === 'blackout' ? 7 : 9);
      }
    }
    this.updateListener(state.listenerPos, state.listenerForward);
  }
}
