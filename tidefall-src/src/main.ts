import '@fontsource/bodoni-moda/latin-600.css';
import '@fontsource/bodoni-moda/latin-700.css';
import '@fontsource/bodoni-moda/latin-700-italic.css';
import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/latin-500.css';
import '@fontsource/manrope/latin-600.css';
import '@fontsource/manrope/latin-700.css';
import '@fontsource/manrope/latin-800.css';
import './style.css';

import { Renderer } from './gl/renderer';
import { AudioEngine } from './game/audio';
import { CameraRig, CameraMode } from './game/camera';
import { Input } from './game/input';
import { clamp, smoothstep } from './game/noise';
import { SprayFX } from './game/particles';
import { Ride, RideEvent, RideInput, WipeCause } from './game/physics';
import { peelSpeed } from './game/wave';
import { WaveConfig, applyWaveShape, waveConfig } from './game/waves';

type AppState = 'boot' | 'title' | 'playing' | 'paused' | 'wiping' | 'intermission' | 'ended';

const STEP = 1 / 120;
const BEST_KEY = 'tidefall.best.v2';
const MAX_LIVES = 3;

const $ = <T extends HTMLElement>(id: string): T => {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing #${id}`);
  return el as T;
};

const app = $<HTMLDivElement>('app');
const canvas = $<HTMLCanvasElement>('gl');

// ---------------------------------------------------------------- UI refs
const ui = {
  boot: $<HTMLDivElement>('boot'),
  bootFill: $<HTMLDivElement>('boot-fill'),
  bootNote: $<HTMLSpanElement>('boot-note'),
  fatal: $<HTMLDivElement>('fatal'),
  title: $<HTMLElement>('title'),
  titleBest: $<HTMLElement>('title-best'),
  btnDrop: $<HTMLButtonElement>('btn-drop'),
  btnHowto: $<HTMLButtonElement>('btn-howto'),
  btnSound: $<HTMLButtonElement>('btn-sound'),
  soundLabel: $<HTMLSpanElement>('sound-label'),
  btnPause: $<HTMLButtonElement>('btn-pause'),
  hud: $<HTMLDivElement>('hud'),
  score: $<HTMLElement>('score'),
  combo: $<HTMLElement>('combo'),
  distance: $<HTMLElement>('distance'),
  speed: $<HTMLElement>('speed'),
  barrelTime: $<HTMLElement>('barrel-time'),
  hudHint: $<HTMLDivElement>('hud-hint'),
  waveNum: $<HTMLElement>('wave-num'),
  waveSize: $<HTMLElement>('wave-size'),
  hudLives: $<HTMLElement>('hud-lives'),
  waveProgress: $<HTMLElement>('wave-progress'),
  waveBanner: $<HTMLDivElement>('wave-banner'),
  waveBannerTitle: $<HTMLElement>('wave-banner-title'),
  waveBannerSub: $<HTMLElement>('wave-banner-sub'),
  howto: $<HTMLDivElement>('howto'),
  pause: $<HTMLDivElement>('pause'),
  intermission: $<HTMLDivElement>('intermission'),
  interKicker: $<HTMLElement>('inter-kicker'),
  interTitle: $<HTMLElement>('inter-title'),
  interNote: $<HTMLElement>('inter-note'),
  interScore: $<HTMLElement>('inter-score'),
  interTotal: $<HTMLElement>('inter-total'),
  interBar: $<HTMLElement>('inter-bar'),
  btnNext: $<HTMLButtonElement>('btn-next'),
  results: $<HTMLDivElement>('results'),
  resultsKicker: $<HTMLElement>('results-kicker'),
  resultsTitle: $<HTMLElement>('results-title'),
  resultsNote: $<HTMLElement>('results-note'),
  resultsScore: $<HTMLElement>('results-score'),
  resultsBest: $<HTMLElement>('results-best'),
  resultsWaves: $<HTMLElement>('results-waves'),
  resultsWaveBest: $<HTMLElement>('results-wave-best'),
  resultsDistance: $<HTMLElement>('results-distance'),
  resultsSpeed: $<HTMLElement>('results-speed'),
  resultsBarrel: $<HTMLElement>('results-barrel'),
  resultsAir: $<HTMLElement>('results-air'),
  resultsCombo: $<HTMLElement>('results-combo'),
  btnResume: $<HTMLButtonElement>('btn-resume'),
  btnRestart: $<HTMLButtonElement>('btn-restart'),
  btnQuit: $<HTMLButtonElement>('btn-quit'),
  btnAgain: $<HTMLButtonElement>('btn-again'),
  btnLeave: $<HTMLButtonElement>('btn-leave'),
  touch: $<HTMLDivElement>('touch'),
  stickZone: $<HTMLDivElement>('stick-zone'),
  stickKnob: $<HTMLDivElement>('stick-knob'),
  airBtn: $<HTMLButtonElement>('btn-air'),
};

