import '@fontsource/bodoni-moda/latin-600.css';
import '@fontsource/bodoni-moda/latin-700.css';
import '@fontsource/bodoni-moda/latin-700-italic.css';
import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/latin-500.css';
import '@fontsource/manrope/latin-600.css';
import '@fontsource/manrope/latin-700.css';
import '@fontsource/manrope/latin-800.css';
import './style.css';

import { Renderer, FreeDrawState } from './gl/renderer';
import { AudioEngine } from './game/audio';
import { CameraRig, FreeView } from './game/camera';
import { Input } from './game/input';
import { clamp } from './game/noise';
import { SprayFX } from './game/particles';
import { Ride, RideEvent, RideInput } from './game/physics';
import { ExploreState, swellAt } from './game/explore';
import { LOOKS, SceneLook, applyWaveShape, cloneLook, lerpLook } from './game/waves';
import { BREAKS, HOME, SurfBreak, breakById, collideSurf, collideWorld, nearestBreak, regionLook, waveBody } from './game/world';
import { WAVE, breakXAt, facePoint, peelSpeed } from './game/wave';

type AppState = 'boot' | 'title' | 'explore' | 'riding' | 'wiping' | 'paused';

const STEP = 1 / 120;
const SAVE_KEY = 'tidefall.world.v1';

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
  titleFound: $<HTMLElement>('title-found'),
  btnStart: $<HTMLButtonElement>('btn-start'),
  btnHowto: $<HTMLButtonElement>('btn-howto'),
  btnSound: $<HTMLButtonElement>('btn-sound'),
  soundLabel: $<HTMLSpanElement>('sound-label'),
  btnPause: $<HTMLButtonElement>('btn-pause'),
  hud: $<HTMLDivElement>('hud'),
  hudPlace: $<HTMLElement>('hud-place'),
  scoreLabel: $<HTMLElement>('score-label'),
  hudScore: $<HTMLElement>('hud-score'),
  hudSub: $<HTMLElement>('hud-sub'),
  compass: $<HTMLDivElement>('compass'),
  compassTrack: $<HTMLDivElement>('compass-track'),
  compassNorth: $<HTMLElement>('compass-north'),
  compassName: $<HTMLElement>('compass-name'),
  compassDist: $<HTMLElement>('compass-dist'),
  compassState: $<HTMLElement>('compass-state'),
  hudBarrel: $<HTMLDivElement>('hud-barrel'),
  barrelTime: $<HTMLElement>('barrel-time'),
  runToast: $<HTMLDivElement>('run-toast'),
  toastTitle: $<HTMLElement>('toast-title'),
  toastSub: $<HTMLElement>('toast-sub'),
  speedVal: $<HTMLElement>('speed-val'),
  speedFill: $<HTMLElement>('speed-fill'),
  boostFill: $<HTMLElement>('boost-fill'),
  hudHint: $<HTMLDivElement>('hud-hint'),
  touch: $<HTMLDivElement>('touch'),
  stickZone: $<HTMLDivElement>('stick-zone'),
  stickKnob: $<HTMLDivElement>('stick-knob'),
  btnAir: $<HTMLButtonElement>('btn-air'),
  airKey: $<HTMLElement>('air-key'),
  howto: $<HTMLDivElement>('howto'),
  pause: $<HTMLDivElement>('pause'),
  btnResume: $<HTMLButtonElement>('btn-resume'),
  btnQuit: $<HTMLButtonElement>('btn-quit'),
};

// ---------------------------------------------------------------- state
interface SpotRt {
  def: SurfBreak;
  armed: boolean;
  restUntil: number;
}

let renderer: Renderer;
let camera: CameraRig;
let fx: SprayFX;
let input: Input;
let audio: AudioEngine | null = null;
let ride: Ride;
let explore: ExploreState;
let spots: SpotRt[] = [];
let activeSpot: SpotRt | null = null;

let state: AppState = 'boot';
let pausedFrom: AppState = 'title';
let clock = 0;
let titleT = 0;
let flash = 0;
let reducedMotion = false;
let isCoarse = false;
let coarseDevice = false;
let muted = false;
let shotMode = false;

let aspect = 1;
let lastTime = 0;
let accumulator = 0;
let raf = 0;
let pendingResize = true;
let lastCssW = 0;
let lastCssH = 0;
let lastDpr = 0;
let perfAccum = 0;
let perfFrames = 0;

let curLook: SceneLook = cloneLook(LOOKS.golden);
let barrelTipShown = false;
/** The last ridden set, still peeling down the line after the rider leaves it. */
let ghost: { breakId: string; waveStartX: number; time: number } | null = null;
/** Camera heading while it swings from the entry heading to down the line. */
let waveYaw = 0;

function ghostX(g: { waveStartX: number; time: number }): number {
  return g.waveStartX + (breakXAt(g.time) - WAVE.XB0);
}

// Session + saved progress
const session = { total: 0, bestWave: 0, wavesCleared: 0, rides: 0 };
let found = new Set<string>();
let spotBest: Record<string, number> = {};

// Toast + hint
let toastUntil = 0;
let toastVisible = false;
let hintUntil = 0;
let hintText = '';
let hintKind = '';
let hintPriority = 0;

const hudCache = new Map<string, string>();
const pipEls = new Map<string, HTMLElement>();

// ---------------------------------------------------------------- helpers
function setText(key: string, el: HTMLElement, value: string): void {
  if (hudCache.get(key) === value) return;
  hudCache.set(key, value);
  el.textContent = value;
}

function setStyle(key: string, el: HTMLElement, prop: string, value: string): void {
  const k = `${key}:${prop}`;
  if (hudCache.get(k) === value) return;
  hudCache.set(k, value);
  el.style.setProperty(prop, value);
}

function showFatal(message: string): void {
  ui.fatal.hidden = false;
  ui.fatal.textContent = message;
  ui.boot.classList.add('is-done');
}

function loadSave(): void {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw) as { bestWave?: number; found?: string[]; spotBest?: Record<string, number>; muted?: boolean };
    session.bestWave = typeof data.bestWave === 'number' && data.bestWave > 0 ? data.bestWave : 0;
    found = new Set(Array.isArray(data.found) ? data.found.filter((id) => !!breakById(id)) : []);
    spotBest = data.spotBest && typeof data.spotBest === 'object' ? data.spotBest : {};
    muted = !!data.muted;
  } catch {
    /* storage may be blocked: play without saved progress */
  }
}

