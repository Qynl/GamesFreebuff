/* All sound is synthesised in the browser with the Web Audio API. No sample files. */

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.muted = false;
    this.noiseBuf = null;
    this.tension = 0;
    this.tensionGain = null;
    this.tensionFilter = null;
    this._nextBeat = 0;
    this._ambientStarted = false;
  }

  async init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') await this.ctx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC();
      const c = this.ctx;
      this.master = c.createGain();
      this.master.gain.value = this.muted ? 0 : 0.78;
      const comp = c.createDynamicsCompressor();
      comp.threshold.value = -16; comp.knee.value = 18; comp.ratio.value = 5; comp.attack.value = 0.004; comp.release.value = 0.22;
      this.master.connect(comp); comp.connect(c.destination);
      // two seconds of white noise, reused for every noise burst
      const len = c.sampleRate * 2;
      const buf = c.createBuffer(1, len, c.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      this.noiseBuf = buf;
      this._startAmbient();
      if (c.state === 'suspended') await c.resume();
    } catch (err) {
      console.warn('Audio unavailable:', err);
      this.ctx = null;
    }
  }

  setMuted(m) {
    this.muted = m;
    if (this.master && this.ctx) this.master.gain.setTargetAtTime(m ? 0 : 0.78, this.ctx.currentTime, 0.05);
  }

  setTension(v) {
    this.tension = v;
    if (!this.ctx || !this.tensionGain) return;
    const t = this.ctx.currentTime;
    this.tensionGain.gain.setTargetAtTime(v * 0.085, t, 0.35);
    if (this.tensionFilter) this.tensionFilter.frequency.setTargetAtTime(190 + v * 420, t, 0.4);
  }

  _out(pan = 0) {
    const c = this.ctx;
    if (!c) return null;
    if (c.createStereoPanner) {
      const p = c.createStereoPanner();
      p.pan.value = Math.max(-1, Math.min(1, pan));
      p.connect(this.master);
      return p;
    }
    return this.master;
  }

  _startAmbient() {
    if (this._ambientStarted || !this.ctx) return;
    this._ambientStarted = true;
    const c = this.ctx;
    // Room tone: brown-ish noise through a low-pass.
    const src = c.createBufferSource(); src.buffer = this.noiseBuf; src.loop = true;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 170; lp.Q.value = 0.4;
    const g = c.createGain(); g.gain.value = 0.06;
    src.connect(lp); lp.connect(g); g.connect(this.master); src.start();
    // Airy hiss for the big hall.
    const src2 = c.createBufferSource(); src2.buffer = this.noiseBuf; src2.loop = true; src2.playbackRate.value = 0.7;
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 620; bp.Q.value = 0.5;
    const g2 = c.createGain(); g2.gain.value = 0.012;
    src2.connect(bp); bp.connect(g2); g2.connect(this.master); src2.start();
    // 50 / 100 Hz electrical hum from the lights.
    [50, 100].forEach((f, i) => {
      const o = c.createOscillator(); o.type = 'sine'; o.frequency.value = f;
      const og = c.createGain(); og.gain.value = i ? 0.012 : 0.022;
      o.connect(og); og.connect(this.master); o.start();
    });
    // Slow, dark pad. Am7 -> Fmaj7 colours, very low in the mix.
    const chord = [55, 65.41, 82.41, 98, 110, 164.81];
    chord.forEach((f, i) => {
      for (let k = 0; k < 2; k++) {
        const o = c.createOscillator();
        o.type = i < 3 ? 'triangle' : 'sine';
        o.frequency.value = f * (k ? 1.003 : 0.997);
        const f1 = c.createBiquadFilter(); f1.type = 'lowpass'; f1.frequency.value = 380 + i * 40;
        const og = c.createGain(); og.gain.value = (i < 3 ? 0.032 : 0.017);
        const lfo = c.createOscillator(); lfo.frequency.value = 0.05 + i * 0.013 + k * 0.017;
        const lg = c.createGain(); lg.gain.value = 0.011;
        lfo.connect(lg); lg.connect(og.gain);
        o.connect(f1); f1.connect(og); og.connect(this.master);
        o.start(); lfo.start();
      }
    });
    // Tension drone; silent until a guard gets suspicious.
    this.tensionFilter = c.createBiquadFilter(); this.tensionFilter.type = 'lowpass'; this.tensionFilter.frequency.value = 220;
    this.tensionGain = c.createGain(); this.tensionGain.gain.value = 0;
    [41.2, 55, 55.6].forEach((f, i) => {
      const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f;
      const og = c.createGain(); og.gain.value = i === 0 ? 0.6 : 0.35;
      o.connect(og); og.connect(this.tensionFilter); o.start();
    });
    this.tensionFilter.connect(this.tensionGain); this.tensionGain.connect(this.master);
  }

  update(time) {
    if (!this.ctx || this.tension < 0.45) return;
    if (time < this._nextBeat) return;
    this._nextBeat = time + Math.max(0.38, 0.72 - this.tension * 0.25);
    const gain = this.tension * 0.22;
    this._thump(0, gain, 62);
    this._thump(0.16, gain * 0.6, 52);
  }

  _thump(delay, vol, f) {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime + delay;
    const o = c.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(f + 18, t); o.frequency.exponentialRampToValueAtTime(f - 18, t + 0.16);
    const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + 0.26);
  }

  /* ---------- primitives ---------- */
  tone({ f = 440, f2 = null, type = 'sine', dur = 0.2, vol = 0.2, attack = 0.006, delay = 0, pan = 0, curve = 'exp' }) {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime + delay;
    const o = c.createOscillator(); o.type = type;
    o.frequency.setValueAtTime(Math.max(20, f), t);
    if (f2) o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + Math.min(attack, dur * 0.5));
    if (curve === 'exp') g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    else g.gain.linearRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this._out(pan));
    o.start(t); o.stop(t + dur + 0.04);
  }

  noise({ dur = 0.2, vol = 0.2, type = 'lowpass', freq = 800, freq2 = null, q = 0.8, attack = 0.004, delay = 0, pan = 0, rate = 1 }) {
    if (!this.ctx || !this.noiseBuf) return;
    const c = this.ctx, t = c.currentTime + delay;
    const s = c.createBufferSource(); s.buffer = this.noiseBuf; s.playbackRate.value = rate;
    s.loop = true;
    const f = c.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
    if (freq2) f.frequency.exponentialRampToValueAtTime(Math.max(30, freq2), t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + Math.min(attack, dur * 0.4));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(this._out(pan));
    s.start(t, Math.random() * 1.4); s.stop(t + dur + 0.05);
  }

  play(name, o = {}) {
    if (!this.ctx) return;
    const pan = o.pan || 0, vol = o.vol ?? 1;
    switch (name) {
      case 'click':
        this.tone({ f: 1500, f2: 900, type: 'triangle', dur: 0.05, vol: 0.11 * vol, pan });
        this.noise({ dur: 0.04, vol: 0.05 * vol, type: 'highpass', freq: 2400, pan });
        break;
      case 'switch':
        this.tone({ f: 900, f2: 520, type: 'square', dur: 0.035, vol: 0.07 * vol, pan });
        this.noise({ dur: 0.05, vol: 0.1 * vol, type: 'bandpass', freq: 1900, q: 2, pan });
        this.tone({ f: 160, f2: 90, dur: 0.1, vol: 0.08 * vol, delay: 0.02, pan });
        break;
      case 'door':
        this.noise({ dur: 0.32, vol: 0.075 * vol, type: 'bandpass', freq: 340, freq2: 520, q: 2.2, pan, attack: 0.08 });
        this.tone({ f: 88, f2: 62, dur: 0.24, vol: 0.09 * vol, pan });
        this.tone({ f: 1200, f2: 800, type: 'triangle', dur: 0.04, vol: 0.04 * vol, delay: 0.32, pan });
        break;
      case 'shutter':
        this.tone({ f: 62, f2: 78, type: 'sawtooth', dur: 2.2, vol: 0.09 * vol, attack: 0.12, pan });
        this.noise({ dur: 2.3, vol: 0.11 * vol, type: 'bandpass', freq: 280, freq2: 420, q: 1.2, attack: 0.15, pan, rate: 0.6 });
        this.tone({ f: 150, f2: 52, dur: 0.22, vol: 0.2 * vol, delay: 2.25, pan });
        break;
      case 'pickup':
        this.tone({ f: 740, type: 'triangle', dur: 0.1, vol: 0.12 * vol, pan });
        this.tone({ f: 1110, type: 'triangle', dur: 0.14, vol: 0.1 * vol, delay: 0.06, pan });
        break;
      case 'loot':
        this.noise({ dur: 0.1, vol: 0.11 * vol, type: 'bandpass', freq: 1500, freq2: 2600, q: 1.1, pan, attack: 0.01 });
        this.noise({ dur: 0.16, vol: 0.07 * vol, type: 'lowpass', freq: 420, pan, delay: 0.03 });
        [1174.66, 1567.98].forEach((f, i) => this.tone({ f, type: 'triangle', dur: 0.12, vol: 0.08 * vol, delay: i * 0.055, pan }));
        break;
      case 'cash':
        this.tone({ f: 90, f2: 60, type: 'square', dur: 0.07, vol: 0.09 * vol, pan });
        this.tone({ f: 1318.5, type: 'triangle', dur: 0.22, vol: 0.1 * vol, delay: 0.07, pan });
        this.tone({ f: 1760, type: 'sine', dur: 0.34, vol: 0.09 * vol, delay: 0.14, pan });
        this.noise({ dur: 0.22, vol: 0.05 * vol, type: 'highpass', freq: 5200, delay: 0.1, pan });
        break;
      case 'radio':
        this.noise({ dur: 0.07, vol: 0.06 * vol, type: 'bandpass', freq: 1900, q: 3, pan });
        this.tone({ f: 1480, type: 'square', dur: 0.045, vol: 0.035 * vol, pan });
        this.tone({ f: 1180, type: 'square', dur: 0.05, vol: 0.03 * vol, delay: 0.06, pan });
        break;
      case 'gem':
        [783.99, 987.77, 1174.66, 1567.98, 1975.5].forEach((f, i) => {
          this.tone({ f, type: 'sine', dur: 0.75, vol: 0.12 * vol, delay: i * 0.065, pan });
          this.tone({ f: f * 2.01, type: 'triangle', dur: 0.3, vol: 0.035 * vol, delay: i * 0.065, pan });
        });
        this.noise({ dur: 0.7, vol: 0.035 * vol, type: 'highpass', freq: 5000, delay: 0.05, pan });
        break;
      case 'hide':
        this.noise({ dur: 0.22, vol: 0.12 * vol, type: 'bandpass', freq: 500, freq2: 180, q: 1.4, pan });
        this.tone({ f: 190, f2: 80, dur: 0.16, vol: 0.14 * vol, delay: 0.18, pan });
        this.tone({ f: 1300, f2: 700, type: 'triangle', dur: 0.04, vol: 0.05 * vol, delay: 0.2, pan });
        break;
      case 'unhide':
        this.noise({ dur: 0.2, vol: 0.1 * vol, type: 'bandpass', freq: 260, freq2: 560, q: 1.2, pan });
        this.tone({ f: 1100, f2: 1500, type: 'triangle', dur: 0.04, vol: 0.05 * vol, pan });
        break;
      case 'throw':
        this.noise({ dur: 0.2, vol: 0.11 * vol, type: 'bandpass', freq: 420, freq2: 1500, q: 1.4, pan, attack: 0.03 });
        break;
      case 'impact':
        this.tone({ f: 150, f2: 62, dur: 0.16, vol: 0.2 * vol, pan });
        this.noise({ dur: 0.1, vol: 0.12 * vol, type: 'lowpass', freq: 700, pan });
        break;
      case 'clang':
        this.tone({ f: 420 + Math.random() * 80, type: 'triangle', dur: 0.38, vol: 0.14 * vol, pan });
        this.tone({ f: 1120 + Math.random() * 160, type: 'sine', dur: 0.22, vol: 0.055 * vol, pan });
        this.noise({ dur: 0.06, vol: 0.09 * vol, type: 'highpass', freq: 2200, pan });
        break;
      case 'glass':
        this.noise({ dur: 0.55, vol: 0.3 * vol, type: 'highpass', freq: 2400, q: 0.7, pan, attack: 0.002 });
        this.noise({ dur: 0.22, vol: 0.18 * vol, type: 'bandpass', freq: 4200, q: 1.2, pan });
        [[2400, 0.02], [3300, 0.09], [4100, 0.14], [2800, 0.22], [5200, 0.3]].forEach(([f, d], i) => {
          this.tone({ f: f + Math.random() * 240, type: 'triangle', dur: 0.18 + i * 0.03, vol: 0.06 * vol, delay: d, pan });
        });
        for (let i = 0; i < 5; i++) this.noise({ dur: 0.05, vol: 0.11 * vol, type: 'highpass', freq: 3600, delay: 0.25 + i * 0.07 + Math.random() * 0.03, pan });
        break;
      case 'vending':
        this.tone({ f: 74, f2: 118, type: 'sawtooth', dur: 0.85, vol: 0.075 * vol, attack: 0.08, pan });
        this.noise({ dur: 0.9, vol: 0.06 * vol, type: 'bandpass', freq: 240, q: 1.3, pan, attack: 0.08, rate: 0.7 });
        this.tone({ f: 128, f2: 58, dur: 0.2, vol: 0.24 * vol, delay: 0.95, pan });
        this.tone({ f: 860, f2: 720, type: 'triangle', dur: 0.32, vol: 0.08 * vol, delay: 1.12, pan });
        this.noise({ dur: 0.08, vol: 0.06 * vol, type: 'bandpass', freq: 1400, delay: 1.14, pan });
        break;
      case 'guardNotice':
        this.tone({ f: 440, f2: 620, type: 'triangle', dur: 0.16, vol: 0.09 * vol, pan });
        break;
      case 'guardAlert':
        this.tone({ f: 392, f2: 784, type: 'sawtooth', dur: 0.16, vol: 0.11 * vol, pan });
        this.tone({ f: 587, f2: 1175, type: 'sawtooth', dur: 0.24, vol: 0.1 * vol, delay: 0.14, pan });
        this.noise({ dur: 0.3, vol: 0.07 * vol, type: 'bandpass', freq: 1100, q: 1.4, delay: 0.02, pan });
        break;
      case 'cameraBeep':
        this.tone({ f: 1040, type: 'square', dur: 0.07, vol: 0.045 * vol, pan });
        break;
      case 'cameraAlert':
        for (let i = 0; i < 4; i++) this.tone({ f: i % 2 ? 880 : 1245, type: 'square', dur: 0.11, vol: 0.07 * vol, delay: i * 0.14, pan });
        break;
      case 'cameraDown':
        this.tone({ f: 900, f2: 180, type: 'sawtooth', dur: 0.32, vol: 0.07 * vol, pan });
        break;
      case 'alarmBell':
        [1180, 1770, 2360].forEach((f, i) => this.tone({ f, type: 'triangle', dur: 1.0, vol: 0.11 * vol / (i + 1), delay: i * 0.006, pan }));
        this.noise({ dur: 0.4, vol: 0.045 * vol, type: 'highpass', freq: 3000, pan });
        break;
      case 'caught':
        this.tone({ f: 330, f2: 72, type: 'sawtooth', dur: 0.7, vol: 0.17 * vol });
        this.tone({ f: 660, f2: 110, type: 'square', dur: 0.55, vol: 0.06 * vol, delay: 0.04 });
        this.noise({ dur: 0.45, vol: 0.16 * vol, type: 'lowpass', freq: 500, freq2: 160 });
        break;
      case 'win':
        [392, 523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
          this.tone({ f, type: 'triangle', dur: 0.9, vol: 0.12 * vol, delay: i * 0.11 });
          this.tone({ f: f * 2, type: 'sine', dur: 0.5, vol: 0.036 * vol, delay: i * 0.11 });
        });
        this.noise({ dur: 1.4, vol: 0.035 * vol, type: 'highpass', freq: 5200, delay: 0.2 });
        break;
      case 'escalatorHum': {
        const dur = o.dur || 4.4;
        this.tone({ f: 66, f2: 72, type: 'sawtooth', dur, vol: 0.05 * vol, attack: 0.5 });
        this.tone({ f: 99, f2: 108, type: 'triangle', dur, vol: 0.035 * vol, attack: 0.5 });
        this.noise({ dur, vol: 0.055 * vol, type: 'bandpass', freq: 260, q: 1.2, attack: 0.5, rate: 0.55 });
        break;
      }
      case 'escalatorStep':
        this.tone({ f: 190, f2: 140, type: 'triangle', dur: 0.07, vol: 0.035 * vol, pan });
        this.noise({ dur: 0.05, vol: 0.03 * vol, type: 'bandpass', freq: 900, q: 2, pan });
        break;
      case 'elevatorDing':
        this.tone({ f: 880, type: 'sine', dur: 1.0, vol: 0.1 * vol, pan });
        this.tone({ f: 1760, type: 'sine', dur: 0.55, vol: 0.03 * vol, pan });
        this.tone({ f: 1174.7, type: 'sine', dur: 1.0, vol: 0.085 * vol, delay: 0.2, pan });
        break;
      case 'elevatorMove': {
        const dur = o.dur || 2.4;
        this.tone({ f: 48, f2: 62, type: 'sawtooth', dur, vol: 0.07 * vol, attack: 0.25 });
        this.noise({ dur, vol: 0.06 * vol, type: 'lowpass', freq: 210, q: 0.8, attack: 0.3, rate: 0.5 });
        break;
      }
      case 'elevatorDoor':
        this.noise({ dur: 0.62, vol: 0.055 * vol, type: 'bandpass', freq: 300, freq2: 460, q: 2.4, attack: 0.1, pan });
        this.tone({ f: 60, f2: 78, type: 'sawtooth', dur: 0.55, vol: 0.035 * vol, attack: 0.08, pan });
        break;
      case 'stun':
        this.tone({ f: 520, f2: 180, type: 'triangle', dur: 0.3, vol: 0.11 * vol, pan });
        this.tone({ f: 760, f2: 300, type: 'sine', dur: 0.34, vol: 0.06 * vol, delay: 0.05, pan });
        break;
      case 'spark':
        this.noise({ dur: 0.16, vol: 0.12 * vol, type: 'highpass', freq: 2600, pan });
        this.tone({ f: 1700, f2: 400, type: 'sawtooth', dur: 0.12, vol: 0.05 * vol, pan });
        break;
      case 'step':
        this.noise({ dur: 0.07, vol: (o.vol2 ?? 0.06) * vol, type: 'lowpass', freq: o.freq || 340, q: 0.9, pan, rate: 0.8 + Math.random() * 0.3 });
        this.tone({ f: 95 + Math.random() * 16, f2: 60, dur: 0.06, vol: (o.vol2 ?? 0.06) * 0.55 * vol, pan });
        break;
      case 'stepMetal':
        this.tone({ f: 240 + Math.random() * 40, type: 'triangle', dur: 0.09, vol: 0.055 * vol, pan });
        this.noise({ dur: 0.05, vol: 0.04 * vol, type: 'bandpass', freq: 900, q: 2, pan });
        break;
      case 'success':
        this.tone({ f: 659.25, type: 'triangle', dur: 0.3, vol: 0.11 * vol });
        this.tone({ f: 987.77, type: 'triangle', dur: 0.45, vol: 0.11 * vol, delay: 0.1 });
        break;
      case 'deny':
        this.tone({ f: 170, f2: 120, type: 'square', dur: 0.16, vol: 0.06 * vol });
        break;
      default:
        break;
    }
  }
}