// ---------------------------------------------------------------- runtime
let renderer: Renderer;
let ride: Ride;
let camera: CameraRig;
let fx: SprayFX;
let input: Input;
let audio: AudioEngine;
let state: AppState = 'boot';
let clock = 0;
let lastTime = 0;
let accumulator = 0;
let flash = 0;
let exposure = 0.98;
let hintUntil = 0;
let hintText = '';
let hintKind = '';
let hintPriority = 0;
let muted = false;
let reducedMotion = false;
let isCoarse = false;
let best = 0;
let raf = 0;
let pendingResize = true;
let perfAccum = 0;
let perfFrames = 0;
let shotMode = false;
let shotHud = false;
const titleView = { targetD: 8.8, targetP: 0.6 };

// Session state: one run is a set of waves. Each wave is ridden to the channel
// (clean exit) or lost to the foam (one of three boards). The run ends when the
// last board is gone.
interface RunState {
  wave: number;
  lives: number;
  banked: number;
  wavesCleared: number;
  distance: number;
  topSpeed: number;
  longestBarrel: number;
  bestAir: number;
  bestCombo: number;
  bestWaveScore: number;
}

function freshRun(): RunState {
  return {
    wave: 1,
    lives: MAX_LIVES,
    banked: 0,
    wavesCleared: 0,
    distance: 0,
    topSpeed: 0,
    longestBarrel: 0,
    bestAir: 0,
    bestCombo: 1,
    bestWaveScore: 0,
  };
}

let run: RunState = freshRun();
let wave: WaveConfig = waveConfig(1);
let intermissionNext = 2;
let intermissionUntil = 0;
let intermissionDuration = 2.6;
let waveBannerUntil = 0;
let barrelTipShown = false;

const lifeEls: HTMLElement[] = [];
for (let i = 0; i < MAX_LIVES; i++) {
  const pip = document.createElement('i');
  ui.hudLives.appendChild(pip);
  lifeEls.push(pip);
}

function waveBonus(cfg: WaveConfig): number {
  return 200 + 60 * (cfg.index - 1);
}

interface ShotConfig {
  name: string;
  camera: CameraMode;
  targetD: number;
  targetP: number;
  t: number;
  hud: boolean;
  ui: boolean;
  camOverride?: CameraMode;
}

function loadBest(): number {
  try {
    const v = Number(localStorage.getItem(BEST_KEY));
    return Number.isFinite(v) && v > 0 ? v : 0;
  } catch {
    return 0;
  }
}

function saveBest(v: number): void {
  try {
    localStorage.setItem(BEST_KEY, String(Math.round(v)));
  } catch {
    /* storage can be blocked; the run still counts */
  }
}

function updateBestUI(): void {
  if (best > 0) ui.titleBest.textContent = best.toLocaleString('en-US');
  else ui.titleBest.textContent = '—';
}

function setText(el: HTMLElement, text: string): void {
  if (el.textContent !== text) el.textContent = text;
}

function setState(next: AppState): void {
  state = next;
  app.dataset.state = next;
}

function setOverlay(el: HTMLElement, open: boolean, focusEl?: HTMLElement): void {
  el.hidden = !open;
  if (open && focusEl) {
    window.setTimeout(() => focusEl.focus({ preventScroll: true }), 40);
  }
}

function showFatal(message: string): void {
  ui.boot.classList.add('is-done');
  ui.fatal.hidden = false;
  const p = ui.fatal.querySelector('p');
  if (p && message) p.textContent = message;
}

function populateAudioUI(): void {
  ui.btnSound.setAttribute('aria-pressed', muted ? 'false' : 'true');
  ui.soundLabel.textContent = muted ? 'Sound off' : 'Sound on';
  ui.btnSound.setAttribute('aria-label', muted ? 'Turn sound on' : 'Turn sound off');
}

async function toggleSound(): Promise<void> {
  muted = !muted;
  populateAudioUI();
  audio?.setMuted(muted);
  if (audio && !muted) {
    await audio.unlock();
    audio.setPaused(state === 'paused');
  }
}

// ------------------------------------------------------------- game flow

function clearHint(): void {
  hintText = '';
  hintKind = '';
  hintPriority = 0;
  ui.hudHint.className = 'hud-hint';
}

function showTransientHint(text: string, kind: string, duration: number, priority = 1): void {
  if (priority < hintPriority && clock < hintUntil) return;
  hintText = text;
  hintKind = kind;
  hintPriority = priority;
  hintUntil = clock + duration;
}

function hideAllOverlays(): void {
  ui.pause.hidden = true;
  ui.results.hidden = true;
  ui.howto.hidden = true;
  ui.intermission.hidden = true;
}

/** Puts the rider on wave `n` and starts riding it. */
function startWave(n: number, restartMusic = false): void {
  wave = waveConfig(n);
  run.wave = n;
  applyWaveShape(wave);
  ride.startWave(wave.startX, wave.section);
  fx.clear();
  fx.resetRng();
  accumulator = 0;
  lastTime = performance.now();
  camera.trauma = 0;
  camera.mode = 'chase';
  flash = Math.max(flash, 0.2);
  setState('playing');
  input.enabled = true;
  input.clear();
  ui.btnPause.hidden = false;
  if (audio) {
    audio.setPaused(false);
    audio.setScene('playing', { restartMusic });
    audio.setMuted(muted);
  }
  clearHint();
  hintText = isCoarse
    ? 'Drag to carve. Push up to race, pull back to slow. Air button to jump.'
    : 'A/D carve · W push down the line · S ease back · Space air';
  hintKind = 'intro';
  hintPriority = 1;
  hintUntil = clock + 4.8;
  ui.waveBannerTitle.textContent = `Wave ${n}`;
  ui.waveBannerSub.textContent = `${wave.height} m swell · ${wave.name} · ${wave.section} m to the channel`;
  waveBannerUntil = clock + 2.9;
  (document.activeElement as HTMLElement | null)?.blur?.();
  canvas.focus({ preventScroll: true });
  // Snap the camera to the new wave so the cut never lags behind the rider.
  const aspect = renderer.width / Math.max(1, renderer.height);
  camera.update(1 / 60, ride, 'chase', clock, aspect, true, true);
}