function saveProgress(): void {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({ bestWave: session.bestWave, found: [...found], spotBest, muted }));
  } catch {
    /* ignore */
  }
}

function populateAudioUI(): void {
  ui.btnSound.setAttribute('aria-pressed', muted ? 'false' : 'true');
  ui.soundLabel.textContent = muted ? 'Sound off' : 'Sound on';
  ui.btnSound.classList.toggle('is-muted', muted);
}

function updateBestUI(): void {
  ui.titleBest.textContent = session.bestWave > 0 ? session.bestWave.toLocaleString('en-US') : '—';
  ui.titleFound.textContent = String(found.size);
}

function createCompassPips(): void {
  for (const b of BREAKS) {
    const pip = document.createElement('i');
    pip.className = 'compass-pip';
    pip.style.backgroundColor = b.accent;
    pip.style.boxShadow = `0 0 12px ${b.accent}`;
    pip.dataset.id = b.id;
    ui.compassTrack.appendChild(pip);
    pipEls.set(b.id, pip);
  }
}

function setOverlay(el: HTMLElement, show: boolean, focusEl?: HTMLElement): void {
  el.hidden = !show;
  if (show && focusEl) {
    window.setTimeout(() => {
      try {
        focusEl.focus({ preventScroll: true });
      } catch {
        /* ignore */
      }
    }, 40);
  } else if (!show) {
    const a = document.activeElement as HTMLElement | null;
    if (a && el.contains(a)) a.blur();
  }
}

function hideAllOverlays(): void {
  ui.howto.hidden = true;
  ui.pause.hidden = true;
}

function clearHint(): void {
  hintText = '';
  hintKind = '';
  hintPriority = 0;
  hintUntil = 0;
  hudCache.set('hintCls', 'hud-hint');
  hudCache.set('hintText', '');
  ui.hudHint.className = 'hud-hint';
  ui.hudHint.textContent = '';
}

function showTransientHint(text: string, kind: string, duration: number, priority = 1): void {
  if (priority < hintPriority && clock < hintUntil) return;
  hintText = text;
  hintKind = kind;
  hintPriority = priority;
  hintUntil = clock + duration;
}

function showToast(title: string, sub: string, duration = 3.8): void {
  ui.toastTitle.textContent = title;
  ui.toastSub.textContent = sub;
  ui.runToast.classList.add('is-visible');
  toastVisible = true;
  toastUntil = clock + duration;
}

function clearToast(): void {
  toastVisible = false;
  toastUntil = 0;
  ui.runToast.classList.remove('is-visible');
}

function camFree(): FreeView {
  return {
    x: explore.x,
    y: explore.y,
    z: explore.z,
    heading: explore.heading,
    speed: Math.abs(explore.speed),
    boostK: explore.boostK,
    steer: explore.steer,
  };
}

/** Camera input while the board is on a wave: the same chase rig, fed the wave rider. */
function waveFree(): FreeView {
  const pp = facePoint(ride.xb, ride.d, ride.p);
  const wz = activeSpot ? activeSpot.def.z : 0;
  // The tube blend follows the barrel factor, so it eases in only as the
  // rider climbs into the pocket.
  const b = clamp((ride.barrel - 0.22) / 0.58, 0, 1);
  return {
    x: pp[0],
    y: pp[1] + ride.airY,
    z: wz + pp[2],
    heading: waveYaw,
    speed: ride.vx,
    boostK: 0,
    steer: clamp(ride.vp / 0.42, -1, 1),
    tube: b * b * (3 - 2 * b),
    // Never let the lens drop behind the break front into the whitewater heap.
    minX: ride.xb - 3,
  };
}

/** Where the rider is in the world right now (free roam or on a wave). */
function riderWorld(): { x: number; z: number; heading: number } {
  if (activeSpot && (state === 'riding' || state === 'wiping' || state === 'paused')) {
    const pp = facePoint(ride.xb, ride.d, ride.p);
    return { x: pp[0], z: activeSpot.def.z + pp[2], heading: 0 };
  }
  return { x: explore.x, z: explore.z, heading: explore.heading };
}

function drawFree(): FreeDrawState {
  return {
    x: explore.x,
    y: explore.y,
    z: explore.z,
    heading: explore.heading,
    pitch: explore.pitch,
    roll: explore.roll,
    lean: explore.steer,
    speedK: clamp(Math.abs(explore.speed) / 32, 0, 1),
  };
}

// ---------------------------------------------------------------- flow
function goTitle(): void {
  hideAllOverlays();
  state = 'title';
  pausedFrom = 'title';
  app.dataset.state = 'title';
  input.enabled = false;
  input.clear();
  activeSpot = null;
  ghost = null;
  waveYaw = 0;
  barrelTipShown = false;
  clearHint();
  clearToast();
  explore.reset(false);
  explore.x = 165;
  explore.z = 182;
  explore.heading = HOME.heading;
  explore.speed = 8.5;
  explore.steer = 0;
  explore.boost = 1;
  explore.boostTime = 0;
  explore.boostK = 0;
  explore.y = swellAt(explore.x, explore.z, clock).y;
  explore.pitch = 0;
  explore.roll = 0;
  titleT = 0;
  fx.clear();
  fx.resetRng();
  fx.zOffset = 0;
  app.classList.remove('is-barrel');
  hudCache.set('barrelOn', 'false');
  setStyle('lensBarrel', app, '--barrel', '0.00');
  setStyle('lensDanger', app, '--danger', '0.00');
  curLook = regionLook(explore.x, explore.z);
  if (audio) {
    audio.setPaused(false);
    audio.setScene('title');
    audio.setMuted(muted);
  }
  ui.btnPause.hidden = true;
  updateBestUI();
  camera.update(1 / 60, ride, 'title', clock, aspect, reducedMotion, true, 0, camFree());
}

