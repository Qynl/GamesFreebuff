import { clamp, lerp, mulberry32, smoothstep, TAU } from './utils.js';

// ---------------------------------------------------------------------------
// Fully procedural audio. Every hum, footstep, howl and growl is synthesized
// into an AudioBuffer at boot so the game ships no audio downloads.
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

function makeBuffer(ctx, seconds, fn, { peak = 0.92, loopable = false } = {}) {
  const sr = ctx.sampleRate;
  const len = Math.floor(seconds * sr);
  const buf = ctx.createBuffer(1, len, sr);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = fn(i / sr, i, sr, len);
  if (!loopable) {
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
    const steps = [
      ['Wiring the hum', () => this._makeHum()],
      ['Recording corridor air', () => this._makeAmbience()],
      ['Laying damp carpet', () => this._makeFootsteps()],
      ['Distant throat sounds', () => this._makeHoundSounds()],
      ['Tuning the dread', () => this._makeMisc()],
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
    this.compressor.threshold.value = -16;
    this.compressor.knee.value = 22;
    this.compressor.ratio.value = 5;
    this.compressor.attack.value = 0.006;
    this.compressor.release.value = 0.22;
    this.master.connect(this.compressor);
    this.compressor.connect(ctx.destination);

    this.sfxBus = ctx.createGain();
    this.sfxBus.gain.value = 0.95;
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
    this.whisperTap = ctx.createGain();
    this.whisperTap.gain.value = 1;
    this.whisperTap.connect(this.sfxBus);
  }

  _makeHum() {
    const ctx = this.ctx;
    const sr = ctx.sampleRate;
    // 60 Hz ballast harmonics; all frequencies complete whole cycles in 4 s.
    const freqs = [];
    for (let k = 1; k <= 96; k++) {
      const f = 60 * k;
      let amp = 0.16 / Math.pow(k, 0.72);
      if (k % 2 === 0) amp *= 1.25;
      // Boost the harsh 2–5 kHz ballast band.
      if (f > 1500 && f < 5600) amp *= 2.1;
      if (f > 7000) amp *= 0.35;
      freqs.push({ f, amp, phase: (k * 1.618) % TAU });
    }
    const hum = makeBuffer(ctx, 4.0, (t) => {
      let x = 0;
      for (const p of freqs) x += p.amp * Math.sin(TAU * p.f * t + p.phase);
      const am = 0.86 + 0.09 * Math.sin(TAU * 0.5 * t) + 0.05 * Math.sin(TAU * 7.25 * t + 1.0);
      return x * am;
    }, { peak: 0.85, loopable: true });

    const spike = makeBuffer(ctx, 4.0, (t) => {
      let x = 0;
      for (let k = 2; k <= 110; k += 2) {
        const f = 60 * k;
        const amp = 0.12 / Math.pow(k, 0.45) * (f > 2200 && f < 6200 ? 3.4 : 1);
        x += amp * Math.sin(TAU * f * t + k * 0.7);
      }
      // Piercing whine layers.
      x += 0.22 * Math.sin(TAU * 3540 * t + Math.sin(TAU * 30 * t));
      x += 0.16 * Math.sin(TAU * 4720 * t + Math.sin(TAU * 20 * t + 1));
      x += 0.1 * Math.sin(TAU * 6600 * t + Math.sin(TAU * 31 * t));
      const am = 0.7 + 0.3 * Math.sin(TAU * 30 * t);
      return x * am;
    }, { peak: 0.9, loopable: true });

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
      const low = onePoleLP(state, 130, sr);
      const mod = 0.72 + 0.2 * Math.sin(TAU * 0.1666667 * t) + 0.08 * Math.sin(TAU * 0.5 * t + 2);
      // A slow, hollow pressure tone.
      const tone = 0.1 * Math.sin(TAU * 42 * t + Math.sin(TAU * 0.25 * t) * 0.6) + 0.06 * Math.sin(TAU * 63 * t + 0.4);
      return (low * 2.2 * mod + tone) * (0.9 + 0.1 * Math.sin(TAU * 0.3333333 * t));
    }, { peak: 0.6, loopable: true });

    const chase = makeBuffer(ctx, 4.0, (t) => {
      const beat = 0.55 + 0.45 * Math.sin(TAU * 2 * t);
      const sub = 0.5 * Math.sin(TAU * 38.5 * t) + 0.35 * Math.sin(TAU * 57.75 * t + 0.6) + 0.18 * Math.sin(TAU * 77 * t);
      const air = rng() * 2 - 1;
      return sub * beat + air * 0.05 * (0.5 + 0.5 * Math.sin(TAU * 4 * t));
    }, { peak: 0.75, loopable: true });

    const manila = makeBuffer(ctx, 4.0, (t) => {
      const swell = 0.75 + 0.25 * Math.sin(TAU * 0.25 * t);
      return swell * (
        0.34 * Math.sin(TAU * 110 * t) +
        0.25 * Math.sin(TAU * 164.75 * t + 0.5) +
        0.16 * Math.sin(TAU * 220.5 * t + 1.1) +
        0.08 * Math.sin(TAU * 330 * t + 0.2)
      );
    }, { peak: 0.55, loopable: true });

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
        // Short wet squelch around 900 Hz.
        const squelch = Math.sin(TAU * (860 + variant * 90) * t + Math.sin(TAU * 45 * t) * 2.2) * Math.exp(-Math.pow((t - 0.055) / 0.045, 2)) * 0.16;
        const grit = (rng() * 2 - 1) * Math.exp(-t * 70) * 0.18;
        return (thump * 0.5 + carpet * 0.5 + squelch + grit) * env;
      }, { peak: 0.7 }));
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
      this.buffers.heart = makeBuffer(ctx, 1.0, (t) => beat(t, 0.02, 1.0) + beat(t, 0.29, 0.72), { peak: 0.82, loopable: true });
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

  async start() {
    if (!this.ctx) await this.prepare();
    if (!this.ctx) return false;
    try {
      if (this.ctx.state === 'suspended') await this.ctx.resume();
    } catch {
      /* resume will be retried on a later gesture */
    }
    if (this.started || !this.ready) return true;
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
    const rate = (kind === 'sprint' ? 1.1 : kind === 'crouch' ? 0.86 : 1.0) * (0.94 + Math.random() * 0.12);
    const gain = (kind === 'sprint' ? 0.56 : kind === 'crouch' ? 0.22 : 0.36) * (wet ? 1.15 : 1);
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
    const active = state.active;
    if (!this.started) return;
    const t = this.ctx.currentTime;
    const zone = state.zone || 'normal';
    const buzz = clamp(state.buzz || 0, 0, 1);
    const ears = !!state.earsCovered;
    const danger = clamp(state.danger || 0, 0, 1);
    const sanity = clamp(state.sanity ?? 100, 0, 100);
    const paused = !!state.paused;
    const pauseMul = paused || !active ? 0.25 : 1;

    // Hum.
    let humBase = 0.15;
    if (zone === 'blackout') humBase = 0.025;
    else if (zone === 'manila') humBase = 0.055;
    else if (zone === 'red') humBase = 0.12;
    else if (zone === 'exit') humBase = 0.13;
    const coverMul = ears ? 0.18 : 1;
    this._set(this.humGain.gain, humBase * (1 + 1.7 * buzz) * coverMul * pauseMul, 0.09);
    this._set(this.spikeGain.gain, buzz * 0.42 * (ears ? 0.08 : 1) * pauseMul, 0.07);
    this._set(this.humFilter.frequency, ears ? 380 : buzz > 0.04 ? 7200 : 16000, 0.08);
    if (this.loops.hum) this._set(this.loops.hum.src.playbackRate, 1.0 + 0.035 * buzz + 0.004 * Math.sin(t * 0.7), 0.15);

    // Bed.
    let ambBase = zone === 'blackout' ? 0.42 : zone === 'red' ? 0.3 : zone === 'manila' ? 0.13 : 0.24;
    this._set(this.ambGain.gain, ambBase * pauseMul, 0.2);
    this._set(this.chaseGain.gain, (0.05 + 0.19 * danger) * (paused || !active ? 0 : 1) * smoothstep(0.05, 0.6, danger + 0.02), 0.25);
    this._set(this.manilaGain.gain, (zone === 'manila' ? 0.24 : 0.0) * pauseMul, 0.3);

    // Heartbeat.
    const heartTarget = active && !paused ? clamp((danger * 0.72 + (1 - sanity / 100) * 0.24) * (danger > 0.12 || sanity < 32 ? 1 : 0), 0, 0.62) : 0;
    this._set(this.heartGain.gain, heartTarget, 0.18);
    if (this.loops.heart) this._set(this.loops.heart.src.playbackRate, 0.95 + 0.55 * danger + (sanity < 30 ? 0.12 : 0), 0.3);

    // Occasional environmental voice / scratching.
    if (active && !paused) {
      this._eventTimer -= dt;
      if (this._eventTimer <= 0) {
        const low = sanity < 45;
        const r = Math.random();
        const pan = (Math.random() - 0.5) * 1.6;
        if (low && r < 0.42) this.playWhisper(pan, 0.28 + (1 - sanity / 100) * 0.2);
        else if (r < 0.58) this.playScratch(pan, 0.3);
        else if (zone === 'blackout' && r < 0.8) this.playDrip(pan, 0.3);
        else this.playCreak(pan, 0.34);
        const base = low ? 6.5 : 10.5;
        this._eventTimer = base + Math.random() * (zone === 'blackout' ? 7 : 9);
      }
    }
    this.updateListener(state.listenerPos, state.listenerForward);
  }
}