function startRun(): void {
  if (state === 'wiping') return;
  hideAllOverlays();
  void audio?.unlock();
  run = freshRun();
  barrelTipShown = false;
  fx.clear();
  fx.resetRng();
  flash = 0.35;
  startWave(1, true);
  updateBestUI();
}

function pauseGame(): void {
  if (state !== 'playing') return;
  setState('paused');
  input.enabled = false;
  input.clear();
  audio.setPaused(true);
  setOverlay(ui.pause, true, ui.btnResume);
}

function resumeGame(): void {
  if (state !== 'paused') return;
  setOverlay(ui.pause, false);
  if (ui.howto.hidden === false) setOverlay(ui.howto, false);
  void audio.unlock();
  audio.setPaused(false);
  setState('playing');
  input.enabled = true;
  input.clear();
  accumulator = 0;
  lastTime = performance.now();
  canvas.focus({ preventScroll: true });
}

function goTitle(): void {
  hideAllOverlays();
  audio?.setPaused(false);
  audio?.setScene('title');
  run = freshRun();
  barrelTipShown = false;
  wave = waveConfig(1);
  applyWaveShape(wave);
  ride.reset(true);
  fx.clear();
  fx.resetRng();
  accumulator = 0;
  camera.trauma = 0;
  setState('title');
  input.enabled = false;
  input.clear();
  ui.btnPause.hidden = true;
  clearHint();
  waveBannerUntil = 0;
  updateBestUI();
  updateHud();
  canvas.focus({ preventScroll: true });
}

const CLEAN_LINES = ['Clean line.', 'Made the channel.', 'Untouched.'];
const WIPE_LINES: Record<WipeCause, string[]> = {
  foam: ['The foam took you.', 'Caught by the whitewater.', 'Washed out.'],
  landing: ['Bad landing.', 'Lost it on the drop.', 'Off the board.'],
  lip: ['The lip got you.', 'Over the falls.', 'Thrown by the lip.'],
};

/** Banks the finished wave and either moves to the next wave or ends the run. */
function endWave(clean: boolean): void {
  if (state !== 'playing' && state !== 'wiping') return;
  const res = ride.getResult();
  const bonus = clean ? waveBonus(wave) : 0;
  run.banked += res.score + bonus;
  run.distance += res.distance;
  run.topSpeed = Math.max(run.topSpeed, res.topSpeed);
  run.longestBarrel = Math.max(run.longestBarrel, res.longestBarrel);
  run.bestAir = Math.max(run.bestAir, res.bestAir);
  run.bestCombo = Math.max(run.bestCombo, res.bestCombo);
  run.bestWaveScore = Math.max(run.bestWaveScore, res.score + bonus);
  if (clean) run.wavesCleared++;
  else run.lives = Math.max(0, run.lives - 1);
  input.enabled = false;
  input.clear();
  clearHint();
  ui.btnPause.hidden = true;
  waveBannerUntil = 0;

  if (run.lives <= 0) {
    showResults();
    return;
  }

  intermissionNext = run.wave + 1;
  const nextCfg = waveConfig(intermissionNext);
  intermissionDuration = clean ? 2.4 : 2.9;
  intermissionUntil = clock + intermissionDuration;
  const pick = clean ? run.wave : run.wave * 3 + run.lives;
  const wipeLines = WIPE_LINES[res.wipeCause ?? 'foam'];
  ui.interKicker.textContent = clean ? `Wave ${wave.index} cleared · +${bonus}` : `Wipeout · wave ${wave.index}`;
  ui.interTitle.textContent = clean ? CLEAN_LINES[pick % CLEAN_LINES.length] : wipeLines[pick % wipeLines.length];
  ui.interNote.textContent = clean
    ? `Next up: Wave ${intermissionNext} — ${nextCfg.height} m, ${nextCfg.name.toLowerCase()}. ${nextCfg.section} m to the channel.`
    : `${run.lives} ${run.lives === 1 ? 'board' : 'boards'} left. Next up: Wave ${intermissionNext} — ${nextCfg.height} m, ${nextCfg.name.toLowerCase()}.`;
  ui.interScore.textContent = clean
    ? `+${bonus.toLocaleString('en-US')} wave bonus`
    : `+${res.score.toLocaleString('en-US')} on the wave`;
  ui.interTotal.textContent = `Total ${run.banked.toLocaleString('en-US')}`;
  ui.interBar.style.width = '0%';
  setState('intermission');
  setOverlay(ui.intermission, true, ui.btnNext);
  if (audio) {
    audio.setScene('title');
    audio.setMuted(muted);
  }
  updateHud();
}