function startGame(): void {
  hideAllOverlays();
  session.total = 0;
  session.wavesCleared = 0;
  session.rides = 0;
  state = 'explore';
  pausedFrom = 'explore';
  app.dataset.state = 'explore';
  explore.reset(true);
  waveYaw = 0;
  explore.y = swellAt(explore.x, explore.z, clock).y;
  for (const rt of spots) {
    rt.armed = true;
    rt.restUntil = 0;
  }
  activeSpot = null;
  ghost = null;
  clearHint();
  clearToast();
  fx.clear();
  fx.resetRng();
  fx.zOffset = 0;
  curLook = regionLook(explore.x, explore.z);
  input.enabled = true;
  input.clear();
  ui.btnPause.hidden = false;
  if (audio) {
    void audio.unlock().catch(() => undefined);
    audio.setPaused(false);
    audio.setScene('playing', { restartMusic: true });
    audio.setMuted(muted);
  }
  showTransientHint(
    isCoarse ? 'Push up to ride · drag to steer · Boost to fly' : 'W to ride · A/D steer · Space boost',
    '',
    5.0,
    1,
  );
  updateHud();
  camera.update(1 / 60, ride, 'explore', clock, aspect, reducedMotion, true, 0, camFree());
  canvas.focus({ preventScroll: true });
}

function pauseGame(): void {
  if (state !== 'explore' && state !== 'riding' && state !== 'wiping') return;
  pausedFrom = state;
  state = 'paused';
  app.dataset.state = 'paused';
  input.enabled = false;
  input.clear();
  if (audio) audio.setPaused(true);
  setOverlay(ui.pause, true, ui.btnResume);
}

function resumeGame(): void {
  if (state !== 'paused') return;
  setOverlay(ui.pause, false);
  state = pausedFrom;
  app.dataset.state = state;
  input.enabled = true;
  input.clear();
  if (audio) audio.setPaused(false);
  lastTime = performance.now();
  accumulator = 0;
  canvas.focus({ preventScroll: true });
}

// ---------------------------------------------------------------- spots
function discoverSpot(rt: SpotRt): void {
  if (found.has(rt.def.id)) return;
  found.add(rt.def.id);
  saveProgress();
  updateBestUI();
  showToast('New break found', `${rt.def.name} · ${rt.def.kind}`);
  if (audio) audio.event({ type: 'exit' });
}

/**
 * Catches a set from open water. Nothing about the scene switches: the board
 * stays where it is, the wake keeps its place, and the same camera, HUD and
 * controls carry on. The wave lifts the board up its face.
 */
function catchWave(rt: SpotRt, entryX: number): void {
  const b = rt.def;
  if (!found.has(b.id)) discoverSpot(rt);
  activeSpot = rt;
  applyWaveShape(b);
  const wb = waveBody(b);
  const entryD = clamp(entryX - b.x, wb.doorFrom - b.x, wb.doorTo - b.x);
  ride.catchWave(b.x, b.section, entryD, Math.abs(explore.speed));
  waveYaw = Math.atan2(Math.sin(explore.heading), Math.cos(explore.heading));
  // Particles were stored in world space; the wave renderer works in
  // wave-local z, so shift them instead of clearing the wake behind the board.
  fx.rebaseZ(-b.z);
  ghost = null;
  rt.armed = false;
  rt.restUntil = clock + 7;
  state = 'riding';
  pausedFrom = 'riding';
  app.dataset.state = 'riding';
  barrelTipShown = false;
  session.rides++;
  input.enabled = true;
  ui.btnPause.hidden = false;
  updateHud();
}

function endSpotWave(clean: boolean): void {
  const rt = activeSpot;
  if (!rt) return;
  const b = rt.def;
  const res = ride.getResult();
  const bonus = clean ? 150 + Math.round(b.section * 0.8) : 0;
  const gained = res.score + bonus;
  session.total += gained;
  if (clean) session.wavesCleared++;
  // Only a completed wave can be a best wave; a wipeout still pays the session.
  const newBest = clean && gained > session.bestWave;
  if (newBest) session.bestWave = gained;
  if (clean) spotBest[b.id] = Math.max(spotBest[b.id] ?? 0, gained);
  saveProgress();
  updateBestUI();

  const wipeLine =
    res.wipeCause === 'lip' ? 'Over the falls.' : res.wipeCause === 'landing' ? 'Bad landing.' : 'The foam took you.';
  if (newBest && gained > 0) {
    showToast('New best wave', `+${gained.toLocaleString('en-US')} pts at ${b.name}`);
  } else if (clean) {
    showToast('Clean exit', `${b.name} · +${bonus} channel bonus · ${gained.toLocaleString('en-US')} pts`);
  } else {
    showToast('Wipeout', `${wipeLine} ${b.name} · ${gained.toLocaleString('en-US')} pts`);
  }

  // The rider keeps their place in the world. The set peels on down the line
  // without them and the break rests for a few seconds before it re-forms.
  const wb = waveBody(b);
  const pp = facePoint(ride.xb, ride.d, ride.p);
  activeSpot = null;
  explore.x = pp[0];
  explore.z = b.z + Math.max(pp[2], wb.zFront - b.z + 0.3);
  explore.heading = 0;
  explore.speed = clean ? clamp(ride.vx * 0.8, 8, 20) : 5;
  explore.steer = 0;
  explore.boost = Math.max(explore.boost, 0.7);
  explore.boostTime = 0;
  explore.boostK = 0;
  explore.y = swellAt(explore.x, explore.z, clock).y;
  explore.pitch = 0;
  explore.roll = 0;
  fx.rebaseZ(b.z); // particles back to world space
  fx.emitWake(explore.x, explore.y, explore.z, 1, 0, 12, 0.06, 0);
  ghost = { breakId: b.id, waveStartX: ride.waveStartX, time: ride.time };
  waveYaw = 0;
  rt.armed = false;
  rt.restUntil = clock + 7;
  state = 'explore';
  pausedFrom = 'explore';
  app.dataset.state = 'explore';
  input.enabled = true;
  if (audio) {
    audio.setScene('playing');
    audio.setMuted(muted);
  }
  updateHud();
}

// ---------------------------------------------------------------- simulation
function stepTitle(dt: number, t: number): void {
  titleT += dt;
  let carve = Math.sin(titleT * 0.33) * 0.42 + Math.sin(titleT * 0.11) * 0.2;
  const dx = HOME.x + 10 - explore.x;
  const dz = HOME.z + 22 - explore.z;
  if (Math.hypot(dx, dz) > 85) {
    let diff = Math.atan2(dz, dx) - explore.heading;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    carve = clamp(-diff * 1.8, -1, 1) + Math.sin(titleT * 0.5) * 0.18;
  }
  const inp: RideInput = { carve, pace: 0.26, jump: false };
  explore.update(dt, inp, t);
  const fxD = Math.cos(explore.heading);
  const fzD = Math.sin(explore.heading);
  fx.emitWake(explore.x, explore.y, explore.z, fxD, fzD, Math.abs(explore.speed), dt, explore.boostK);
  fx.update(dt);
}

function stepExplore(dt: number, inp: RideInput): void {
  const prevX = explore.x;
  const prevZ = explore.z;
  explore.update(dt, inp, clock);

  // Breaking waves are part of the world: their bodies are walls the board
  // bumps into, and the front of the rideable face is the open door. Crossing
  // it catches the wave right where the board already is.
  for (const rt of spots) {
    if (!rt.armed) continue;
    const hit = collideSurf(rt.def, explore.x, explore.z, prevX, prevZ);
    if (hit.catch) {
      const fxD = Math.cos(explore.heading);
      const fzD = Math.sin(explore.heading);
      fx.emitWake(explore.x, explore.y, explore.z, fxD, fzD, Math.abs(explore.speed), dt, explore.boostK);
      fx.update(dt);
      catchWave(rt, hit.x);
      return;
    }
    if (hit.hit) {
      explore.x = hit.x;
      explore.z = hit.z;
      explore.speed *= 0.55;
      explore.boostTime = 0;
      explore.y = swellAt(explore.x, explore.z, clock).y;
    }
  }

  // The set that was just ridden is still peeling down the line: its body is
  // still a wall until it ends, so the rider can bump along it, not pass through.
  if (ghost) {
    const gb = breakById(ghost.breakId);
    if (gb) {
      const hit = collideSurf({ x: ghostX(ghost), z: gb.z, section: 0 }, explore.x, explore.z, prevX, prevZ, false);
      if (hit.hit) {
        explore.x = hit.x;
        explore.z = hit.z;
        explore.speed *= 0.55;
        explore.boostTime = 0;
        explore.y = swellAt(explore.x, explore.z, clock).y;
      }
    }
  }

  const fxD = Math.cos(explore.heading);
  const fzD = Math.sin(explore.heading);
  fx.emitWake(explore.x, explore.y, explore.z, fxD, fzD, Math.abs(explore.speed), dt, explore.boostK);
  fx.update(dt);

  for (const rt of spots) {
    const b = rt.def;
    const dPeak = Math.hypot(explore.x - b.x, explore.z - b.z);
    if (!found.has(b.id) && dPeak < b.zoneR + 75) discoverSpot(rt);
    if (!rt.armed && clock >= rt.restUntil) {
      const wb = waveBody(b);
      const dzx = explore.x - b.zoneX;
      const dzz = explore.z - b.zoneZ;
      const inBody =
        explore.x > wb.x0 - 4 && explore.x < wb.x1 + 4 && explore.z > wb.zBack - 4 && explore.z < wb.zFront + 3.4;
      if (!inBody && Math.hypot(dzx, dzz) > b.zoneR + 24) rt.armed = true;
    }
  }
}

function stepGhost(dt: number): void {
  if (!ghost) return;
  ghost.time += dt;
  if (ghostX(ghost) - 30 > explore.x + 150 || nearestBreak(explore.x, explore.z).id !== ghost.breakId) ghost = null;
}