function advanceWave(): void {
  if (state !== 'intermission') return;
  setOverlay(ui.intermission, false);
  startWave(intermissionNext, false);
}

function showResults(): void {
  if (state === 'ended') return;
  const score = run.banked;
  const newBest = score > best;
  if (newBest) {
    best = score;
    saveBest(best);
  }
  updateBestUI();
  ui.resultsKicker.textContent = `Session over · ${run.wave} ${run.wave === 1 ? 'wave' : 'waves'}`;
  ui.resultsTitle.textContent =
    run.wavesCleared >= 3 ? 'A session to remember.' : run.wavesCleared >= 1 ? 'The ocean wins this one.' : 'Washed out.';
  ui.resultsNote.textContent = `You rode ${run.wave} ${run.wave === 1 ? 'wave' : 'waves'} and made the channel ${run.wavesCleared} ${run.wavesCleared === 1 ? 'time' : 'times'}. Paddle back out — the next set comes in bigger and faster.`;
  ui.resultsScore.textContent = score.toLocaleString('en-US');
  ui.resultsBest.hidden = !(newBest && score > 0);
  ui.resultsWaves.textContent = `${run.wavesCleared} of ${run.wave}`;
  ui.resultsWaveBest.textContent = run.bestWaveScore.toLocaleString('en-US');
  ui.resultsDistance.textContent = `${run.distance.toLocaleString('en-US')} m`;
  ui.resultsSpeed.textContent = `${Math.round(run.topSpeed)} km/h`;
  ui.resultsBarrel.textContent = `${run.longestBarrel.toFixed(1)} s`;
  ui.resultsAir.textContent = `${run.bestAir.toFixed(1)} s`;
  ui.resultsCombo.textContent = `×${run.bestCombo.toFixed(1)}`;
  setState('ended');
  input.enabled = false;
  input.clear();
  ui.btnPause.hidden = true;
  if (audio) {
    audio.setScene('ended');
    audio.setMuted(muted);
  }
  setOverlay(ui.results, true, ui.btnAgain);
  updateHud();
}

function restartRun(): void {
  hideAllOverlays();
  startRun();
}

// ------------------------------------------------------------- simulation

function applyEvent(ev: RideEvent): void {
  if (audio) audio.event(ev);
  if (ride.isAttract) return;
  switch (ev.type) {
    case 'jump':
      fx.burstJump(ride);
      camera.addTrauma(0.12);
      break;
    case 'land': {
      const v = ev.value ?? 0;
      const airT = v >= 100 ? v - 100 : v;
      fx.burstLand(ride, airT);
      camera.addTrauma(0.24);
      flash = Math.max(flash, 0.3);
      const spin = v >= 100 ? ' with a full spin' : '';
      showTransientHint(`Clean air ${airT.toFixed(1)} s${spin}`, 'good', 1.8, 1);
      break;
    }
    case 'barrel-enter':
      camera.addTrauma(0.1);
      if (!barrelTipShown && run.wave === 1) {
        barrelTipShown = true;
        showTransientHint('In the barrel — tap A to hold your line', 'good', 2.4, 1);
      }
      break;
    case 'wipe':
      camera.addTrauma(0.95);
      flash = 0.85;
      fx.burstWipe(ride);
      if (state === 'playing') {
        setState('wiping');
        input.enabled = false;
        input.clear();
        clearHint();
        if (audio) audio.setScene('wiping');
      }
      break;
    case 'exit':
      fx.burstLand(ride, 0.24);
      camera.addTrauma(0.08);
      flash = Math.max(flash, 0.18);
      break;
    default:
      break;
  }
}

function emitContinuous(dt: number, carveInput: number): void {
  if (ride.mode === 'wipe' || ride.mode === 'done') return;
  fx.emitCrest(ride, dt);
  fx.emitRail(ride, dt, ride.mode === 'ride' ? carveInput : 0);
}

function stepSim(dt: number, inp: RideInput): void {
  ride.events.length = 0;
  ride.update(dt, inp);
  for (const ev of ride.events) applyEvent(ev);
  emitContinuous(dt, inp.carve);
  fx.update(dt);
}

function attractInput(): RideInput {
  const targetP = titleView.targetP + Math.sin(clock * 0.33) * 0.045;
  return ride.autoInput(titleView.targetD, targetP);
}

function stepTitle(dt: number): void {
  ride.isAttract = true;
  stepSim(dt, attractInput());
  if (ride.mode !== 'ride' || ride.finished || ride.d < 5.5 || ride.d > 60) {
    // Attract mode should never end: quietly put the rider back in the pocket.
    ride.reset(true);
    ride.d = titleView.targetD;
    ride.p = titleView.targetP;
    fx.clear();
    fx.resetRng();
    accumulator = 0;
  }
}

// ---------------------------------------------------------------- HUD

const hudCache = {
  score: '',
  combo: '',
  dist: '',
  speed: '',
  barrel: '',
  wave: '',
  size: '',
  lives: -1,
  banner: '',
  hintClass: 'hud-hint',
  hintText: '',
};

function updateHud(): void {
  const riding = state === 'playing' || state === 'wiping' || state === 'paused';
  const shown = run.banked + (riding ? Math.round(ride.score) : 0);
  const score = shown.toLocaleString('en-US');
  if (score !== hudCache.score) {
    hudCache.score = score;
    setText(ui.score, score);
  }
  const combo = `×${ride.combo.toFixed(1)}`;
  if (combo !== hudCache.combo) {
    hudCache.combo = combo;
    setText(ui.combo, combo);
    ui.combo.classList.toggle('is-hot', ride.combo > 2.0);
  }
  const remain = Math.max(0, Math.ceil(wave.section - ride.progress));
  const dist = String(remain);
  if (dist !== hudCache.dist) {
    hudCache.dist = dist;
    setText(ui.distance, dist);
  }
  const speed = String(Math.round(ride.vx * 3.6));
  if (speed !== hudCache.speed) {
    hudCache.speed = speed;
    setText(ui.speed, speed);
  }
  const speedPct = clamp((ride.vx * 3.6) / 102, 0, 1) * 100;
  app.style.setProperty('--speed', `${speedPct.toFixed(1)}%`);
  const trimPct = (1 - (ride.p - 0.03) / 0.935) * 100;
  app.style.setProperty('--trim', `${clamp(trimPct, 0, 100).toFixed(1)}%`);
  const progPct = clamp(ride.progress / wave.section, 0, 1) * 100;
  ui.waveProgress.style.width = `${progPct.toFixed(1)}%`;

  const wv = String(run.wave);
  if (wv !== hudCache.wave) {
    hudCache.wave = wv;
    setText(ui.waveNum, wv);
  }
  const size = String(wave.height);
  if (size !== hudCache.size) {
    hudCache.size = size;
    setText(ui.waveSize, size);
  }
  if (run.lives !== hudCache.lives) {
    hudCache.lives = run.lives;
    for (let i = 0; i < lifeEls.length; i++) lifeEls[i].classList.toggle('is-lost', i >= run.lives);
  }
  const bannerOn = state === 'playing' && clock < waveBannerUntil;
  const bannerCls = bannerOn ? ' is-visible' : '';
  if (bannerCls !== hudCache.banner) {
    hudCache.banner = bannerCls;
    ui.waveBanner.className = `wave-banner${bannerCls}`;
    app.classList.toggle('is-banner', bannerOn);
  }
  if (state === 'intermission') {
    const t = clamp(1 - (intermissionUntil - clock) / Math.max(0.1, intermissionDuration), 0, 1);
    ui.interBar.style.width = `${(t * 100).toFixed(1)}%`;
  }

  const barrelVis = ride.inBarrel ? ride.barrel : 0;
  app.classList.toggle('is-barrel', ride.inBarrel && state === 'playing');
  app.style.setProperty('--barrel', clamp(barrelVis, 0, 1).toFixed(3));
  const dangerVis = state === 'playing' || state === 'wiping' ? smoothstep(6.6, 3.0, ride.d) : 0;
  app.style.setProperty('--danger', clamp(dangerVis, 0, 1).toFixed(3));
  if (ride.inBarrel) {
    const bt = ride.currentBarrel.toFixed(1);
    if (bt !== hudCache.barrel) {
      hudCache.barrel = bt;
      setText(ui.barrelTime, bt);
    }
  }

  // Hint priority: danger > racing ahead > timed messages.
  let text = '';
  let kind = '';
  if (state === 'playing') {
    if (ride.d < 6.9) {
      text = isCoarse ? 'Foam behind you — push up now!' : 'Foam behind you — push with W';
      kind = ride.d < 4.4 ? 'danger' : 'warn';
    } else if (ride.d > 36) {
      text = isCoarse ? 'Racing ahead — pull back to stay in the pocket' : 'Racing ahead — ease back with S to stay in the pocket';
      kind = 'warn';
    } else if (clock < hintUntil && hintText) {
      text = hintText;
      kind = hintKind === 'intro' ? '' : hintKind;
    }
  }
  if (clock >= hintUntil) hintText = '';
  const cls = `hud-hint${text ? ' is-visible' : ''}${kind && kind !== 'intro' ? ` is-${kind}` : ''}`;
  if (cls !== hudCache.hintClass) {
    hudCache.hintClass = cls;
    ui.hudHint.className = cls;
  }
  if (text !== hudCache.hintText) {
    hudCache.hintText = text;
    ui.hudHint.textContent = text;
  }
}

// ------------------------------------------------------------- shot mode

function parseShot(): ShotConfig | null {
  const q = new URLSearchParams(window.location.search);
  const name = q.get('shot');
  if (!name) return null;
  const presets: Record<string, ShotConfig> = {
    title: { name: 'title', camera: 'title', targetD: 8.8, targetP: 0.6, t: 6.4, hud: false, ui: true },
    signature: { name: 'signature', camera: 'title', targetD: 8.8, targetP: 0.6, t: 6.8, hud: false, ui: false },
    face: { name: 'face', camera: 'chase', targetD: 26, targetP: 0.52, t: 5.6, hud: false, ui: false },
    barrel: { name: 'barrel', camera: 'chase', targetD: 8.4, targetP: 0.68, t: 8.6, hud: false, ui: false },
    hud: { name: 'hud', camera: 'chase', targetD: 8.4, targetP: 0.68, t: 8.6, hud: true, ui: false },
    wipeout: { name: 'wipeout', camera: 'chase', targetD: 4.4, targetP: 0.5, t: 4.2, hud: false, ui: false },
  };
  const base = presets[name] ?? presets.signature;
  const cfg: ShotConfig = { ...base, name };
  const t = parseFloat(q.get('t') ?? '');
  if (Number.isFinite(t) && t >= 0 && t < 80) cfg.t = t;
  const cam = q.get('cam');
  if (cam === 'title' || cam === 'chase') cfg.camOverride = cam;
  if (q.get('hud') === '1') cfg.hud = true;
  if (q.get('hud') === '0') cfg.hud = false;
  if (q.get('ui') === '1') cfg.ui = true;
  if (q.get('ui') === '0') cfg.ui = false;
  return cfg;
}