function applyRideEvent(ev: RideEvent): void {
  if (audio) audio.event(ev);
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
      if (!barrelTipShown) {
        barrelTipShown = true;
        showTransientHint('In the barrel — tap A to hold your line', 'good', 2.6, 1);
      }
      break;
    case 'barrel-exit':
      break;
    case 'wipe':
      camera.addTrauma(0.95);
      flash = Math.max(flash, 0.85);
      fx.burstWipe(ride);
      if (state === 'riding') {
        state = 'wiping';
        pausedFrom = 'wiping';
        app.dataset.state = 'wiping';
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

function stepRide(dt: number, inp: RideInput): void {
  ride.events.length = 0;
  ride.update(dt, inp);
  for (const ev of ride.events) applyRideEvent(ev);
  emitContinuous(dt, inp.carve);
  fx.update(dt);
}

// ---------------------------------------------------------------- HUD
function updateCompass(): void {
  const at = riderWorld();
  const hDeg = (at.heading * 180) / Math.PI;
  const placePip = (el: HTMLElement, rel: number): void => {
    el.style.left = `${(50 + (rel / 78) * 50).toFixed(1)}%`;
    el.style.opacity = Math.abs(rel) > 82 ? '0' : '1';
  };
  const relOf = (deg: number): number => {
    let d = deg - hDeg;
    while (d > 180) d -= 360;
    while (d < -180) d += 360;
    return d;
  };
  placePip(ui.compassNorth, relOf(-90));

  let nearest = spots[0];
  let nearestD = Infinity;
  for (const rt of spots) {
    const b = rt.def;
    const dx = b.zoneX - at.x;
    const dz = b.zoneZ - at.z;
    const d = Math.hypot(dx, dz);
    if (d < nearestD) {
      nearestD = d;
      nearest = rt;
    }
    const pip = pipEls.get(b.id);
    if (!pip) continue;
    placePip(pip, relOf((Math.atan2(dz, dx) * 180) / Math.PI));
    pip.classList.toggle('is-near', rt === nearest);
    pip.classList.toggle('is-resting', !rt.armed);
  }

  const nb = nearest.def;
  const distPeak = Math.hypot(nb.x - at.x, nb.z - at.z);
  const distTxt = distPeak >= 1000 ? `${(distPeak / 1000).toFixed(1)} km` : `${Math.max(0, Math.round(distPeak / 10) * 10)} m`;
  const st = nearest.armed ? (nearestD < nb.zoneR + 30 ? 'Drop in' : 'Ready') : clock < nearest.restUntil ? 'Reforming' : 'Resting';
  setText('cmpName', ui.compassName, nb.name);
  setText('cmpDist', ui.compassDist, distTxt);
  setText('cmpState', ui.compassState, st);
  setStyle('cmpStateColor', ui.compassState, 'color', nearest.armed ? nb.accent : 'rgba(243,240,228,0.55)');
}

function updateHud(): void {
  if (state === 'title' || state === 'boot') return;
  const riding = !!activeSpot;

  // One HUD for the whole game: the session total ticks up while a wave pays.
  setText('label', ui.scoreLabel, 'Session');
  setText('score', ui.hudScore, (session.total + (riding ? Math.round(ride.score) : 0)).toLocaleString('en-US'));
  setText('sub', ui.hudSub, session.bestWave > 0 ? `Best wave ${session.bestWave.toLocaleString('en-US')}` : 'No waves ridden yet');
  setText('place', ui.hudPlace, 'Blackreach Archipelago');

  const kmh = riding ? Math.round(ride.vx * 3.6) : Math.round(Math.abs(explore.speed) * 3.6);
  setText('speed', ui.speedVal, String(kmh));
  const speedFrac = clamp((riding ? ride.vx : Math.abs(explore.speed)) / 42, 0, 1);
  setStyle('speedFill', ui.speedFill, 'width', `${(speedFrac * 100).toFixed(1)}%`);
  if (!riding) {
    setStyle('boostFill', ui.boostFill, 'width', `${Math.round(clamp(explore.boost, 0, 1) * 100)}%`);
    const charge = String(Math.round(clamp(explore.boost, 0, 1) * 40) / 40);
    setStyle('charge', ui.btnAir, '--charge', charge);
  }

  const barrelOn = riding && ride.inBarrel && state === 'riding';
  if (hudCache.get('barrelOn') !== String(barrelOn)) {
    hudCache.set('barrelOn', String(barrelOn));
    app.classList.toggle('is-barrel', barrelOn);
  }
  if (barrelOn) setText('barrelTime', ui.barrelTime, ride.currentBarrel.toFixed(1));
  setStyle('lensBarrel', app, '--barrel', (barrelOn ? clamp(0.55 + ride.barrel * 0.45, 0, 1) : 0).toFixed(2));
  setStyle('lensDanger', app, '--danger', (riding ? clamp((7.4 - ride.d) / 4.4, 0, 1) : 0).toFixed(2));

  if (toastVisible && clock >= toastUntil) {
    toastVisible = false;
    ui.runToast.classList.remove('is-visible');
  }

  updateCompass();

  // Contextual hints only: danger in the foam, racing too far ahead, or a
  // short timed message. Layout, labels and controls never change.
  let text = '';
  let kind = '';
  if (state === 'explore') {
    let nearRest = false;
    for (const rt of spots) {
      const d = Math.hypot(explore.x - rt.def.zoneX, explore.z - rt.def.zoneZ);
      if (d < rt.def.zoneR + 55 && !rt.armed) nearRest = true;
    }
    if (clock < hintUntil && hintText) {
      text = hintText;
      kind = hintKind;
    } else if (nearRest) {
      text = 'Next set is forming — swing wide and come back';
      kind = '';
    }
  } else if (riding && state === 'riding') {
    if (ride.kickout > 0) {
      // Bonus run to the channel: input is over, so no coaching hint here.
    } else if (ride.takeoff > 0 && ride.d >= 6.9) {
      // Still lifting off from open water: the board is not on a line yet.
    } else if (ride.d < 6.9) {
      text = isCoarse ? 'Foam behind you — push up now!' : 'Foam behind you — push with W';
      kind = ride.d < 4.4 ? 'danger' : 'warn';
    } else if (ride.d > 36) {
      text = isCoarse ? 'Racing ahead — pull back to stay in the pocket' : 'Racing ahead — ease back with S to stay in the pocket';
      kind = 'warn';
    } else if (clock < hintUntil && hintText) {
      text = hintText;
      kind = hintKind;
    }
  }
  if (clock >= hintUntil) hintText = '';
  const hintCls = `hud-hint${text ? ' is-visible' : ''}${kind ? ` is-${kind}` : ''}`;
  if (hudCache.get('hintCls') !== hintCls) {
    hudCache.set('hintCls', hintCls);
    ui.hudHint.className = hintCls;
  }
  setText('hintText', ui.hudHint, text);
}

// ---------------------------------------------------------------- render
function renderWorld(flashAmt: number): void {
  const visual = state === 'paused' ? pausedFrom : state;
  if ((visual === 'riding' || visual === 'wiping') && activeSpot) {
    const b = activeSpot.def;
    renderer.render(ride, camera, fx, clock, {
      flash: flashAmt,
      exposure: visual === 'wiping' ? 0.92 : 0.98,
      reducedMotion,
      extraBarrel: visual === 'wiping' ? 0.2 : 0,
      look: curLook,
      rideWave: true,
      waveZ: b.z,
      ambient: null,
      free: null,
    });
    return;
  }
  // Title / explore (and paused from them): free rider on the open sea.
  const nb = nearestBreak(explore.x, explore.z);
  applyWaveShape(nb);
  const camDist = Math.hypot(camera.pos[0] - nb.x, camera.pos[2] - nb.z);
  // A set that was just ridden keeps peeling down the line without the rider,
  // so it rolls on instead of vanishing under the board. A resting break has
  // no wave until it re-forms.
  let ambient: { xb: number; time: number; z: number; crestH: number } | null = null;
  if (ghost && ghost.breakId === nb.id && camDist < 1500) {
    ambient = { xb: ghostX(ghost), time: ghost.time, z: nb.z, crestH: nb.height };
  }
  if (!ambient && !ghost && camDist < 1500) {
    const rt = spots.find((s) => s.def.id === nb.id);
    if (rt && rt.armed) ambient = { xb: nb.x, time: clock, z: nb.z, crestH: nb.height };
  }
  renderer.render(ride, camera, fx, clock, {
    flash: flashAmt,
    exposure: 0.98,
    reducedMotion,
    look: curLook,
    rideWave: false,
    ambient,
    free: drawFree(),
  });
}

// ---------------------------------------------------------------- shot mode (dev)
interface ShotConfig {
  name: string;
  spotId: string;
  t: number;
  targetD: number;
  targetP: number;
  hud: boolean;
  ui: boolean;
  wipe: boolean;
}

function parseShot(): ShotConfig | null {
  const q = new URLSearchParams(window.location.search);
  const name = q.get('shot');
  if (!name) return null;
  const presets: Record<string, Omit<ShotConfig, 'name' | 'spotId'>> = {
    title: { t: 0, targetD: 13, targetP: 0.54, hud: false, ui: true, wipe: false },
    hero: { t: 0, targetD: 13, targetP: 0.54, hud: false, ui: false, wipe: false },
    explore: { t: 0, targetD: 13, targetP: 0.54, hud: true, ui: false, wipe: false },
    spot: { t: 0, targetD: 13, targetP: 0.54, hud: true, ui: false, wipe: false },
    ride: { t: 5.2, targetD: 14, targetP: 0.58, hud: true, ui: false, wipe: false },
    hud: { t: 8.6, targetD: 8.4, targetP: 0.68, hud: true, ui: false, wipe: false },
    barrel: { t: 8.6, targetD: 8.4, targetP: 0.68, hud: false, ui: false, wipe: false },
    face: { t: 5.6, targetD: 26, targetP: 0.52, hud: false, ui: false, wipe: false },
    wipeout: { t: 4.2, targetD: 4.4, targetP: 0.5, hud: false, ui: false, wipe: true },
  };
  const base = presets[name] ?? presets.title;
  const cfg: ShotConfig = { ...base, name, spotId: q.get('at') ?? 'blackreach' };
  const t = parseFloat(q.get('t') ?? '');
  if (Number.isFinite(t) && t >= 0 && t < 80) cfg.t = t;
  const d = parseFloat(q.get('d') ?? '');
  if (Number.isFinite(d) && d > 2 && d < 60) cfg.targetD = d;
  const p = parseFloat(q.get('p') ?? '');
  if (Number.isFinite(p) && p > 0.05 && p < 0.95) cfg.targetP = p;
  if (q.get('hud') === '1') cfg.hud = true;
  if (q.get('hud') === '0') cfg.hud = false;
  if (q.get('ui') === '1') cfg.ui = true;
  if (q.get('ui') === '0') cfg.ui = false;
  return cfg;
}

function setupShot(cfg: ShotConfig): void {
  shotMode = true;
  app.classList.add('is-shot');
  if (cfg.hud) app.classList.add('with-hud');
  if (cfg.ui) app.classList.add('with-ui');
  ui.boot.classList.add('is-done');
  ui.btnSound.style.display = cfg.hud || cfg.ui ? '' : 'none';
  ui.btnPause.hidden = true;
  fx.clear();
  fx.resetRng();
  fx.zOffset = 0;
  input.enabled = false;
  const b = breakById(cfg.spotId) ?? BREAKS[0];

  if (cfg.name === 'title' || cfg.name === 'hero') {
    state = 'title';
    app.dataset.state = 'title';
    explore.reset(false);
    explore.x = 165;
    explore.z = 182;
    explore.heading = HOME.heading;
    explore.speed = 9;
    explore.steer = 0.1;
    titleT = 0;
    const t0 = clock;
    for (let i = 0; i < 60 * 4.5; i++) {
      stepTitle(1 / 60, t0 + i / 60);
    }
    clock = t0 + 4.5;
    curLook = regionLook(explore.x, explore.z);
    for (let i = 0; i < 120; i++) camera.update(1 / 60, ride, 'title', clock - 2 + i / 60, aspect, false, false, 0, camFree());
    camera.update(1 / 60, ride, 'title', clock, aspect, false, true, 0, camFree());
    renderWorld(0);
    return;
  }

  if (cfg.name === 'explore' || cfg.name === 'spot') {
    state = 'explore';
    pausedFrom = 'explore';
    app.dataset.state = 'explore';
    explore.reset();
    if (cfg.name === 'spot') {
      explore.x = b.x - 82;
      explore.z = b.z + 134;
      explore.heading = Math.atan2(b.z + 18 - explore.z, b.x + 34 - explore.x);
      explore.speed = 11;
      explore.steer = -0.2;
    }
    const steps = Math.round((cfg.name === 'spot' ? 1.2 : 2.0) * 120);
    for (let i = 0; i < steps; i++) {
      explore.update(1 / 120, { carve: cfg.name === 'spot' ? -0.12 : 0.1, pace: 1, jump: false }, clock + i / 120);
    }
    explore.y = swellAt(explore.x, explore.z, clock).y;
    const fxD = Math.cos(explore.heading);
    const fzD = Math.sin(explore.heading);
    for (let i = 0; i < 36; i++) {
      const k = 1 - i / 36;
      fx.emitWake(explore.x - fxD * explore.speed * k * 0.9, explore.y, explore.z - fzD * explore.speed * k * 0.9, fxD, fzD, Math.abs(explore.speed), 1 / 36, explore.boostK);
      fx.update(1 / 36);
    }
    curLook = regionLook(explore.x, explore.z);
    camera.update(1 / 60, ride, 'explore', clock, aspect, false, false, 0, camFree());
    for (let i = 0; i < 100; i++) camera.update(1 / 60, ride, 'explore', clock + i / 60, aspect, false, false, 0, camFree());
    camera.update(1 / 60, ride, 'explore', clock + 2, aspect, false, true, 0, camFree());
    updateHud();
    renderWorld(0);
    return;
  }

  // Wave-riding shots.
  state = 'riding';
  pausedFrom = 'riding';
  app.dataset.state = 'riding';
  activeSpot = spots.find((s) => s.def.id === b.id) ?? spots[0];
  applyWaveShape(b);
  ride.startWave(b.x, b.section);
  waveYaw = 0;
  ride.d = cfg.targetD;
  ride.p = cfg.targetP;
  ride.vx = peelSpeed(0) + 1.0;
  ride.vp = 0;
  ride.startX = ride.xb + ride.d;
  clock = 4.2 + cfg.t;
  const steps = Math.round(cfg.t * 120);
  for (let i = 0; i < steps; i++) {
    const inp = ride.autoInput(cfg.targetD, cfg.targetP);
    if (cfg.wipe) {
      inp.pace = -1.0;
      inp.carve = clamp((cfg.targetP - ride.p) * 3, -1, 1);
    }
    ride.events.length = 0;
    ride.update(1 / 120, inp);
    if (cfg.wipe && ride.mode === 'wipe') ride.wipeTimer = Math.max(ride.wipeTimer, 0.85);
    ride.events.length = 0;
    emitContinuous(1 / 120, inp.carve);
    fx.update(1 / 120);
    if (!cfg.wipe && (ride.mode === 'wipe' || ride.finished)) break;
  }
  const shotFree = waveFree();
  curLook = regionLook(shotFree.x, shotFree.z);
  updateHud();
  for (let i = 0; i < 90; i++) {
    camera.update(1 / 60, ride, 'explore', clock - (90 - i) / 60, aspect, false, false, b.z, shotFree);
  }
  camera.update(1 / 60, ride, 'explore', clock, aspect, false, true, b.z, shotFree);
  renderWorld(0);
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
}

// ---------------------------------------------------------------- loop
function maybeResize(): void {
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (!w || !h) return;
  const narrow = w < 720;
  if ((narrow && !isCoarse) || (!narrow && isCoarse && !coarseDevice)) {
    if (!shotMode) {
      isCoarse = narrow || coarseDevice;
      app.dataset.touch = isCoarse ? '1' : '0';
      pendingResize = true;
    }
  }
  const dpr = window.devicePixelRatio || 1;
  if (!pendingResize && w === lastCssW && h === lastCssH && dpr === lastDpr) return;
  lastCssW = w;
  lastCssH = h;
  lastDpr = dpr;
  pendingResize = false;
  renderer.resize(w, h, dpr);
  renderer.post.resize(renderer.width, renderer.height);
  aspect = renderer.width / Math.max(1, renderer.height);
}

function tickRideFrame(dt: number, inp: RideInput): void {
  const pp = facePoint(ride.xb, ride.d, ride.p);
  const wz = activeSpot ? activeSpot.def.z : 0;
  // The look keeps blending from the open-sea palette to the break's light.
  curLook = lerpLook(curLook, regionLook(pp[0], wz + pp[2]), 1 - Math.exp(-0.8 * dt));
  camera.update(dt, ride, 'explore', clock, aspect, reducedMotion, false, wz, waveFree());
  if (audio) audio.update(dt, ride, state === 'riding' ? inp.carve : 0);
  updateHud();
  renderWorld(0);
}

function frame(now: number): void {
  raf = requestAnimationFrame(frame);
  const dt = Math.min(0.1, Math.max(0.001, (now - lastTime) / 1000));
  lastTime = now;
  clock += dt;
  flash = Math.max(0, flash - dt * 2.4);

  if (shotMode) {
    // Fixed framing for dev screenshots: keep the canvas and camera as set up.
    renderWorld(0);
    return;
  }
  maybeResize();

  // Dynamic resolution scaling to hold frame rate on slower GPUs.
  if (state !== 'title' && state !== 'paused') {
    perfAccum += Math.min(dt, 0.25);
    perfFrames++;
    if (perfAccum >= 1.5 && perfFrames >= 6) {
      const fps = perfFrames / perfAccum;
      const cur = renderer.dynamicScale;
      let next = cur;
      if (fps < 28) next = Math.max(0.62, cur - 0.1);
      else if (fps > 54) next = Math.min(1, cur + 0.06);
      if (Math.abs(next - cur) > 0.001) {
        renderer.dynamicScale = next;
        pendingResize = true;
      }
      perfAccum = 0;
      perfFrames = 0;
    }
  }

  if (state === 'title') {
    accumulator += dt;
    let guard = 0;
    while (accumulator >= STEP && guard++ < 6) {
      stepTitle(STEP, clock);
      accumulator -= STEP;
    }
    if (accumulator > STEP * 6) accumulator = 0;
    curLook = lerpLook(curLook, regionLook(explore.x, explore.z), 1 - Math.exp(-0.9 * dt));
    camera.update(dt, ride, 'title', clock, aspect, reducedMotion, false, 0, camFree());
    ride.vx = 8 + Math.abs(explore.speed) * 0.5;
    if (audio) audio.update(dt, ride, 0);
    renderWorld(0);
    return;
  }

  if (state === 'paused') {
    renderWorld(0);
    return;
  }

  if (state === 'explore') {
    const inp = input.sample(dt, clock);
    if (input.consumePause()) {
      pauseGame();
      renderWorld(0);
      return;
    }
    if (inp.jump) {
      if (explore.triggerBoost()) {
        camera.addTrauma(0.16);
        if (audio) audio.event({ type: 'jump' });
      }
    }
    accumulator += dt;
    let guard = 0;
    while (accumulator >= STEP && guard++ < 8) {
      stepExplore(STEP, inp);
      accumulator -= STEP;
      if (state !== 'explore') break;
    }
    if (accumulator > STEP * 8) accumulator = 0;
    stepGhost(dt);
    curLook = lerpLook(curLook, regionLook(explore.x, explore.z), 1 - Math.exp(-0.8 * dt));
    if (state === 'explore') {
      camera.update(dt, ride, 'explore', clock, aspect, reducedMotion, false, 0, camFree());
      ride.vx = 8 + Math.abs(explore.speed) * 0.5;
      if (audio) audio.update(dt, ride, clamp(explore.steer * 0.28, -0.3, 0.3));
      updateHud();
      renderWorld(0);
      return;
    }
    // A set picked the rider up inside the step loop: switch straight to the wave camera.
    tickRideFrame(dt, input.sample(dt, clock));
    return;
  }

  // Riding or wiping.
  const inp: RideInput = state === 'riding' ? input.sample(dt, clock) : { carve: 0, pace: 0, jump: false };
  if (state === 'riding' && input.consumePause()) {
    pauseGame();
    renderWorld(0);
    return;
  }
  accumulator += dt * (state === 'wiping' ? 0.5 : 1.0);
  let guard = 0;
  while (accumulator >= STEP && guard++ < 8) {
    stepRide(STEP, inp);
    accumulator -= STEP;
    if ((state === 'riding' || state === 'wiping') && ride.finished) break;
  }
  if (accumulator > STEP * 8) accumulator = 0;
  if ((state === 'riding' || state === 'wiping') && ride.finished) {
    endSpotWave(state === 'riding');
    accumulator = 0;
    camera.update(dt, ride, 'explore', clock, aspect, reducedMotion, false, 0, camFree());
    if (audio) audio.update(dt, ride, 0);
    updateHud();
    renderWorld(0);
    return;
  }
  tickRideFrame(dt, inp);
}

// ------------------------------------------------------------ init & events
function bindUI(): void {
  ui.btnStart.addEventListener('click', () => startGame());
  ui.btnHowto.addEventListener('click', () => {
    setOverlay(ui.howto, true, (ui.howto.querySelector('.btn-primary') as HTMLElement | null) ?? undefined);
  });
  ui.howto.querySelectorAll<HTMLElement>('[data-close="howto"]').forEach((el) => {
    el.addEventListener('click', () => {
      setOverlay(ui.howto, false);
      if (state === 'title') ui.btnStart.focus({ preventScroll: true });
    });
  });
  ui.btnSound.addEventListener('click', () => {
    muted = !muted;
    populateAudioUI();
    saveProgress();
    if (audio) {
      audio.setMuted(muted);
      if (!muted) void audio.unlock().catch(() => undefined);
    }
  });
  ui.btnPause.addEventListener('click', () => pauseGame());
  ui.btnResume.addEventListener('click', () => resumeGame());
  ui.btnQuit.addEventListener('click', () => goTitle());
  ui.pause.addEventListener('click', (e) => {
    if (e.target === ui.pause) resumeGame();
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
        if (state === 'title') ui.btnStart.focus({ preventScroll: true });
      }
      return;
    }
    if (state === 'title') {
      if ((e.code === 'Enter' || e.code === 'Space') && !onControl) {
        e.preventDefault();
        startGame();
      }
      if (e.code === 'KeyH' && !onControl) {
        e.preventDefault();
        setOverlay(ui.howto, true, (ui.howto.querySelector('.btn-primary') as HTMLElement | null) ?? undefined);
      }
    } else if (state === 'explore' || state === 'riding' || state === 'wiping') {
      if (e.code === 'KeyP' || e.code === 'Escape') {
        e.preventDefault();
        pauseGame();
      }
    } else if (state === 'paused') {
      const confirm = e.code === 'Enter' && !onControl;
      if (e.code === 'KeyP' || e.code === 'Escape' || confirm) {
        e.preventDefault();
        resumeGame();
      }
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && !shotMode && (state === 'explore' || state === 'riding' || state === 'wiping')) pauseGame();
  });
  window.addEventListener('resize', () => {
    pendingResize = true;
  });
  window.addEventListener('orientationchange', () => {
    pendingResize = true;
  });
  canvas.addEventListener('pointerdown', () => {
    if (state !== 'title' && state !== 'paused') canvas.focus({ preventScroll: true });
  });
}