function setupShot(cfg: ShotConfig): void {
  shotMode = true;
  shotHud = cfg.hud;
  app.classList.add('is-shot');
  if (cfg.hud) app.classList.add('with-hud');
  if (cfg.ui) app.classList.add('with-ui');
  ui.boot.classList.add('is-done');
  ui.btnSound.style.display = cfg.hud || cfg.ui ? '' : 'none';
  ui.btnPause.hidden = true;

  wave = waveConfig(1);
  applyWaveShape(wave);
  ride.reset(false);
  ride.isAttract = false;
  ride.d = cfg.targetD;
  ride.p = cfg.targetP;
  ride.vx = peelSpeed(0) + 1.0;
  ride.vp = 0;
  ride.startX = ride.xb + ride.d;
  fx.clear();
  fx.resetRng();

  const isWipe = cfg.name === 'wipeout';
  const steps = Math.round(cfg.t * 120);
  for (let i = 0; i < steps; i++) {
    const inp = ride.autoInput(cfg.targetD, cfg.targetP);
    if (isWipe) {
      inp.pace = -1.0;
      inp.carve = clamp((cfg.targetP - ride.p) * 3, -1, 1);
    }
    ride.events.length = 0;
    ride.update(1 / 120, inp);
    if (isWipe && ride.mode === 'wipe') {
      // Keep the wipe pose frozen for the shot.
      ride.wipeTimer = Math.max(ride.wipeTimer, 0.85);
    }
    ride.events.length = 0;
    emitContinuous(1 / 120, inp.carve);
    fx.update(1 / 120);
    if (!isWipe && (ride.mode === 'wipe' || ride.finished)) break;
  }
  clock = 4.2 + cfg.t;
  const camMode = cfg.camOverride ?? cfg.camera;
  const aspect = renderer.width / Math.max(1, renderer.height);
  for (let i = 0; i < 90; i++) {
    camera.update(1 / 60, ride, camMode, clock - (90 - i) / 60, aspect, false, false);
  }
  camera.update(1 / 60, ride, camMode, clock, aspect, false, true);
  exposure = 0.98;
  if (cfg.hud) updateHudForced();
}

function updateHudForced(): void {
  // HUD shot: refresh labels immediately without running the live state machine.
  const save = state;
  state = 'playing';
  app.dataset.state = 'playing';
  app.classList.add('is-shot', 'with-hud');
  updateHud();
  state = save;
}

function exitShotToLive(): void {
  shotMode = false;
  app.classList.remove('is-shot', 'with-hud', 'with-ui');
  ui.btnSound.style.display = '';
  ui.btnPause.hidden = true;
  goTitle();
  ui.boot.classList.add('is-done');
  lastTime = performance.now();
  accumulator = 0;
  raf = requestAnimationFrame(frame);
}

// ------------------------------------------------------------------ loop

function maybeResize(): void {
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (!w || !h) return;
  // Small windows (embedded previews, phones in landscape) fall back to touch-style UI.
  const narrow = w < 720;
  if (narrow !== isCoarse && !shotMode) {
    isCoarse = narrow || window.matchMedia('(pointer: coarse)').matches || (navigator.maxTouchPoints ?? 0) > 0;
    app.dataset.touch = isCoarse ? '1' : '0';
    pendingResize = true;
  }
  const dpr = window.devicePixelRatio || 1;
  const changed = renderer.resize(w, h, dpr);
  if (changed || pendingResize) {
    pendingResize = false;
    if (shotMode) {
      const aspect = renderer.width / Math.max(1, renderer.height);
      camera.update(1 / 60, ride, camera.mode, clock, aspect, false, true);
    }
  }
}

function frame(now: number): void {
  raf = requestAnimationFrame(frame);
  maybeResize();
  let dt = (now - lastTime) / 1000;
  const rawDt = dt;
  lastTime = now;
  if (!Number.isFinite(dt)) dt = 0;
  dt = Math.min(dt, 0.05);
  clock += dt;
  flash *= Math.exp(-dt * 5.5);
  if (flash < 0.002) flash = 0;
  const aspect = renderer.width / Math.max(1, renderer.height);

  // Drop internal render resolution when the frame rate sags, and recover it
  // when there is headroom. Keeps weaker GPUs playable without changing CSS.
  if (!shotMode) {
    perfAccum += Math.min(rawDt, 0.25);
    perfFrames++;
    if (perfAccum >= 1.5 && perfFrames >= 6) {
      const fps = perfFrames / perfAccum;
      const cur = renderer.dynamicScale;
      let next = cur;
      if (fps < 28) next = Math.max(0.62, cur - 0.10);
      else if (fps > 54) next = Math.min(1, cur + 0.06);
      if (Math.abs(next - cur) > 0.001) {
        renderer.dynamicScale = next;
        pendingResize = true;
      }
      perfAccum = 0;
      perfFrames = 0;
    }
  }

  if (shotMode) {
    renderer.render(ride, camera, fx, clock, {
      flash: 0,
      exposure,
      reducedMotion: true,
      look: wave.look,
    });
    return;
  }

  if (state === 'title') {
    accumulator += dt;
    let guard = 0;
    while (accumulator >= STEP && guard++ < 6) {
      stepTitle(STEP);
      accumulator -= STEP;
    }
    if (accumulator > STEP * 6) accumulator = 0;
    camera.update(dt, ride, 'title', clock, aspect, reducedMotion, false);
    audio?.update(dt, ride, 0);
    renderer.render(ride, camera, fx, clock, { flash, exposure: 0.98, reducedMotion, look: wave.look });
    return;
  }

  if (state === 'intermission') {
    camera.update(dt, ride, 'title', clock, aspect, reducedMotion, false);
    fx.update(dt);
    renderer.render(ride, camera, fx, clock, { flash: 0, exposure: 0.98, reducedMotion, look: wave.look });
    updateHud();
    if (clock >= intermissionUntil) advanceWave();
    return;
  }

  if (state === 'paused' || state === 'ended') {
    camera.update(dt, ride, 'chase', clock, aspect, reducedMotion, false);
    renderer.render(ride, camera, fx, clock, { flash: 0, exposure: 0.98, reducedMotion, look: wave.look });
    return;
  }

  // Playing or wiping.
  if (state === 'playing' && input.consumePause()) {
    pauseGame();
  }
  const inp: RideInput =
    state === 'playing' ? input.sample(dt, clock) : { carve: 0, pace: 0, jump: false };
  accumulator += dt * (state === 'wiping' ? 0.5 : 1.0);
  let guard = 0;
  while (accumulator >= STEP && guard++ < 6) {
    stepSim(STEP, inp);
    accumulator -= STEP;
    if ((state as AppState) === 'ended' || (state as AppState) === 'intermission') break;
    if ((state === 'wiping' || state === 'playing') && ride.finished) break;
  }
  if (accumulator > STEP * 6) accumulator = 0;
  camera.update(dt, ride, 'chase', clock, aspect, reducedMotion, false);
  audio?.update(dt, ride, state === 'playing' ? inp.carve : 0);
  updateHud();
  renderer.render(ride, camera, fx, clock, {
    flash,
    exposure: state === 'wiping' ? 0.92 : 0.98,
    reducedMotion,
    extraBarrel: state === 'wiping' ? 0.2 : 0,
    look: wave.look,
  });
  if (state === 'wiping' && ride.finished) {
    endWave(false);
  } else if (state === 'playing' && ride.finished) {
    endWave(true);
  }
}

// ------------------------------------------------------------ init & events

function bindUI(): void {
  ui.btnDrop.addEventListener('click', () => startRun());
  ui.btnHowto.addEventListener('click', () => {
    setOverlay(ui.howto, true, (ui.howto.querySelector('.btn-primary') as HTMLElement | null) ?? undefined);
  });
  ui.howto.querySelectorAll<HTMLElement>('[data-close="howto"]').forEach((el) => {
    el.addEventListener('click', () => {
      setOverlay(ui.howto, false);
      ui.btnDrop.focus({ preventScroll: true });
    });
  });
  ui.btnSound.addEventListener('click', () => void toggleSound());
  ui.btnPause.addEventListener('click', () => pauseGame());
  ui.btnResume.addEventListener('click', () => resumeGame());
  ui.btnRestart.addEventListener('click', () => restartRun());
  ui.btnQuit.addEventListener('click', () => goTitle());
  ui.btnAgain.addEventListener('click', () => restartRun());
  ui.btnLeave.addEventListener('click', () => goTitle());
  ui.btnNext.addEventListener('click', () => advanceWave());

  ui.pause.addEventListener('click', (e) => {
    if (e.target === ui.pause) resumeGame();
  });
  ui.intermission.addEventListener('click', (e) => {
    if (e.target === ui.intermission) advanceWave();
  });

  window.addEventListener('keydown', (e) => {
    if (shotMode) {
      if (e.code === 'Escape') exitShotToLive();
      return;
    }
    const target = e.target as HTMLElement | null;
    const onControl = !!target && (target.tagName === 'BUTTON' || target.tagName === 'A' || target.tagName === 'INPUT');
    if (!ui.howto.hidden) {
      if (e.code === 'Escape') {
        e.preventDefault();
        setOverlay(ui.howto, false);
        ui.btnDrop.focus({ preventScroll: true });
      }
      return;
    }
    if (state === 'title') {
      if ((e.code === 'Enter' || e.code === 'Space') && !onControl) {
        e.preventDefault();
        startRun();
      }
      if (e.code === 'KeyH' && !onControl) {
        e.preventDefault();
        setOverlay(ui.howto, true, (ui.howto.querySelector('.btn-primary') as HTMLElement | null) ?? undefined);
      }
    } else if (state === 'playing') {
      if (e.code === 'KeyP' || e.code === 'Escape') {
        e.preventDefault();
        pauseGame();
      }
    } else if (state === 'paused') {
      // P and Escape always toggle pause, even when a dialog button has focus.
      const confirm = e.code === 'Enter' && !onControl;
      if (e.code === 'KeyP' || e.code === 'Escape' || confirm) {
        e.preventDefault();
        resumeGame();
      }
    } else if (state === 'intermission') {
      const confirm = (e.code === 'Enter' || e.code === 'Space') && !onControl;
      if (confirm || e.code === 'KeyP' || e.code === 'Escape') {
        e.preventDefault();
        advanceWave();
      }
    } else if (state === 'ended') {
      if (e.code === 'Enter' && !onControl) {
        e.preventDefault();
        restartRun();
      }
      if (e.code === 'Escape') {
        e.preventDefault();
        goTitle();
      }
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && state === 'playing' && !shotMode) pauseGame();
  });
  window.addEventListener('resize', () => {
    pendingResize = true;
  });
  window.addEventListener('orientationchange', () => {
    pendingResize = true;
  });
  // Keep Space from activating a focused button after a click focus.
  canvas.addEventListener('pointerdown', () => {
    if (state === 'playing') canvas.focus({ preventScroll: true });
  });
}