async function init(): Promise<void> {
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  coarseDevice = window.matchMedia('(pointer: coarse)').matches || (navigator.maxTouchPoints ?? 0) > 0;
  isCoarse = coarseDevice || window.innerWidth < 720;
  app.dataset.touch = isCoarse ? '1' : '0';
  loadSave();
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

  spots = BREAKS.map((def) => ({ def, armed: true, restUntil: 0 }));
  ride = new Ride();
  ride.reset(true);
  explore = new ExploreState();
  camera = new CameraRig();
  fx = new SprayFX(renderer.gl);
  input = new Input({ stickZone: ui.stickZone, stickKnob: ui.stickKnob, airBtn: ui.btnAir });
  audio = new AudioEngine();
  createCompassPips();
  bindUI();
  ui.bootFill.style.width = '38%';

  renderer.resize(window.innerWidth, window.innerHeight, window.devicePixelRatio || 1);
  renderer.post.resize(renderer.width, renderer.height);
  ui.bootFill.style.width = '66%';
  ui.bootNote.textContent = 'Charting the islands';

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
    /* fall back to system fonts if a font fails */
  }
  ui.bootFill.style.width = '100%';
  ui.bootNote.textContent = 'Paddling out';

  (window as unknown as { __tidefall?: unknown }).__tidefall = {
    explore,
    ride,
    camera,
    renderer,
    fx,
    input,
    audio,
    spots,
    spot: (id: string) => spots.find((s) => s.def.id === id),
    startGame,
    goTitle,
    pauseGame,
    resumeGame,
    catchWave: (id: string, atX?: number) => {
      const rt = spots.find((s) => s.def.id === id);
      if (rt) catchWave(rt, atX ?? rt.def.x + 24);
    },
    endSpotWave,
    get ghost() {
      return ghost;
    },
    boost: () => explore.triggerBoost(),
    setMuted: (m: boolean) => {
      muted = m;
      populateAudioUI();
      if (audio) {
        audio.setMuted(m);
        if (!m) void audio.unlock().catch(() => undefined);
      }
    },
    get state() {
      return state;
    },
    get pausedFrom() {
      return pausedFrom;
    },
    get session() {
      return session;
    },
    get activeSpot() {
      return activeSpot;
    },
    get found() {
      return [...found];
    },
    get clock() {
      return clock;
    },
  };

  if (cfg) {
    maybeResize();
    setupShot(cfg);
    const nb0 = nearestBreak(explore.x, explore.z);
    const st0 = spots.find((sp) => sp.def.id === nb0.id);
    renderer.render(ride, camera, fx, clock, {
      flash: 0,
      exposure: 0.98,
      reducedMotion: true,
      look: curLook,
      rideWave: state === 'riding',
      waveZ: activeSpot ? activeSpot.def.z : 0,
      ambient: state === 'riding' || !st0 || !st0.armed ? null : { xb: nb0.x, time: clock, z: nb0.z, crestH: nb0.height },
      free: state === 'riding' ? null : drawFree(),
    });
    requestAnimationFrame(() => {
      renderWorld(0);
      (window as unknown as { __ready?: boolean }).__ready = true;
      raf = requestAnimationFrame(frame);
    });
    return;
  }

  maybeResize();
  goTitle();
  renderWorld(0);
  lastTime = performance.now();
  raf = requestAnimationFrame(frame);
  window.setTimeout(() => {
    ui.boot.classList.add('is-done');
  }, 180);
  window.setTimeout(() => {
    (window as unknown as { __ready?: boolean }).__ready = true;
  }, 320);
}

void init();