async function init(): Promise<void> {
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches || (navigator.maxTouchPoints ?? 0) > 0;
  isCoarse = coarsePointer || window.innerWidth < 720;
  app.dataset.touch = isCoarse ? '1' : '0';
  best = loadBest();
  updateBestUI();
  populateAudioUI();

  const cfg = parseShot();
  shotMode = !!cfg;

  try {
    renderer = new Renderer(canvas, {
      dprCap: isCoarse ? 1.3 : 1.6,
      maxPixels: isCoarse ? 2_300_000 : 3_200_000,
      samples: isCoarse ? 2 : 4,
    });
  } catch (err) {
    console.error(err);
    showFatal('TIDEFALL needs WebGL 2. Open it in a recent browser with hardware acceleration turned on.');
    return;
  }

  wave = waveConfig(1);
  applyWaveShape(wave);
  ride = new Ride();
  ride.reset(true);
  camera = new CameraRig();
  fx = new SprayFX(renderer.gl);
  input = new Input({ stickZone: ui.stickZone, stickKnob: ui.stickKnob, airBtn: ui.airBtn });
  audio = new AudioEngine();
  bindUI();
  ui.bootFill.style.width = '38%';

  renderer.resize(window.innerWidth, window.innerHeight, window.devicePixelRatio || 1);
  renderer.post.resize(renderer.width, renderer.height);
  window.setTimeout(() => {
    ui.bootFill.style.width = '72%';
  }, 50);

  // Wait briefly for the local display and UI fonts so the first frame is final.
  try {
    await Promise.race([
      Promise.all([
        document.fonts.load('italic 700 96px "Bodoni Moda"'),
        document.fonts.load('600 12px "Manrope"'),
        document.fonts.load('800 12px "Manrope"'),
      ]),
      new Promise((resolve) => window.setTimeout(resolve, 1600)),
    ]);
  } catch {
    /* fall back to system serif if a font fails */
  }
  ui.bootFill.style.width = '100%';
  ui.bootNote.textContent = 'Dropping in';

  (window as unknown as { __tidefall?: unknown }).__tidefall = {
    ride,
    camera,
    renderer,
    fx,
    input,
    audio,
    startRun,
    pauseGame,
    resumeGame,
    goTitle,
    endWave,
    advanceWave,
    get run() {
      return run;
    },
    get wave() {
      return wave;
    },
    get state() {
      return state;
    },
    setMuted: (m: boolean) => {
      muted = m;
      populateAudioUI();
      audio.setMuted(m);
      if (!m) void audio.unlock();
    },
  };

  if (cfg) {
    maybeResize();
    setupShot(cfg);
    renderer.render(ride, camera, fx, clock, { flash: 0, exposure, reducedMotion: true, look: wave.look });
    requestAnimationFrame(() => {
      renderer.render(ride, camera, fx, clock, { flash: 0, exposure, reducedMotion: true, look: wave.look });
      (window as unknown as { __ready?: boolean }).__ready = true;
      raf = requestAnimationFrame(frame);
    });
    return;
  }

  // First live frame behind the boot screen, then reveal the title.
  maybeResize();
  const aspect = renderer.width / Math.max(1, renderer.height);
  for (let i = 0; i < 300; i++) {
    stepTitle(STEP);
  }
  camera.update(1 / 60, ride, 'title', clock + 4.2, aspect, reducedMotion, true);
  clock = 4.2;
  renderer.render(ride, camera, fx, clock, { flash: 0, exposure: 0.98, reducedMotion, look: wave.look });
  setState('title');
  lastTime = performance.now();
  ui.btnPause.hidden = true;
  updateHud();
  raf = requestAnimationFrame(frame);
  window.setTimeout(() => {
    ui.boot.classList.add('is-done');
  }, 180);
  window.setTimeout(() => {
    (window as unknown as { __ready?: boolean }).__ready = true;
  }, 320);
}

void init();
