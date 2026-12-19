import * as THREE from 'three';
import { createTextureLibrary } from './core/textures.js';
import { AudioEngine } from './core/audio.js';
import { PostFX } from './core/postfx.js';
import { World } from './world/world.js';
import { ItemManager } from './world/items.js';
import { Hound } from './entities/hound.js';
import { ShadeManager } from './entities/shades.js';
import { Cinematics } from './cinematics.js';
import { createLevel, LEVELS, getLevelEntry } from './levels/registry.js';
import { CELL, DIR_VEC } from './levels/level0.js';
import { clamp, damp, dampAngle, formatSeed, parseSeed, smoothstep } from './core/utils.js';

const SAVE_KEY = 'qynl_backrooms_save_v1';
const SETTINGS_KEY = 'qynl_backrooms_settings_v1';
const $ = (id) => document.getElementById(id);
const lerp = (a, b, t) => a + (b - a) * t;

// Player camera height: lowered so corridors read human-scale, not giant-scale.
const EYE_HEIGHT = 1.46;
const CROUCH_EYE_HEIGHT = 0.96;
// Level 1 zones where dullers hunt during a Flickering blackout.
// Base Alpha and the five small rooms stay safe.
const L1_HUNT_ZONES = new Set(['hall', 'corridor', 'exit2']);

const ZONE_LABELS = {
  spawn: 'THE LOBBY',
  normal: 'THE LOBBY',
  arch: 'ARCH PASSAGE',
  blackout: 'BLACKOUT',
  red: 'RED ROOM',
  manila: 'MANILA ROOM · SAFE',
  exit: 'THE BREACH',
  wet: 'FLOODED ROOM',
  storage: 'CRATE STORE',
  dark: 'DEAD-LIGHT ROOM',
};

const ZONE_TOASTS = {
  arch: 'ARCH PASSAGE — PALE, QUIET, WRONG.',
  blackout: 'BLACKOUT — THE LIGHTS ARE DEAD HERE. USE [F].',
  red: 'RED ROOM — DO NOT STAY LONG.',
  manila: 'THE MANILA ROOM — NOTHING FOLLOWS YOU IN HERE.',
  exit: 'THE BREACH — THE WALL THAT FLICKERS. HOLD [E].',
  wet: 'FLOODED ROOM — THE CEILING IS COMING DOWN. WATCH THE WATER.',
  storage: 'CRATE STORE — BOXES WITH NO LABELS. LISTEN BEFORE YOU SWITCH ON A LIGHT.',
  dark: 'DEAD-LIGHT ROOM — NO LAMPS. USE YOUR CAMCORDER LIGHT [F].',
};

// Level 1 — Habitable Zone: zone labels and the toasts shown on first entry.
const ZONE_LABELS_1 = {
  hall: 'THE HALLS',
  corridor: 'THE CORRIDORS',
  office: 'OFFICE',
  rubber: 'RUBBER ROOM',
  brick: 'BRICK ROOM',
  infirmary: 'INFIRMARY',
  art: 'PAINTING ROOM',
  base: 'M.E.G. BASE ALPHA · SAFE',
  exit2: 'SERVICE PASSAGE · LEVEL 2',
};

const ZONE_TOASTS_1 = {
  corridor: 'THE CORRIDORS — FOLLOW THE SIGNAL SOUTH TO LEVEL 2. IN A BLACKOUT, REACH A SMALL ROOM OR BASE ALPHA.',
  exit2: 'SERVICE PASSAGE — THE PIPES AND DIALS THICKEN. LEVEL 2 IS AHEAD.',
  office: 'OFFICE — COLD LIGHT, AN OLD COMPUTER, AND A NOTE ON THE DESK.',
  infirmary: 'INFIRMARY — CLEAN SHEETS AND A QUIET BED. REST A MOMENT.',
  rubber: 'RUBBER ROOM — ONE CHAIR. NOTHING ELSE.',
  brick: 'BRICK ROOM — OLD BRICKS, A FUSE BOX, AND A DRAIN.',
  art: 'PAINTING ROOM — SOMEBODY HUNG THESE FOR A REASON.',
};

// Level 2 — Abandoned Utility Halls: zone labels and first-entry toasts.
const ZONE_LABELS_2 = {
  arrival: 'THE ARRIVAL',
  tunnel: 'UTILITY TUNNEL',
  junction: 'TUNNEL JUNCTION',
  brick: 'BRICK PASSAGE',
  hot: 'STEAM TUNNEL',
  pump: 'PUMP ROOM',
  cool: 'VENT PASSAGE',
  brownout: 'BROWNOUT TUNNEL',
  storage: 'STORAGE BAY',
  control: 'CONTROL ROOM',
  camp: 'AIDING STRAGGLERS CAMP · SAFE',
  tram: 'B.N.T.G. TRAM TERMINUS',
  exit3: 'LEVEL 3 EXIT',
};

const ZONE_TOASTS_2 = {
  tunnel: 'UTILITY TUNNEL — PIPES OVERHEAD. SPARSE LIGHTS. FOLLOW THE STENCILS.',
  junction: 'TUNNEL JUNCTION — STEAM LEAKS BURST ON A TIMER. LISTEN FOR THE HISS.',
  brick: 'BRICK PASSAGE — MUDDY BRICK AND OLD DOORS. MOST ARE LOCKED.',
  hot: 'STEAM TUNNEL — IT IS HOT IN HERE. DO NOT STAND IN THE WHITE CLOUD.',
  pump: 'PUMP ROOM — FOUR PUMPS, NO FLOW. MIND THE FLOOR VENT.',
  cool: 'VENT PASSAGE — COOL, CLEAN AIR. YOUR NERVE SETTLES HERE.',
  brownout: 'BROWNOUT TUNNEL — ONLY THE VIOLET LAMPS STILL RUN. YOUR LIGHT [F] HELPS.',
  storage: 'STORAGE BAY — CRATES, TROLLEYS, OIL DRUMS. SEARCH WHAT YOU NEED.',
  control: 'CONTROL ROOM — THE COMPUTERS STILL BOOT. THE SCREEN SHOWS THE TRAM LINE.',
  tram: 'B.N.T.G. TRAM TERMINUS — FOLLOW THE RAILS EAST TO THE RED FIRE EXIT.',
  exit3: 'FIRE EXIT — THE RED DOOR OPENS ON LEVEL 3, THE ELECTRICAL STATION.',
};

const STEAM_WARN = 0.85; // seconds of hiss before each steam burst

function freshSteam() {
  return { warnLeft: 0, warnJet: null, burstLeft: 0, burstJet: null, burstDist: 99, safe: true, hitCd: 0, hitAge: 99, lastHit: '' };
}

const SIGHT_RANGE_KEY = 'qynl_backrooms_fields_v1';

function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

function freshRun(seed) {
  return {
    seed: seed >>> 0,
    notesRead: new Set(),
    bottlesTaken: new Set(),
    bottles: 1,
    maxBottles: 3,
    composure: 100,
    checkpoint: null,
    deaths: 0,
    time: 0,
    exitEntered: false,
    visitedZones: new Set(['spawn']),
    finished: false,
    warned50: false,
    warned25: false,
    sightingSeen: false,
    level: 'level0',
    cratesOpened: 0,
    flickers: 0,
  };
}

function loadSettings() {
  const dpr = window.devicePixelRatio || 1;
  const defaults = {
    sensitivity: 1.0,
    volume: 0.85,
    quality: (navigator.hardwareConcurrency || 8) <= 4 || dpr > 2.2 ? 'low' : 'high',
  };
  try {
    const raw = JSON.parse(localStorage.getItem(SETTINGS_KEY) || 'null');
    if (raw && typeof raw === 'object') {
      return {
        sensitivity: clamp(Number(raw.sensitivity) || 1, 0.4, 2),
        volume: clamp(Number.isFinite(raw.volume) ? raw.volume : 0.85, 0, 1),
        quality: raw.quality === 'low' ? 'low' : 'high',
      };
    }
  } catch { /* private mode or corrupt value */ }
  return defaults;
}

function readSave() {
  try {
    const raw = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
    if (!raw || raw.v !== 1 || typeof raw.seed !== 'number' || !raw.checkpoint) return null;
    if (typeof raw.checkpoint.x !== 'number' || typeof raw.checkpoint.z !== 'number') return null;
    return raw;
  } catch {
    return null;
  }
}

export class Game {
  constructor() {
    this.canvas = $('gl');
    this.settings = loadSettings();
    this.audio = new AudioEngine();
    this.textures = null;
    this.postfx = null;
    this.renderer = null;
    this.camera = null;
    this.scene = null;
    this.world = null;
    this.items = null;
    this.hound = null;
    this.shades = null;
    this.layout = null;
    this.spot = null;
    this.cine = null;
    this.levelId = 'level0';

    this.state = 'boot';
    this.busy = false;
    this.time = 0;
    this.last = 0;
    this.run = null;
    this.logReturn = 'playing';
    this.openNoteData = null;

    // Player state.
    this.player = { x: 0, z: 0 };
    this.yaw = 0;
    this.pitch = 0;
    this.vel = { x: 0, z: 0 };
    this.keys = new Set();
    this.crouch = false;
    this.crouchBlend = 0;
    this.ears = false;
    this.sprinting = false;
    this.stamina = 100;
    this.exhausted = false;
    this.staminaDelay = 0;
    this.eyeH = EYE_HEIGHT;
    this.bobPhase = 0;
    this.moveK = 0;
    this.footAccum = 0;
    this.wasMoving = false;
    this.lightOn = false;
    this.shake = 0;
    this.flash = 0;
    this.flashColor = [1, 0.96, 0.86];
    this.fadeValue = 0;
    this.fadeColor = [0, 0, 0];

    // Systems.
    this.spike = { phase: 'idle', timer: 0, cooldown: 32 + Math.random() * 10, target: 0 };
    this.buzzLevel = 0;
    this.breach = { hold: 0, near: false };
    this.houndTriggered = false;
    this.houndCooldown = 0;
    this.lastHoundState = 'dormant';
    this.simZone = 'normal';
    this.postDanger = 0;
    this.eyelockGlow = 0;
    this.zoneDamp = { red: 0, blackout: 0, manila: 0 };
    this.dying = null;
    this.endingOut = null;
    this.saveTick = 0;
    this.targetItem = null;
    this.lastPromptSig = '';
    this.gazeTaught = false;

    // Level 1 systems: Flickering blackout cycle, supply crates, enter flicker.
    this.flicker = { phase: 'idle', timer: 0, cooldown: 30, dark: 0, count: 0, maxShades: 3, cue1: false, drip: 0 };
    this.flickerDark = 0;
    this.crateTimer = 3;
    this._enterFx = 0;
    this._spikeWarn = '';
    this._drawCue = { light: false, run: false, cd: 0 };

    // Input / pointer lock.
    this.ptrLocked = false;
    this.dragging = false;
    this.canPointerLock = typeof this.canvas.requestPointerLock === 'function';
    this.lockFailed = false;
    this.lockPending = false;
    this._mouseAvg = 10;
    this._mouseSkipEvent = false;

    // Scratch vectors.
    this._fwd = new THREE.Vector3(0, 0, -1);
    this._tmpV = new THREE.Vector3();
    this._fh = { x: 0, z: 0 };

    this._el = this._bindUi();
    this._bindEvents();

    this._frame = this._frame.bind(this);
  }

  _bindUi() {
    const ids = [
      'gl', 'boot', 'boot-fill', 'boot-step', 'title', 'btn-continue', 'continue-meta', 'seed-input',
      'btn-dice', 'btn-start', 'sel-quality', 'rng-sens', 'out-sens', 'pause', 'btn-resume',
      'btn-pause-log', 'btn-pause-restart', 'btn-pause-title', 'pause-stats', 'pause-sens',
      'pause-sens-out', 'pause-vol', 'pause-vol-out', 'pause-quality', 'fieldlog', 'btn-log-close',
      'log-grid', 'log-progress', 'log-seed', 'note', 'note-paper', 'note-tag', 'note-title',
      'note-body', 'note-sign', 'note-progress', 'death', 'death-kicker', 'death-title', 'death-text',
      'death-stats', 'btn-respawn', 'btn-death-title', 'ending', 'ending-stats', 'ending-registry',
      'btn-ending-new', 'btn-ending-title', 'hud', 'hud-seed', 'hud-signal', 'signal-bars', 'signal-text',
      'rec-time', 'crosshair', 'hud-gaze', 'gaze-label', 'gaze-fill', 'gaze-sub', 'hud-spike',
      'spike-warn', 'spike-fill', 'spike-sub', 'hud-prompt', 'prompt-key', 'prompt-text',
      'hud-breach', 'breach-fill', 'breach-label', 'hud-ears', 'toasts', 'sanity-val',
      'sanity-fill', 'stamina-val', 'stamina-fill', 'chip-water', 'chip-notes', 'chip-zone',
      'chip-light', 'hud-keys', 'lockhint', 'lockhint-text', 'hud-vitals', 'pause-credit',
      'hud-level', 'log-title', 'log-foot', 'pause-title', 'pause-quote',
      'ending-kicker', 'ending-title', 'ending-name', 'ending-status', 'ending-text', 'ending-credit',
    ];
    const el = {};
    for (const id of ids) el[id] = $(id);
    el.signalBars = el['signal-bars'] ? [...el['signal-bars'].children] : [];
    return el;
  }

  // ---------------------------------------------------------------------------
  // Boot & session lifecycle
  // ---------------------------------------------------------------------------

  async init() {
    try {
      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        antialias: false,
        alpha: false,
        stencil: false,
        powerPreference: 'high-performance',
      });
    } catch (err) {
      this._bootFail('WebGL could not start in this browser. Try a desktop browser with hardware acceleration on.');
      return;
    }
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.0;
    this.renderer.setClearColor(0x050403, 1);

    this.camera = new THREE.PerspectiveCamera(72, window.innerWidth / window.innerHeight, 0.045, 120);
    this.camera.rotation.order = 'YXZ';
    this.scene = new THREE.Scene();
    this.camera.position.set(2, EYE_HEIGHT, 2.35);
    this.scene.add(this.camera);

    // Camcorder light rig, attached to the camera for every session.
    this.spot = new THREE.SpotLight(0xffeccb, 0, 19, 0.5, 0.68, 1.45);
    this.spot.position.set(0.16, -0.12, 0.05);
    this.spot.target.position.set(0, -0.04, -1.0);
    this.camera.add(this.spot);
    this.camera.add(this.spot.target);

    this.applyResolution();
    window.addEventListener('resize', () => this.onResize());

    this.setBoot(0.02, 'Waking up on the carpet…');
    const tick = () => new Promise((r) => setTimeout(r, 0));

    // 1. Procedural textures.
    let texStep = 0;
    this.textures = await createTextureLibrary(this._aniso(), (label) => {
      texStep++;
      this.setBoot(0.04 + Math.min(texStep, 9) * 0.05, label);
    });
    await tick();

    // 2. Procedural audio buffers (context stays suspended until the first click).
    let audStep = 0;
    await this.audio.prepare((label) => {
      audStep++;
      this.setBoot(0.5 + Math.min(audStep, 8) * 0.022, label);
    });
    await tick();

    // 3. Initial seed: URL ?seed= wins, else a fresh random seed, else the saved run's seed.
    const params = new URLSearchParams(window.location.search);
    const urlSeed = params.get('seed');
    const saved = readSave();
    let initialSeed;
    if (urlSeed) initialSeed = parseSeed(urlSeed);
    else if (saved) initialSeed = saved.seed >>> 0;
    else initialSeed = parseSeed('');
    this._el['seed-input'].value = formatSeed(initialSeed);
    this._syncSettingsUi();

    // 4. Build the title-scene world for that seed.
    await this.buildSession(initialSeed, 'level0', (frac, label) => this.setBoot(0.72 + frac * 0.28, label));
    this.postfx = new PostFX(this.renderer, this.scene, this.camera, { quality: this.settings.quality });
    this.cine = new Cinematics(this);
    this.applyResolution();

    // 5. Title.
    this.hideBoot();
    this._el.title.classList.remove('hidden');
    this.state = 'title';
    this.resetTitleCamera();
    this.updateContinueButton();
    if (this.audio.volume !== this.settings.volume) this.audio.setVolume(this.settings.volume);
    this.last = performance.now();
    requestAnimationFrame(this._frame);
  }

  _bootFail(msg) {
    const step = this._el ? this._el['boot-step'] : $('boot-step');
    if (step) step.textContent = msg;
  }

  _aniso() {
    try {
      return Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
    } catch {
      return 4;
    }
  }

  computePixelRatio() {
    const dpr = window.devicePixelRatio || 1;
    return this.settings.quality === 'low' ? Math.min(dpr, 1) : Math.min(dpr, 1.5);
  }

  applyResolution() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const pr = this.computePixelRatio();
    if (this.renderer) {
      this.renderer.setPixelRatio(pr);
      this.renderer.setSize(w, h, false);
    }
    if (this.camera) {
      this.camera.aspect = w / Math.max(1, h);
      this.camera.updateProjectionMatrix();
    }
    if (this.postfx) this.postfx.setSize(w, h, pr);
    if (this.cine) this.cine.resize(w, h);
  }

  onResize() {
    this.applyResolution();
  }

  async buildSession(seed, levelId = 'level0', onProgress = () => {}) {
    const entry = getLevelEntry(levelId);
    if (!entry || !entry.available) throw new Error(`Level registry has no playable ${levelId} entry.`);
    const layout = createLevel(levelId, seed);
    if (!layout) throw new Error(`Could not create ${levelId} layout.`);
    const l1 = levelId === 'level1';
    const l2 = levelId === 'level2';

    this.disposeSession();
    const scene = new THREE.Scene();
    const quality = this.settings.quality;
    const world = new World(scene, layout, this.textures, {
      chunkRadius: quality === 'low' ? 2 : 3,
      quality,
    });
    const items = new ItemManager(scene, layout, this.textures);
    const hound = (l1 || l2) ? null : new Hound({
      scene, world, layout, textures: this.textures,
      onEvent: (type, data) => this.onHoundEvent(type, data),
    });
    const shades = l1 ? new ShadeManager({
      scene, world, layout,
      onEvent: (type, data) => this.onShadeEvent(type, data),
    }) : null;
    scene.add(this.camera);
    this.spot.intensity = 0;

    this.scene = scene;
    this.world = world;
    this.items = items;
    this.hound = hound;
    this.shades = shades;
    this.layout = layout;
    this.levelId = levelId;

    const sx = layout.spawn.x;
    const sz = layout.spawn.z;
    const msg = l1 ? 'Streaming chunks around the Halls…' : l2 ? 'Streaming chunks around the Utility Halls…' : 'Streaming chunks around the Lobby…';
    onProgress(0, msg);
    await world.preload(sx, sz, (p) => onProgress(p, msg));
    this.simZone = layout.initialZone || 'spawn';
    this.lastHoundState = 'dormant';
    this._syncLevelUi();
    if (this.postfx) {
      this.postfx.setScene(scene, this.camera);
      this.postfx.setQuality(quality);
    }
  }

  disposeSession() {
    if (this.hound) {
      try { this.hound.deactivate(); } catch { /* ignore */ }
    }
    if (this.shades) this.shades.reset();
    if (this.scene) {
      this.scene.remove(this.camera);
      this.scene.traverse((obj) => {
        if ((obj.isMesh || obj.isPoints) && obj.geometry) obj.geometry.dispose();
      });
    }
    this.scene = null;
    this.world = null;
    this.items = null;
    this.hound = null;
    this.shades = null;
    this.layout = null;
  }

  // Level-aware static texts: HUD title chip, field log heading, pause card.
  _syncLevelUi() {
    const el = this._el;
    const layout = this.layout;
    if (!el || !layout) return;
    const l1 = layout.id === 'level1';
    const l2 = layout.id === 'level2';
    const num = layout.number ?? (l1 ? 1 : l2 ? 2 : 0);
    if (el['hud-level']) el['hud-level'].textContent = `LEVEL ${num} — ${String(layout.name || '').toUpperCase()}`;
    if (el['log-title']) el['log-title'].textContent = `NOTES FROM LEVEL ${num}`;
    if (el['log-foot']) {
      el['log-foot'].textContent = l1
        ? 'Level 1 holds nine notes: the Halls, the Corridors, the small rooms and Base Alpha. They stay in your log after you wake. Reading them takes time you may not have.'
        : l2
          ? 'Level 2 holds ten notes: the arrival stub, the steam tunnels, the pump room, the tramway, the camp, the control room and the fire exit. They stay in your log after you wake. Steam does not wait for you to finish reading.'
          : 'The Lobby holds eight notes, spread across the route and its side rooms. They stay in your log after you wake at a mark. Reading them takes time you may not have.';
    }
    if (el['pause-title']) el['pause-title'].textContent = l1 ? 'THE LIGHTS FALTER' : l2 ? 'THE PIPES KEEP RUNNING' : 'THE HUM CONTINUES';
    if (el['pause-quote']) {
      el['pause-quote'].textContent = l1
        ? '\u201cThe strip lights die at random here. When they do, the dullers come out of the dark. Get to Base Alpha or a small room. Do not run.\u201d'
        : l2
          ? '\u201cSteam bursts on a timer. When a pipe starts to hiss, step back. The camp lamps stay lit, and the red door at the end opens on Level 3.\u201d'
          : '\u201cIf you are not careful, the Lobby will not let you go. There is nothing behind the walls. Do not listen to the hum.\u201d';
    }
  }

  // Notes recovered for the level currently loaded (notes carry over per level).
  _notesFound(layout = this.layout) {
    if (!layout || !this.run) return 0;
    let n = 0;
    for (const note of layout.notes || []) if (this.run.notesRead.has(note.id)) n++;
    return n;
  }

  // ---------------------------------------------------------------------------
  // Small UI helpers
  // ---------------------------------------------------------------------------

  setBoot(frac, label) {
    const el = this._el || {};
    const fill = el['boot-fill'] || $('boot-fill');
    const step = el['boot-step'] || $('boot-step');
    if (fill) fill.style.width = `${Math.round(clamp(frac, 0, 1) * 100)}%`;
    if (step && label) step.textContent = label;
  }

  showBoot(label) {
    const el = this._el;
    el.title.classList.add('hidden');
    el.pause.classList.add('hidden');
    el.fieldlog.classList.add('hidden');
    el.note.classList.add('hidden');
    el.death.classList.add('hidden');
    el.ending.classList.add('hidden');
    el.hud.classList.add('hidden');
    el.lockhint.classList.add('hidden');
    el.boot.classList.remove('hidden');
    this.setBoot(0.03, label || 'Working…');
  }

  hideBoot() {
    this._el.boot.classList.add('hidden');
  }

  toast(text, { kind = 'info', duration = 4200 } = {}) {
    const wrap = this._el.toasts;
    if (!wrap) return;
    const div = document.createElement('div');
    div.className = `toast toast-${kind}`;
    div.textContent = text;
    wrap.appendChild(div);
    while (wrap.children.length > 4) wrap.removeChild(wrap.firstChild);
    window.setTimeout(() => {
      if (div.parentNode === wrap) div.classList.add('out');
      window.setTimeout(() => { if (div.parentNode === wrap) wrap.removeChild(div); }, 420);
    }, duration);
  }

  _syncSettingsUi() {
    const el = this._el;
    if (el['sel-quality']) el['sel-quality'].value = this.settings.quality;
    if (el['rng-sens']) el['rng-sens'].value = String(this.settings.sensitivity);
    if (el['out-sens']) el['out-sens'].textContent = Number(this.settings.sensitivity).toFixed(2);
    if (el['pause-sens']) el['pause-sens'].value = String(this.settings.sensitivity);
    if (el['pause-sens-out']) el['pause-sens-out'].textContent = Number(this.settings.sensitivity).toFixed(2);
    if (el['pause-vol']) el['pause-vol'].value = String(this.settings.volume);
    if (el['pause-vol-out']) el['pause-vol-out'].textContent = `${Math.round(this.settings.volume * 100)}%`;
    if (el['pause-quality']) el['pause-quality'].value = this.settings.quality;
  }

  saveSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(this.settings)); } catch { /* ignore */ }
  }

  updateLockHint() {
    const el = this._el.lockhint;
    if (!el) return;
    const show = this.state === 'playing' && !this.ptrLocked;
    el.classList.toggle('hidden', !show);
    if (show) {
      let txt = 'CLICK TO GRAB THE MOUSE — ESC TO RELEASE';
      if (!this.canPointerLock) txt = 'DRAG TO LOOK AROUND — WASD TO MOVE — ESC TO PAUSE';
      else if (this.lockFailed) txt = 'CLICK TO GRAB THE MOUSE — OR DRAG TO LOOK';
      const label = this._el['lockhint-text'];
      if (label && label.textContent !== txt) label.textContent = txt;
    }
  }

  requestLock() {
    if (!this.canPointerLock || this.ptrLocked || this.lockPending) { this.updateLockHint(); return; }
    this.lockPending = true;
    // A silently ignored lock request must never block later retries forever.
    clearTimeout(this._lockTimer);
    this._lockTimer = setTimeout(() => {
      if (!this.ptrLocked) {
        this.lockPending = false;
        this.updateLockHint();
      }
    }, 1200);
    try {
      const p = this.canvas.requestPointerLock();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          clearTimeout(this._lockTimer);
          this.lockPending = false;
          this.lockFailed = true;
          this.ptrLocked = false;
          this.updateLockHint();
        });
      }
    } catch {
      clearTimeout(this._lockTimer);
      this.lockPending = false;
      this.lockFailed = true;
      this.updateLockHint();
    }
  }

  exitLock() {
    clearTimeout(this._lockTimer);
    this.lockPending = false;
    if (document.pointerLockElement === this.canvas) {
      try { document.exitPointerLock(); } catch { /* ignore */ }
    }
    this.ptrLocked = false;
  }

  // ---------------------------------------------------------------------------
  // Input wiring
  // ---------------------------------------------------------------------------

  _bindEvents() {
    const el = this._el;
    el['btn-start'].addEventListener('click', () => this.onStartClick());
    el['btn-continue'].addEventListener('click', () => this.onContinueClick());
    el['btn-dice'].addEventListener('click', () => {
      el['seed-input'].value = formatSeed(parseSeed(''));
      this.audio.start().catch(() => {});
      this.audio.uiClick();
    });
    el['seed-input'].addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); el['seed-input'].blur(); this.onStartClick(); }
      e.stopPropagation();
    });
    el['seed-input'].addEventListener('blur', () => {
      el['seed-input'].value = formatSeed(parseSeed(el['seed-input'].value));
    });
    el['sel-quality'].addEventListener('change', (e) => this.setQualitySetting(e.target.value));
    el['rng-sens'].addEventListener('input', (e) => this.setSensitivity(e.target.value));

    el['btn-resume'].addEventListener('click', () => this.resumeGame());
    el['btn-pause-log'].addEventListener('click', () => this.openLogFromPause());
    el['btn-pause-restart'].addEventListener('click', () => this.restartRun());
    el['btn-pause-title'].addEventListener('click', () => this.quitToTitle());
    el['pause-sens'].addEventListener('input', (e) => this.setSensitivity(e.target.value));
    el['pause-vol'].addEventListener('input', (e) => this.setVolume(e.target.value));
    el['pause-quality'].addEventListener('change', (e) => this.setQualitySetting(e.target.value));

    el['btn-log-close'].addEventListener('click', () => this.closeLog());
    el.note.addEventListener('click', () => this.closeNote());
    el['btn-respawn'].addEventListener('click', () => this.respawnFromDeath());
    el['btn-death-title'].addEventListener('click', () => this.quitToTitle());
    el['btn-ending-new'].addEventListener('click', () => this.newSeedFromEnding());
    el['btn-ending-title'].addEventListener('click', () => this.quitToTitle());

    // Keyboard.
    window.addEventListener('keydown', (e) => this.onKeyDown(e));
    window.addEventListener('keyup', (e) => { this.keys.delete(e.code); });
    window.addEventListener('blur', () => { this.keys.clear(); this.dragging = false; });
    // Any pointer gesture skips the cutscene (the overlay ignores pointers).
    window.addEventListener('pointerdown', () => {
      if (this.state === 'cutscene' && this.cine) {
        this.audio.start().catch(() => {});
        this.cine.skip();
      } else if (this.state === 'dying') {
        this.skipDying();
      }
    }, true);

    // Mouse look. Pointer lock can emit one huge synthetic delta when it
    // engages or after the OS recentres the cursor; that single delta is what
    // made the view snap on a turn. Drop the first event after lock, then
    // reject only true outliers compared with recent motion, so fast flicks
    // stay smooth.
    window.addEventListener('mousemove', (e) => {
      if (this.state !== 'playing' || !(this.ptrLocked || this.dragging)) return;
      const mx = e.movementX || 0;
      const my = e.movementY || 0;
      if (mx === 0 && my === 0) return;
      if (this.ptrLocked) {
        if (this._mouseSkipEvent) { this._mouseSkipEvent = false; return; }
        const amt = Math.max(Math.abs(mx), Math.abs(my));
        const limit = Math.max(150, this._mouseAvg * 11);
        this._mouseAvg = this._mouseAvg * 0.9 + Math.min(amt, 80) * 0.1;
        if (amt > limit) return;
      }
      const k = this.settings.sensitivity * 0.00165;
      this.yaw -= mx * k;
      this.pitch = clamp(this.pitch - my * k, -1.45, 1.45);
    });
    window.addEventListener('mouseup', () => { this.dragging = false; });
    this.canvas.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      this.audio.start().catch(() => {});
      if (this.state === 'cutscene') { if (this.cine) this.cine.skip(); return; }
      if (this.state === 'dying') { this.skipDying(); return; }
      if (this.state === 'endingOut') { this.skipEnding(); return; }
      if (this.state !== 'playing') return;
      if (!this.ptrLocked) {
        this.dragging = true;
        // Always retry inside the click gesture; a failed request never sticks.
        this.requestLock();
      }
    });
    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    // Pointer lock lifecycle.
    document.addEventListener('pointerlockchange', () => {
      const locked = document.pointerLockElement === this.canvas;
      this.ptrLocked = locked;
      clearTimeout(this._lockTimer);
      this.lockPending = false;
      if (locked) {
        this.lockFailed = false;
        this._mouseSkipEvent = true;
        this._mouseAvg = 10;
      } else if (this.state === 'playing') {
        this.dragging = false;
        this.keys.clear();
        this.pauseGame();
      }
      this.updateLockHint();
    });
    document.addEventListener('pointerlockerror', () => {
      clearTimeout(this._lockTimer);
      this.lockPending = false;
      this.lockFailed = true;
      this.ptrLocked = false;
      this.updateLockHint();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.keys.clear();
        if (this.state === 'playing') this.pauseGame();
        if (this.run && this.run.checkpoint) this.persistRun();
      }
    });
  }

  _isInteractiveTarget(e) {
    const t = e.target;
    if (!t || typeof t.closest !== 'function') return false;
    const el = t.closest('button, input, select, textarea, summary, a[href], [contenteditable="true"]');
    if (!el || el.disabled) return false;
    return el.getClientRects().length > 0;
  }

  _escHandledByControl(e) {
    const t = e.target;
    if (!t || typeof t.closest !== 'function' || t.getClientRects().length === 0) return false;
    return !!t.closest('select, textarea, [contenteditable="true"], input:not([type="range"]):not([type="checkbox"]):not([type="radio"])');
  }

  onKeyDown(e) {
    const st = this.state;
    const interactive = this._isInteractiveTarget(e);
    if (st === 'cutscene') {
      if (['Space', 'Enter', 'Escape'].includes(e.code) || [' ', 'Spacebar', 'Enter', 'Escape'].includes(e.key)) {
        e.preventDefault();
        if (this.cine) this.cine.skip();
      }
      return;
    }
    if (st === 'dying') {
      if (['Space', 'Enter', 'Escape'].includes(e.code) || [' ', 'Spacebar', 'Enter', 'Escape'].includes(e.key)) {
        e.preventDefault();
        this.skipDying();
      }
      return;
    }
    if (st === 'endingOut') {
      if (['Space', 'Enter', 'Escape'].includes(e.code) || [' ', 'Spacebar', 'Enter', 'Escape'].includes(e.key)) {
        e.preventDefault();
        this.skipEnding();
      }
      return;
    }
    if (e.code === 'Tab') {
      if (st === 'playing') { e.preventDefault(); this.openLog(); return; }
      if (st === 'log') { e.preventDefault(); this.closeLog(); return; }
    }
    if (st === 'playing') {
      if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyE', 'KeyR', 'ShiftLeft', 'ShiftRight'].includes(e.code)) {
        this.keys.add(e.code);
      }
      if (e.repeat) return;
      switch (e.code) {
        case 'KeyE': e.preventDefault(); this.tryInteract(); break;
        case 'KeyC': this.crouch = !this.crouch; break;
        case 'KeyF': this.toggleLight(); break;
        case 'KeyQ': this.drinkWater(); break;
        case 'Escape': e.preventDefault(); this.pauseGame(); break;
        default: break;
      }
      return;
    }
    if (st === 'note') {
      if (['KeyE', 'Escape', 'Space', 'Enter'].includes(e.code)) {
        if (!e.repeat) { e.preventDefault(); this.closeNote(); }
      }
      return;
    }
    if (st === 'log') {
      if (e.code === 'Escape') { e.preventDefault(); this.closeLog(); }
      return;
    }
    if (st === 'paused') {
      // Esc on a focused select/input closes that control; it must not unpause.
      if (e.code === 'Escape' && !this._escHandledByControl(e)) { e.preventDefault(); this.resumeGame(); }
      return;
    }
    if (st === 'title') {
      if (e.code === 'Enter' && !e.repeat && !interactive && document.activeElement !== this._el['seed-input']) {
        e.preventDefault();
        this.onStartClick();
      }
      return;
    }
    if (st === 'dead' && e.code === 'Enter' && !e.repeat && !interactive) { e.preventDefault(); this.respawnFromDeath(); }
    if (st === 'ending' && e.code === 'Enter' && !e.repeat && !interactive) { e.preventDefault(); this.newSeedFromEnding(); }
  }

  // ---------------------------------------------------------------------------
  // Title, settings, start & save flows
  // ---------------------------------------------------------------------------

  updateContinueButton() {
    const el = this._el;
    const saved = readSave();
    if (saved && saved.checkpoint) {
      el['btn-continue'].classList.remove('hidden');
      const notes = Array.isArray(saved.notesRead) ? saved.notesRead.length : 0;
      const lvlKey = saved.checkpoint.level || saved.level;
      const lvlTag = lvlKey === 'level1' ? 'LEVEL 1' : lvlKey === 'level2' ? 'LEVEL 2' : 'LEVEL 0';
      el['continue-meta'].textContent = `${lvlTag} · SEED ${formatSeed(saved.seed)} · ${notes} NOTES · ${formatTime(saved.time || 0)}`;
    } else {
      el['btn-continue'].classList.add('hidden');
    }
  }

  setQualitySetting(q) {
    this.settings.quality = q === 'low' ? 'low' : 'high';
    this.saveSettings();
    this._syncSettingsUi();
    if (this.postfx) this.postfx.setQuality(this.settings.quality);
    this.applyResolution();
    if (this.world) {
      const changed = this.world.setQuality(this.settings.quality);
      if (changed) {
        const playingRun = this.run && this.state !== 'title' && this.state !== 'boot';
        const focus = playingRun ? this.player : { x: this.camera.position.x, z: this.camera.position.z };
        this.world.pruneChunks(focus.x, focus.z);
        this.world.preload(focus.x, focus.z).catch(() => {});
      }
    }
  }

  setSensitivity(v) {
    this.settings.sensitivity = clamp(Number(v) || 1, 0.4, 2);
    this.saveSettings();
    this._syncSettingsUi();
  }

  setVolume(v) {
    this.settings.volume = clamp(Number(v), 0, 1);
    this.audio.setVolume(this.settings.volume);
    this.saveSettings();
    this._syncSettingsUi();
  }

  async reshape(seed, label, levelId = 'level0') {
    this.showBoot(label || 'Reshaping the Lobby…');
    this.state = 'boot';
    await this.buildSession(seed, levelId, (frac, step) => this.setBoot(0.05 + frac * 0.95, step));
  }

  async onStartClick() {
    if (this.busy || this.state !== 'title') return;
    this.audio.start().catch(() => {});
    this.audio.uiClick();
    const seed = parseSeed(this._el['seed-input'].value);
    this._el['seed-input'].value = formatSeed(seed);
    this.busy = true;
    try {
      if (!this.layout || this.layout.seed !== seed) {
        await this.reshape(seed, 'Reshaping the Lobby for this seed…');
      }
      this.hideBoot();
      this.startNewRun(seed);
    } catch (err) {
      console.error(err);
      this._bootFail('The Lobby failed to build. Reload the page and try again.');
    }
    this.busy = false;
  }

  async onContinueClick() {
    if (this.busy || this.state !== 'title') return;
    const saved = readSave();
    if (!saved) { this.updateContinueButton(); return; }
    this.audio.start().catch(() => {});
    this.audio.uiClick();
    this.busy = true;
    try {
      const savedLevel = (saved.checkpoint && saved.checkpoint.level) || saved.level || 'level0';
      const savedId = savedLevel === 'level1' ? 'level1' : savedLevel === 'level2' ? 'level2' : 'level0';
      if (!this.layout || this.layout.seed !== saved.seed || this.layout.id !== savedId) {
        this._el['seed-input'].value = formatSeed(saved.seed);
        await this.reshape(saved.seed, 'Resuming your descent…', savedId);
      }
      this.hideBoot();
      this.applySaveRun(saved);
    } catch (err) {
      console.error(err);
      this._bootFail('Could not resume the save. Reload and start a new descent.');
    }
    this.busy = false;
  }

  resetSystems() {
    this.keys.clear();
    this.vel.x = 0; this.vel.z = 0;
    this.crouch = false; this.crouchBlend = 0; this.ears = false; this.sprinting = false;
    this.stamina = 100; this.exhausted = false; this.staminaDelay = 0;
    this.eyeH = EYE_HEIGHT; this.bobPhase = 0; this.moveK = 0; this.footAccum = 0; this.wasMoving = false;
    this.lightOn = false;
    this.shake = 0; this.flash = 0; this.fadeValue = 0; this.flashColor = [1, 0.96, 0.86]; this.fadeColor = [0, 0, 0];
    this.spike = { phase: 'idle', timer: 0, cooldown: 32 + Math.random() * 10, target: 0 };
    this.buzzLevel = 0;
    this.breach = { hold: 0, near: false };
    this.houndTriggered = false; this.houndCooldown = 0; this.lastHoundState = 'dormant';
    this.flicker = { phase: 'idle', timer: 0, cooldown: 30 + Math.random() * 8, dark: 0, count: 0, maxShades: 3, cue1: false, drip: 0 };
    this.flickerDark = 0;
    this.crateTimer = 2.5;
    this.steam = freshSteam();
    this._enterFx = 0;
    this._enterFxColor = [0.86, 0.92, 0.87];
    this._spikeWarn = '';
    this._drawCue = { light: false, run: false, cd: 0 };
    if (this.shades) this.shades.reset();
    this.simZone = 'normal'; this.postDanger = 0; this.eyelockGlow = 0;
    this.zoneDamp = { red: 0, blackout: 0, manila: 0 };
    this.dying = null; this.endingOut = null; this.saveTick = 0;
    this.targetItem = null; this.lastPromptSig = '';
    this.dragging = false;
    this.gazeTaught = false;
    this._endingFlash = 0;
    if (this.spot) this.spot.intensity = 0;
    if (this.hound) { this.hound.deactivate(); }
  }

  startNewRun(seed, opts = {}) {
    this.run = freshRun(seed);
    this.run.level = this.layout ? this.layout.id || 'level0' : 'level0';
    this.resetSystems();
    this.items.resetState();
    this.items.syncCrates();
    this._syncLevelUi();
    this._el['note'].classList.add('hidden');
    this._el['toasts'].textContent = '';
    this.clearSave();

    const s = this.layout.spawn;
    this.player.x = s.x; this.player.z = s.z;
    this.yaw = s.yaw ?? 0; this.pitch = 0.015;
    this.syncCameraImmediate();

    this._el.title.classList.add('hidden');
    this._el.boot.classList.add('hidden');
    this._el.pause.classList.add('hidden');
    this._el.fieldlog.classList.add('hidden');
    this._el.death.classList.add('hidden');
    this._el.ending.classList.add('hidden');
    this._el['hud-seed'].textContent = `SEED ${formatSeed(seed)}`;

    // New descents open with the short "fall out of reality" cinematic. Debug
    // starts, restarts and respawns skip it. Click / Space / Esc skips it too.
    if (opts.intro !== false && this.cine) {
      this._el.hud.classList.add('hidden');
      this.state = 'cutscene';
      this.fadeValue = 0;
      this.flash = 0;
      this.shake = 0;
      this.last = performance.now();
      this.updateLockHint();
      this.cine.startIntro();
      return;
    }
    if (this.cine) this.cine.clear();
    this._el.hud.classList.remove('hidden');
    this.state = 'playing';
    this.fadeValue = 1;
    this.last = performance.now();
    this.requestLock();
    this.updateLockHint();
    this.toast(this.levelId === 'level1'
      ? 'LEVEL 1 — THE HABITABLE ZONE. FIND A GREEN EXIT SIGN.'
      : this.levelId === 'level2'
        ? 'LEVEL 2 — ABANDONED UTILITY HALLS. FIND THE RED FIRE EXIT.'
        : 'LEVEL 0 — THE LOBBY. FIND THE FLICKERING WALL.', { duration: 5200 });
    this.updateHud(0.016, true);
  }

  // Called by the intro cinematic when the fall has ended (or was skipped).
  enterFromIntro(skipped) {
    if (!this.run || !this.layout) return;
    const s = this.layout.spawn;
    this.player.x = s.x; this.player.z = s.z;
    this.yaw = s.yaw ?? 0;
    this.pitch = 0.015;
    this.vel.x = 0; this.vel.z = 0;
    this.syncCameraImmediate();
    this.world.refreshPool(this.player);
    this.camera.fov = 72;
    this.camera.updateProjectionMatrix();
    this._el.hud.classList.remove('hidden');
    this.state = 'playing';
    this.fadeColor = [0, 0, 0];
    this.fadeValue = skipped ? 1 : 0;
    this.flash = 0;
    this.shake = skipped ? 0 : 0.15;
    this.last = performance.now();
    if (this.audio && this.audio.fadeToExplore) this.audio.fadeToExplore();
    this.updateLockHint();
    this.toast('LEVEL 0 — THE LOBBY. FIND THE FLICKERING WALL.', { duration: 5200 });
    this.updateHud(0.016, true);
  }

  applySaveRun(saved) {
    const l1 = this.levelId === 'level1';
    const l2 = this.levelId === 'level2';
    const run = freshRun(saved.seed);
    run.notesRead = new Set(Array.isArray(saved.notesRead) ? saved.notesRead : []);
    run.bottlesTaken = new Set(Array.isArray(saved.bottlesTaken) ? saved.bottlesTaken : []);
    run.bottles = clamp(Number(saved.bottles) || 0, 0, run.maxBottles);
    run.composure = clamp(Number(saved.composure) || 82, 25, 100);
    run.deaths = Number(saved.deaths) || 0;
    run.time = Number(saved.time) || 0;
    run.checkpoint = { ...saved.checkpoint };
    run.level = l1 ? 'level1' : l2 ? 'level2' : 'level0';
    run.cratesOpened = Number(saved.cratesOpened) || 0;
    run.flickers = Number(saved.flickers) || 0;
    run.visitedZones = l1 ? new Set(['base', 'corridor']) : l2 ? new Set(['l2:arrival', 'l2:tunnel']) : new Set(['spawn', 'arch', 'manila']);
    this.run = run;
    this.resetSystems();
    this.items.syncFromRun(run);
    // Restore crate state (0 gone, 1 closed, 2 opened) saved in Level 1 / 2.
    if ((l1 || l2) && Array.isArray(saved.crates) && Array.isArray(this.layout.crates)) {
      saved.crates.forEach((v, i) => {
        const c = this.layout.crates[i];
        if (!c) return;
        c.opened = v === 2;
        c.active = v === 1 || v === 2;
      });
      if (this.layout._refreshCrateProps) this.layout._refreshCrateProps();
    }
    this.items.syncCrates();
    this._el['toasts'].textContent = '';

    const cp = run.checkpoint;
    this._placePlayerAt(cp.x, cp.z, cp.yaw ?? 0);
    if (l1) {
      this.flicker.cooldown = 24 + Math.random() * 8;
      this.crateTimer = 1.5;
    } else if (!l2) {
      this.houndTriggered = true;
      this.houndCooldown = 6.5;
    }

    if (this.cine) this.cine.clear();
    this._el.title.classList.add('hidden');
    this._el.boot.classList.add('hidden');
    this._el.hud.classList.remove('hidden');
    this._el['hud-seed'].textContent = `SEED ${formatSeed(run.seed)}`;
    this.state = 'playing';
    this.fadeValue = 1;
    this.fadeColor = [0, 0, 0];
    this.flashColor = l1 ? [0.9, 0.96, 0.92] : l2 ? [1, 0.9, 0.76] : [1, 0.96, 0.86];
    this.last = performance.now();
    this.requestLock();
    this.updateLockHint();
    this._syncLevelUi();
    if (l1) {
      const atBase = (cp.label || '').includes('Base Alpha');
      this.toast(atBase ? 'YOU WAKE AT M.E.G. BASE ALPHA. THE LAMPS ARE STILL ON.' : 'YOU WAKE IN THE HALLS. LEVEL 1 — THE HABITABLE ZONE.', { duration: 5200 });
    } else if (l2) {
      const atCamp = /camp/i.test(cp.label || '');
      this.toast(atCamp ? 'YOU WAKE IN THE AIDING STRAGGLERS CAMP. THE LAMPS ARE STILL LIT.' : 'YOU WAKE AT THE ARRIVAL STUB. THE PIPES ARE STILL HOT.', { duration: 5200 });
    } else {
      this.toast('YOU WAKE IN THE MANILA ROOM. IT IS STILL OUT THERE.', { duration: 5200 });
    }
    this.updateHud(0.016, true);
  }

  _placePlayerAt(x, z, yaw) {
    this.player.x = x; this.player.z = z;
    this.yaw = yaw; this.pitch = 0.01;
    this.vel.x = 0; this.vel.z = 0;
    this.world.resolveCircle(this.player, 0.3);
    this.syncCameraImmediate();
    this.world.refreshPool(this.player);
  }

  syncCameraImmediate() {
    this.camera.position.set(this.player.x, EYE_HEIGHT, this.player.z);
    this.camera.rotation.set(this.pitch, this.yaw, 0);
    this.eyeH = EYE_HEIGHT;
    this._updateForwardVec();
  }

  _updateForwardVec() {
    const cp = Math.cos(this.pitch);
    this._fwd.set(-Math.sin(this.yaw) * cp, Math.sin(this.pitch), -Math.cos(this.yaw) * cp);
  }

  _updateForwardHorizontal() {
    this._fh.x = -Math.sin(this.yaw);
    this._fh.z = -Math.cos(this.yaw);
    return this._fh;
  }

  // ---- persistence ---------------------------------------------------------

  persistRun() {
    const run = this.run;
    if (!run || !run.checkpoint || run.finished) return;
    const data = {
      v: 1,
      seed: run.seed,
      level: run.level || (this.layout && this.layout.id) || 'level0',
      notesRead: [...run.notesRead],
      bottlesTaken: [...run.bottlesTaken],
      bottles: run.bottles,
      composure: Math.round(clamp(Math.max(run.composure, 80), 0, 100)),
      deaths: run.deaths,
      time: Math.round(run.time),
      cratesOpened: run.cratesOpened || 0,
      flickers: run.flickers || 0,
      crates: Array.isArray(this.layout && this.layout.crates)
        ? this.layout.crates.map((c) => (c.opened ? 2 : c.active ? 1 : 0))
        : undefined,
      checkpoint: { ...run.checkpoint, level: run.checkpoint.level || run.level || 'level0' },
      savedAt: Date.now(),
    };
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(data)); } catch { /* ignore */ }
  }

  clearSave() {
    try { localStorage.removeItem(SAVE_KEY); } catch { /* ignore */ }
  }

  resetTitleCamera() {
    if (!this.layout) return;
    const s = this.layout.spawn;
    this.camera.position.set(s.x, EYE_HEIGHT, s.z + 0.15);
    this.camera.rotation.set(0.018, 0, 0);
    if (this.spot) this.spot.intensity = 0;
  }

  updateTitleCamera(dt) {
    const t = this.time;
    const s = this.layout.spawn;
    this.camera.position.set(s.x + Math.sin(t * 0.11) * 0.04, EYE_HEIGHT + Math.sin(t * 0.5) * 0.012, s.z + 0.15);
    this.camera.rotation.set(0.018 + Math.sin(t * 0.33) * 0.006, Math.sin(t * 0.2) * 0.035, Math.sin(t * 0.17) * 0.004);
  }

  // ---------------------------------------------------------------------------
  // Pause, field log, notes & interactions
  // ---------------------------------------------------------------------------

  pauseGame() {
    if (this.state !== 'playing') return;
    this.state = 'paused';
    this.keys.clear();
    this.dragging = false;
    this.ears = false;
    this.exitLock();
    this.populatePause();
    this._el.pause.classList.remove('hidden');
    this._el.fieldlog.classList.add('hidden');
    this.updateLockHint();
  }

  populatePause() {
    const run = this.run;
    if (!run) return;
    const l1 = this.levelId === 'level1';
    const l2 = this.levelId === 'level2';
    const cp = run.checkpoint && ((run.checkpoint.level || 'level0') === (this.layout.id || 'level0')) ? run.checkpoint : null;
    const mark = cp ? String(cp.label || (l1 ? 'BASE ALPHA' : l2 ? 'AIDING STRAGGLERS CAMP' : 'MANILA ROOM')).toUpperCase() : (l1 ? 'NONE — RETURN TO THE HALLS' : l2 ? 'NONE — BACK TO THE ARRIVAL STUB' : 'NONE — BACK TO THE CARPET');
    this._el['pause-stats'].innerHTML =
      `<div><span>SEED</span><b>${formatSeed(run.seed)}</b></div>` +
      `<div><span>${(l1 || l2) ? 'TIME IN THE BACKROOMS' : 'TIME IN THE LOBBY'}</span><b>${formatTime(run.time)}</b></div>` +
      `<div><span>COMPOSURE</span><b>${Math.round(run.composure)}%</b></div>` +
      `<div><span>FIELD LOG</span><b>${this._notesFound()} / ${this.layout.noteCount}</b></div>` +
      `<div><span>ALMOND WATER</span><b>× ${run.bottles}</b></div>` +
      `<div><span>LAST MARK</span><b>${mark}</b></div>`;
  }

  resumeGame() {
    if (this.state !== 'paused') return;
    this.audio.start().catch(() => {});
    this.audio.uiClick();
    this._el.pause.classList.add('hidden');
    this.state = 'playing';
    this.keys.clear();
    this.last = performance.now();
    this.requestLock();
    this.updateLockHint();
  }

  openLogFromPause() {
    if (this.state !== 'paused') return;
    this.audio.uiClick();
    this.logReturn = 'paused';
    this._el.pause.classList.add('hidden');
    this.buildLogGrid();
    this._el.fieldlog.classList.remove('hidden');
    this.state = 'log';
    this.updateLockHint();
  }

  openLog() {
    if (this.state !== 'playing') return;
    this.audio.playPaper();
    this.logReturn = 'playing';
    this.state = 'log';
    this.keys.clear();
    this.dragging = false;
    this.ears = false;
    this.exitLock();
    this.buildLogGrid();
    this._el.fieldlog.classList.remove('hidden');
    this.updateLockHint();
  }

  closeLog() {
    if (this.state !== 'log') return;
    this.audio.uiClick();
    this._el.fieldlog.classList.add('hidden');
    if (this.logReturn === 'paused') {
      this.state = 'paused';
      this.populatePause();
      this._el.pause.classList.remove('hidden');
    } else {
      this.state = 'playing';
      this.last = performance.now();
      this.requestLock();
    }
    this.updateLockHint();
  }

  buildLogGrid() {
    const el = this._el;
    const run = this.run;
    if (!run) return;
    const grid = el['log-grid'];
    grid.textContent = '';
    const l1 = this.layout.id === 'level1';
    const l2 = this.layout.id === 'level2';
    const notes = this.layout.notes;
    notes.forEach((note, i) => {
      const found = run.notesRead.has(note.id);
      const card = document.createElement('article');
      card.className = `log-note ${found ? 'found' : 'locked'}`;
      if (found) {
        const tag = document.createElement('div'); tag.className = 'log-tag'; tag.textContent = `NOTE 0${i + 1} · ${note.tag}`;
        const h = document.createElement('h3'); h.textContent = note.title;
        const body = document.createElement('p'); body.textContent = note.body;
        const sign = document.createElement('footer'); sign.textContent = note.sign;
        card.append(tag, h, body, sign);
      } else {
        const tag = document.createElement('div'); tag.className = 'log-tag'; tag.textContent = `NOTE 0${i + 1} · NOT RECOVERED`;
        const h = document.createElement('h3'); h.textContent = '— ? ? ? —';
        const body = document.createElement('p'); body.textContent = l1
          ? 'Still out there in the Halls, the Corridors, or one of the small rooms. Watch for green EXIT signs and M.E.G. marks.'
          : l2
            ? 'Still out there in the tunnels, the pump room, the camp, the control room or beside the fire exit. Watch for steam and follow the stencils.'
            : 'Still out there on the carpet, or on a table in one of the side rooms. Search the blind corners and the red ones.';
        card.append(tag, h, body);
      }
      grid.appendChild(card);
    });
    el['log-progress'].textContent = `${this._notesFound()} / ${notes.length} RECOVERED`;
    el['log-seed'].textContent = formatSeed(run.seed);
  }

  openNote(result) {
    if (!result || !result.note) return;
    const el = this._el;
    const note = result.note;
    el['note-tag'].textContent = note.tag;
    el['note-title'].textContent = note.title;
    el['note-body'].textContent = note.body;
    el['note-sign'].textContent = note.sign;
    el['note-paper'].dataset.variant = String(note.variant ?? 0);
    const found = this._notesFound();
    el['note-progress'].textContent = result.first
      ? `LOGGED — ${found} / ${this.layout.noteCount} NOTES RECOVERED · NEW`
      : `ALREADY IN YOUR FIELD LOG — ${found} / ${this.layout.noteCount}`;
    this.openNoteData = result;
    this.state = 'note';
    this.keys.clear();
    this.dragging = false;
    this.ears = false;
    this.exitLock();
    el.note.classList.remove('hidden');
    this.updateLockHint();
  }

  closeNote() {
    if (this.state !== 'note') return;
    this.audio.uiClick();
    this._el.note.classList.add('hidden');
    this.openNoteData = null;
    this.state = 'playing';
    this.last = performance.now();
    this.requestLock();
    this.updateLockHint();
  }

  toggleLight() {
    if (this.state !== 'playing') return;
    this.lightOn = !this.lightOn;
    this.audio.uiClick();
    this.toast(this.lightOn ? 'CAMCORDER LIGHT — ON' : 'CAMCORDER LIGHT — OFF', { duration: 1500 });
  }

  drinkWater() {
    if (this.state !== 'playing') return;
    const run = this.run;
    if (run.bottles <= 0) {
      const longLvl = this.levelId === 'level1' || this.levelId === 'level2';
      this.toast(longLvl ? 'NO ALMOND WATER LEFT. SEARCH THE CRATES AND ROOMS.' : 'NO ALMOND WATER LEFT. SEARCH THE ROOMS.', { kind: 'warn', duration: 2600 });
      return;
    }
    if (run.composure >= 98.5) {
      this.toast('YOU ARE STEADY ENOUGH. SAVE IT.', { duration: 2400 });
      return;
    }
    run.bottles -= 1;
    run.composure = Math.min(100, run.composure + 46);
    if (run.composure >= 60) run.warned50 = false;
    if (run.composure >= 35) run.warned25 = false;
    this.audio.playDrink();
    this.audio.uiClick();
    if (this.hound) this.hound.onNoise(this.player.x, this.player.z, 0.3, this.player);
    this.toast('ALMOND WATER — COMPOSURE RESTORED.', { kind: 'good', duration: 2600 });
    if (run.checkpoint) this.persistRun();
  }

  tryInteract() {
    if (this.state !== 'playing' || !this.items || !this.run) return;
    const fh = this._updateForwardHorizontal();
    const target = this.items.update(this.player, fh);
    this.targetItem = target;
    if (!target) return;
    const res = this.items.interact(target, this.run);
    if (!res) return;
    if (res.type === 'note') {
      this.audio.playPaper();
      if (this.hound) this.hound.onNoise(this.player.x, this.player.z, 0.22, this.player);
      if (this.run.checkpoint) this.persistRun();
      this.openNote(res);
    } else if (res.type === 'bottle') {
      this.audio.playPickup();
      if (this.hound) this.hound.onNoise(this.player.x, this.player.z, 0.34, this.player);
      this.toast(`ALMOND WATER +1 · [Q] TO DRINK · CARRYING ${this.run.bottles}/${this.run.maxBottles}`, { kind: 'good', duration: 3000 });
      if (this.run.checkpoint) this.persistRun();
    } else if (res.type === 'full') {
      this.toast(`YOU CAN ONLY CARRY ${this.run.maxBottles} BOTTLES.`, { kind: 'warn', duration: 2600 });
    } else if (res.type === 'crate') {
      this.handleCrateLoot(res.loot);
    }
  }

  handleCrateLoot(loot) {
    const run = this.run;
    if (!run || !loot) return;
    run.cratesOpened = (run.cratesOpened || 0) + 1;
    this.audio.playCreak(0, 0.5);
    this.audio.playPaper();
    if (loot.kind === 'almond') {
      if (run.bottles < run.maxBottles) {
        run.bottles += 1;
        this.audio.playPickup();
        this.toast(`CRATE — ${loot.label}. [Q] TO DRINK · CARRYING ${run.bottles}/${run.maxBottles}`, { kind: 'good', duration: 4200 });
      } else {
        run.composure = clamp(run.composure + 14, 0, 100);
        this.audio.playDrink();
        this.toast('CRATE — ALMOND WATER. PACK FULL — YOU DRINK IT HERE. COMPOSURE RESTORED.', { kind: 'good', duration: 4400 });
      }
    } else if (loot.kind === 'supply') {
      run.composure = clamp(run.composure + 15, 0, 100);
      this.audio.playPickup();
      this.toast(`CRATE — ${loot.label}. ${loot.detail} COMPOSURE RESTORED.`, { kind: 'good', duration: 5200 });
    } else {
      this.audio.playCreak(0, 0.3);
      this.toast(`CRATE — ${loot.label}. ${loot.detail}`, { duration: 5400 });
    }
    if (this.run.checkpoint) this.persistRun();
  }

  onShadeEvent(type, data) {
    if (!this.audio) return;
    let pan = 0;
    if (data) pan = clamp((data.x - this.player.x) * 0.09, -0.8, 0.8);
    if (type === 'spawn') {
      const drawn = !!(data && data.drawn);
      this.audio.playWhisper(pan, drawn ? 0.58 : 0.3);
      if (Math.random() < (drawn ? 0.75 : 0.5)) this.audio.playCreak(pan, drawn ? 0.4 : 0.28);
    } else if (type === 'strike') {
      this.audio.playScratch(pan, 0.85);
      this.audio.playWhisper(pan, 0.8);
      if (this.run) {
        this.run.composure = clamp(this.run.composure - 36, 0, 100);
        this.flash = Math.max(this.flash, 0.5);
        this.flashColor = [0.7, 0.8, 0.95];
        this.shake = Math.max(this.shake, 0.85);
        this.toast('COLD HANDS IN THE DARK — COMPOSURE HIT. GET TO THE LIGHT.', { kind: 'danger', duration: 3400 });
      }
    }
  }

  onHoundEvent(type, data) {
    if (!this.audio) return;
    const pos = data && typeof data.x === 'number' ? { x: data.x, y: 1.3, z: data.z } : null;
    switch (type) {
      case 'howl': this.audio.playHound('howl', pos, { gain: data && data.reason === 'retreat' ? 0.75 : 0.95 }); break;
      case 'finalHowl': this.audio.playHound('finalHowl', pos); break;
      case 'shriek': this.audio.playHound('shriek', pos); this.shake = Math.max(this.shake, 0.4); break;
      case 'snarl': this.audio.playHound('snarl', pos); break;
      case 'growl': this.audio.playHound('growl', pos, { state: data && data.state, soft: data && data.soft }); break;
      case 'attack': this.audio.playHound('attack', null); this.shake = 1; break;
      case 'step': this.audio.playHound('step', pos, { speed: (data && data.speed) || 0 }); break;
      default: break;
    }
  }

  // ---------------------------------------------------------------------------
  // Death, respawn & ending
  // ---------------------------------------------------------------------------

  die(cause) {
    if (this.state !== 'playing') return;
    this.state = 'dying';
    this.dying = { t: 0, cause, ev: new Set(), kill: null, damage: 0 };
    this.keys.clear();
    this.ears = false;
    this.dragging = false;
    this.vel.x = 0; this.vel.z = 0;
    this.breach.hold = 0;
    this.exitLock();
    this.updateLockHint();
    if (cause === 'hound') {
      this._beginHoundKill();
      this.flash = 0.55;
      this.flashColor = [0.95, 0.86, 0.72];
      this.shake = 1;
    } else {
      this.flash = 0.35;
      this.flashColor = [0.92, 0.88, 0.74];
      this.shake = 0.45;
    }
  }

  showDeath(cause) {
    this.state = 'dead';
    if (this.camera.fov !== 72) { this.camera.fov = 72; this.camera.updateProjectionMatrix(); }
    if (this.cine) this.cine.setOverlay({ show: false });
    const run = this.run;
    run.deaths += 1;
    const l1 = this.layout && this.layout.id === 'level1';
    const l2 = this.layout && this.layout.id === 'level2';
    const lvlKey = this.layout.id || 'level0';
    const cp = run.checkpoint && ((run.checkpoint.level || 'level0') === lvlKey) ? run.checkpoint : null;
    const hasCp = !!cp;
    const cpName = cp ? String(cp.label || (l1 ? 'Base Alpha' : l2 ? 'Aiding Stragglers Camp' : 'Manila Room')) : null;
    const atBase = l1 && hasCp && /base alpha/i.test(cpName);
    const atCamp = l2 && hasCp && /camp/i.test(cpName);
    const el = this._el;
    if (cause === 'hound') {
      el['death-kicker'].textContent = 'SIGNAL LOST — ENTITY 8';
      el['death-title'].textContent = 'IT FOUND YOU';
      el['death-text'].textContent = 'It had your eyes for a moment, then it had the rest of you. The rooms do not remember this. You will wake at your last mark, if you made one.';
    } else if (cause === 'buzz') {
      el['death-kicker'].textContent = 'SIGNAL LOST — SENSORY OVERLOAD';
      el['death-title'].textContent = 'THE BUZZ FILLED EVERYTHING';
      el['death-text'].textContent = 'The light spike drove everything else out of your head. Next time: hold [R] and cover your ears until the lights settle.';
    } else if (l1 && cause === 'shade') {
      el['death-kicker'].textContent = 'SIGNAL LOST — THE DARK';
      el['death-title'].textContent = 'SOMETHING IN THE BLACK';
      el['death-text'].textContent = 'The dullers found you while the strip lights were dead. Next time the lights stutter: switch your camcorder light off [F], walk to Base Alpha or a small room, and do not run.';
    } else if (l1) {
      el['death-kicker'].textContent = 'SIGNAL LOST — THE HABITABLE ZONE';
      el['death-title'].textContent = 'YOUR NERVE GAVE OUT';
      el['death-text'].textContent = 'Too long in the dark, or too many frights. Your composure ran out on the concrete. Drink almond water sooner, rest at M.E.G. Base Alpha, and open crates when you find them.';
    } else if (l2 && cause === 'steam') {
      el['death-kicker'].textContent = 'SIGNAL LOST — STEAM SCALD';
      el['death-title'].textContent = 'THE PIPE BURST';
      el['death-text'].textContent = 'The steam leak caught you full in the face. When a pipe starts to hiss, step back from the grate or the nozzle and wait for the white cloud to die. Next time keep to the cool vent passage, rest at the Aiding Stragglers camp, and drink almond water.';
    } else if (l2) {
      el['death-kicker'].textContent = 'SIGNAL LOST — THE UTILITY HALLS';
      el['death-title'].textContent = 'YOUR NERVE GAVE OUT';
      el['death-text'].textContent = 'Too long in the hot tunnels, or too many frights. Your composure ran out between the pipes. Drink almond water sooner, rest at the Aiding Stragglers camp, and step into the cool vent passage when the heat gets to you.';
    } else {
      el['death-kicker'].textContent = 'SIGNAL LOST — THE LOBBY WON';
      el['death-title'].textContent = 'YOU CAME APART QUIETLY';
      el['death-text'].textContent = 'Too long in the dark, or too long in the red. Your composure ran out before the rooms did. Drink almond water sooner.';
    }
    el['btn-respawn'].textContent = hasCp
      ? (l1 ? (atBase ? 'WAKE UP AT BASE ALPHA' : 'WAKE UP IN THE HALLS') : l2 ? (atCamp ? 'WAKE UP AT THE CAMP' : 'WAKE UP AT THE ARRIVAL STUB') : 'WAKE UP IN THE MANILA ROOM')
      : (l1 ? 'WAKE UP IN THE HALLS' : l2 ? 'WAKE UP AT THE ARRIVAL STUB' : 'WAKE UP ON THE CARPET');
    el['death-stats'].innerHTML =
      `<div><span>${(l1 || l2) ? 'TIME IN THE BACKROOMS' : 'TIME IN THE LOBBY'}</span><b>${formatTime(run.time)}</b></div>` +
      `<div><span>NOTES RECOVERED</span><b>${this._notesFound()} / ${this.layout.noteCount}</b></div>` +
      `<div><span>TIMES CAUGHT</span><b>${run.deaths}</b></div>` +
      `<div><span>LAST MARK</span><b>${hasCp ? cpName.toUpperCase() : 'NONE'}</b></div>`;
    el.hud.classList.add('hidden');
    el.death.classList.remove('hidden');
    this.fadeValue = 0;
    this.flash = 0;
    this.updateLockHint();
    if (hasCp) this.persistRun();
  }

  respawnFromDeath() {
    if (this.state !== 'dead') return;
    this.audio.start().catch(() => {});
    this.audio.uiClick();
    const el = this._el;
    const run = this.run;
    const l1 = this.levelId === 'level1';
    const l2 = this.levelId === 'level2';
    const lvlKey = this.layout.id || 'level0';
    const cp = run.checkpoint && ((run.checkpoint.level || 'level0') === lvlKey) ? run.checkpoint : null;
    const hasCp = !!cp;
    el.death.classList.add('hidden');
    if (hasCp) {
      this._placePlayerAt(cp.x, cp.z, cp.yaw ?? 0);
      run.composure = Math.max(run.composure, 84);
    } else {
      const s = this.layout.spawn;
      this._placePlayerAt(s.x, s.z, s.yaw ?? 0);
      run.composure = 100;
    }
    run.exitEntered = false;
    run.warned50 = false;
    run.warned25 = false;
    this.keys.clear();
    this.crouch = false; this.crouchBlend = 0; this.ears = false; this.sprinting = false;
    this.stamina = 100; this.exhausted = false; this.staminaDelay = 0;
    this.breach.hold = 0;
    this.spike = { phase: 'idle', timer: 0, cooldown: 32 + Math.random() * 8, target: 0 };
    this.buzzLevel = 0;
    this.steam = freshSteam();
    if (this.hound) this.hound.deactivate();
    this.lastHoundState = 'dormant';
    this.houndTriggered = true;
    this.houndCooldown = 11;
    if (l1) {
      this.flicker = { phase: 'idle', timer: 0, cooldown: 26 + Math.random() * 8, dark: 0, count: 0, maxShades: 3, cue1: false, drip: 0 };
      this.flickerDark = 0;
      this.crateTimer = 2.0;
      this.lightOn = false;
      this._drawCue = { light: false, run: false, cd: 0 };
      if (this.shades) this.shades.reset();
    }
    this.dying = null;
    this.endingOut = null;
    this.shake = 0; this.flash = 0;
    this.zoneDamp = { red: 0, blackout: 0, manila: 0 };
    this.fadeValue = 1;
    this.fadeColor = [0, 0, 0];
    this.flashColor = l1 ? [0.9, 0.96, 0.92] : l2 ? [1, 0.9, 0.76] : [1, 0.96, 0.86];
    this.postDanger = 0;
    el.hud.classList.remove('hidden');
    this.state = 'playing';
    this.last = performance.now();
    this.requestLock();
    this.updateLockHint();
    if (l1) {
      const atBase = hasCp && /base alpha/i.test(cp.label || '');
      this.toast(atBase ? 'YOU WAKE AT M.E.G. BASE ALPHA. THE LAMPS ARE STILL ON.' : 'YOU WAKE IN THE HALLS. THE LIGHT IS BACK — FOR NOW.', { kind: 'warn', duration: 4600 });
    } else if (l2) {
      const atCamp = hasCp && /camp/i.test(cp.label || '');
      this.toast(atCamp ? 'YOU WAKE AT THE AIDING STRAGGLERS CAMP. THE LAMPS ARE STILL LIT.' : 'YOU WAKE AT THE ARRIVAL STUB. THE PIPES ARE STILL HOT.', { kind: 'warn', duration: 4600 });
    } else {
      this.toast(hasCp ? 'YOU WAKE IN THE MANILA ROOM. YOUR EARS ARE RINGING.' : 'YOU WAKE ON THE CARPET. NO DOORS. NO CLOCKS.', { kind: 'warn', duration: 4600 });
    }
    if (hasCp) this.persistRun();
  }

  finishLevel() {
    if (this.state !== 'playing') return;
    this.state = 'endingOut';
    this.endingOut = { t: 0, ev: new Set(), mode: 'toLevel1' };
    this.keys.clear();
    this.ears = false;
    this.dragging = false;
    this.exitLock();
    this.updateLockHint();
    this.breach.hold = 1;
    this.flash = 0.85;
    this.flashColor = [1, 0.97, 0.9];
    this.fadeValue = 0;
    this.fadeColor = [0.008, 0.01, 0.016];
    this.shake = 0.2;
    if (this.hound) this.hound.deactivate();
    this._el.hud.classList.add('hidden');
    this._el.lockhint.classList.add('hidden');
    if (this.cine) this.cine.setOverlay({ cam: 'REC · THE BREACH', cap: 'THROW YOURSELF THROUGH.', skip: true });
    this.audio.playWhoosh(0.8);
  }

  skipEnding() {
    if (this.state !== 'endingOut') return;
    const mode = this.endingOut && this.endingOut.mode;
    if (mode === 'level2') { this._beginEnterLevel2(); return; }
    if (mode === 'level3') { this.showEnding(); return; }
    this._beginEnterLevel1();
  }

  // Level 0 exit: the flickering wall gives way and the Lobby lets go of you.
  _beginEnterLevel1() {
    const e = this.endingOut;
    if (!e || e.loading || this.state !== 'endingOut') return;
    e.loading = true;
    this.state = 'loadingLevel';
    this.fadeValue = 1;
    this.fadeColor = [0.93, 0.95, 0.89];
    this.flash = 0;
    this.shake = 0;
    this._el.hud.classList.add('hidden');
    this._el.lockhint.classList.add('hidden');
    if (this.cine) this.cine.setOverlay({ show: false, cam: '', cap: '', skip: false });
    this._enterLevel1().catch((err) => {
      console.error(err);
      try { this.showEnding(); } catch { /* ignore */ }
    });
  }

  async _enterLevel1() {
    const seed = this.run ? this.run.seed : (this.layout ? this.layout.seed : parseSeed(''));
    await this.buildSession(seed, 'level1', () => {});
    const layout = this.layout;
    this.resetSystems();
    this.items.resetState();
    this.items.syncCrates();
    const run = this.run;
    run.level = 'level1';
    run.exitEntered = false;
    run.finished = false;
    const s = layout.spawn;
    this._placePlayerAt(s.x, s.z, s.yaw ?? 0);
    run.checkpoint = { ...(layout.checkpoint || {}), x: s.x, z: s.z, yaw: s.yaw ?? 0, label: 'The Halls — Arrival', level: 'level1' };
    this.flicker = { phase: 'idle', timer: 0, cooldown: 28 + Math.random() * 8, dark: 0, count: 0, maxShades: 3, cue1: false, drip: 0 };
    this.flickerDark = 0;
    this.crateTimer = 2.5;
    this.breach.hold = 0; this.breach.near = false;
    this.buzzLevel = 0;
    this.simZone = layout.initialZone || 'hall';
    this.zoneDamp = { red: 0, blackout: 0, manila: 0 };
    this.postDanger = 0; this.eyelockGlow = 0;
    if (this.cine) this.cine.clear();
    this.endingOut = null;
    this.dying = null;
    this.shake = 0.25;
    this.flash = 0.55;
    this.flashColor = [0.9, 0.97, 0.9];
    this.fadeValue = 1;
    this.fadeColor = [0.86, 0.92, 0.87];
    this._enterFxColor = [0.86, 0.92, 0.87];
    this._enterFx = 1.15;
    this._el.death.classList.add('hidden');
    this._el.pause.classList.add('hidden');
    this._el.fieldlog.classList.add('hidden');
    this._el.note.classList.add('hidden');
    this._el.hud.classList.remove('hidden');
    this._el['hud-seed'].textContent = `SEED ${formatSeed(run.seed)}`;
    this._el['hud-level'].textContent = `LEVEL ${layout.number ?? 1} — ${String(layout.name || 'Habitable Zone').toUpperCase()}`;
    this.state = 'playing';
    this.last = performance.now();
    this.persistRun();
    this.requestLock();
    this.updateLockHint();
    this.world.refreshPool(this.player);
    this._syncLevelUi();
    this.toast('LEVEL 1 — THE HABITABLE ZONE. WELCOME TO THE HALLS.', { duration: 5600 });
    this.updateHud(0.016, true);
  }

  // Level 1 exit: the concrete thins into pipes and dials. Level 2 is ahead.
  finishLevel1() {
    if (this.state !== 'playing') return;
    this.state = 'endingOut';
    this.endingOut = { t: 0, ev: new Set(), mode: 'level2' };
    this.keys.clear();
    this.ears = false;
    this.dragging = false;
    this.exitLock();
    this.updateLockHint();
    this.flash = 0.45;
    this.flashColor = [0.8, 0.96, 0.88];
    this.shake = 0.15;
    if (this.shades) this.shades.reset();
    this._el.hud.classList.add('hidden');
    this._el.lockhint.classList.add('hidden');
    if (this.cine) this.cine.setOverlay({ cam: 'REC · THE THRESHOLD', cap: 'LEVEL 2 — ABANDONED UTILITY HALLS.', skip: true });
    this.audio.playWhoosh(0.7);
  }

  // Level 1 → Level 2: stream the Utility Halls in behind the warm fade.
  _beginEnterLevel2() {
    const e = this.endingOut;
    if (!e || e.loading || this.state !== 'endingOut') return;
    e.loading = true;
    this.state = 'loadingLevel';
    this.fadeValue = 1;
    this.fadeColor = [0.96, 0.88, 0.72];
    this.flash = 0;
    this.shake = 0;
    this._el.hud.classList.add('hidden');
    this._el.lockhint.classList.add('hidden');
    if (this.cine) this.cine.setOverlay({ show: false, cam: '', cap: '', skip: false });
    this._enterLevel2().catch((err) => {
      console.error(err);
      try { this.showEnding(); } catch { /* ignore */ }
    });
  }

  async _enterLevel2() {
    const seed = this.run ? this.run.seed : (this.layout ? this.layout.seed : parseSeed(''));
    await this.buildSession(seed, 'level2', () => {});
    const layout = this.layout;
    this.resetSystems();
    this.items.resetState();
    this.items.syncCrates();
    const run = this.run;
    run.level = 'level2';
    run.exitEntered = false;
    run.finished = false;
    run.warned50 = false;
    run.warned25 = false;
    const s = layout.spawn;
    this._placePlayerAt(s.x, s.z, s.yaw ?? 0);
    run.checkpoint = { x: s.x, z: s.z, yaw: s.yaw ?? 0, label: 'The Arrival Stub', level: 'level2', at: Math.round(run.time) };
    this.steam = freshSteam();
    this.breach.hold = 0; this.breach.near = false;
    this.buzzLevel = 0;
    this.simZone = layout.initialZone || 'arrival';
    this.zoneDamp = { red: 0, blackout: 0, manila: 0 };
    this.postDanger = 0; this.eyelockGlow = 0;
    if (this.cine) this.cine.clear();
    this.endingOut = null;
    this.dying = null;
    this.shake = 0.3;
    this.flash = 0.5;
    this.flashColor = [1, 0.86, 0.66];
    this.fadeValue = 1;
    this.fadeColor = [0.86, 0.7, 0.5];
    this._enterFxColor = [0.86, 0.7, 0.5];
    this._enterFx = 1.15;
    this._el.death.classList.add('hidden');
    this._el.pause.classList.add('hidden');
    this._el.fieldlog.classList.add('hidden');
    this._el.note.classList.add('hidden');
    this._el.hud.classList.remove('hidden');
    this._el['hud-seed'].textContent = `SEED ${formatSeed(run.seed)}`;
    this.state = 'playing';
    this.last = performance.now();
    this.persistRun();
    this.requestLock();
    this.updateLockHint();
    this.world.refreshPool(this.player);
    this._syncLevelUi();
    this.toast('LEVEL 2 — ABANDONED UTILITY HALLS. FIND THE RED FIRE EXIT.', { duration: 5600 });
    this.updateHud(0.016, true);
  }

  // Level 2 exit: the red fire door opens on Level 3, the Electrical Station.
  finishLevel2() {
    if (this.state !== 'playing') return;
    this.state = 'endingOut';
    this.endingOut = { t: 0, ev: new Set(), mode: 'level3' };
    this.keys.clear();
    this.ears = false;
    this.dragging = false;
    this.exitLock();
    this.updateLockHint();
    this.flash = 0.55;
    this.flashColor = [1, 0.74, 0.46];
    this.shake = 0.2;
    this._el.hud.classList.add('hidden');
    this._el.lockhint.classList.add('hidden');
    if (this.cine) this.cine.setOverlay({ cam: 'REC · FIRE EXIT', cap: 'LEVEL 3 — THE ELECTRICAL STATION.', skip: true });
    this.audio.playWhoosh(0.75);
  }

  showEnding() {
    this.state = 'ending';
    this.endingOut = null;
    const run = this.run;
    run.finished = true;
    this.clearSave();
    this.exitLock();
    if (this.shades) this.shades.reset();
    const el = this._el;
    el.hud.classList.add('hidden');
    el['ending-stats'].innerHTML =
      `<div><span>TIME IN THE BACKROOMS</span><b>${formatTime(run.time)}</b></div>` +
      `<div><span>NOTES RECOVERED</span><b>${run.notesRead.size}</b></div>` +
      `<div><span>CRATES OPENED</span><b>${run.cratesOpened || 0}</b></div>` +
      `<div><span>ALMOND WATER CARRIED</span><b>× ${run.bottles}</b></div>` +
      `<div><span>TIMES CAUGHT</span><b>${run.deaths}</b></div>` +
      `<div><span>SEED</span><b>${formatSeed(run.seed)}</b></div>`;
    const reg = el['ending-registry'];
    reg.textContent = '';
    for (const lvl of LEVELS) {
      const cleared = lvl.id === 'level0' || lvl.id === 'level1' || lvl.id === 'level2';
      const row = document.createElement('div');
      row.className = `reg-row ${cleared ? 'reg-done' : 'reg-next'}`;
      const num = document.createElement('span');
      num.textContent = `LEVEL ${lvl.number}`;
      const name = document.createElement('b');
      name.textContent = String(lvl.name || '').toUpperCase();
      const st = document.createElement('em');
      st.textContent = lvl.id === 'level0' ? 'CLEARED — THRESHOLD CROSSED'
        : lvl.id === 'level1' ? 'CLEARED — HABITABLE ZONE LEFT BEHIND'
        : lvl.id === 'level2' ? 'CLEARED — UTILITY HALLS LEFT BEHIND'
        : lvl.available ? 'READY' : 'REGISTERED — NOT YET MAPPED';
      row.append(num, name, st);
      reg.appendChild(row);
    }
    if (el['ending-kicker']) el['ending-kicker'].textContent = 'FIRE EXIT CROSSED · LEVEL 2 CLEARED';
    if (el['ending-title']) el['ending-title'].textContent = '3';
    if (el['ending-name']) el['ending-name'].textContent = 'ELECTRICAL STATION';
    if (el['ending-status']) el['ending-status'].textContent = 'REGISTERED — NOT YET MAPPED IN THIS BUILD';
    if (el['ending-text']) {
      el['ending-text'].innerHTML = 'The red door gives way and the heat of the pipes falls behind you. Beyond the threshold hums <b>Level 3, the Electrical Station</b>: louder than the Utility Halls, its walls said to carry current, with an M.E.G. base and the B.N.T.G. headquarters somewhere inside. That floor is registered, but it is not mapped in this build. Level 0 is behind you. Level 1 is behind you. Level 2 is behind you. For now the tape stops here.';
    }
    el.ending.classList.remove('hidden');
    this.fadeValue = 0;
    this.flash = 0;
    // Warm red-amber flash from the Level 2 fire door fades off the ending screen.
    this._endingFlash = 0.92;
    if (this.cine) this.cine.setOverlay({ show: true, cam: '', cap: '', title: '', sub: '', skip: false, flash: 0.92 });
    this.updateLockHint();
  }

  async newSeedFromEnding() {
    if (this.busy || this.state !== 'ending') return;
    this.busy = true;
    this.audio.start().catch(() => {});
    this.audio.uiClick();
    let seed = parseSeed('');
    if (this.layout && seed === this.layout.seed) seed = (seed + 0x9e3779b9) >>> 0;
    this._el['seed-input'].value = formatSeed(seed);
    try {
      await this.reshape(seed, 'Descending with a new seed…');
      this.hideBoot();
      this.startNewRun(seed);
    } catch (err) {
      console.error(err);
      this._bootFail('Could not build the new seed. Reload and try again.');
    }
    this.busy = false;
  }

  restartRun() {
    if (this.state !== 'paused' || this.busy) return;
    this.audio.start().catch(() => {});
    this.audio.uiClick();
    this._el.pause.classList.add('hidden');
    if (this.layout && this.layout.id !== 'level0') {
      // Restarting the tape always returns to the Lobby (Level 0).
      this.busy = true;
      const seed = this.layout.seed;
      this.exitLock();
      this.keys.clear();
      this.state = 'boot';
      this.showBoot('Rewinding the tape to the Lobby…');
      this.buildSession(seed, 'level0', (frac, step) => this.setBoot(0.05 + frac * 0.95, step)).then(() => {
        this.hideBoot();
        this.startNewRun(seed, { intro: false });
        this.toast('THE TAPE REWINDS TO LEVEL 0. SAME SEED.', { duration: 4200 });
        this.busy = false;
      }).catch((err) => {
        console.error(err);
        this.busy = false;
        this._bootFail('Could not rebuild the Lobby. Reload and try again.');
      });
      return;
    }
    this.startNewRun(this.layout.seed, { intro: false });
    this.toast('THE TAPE REWINDS. SAME ROOMS, SAME SEED.', { duration: 4200 });
  }

  async quitToTitle() {
    if (this.busy) return;
    if (!['paused', 'dead', 'log', 'note', 'ending'].includes(this.state)) return;
    this.audio.uiClick();
    if (this.run && this.run.checkpoint && !this.run.finished) this.persistRun();
    await this.goTitle();
  }

  async goTitle() {
    if (this.busy) return;
    this.busy = true;
    this.exitLock();
    this.keys.clear();
    this.dragging = false;
    this.ears = false;
    if (this.hound) this.hound.deactivate();
    this.lastHoundState = 'dormant';
    if (this.run && !this.run.finished) this.run.exitEntered = false;
    this.state = 'boot';
    this.showBoot('Rewinding the tape…');
    try {
      if (this.layout && this.layout.id !== 'level0') {
        // The title always shows the Lobby: rebuild Level 0 with the same seed.
        const seed = this.layout.seed;
        await this.buildSession(seed, 'level0', (frac, step) => this.setBoot(0.05 + frac * 0.95, step));
      }
      if (this.world && this.layout) {
        this.resetTitleCamera();
        await this.world.preload(this.camera.position.x, this.camera.position.z, (p) => this.setBoot(0.08 + p * 0.9, 'Rewinding the tape…'));
      }
    } catch (err) {
      console.error(err);
    }
    this.hideBoot();
    this._el.title.classList.remove('hidden');
    this._el.hud.classList.add('hidden');
    this.state = 'title';
    this.resetTitleCamera();
    this.simZone = 'spawn';
    this.zoneDamp = { red: 0, blackout: 0, manila: 0 };
    this.buzzLevel = 0;
    this.postDanger = 0;
    this.shake = 0; this.flash = 0; this.fadeValue = 0;
    this.updateContinueButton();
    this.updateLockHint();
    this.last = performance.now();
    this.busy = false;
  }

  // ---------------------------------------------------------------------------
  // Frame loop & simulation
  // ---------------------------------------------------------------------------

  _frame(now) {
    requestAnimationFrame(this._frame);
    if (!this.last) this.last = now;
    let dt = (now - this.last) / 1000;
    this.last = now;
    if (!(dt > 0)) dt = 0.016;
    // Cutscenes follow wall-clock time so the score stays in sync on slow
    // frames; gameplay stays tightly clamped for stable physics.
    const dtCap = this.state === 'cutscene' ? 1.0 : 0.05;
    if (dt > dtCap) dt = dtCap;
    this.tick(dt);
  }

  tick(dt) {
    if (this.state === 'boot' || !this.renderer || !this.postfx) return;
    this.time += dt;
    if (this.state === 'loadingLevel') {
      // White-green fade holds the old frame while Level 1 streams in.
      this.renderFrame(dt);
      return;
    }

    if (this.state === 'cutscene' && this.cine) {
      this.cine.update(dt, this.time);
    } else if (this.state === 'playing' && !this.debugNoSim) this.simulate(dt);
    else if (this.state === 'dying') this.simulateDying(dt);
    else if (this.state === 'endingOut') this.simulateEndingOut(dt);

    let zoneForFx = 'normal';
    if (this.world) {
      if (this.state === 'title') this.updateTitleCamera(dt);
      const ownScene = !!(this.cine && this.cine.ownScene);
      const activeCam = ownScene ? this.cine.camera : this.camera;
      const streaming = ['title', 'playing', 'dying', 'endingOut'].includes(this.state);
      const buzzOut = this.state === 'playing' || this.state === 'dying' ? this.buzzLevel : 0;
      const surge = this.state === 'endingOut' && this.endingOut && !['level2', 'level3'].includes(this.endingOut.mode) ? clamp(this.endingOut.t / 1.05, 0, 1) : 0;
      // While the intro's real-world room is on screen, keep the Lobby streaming
      // around the spawn point instead of the office camera coordinates.
      const focus = this.state === 'cutscene' && ownScene ? this.player : activeCam.position;
      const res = this.world.update(dt, this.time, focus, {
        stream: streaming, buzz: buzzOut, surge,
        blackout: this.levelId === 'level1' ? this.flickerDark : 0,
      });
      if (this.state === 'cutscene' || this.state === 'endingOut') {
        this.simZone = res.zone;
        if (this.state === 'cutscene') zoneForFx = res.zone;
      } else if (this.run && ['playing', 'dying', 'paused', 'note', 'log', 'dead'].includes(this.state)) {
        zoneForFx = res.zone;
        this.simZone = zoneForFx;
      } else if (this.state === 'title') {
        zoneForFx = 'normal';
        this.simZone = 'normal';
      }
    }

    const liveGrade = this.run && ['playing', 'dying', 'endingOut', 'paused', 'note', 'log', 'dead'].includes(this.state);
    this.zoneDamp.red = damp(this.zoneDamp.red, liveGrade && zoneForFx === 'red' ? 1 : 0, 2.6, dt);
    this.zoneDamp.blackout = damp(this.zoneDamp.blackout, liveGrade && zoneForFx === 'blackout' ? 1 : 0, 2.4, dt);
    this.zoneDamp.manila = damp(this.zoneDamp.manila, liveGrade && zoneForFx === 'manila' ? 1 : 0, 2.2, dt);

    // Camcorder light beam.
    if (this.spot) {
      const lit = !!(this.run && this.lightOn && ['playing', 'paused', 'note', 'log'].includes(this.state));
      let target = lit ? 26 : 0;
      if (lit) target *= 0.94 + 0.06 * Math.sin(this.time * 37 + Math.sin(this.time * 3.1) * 2);
      if (lit && this.buzzLevel > 0.2) target *= 1 - 0.18 * this.buzzLevel * (0.5 + 0.5 * Math.sin(this.time * 61));
      this.spot.intensity = damp(this.spot.intensity, target, 14, dt);
    }

    // Danger, eyelock glow, fade and shake.
    if (this.run) {
      const dangerNow = this.state === 'cutscene' ? 0 : this.computeDanger();
      this.postDanger = damp(this.postDanger, dangerNow, this.state === 'dying' ? 12 : 5, dt);
      const h = this.hound;
      let eyeT = 0;
      if (this.state === 'playing' && h && h.active && zoneForFx !== 'manila') {
        if (h.state === 'eyelock') eyeT = clamp(0.5 + 0.5 * h.gaze, 0, 1);
        else if (h.gazing && (h.state === 'chase' || h.state === 'stalk' || h.state === 'investigate')) eyeT = h.gaze * 0.6;
      }
      this.eyelockGlow = damp(this.eyelockGlow, eyeT, 6, dt);
      if (this.state === 'playing') this.fadeValue = damp(this.fadeValue, 0, 2.8, dt);
    } else {
      this.postDanger = 0;
      this.eyelockGlow = 0;
    }
    // Arrival stutter: the white-green fade breaks up like a failing strip light.
    if (this._enterFx > 0) {
      this._enterFx = Math.max(0, this._enterFx - dt);
      if (this.state === 'playing') {
        const k = this._enterFx / 1.15;
        const pulse = Math.sin(this._enterFx * 74) > 0.1 ? 1 : 0.3;
        this.fadeValue = Math.max(this.fadeValue, clamp(k * 1.15, 0, 1) * pulse);
        this.fadeColor = this._enterFxColor || [0.86, 0.92, 0.87];
      }
    }
    this.shake = Math.max(0, this.shake - dt * 2.2) * Math.exp(-dt * 2.0);
    this.flash = Math.max(0, this.flash - dt * (this.state === 'endingOut' ? 0.35 : 1.7));

    if (this.state === 'ending' && this._endingFlash > 0) {
      this._endingFlash = Math.max(0, this._endingFlash - dt * 1.5);
      if (this.cine) {
        this.cine.setOverlay({
          show: this._endingFlash > 0.012,
          flash: this._endingFlash,
          skip: false, cam: '', cap: '', title: '', sub: '',
        });
      }
    }
    if (this.state === 'playing' || this.state === 'dying') this.updateHud(dt);
    if (this.run && this.state === 'playing') {
      this.saveTick += dt;
      if (this.saveTick > 8) {
        this.saveTick = 0;
        if (this.run.checkpoint) this.persistRun();
      }
    }
    this.updateAudio(dt);
    this.renderFrame(dt);
  }

  updateAudio(dt) {
    if (!this.audio) return;
    const inCine = this.state === 'cutscene';
    const cineMode = inCine && this.cine && this.cine.active ? this.cine.mode : null;
    const inGame = !!(this.run && ['playing', 'paused', 'note', 'log', 'dying', 'cutscene'].includes(this.state));
    let musicMode = 'none';
    if (inCine) musicMode = cineMode === 'intro' ? 'intro' : cineMode === 'sighting' ? 'sighting' : 'cutscene';
    else if (this.state === 'playing') musicMode = 'play';
    else if (['paused', 'note', 'log'].includes(this.state)) musicMode = 'pause';
    else if (this.state === 'dying') musicMode = 'dying';
    else if (this.state === 'dead') musicMode = 'dead';
    else if (this.state === 'endingOut' || this.state === 'ending') musicMode = 'ending';
    else if (this.state === 'title') musicMode = 'title';
    const activeCam = this.cine && this.cine.ownScene ? this.cine.camera : this.camera;
    const fwd = this._tmpV.set(0, 0, -1).applyQuaternion(activeCam.quaternion);
    this.audio.update(dt, {
      active: this.state === 'playing' || inCine,
      paused: this.state !== 'playing' && this.state !== 'dying' && !inCine,
      events: this.state === 'playing' || (inCine && cineMode === 'sighting'),
      musicMode,
      level: this.layout ? this.layout.id : 'level0',
      zone: inGame ? (inCine ? 'normal' : this.simZone) : 'normal',
      buzz: this.state === 'playing' || this.state === 'dying' ? this.buzzLevel : 0,
      earsCovered: this.ears && this.state === 'playing',
      danger: inGame && !inCine ? this.postDanger : 0,
      sanity: inGame && this.run ? this.run.composure : 100,
      listenerPos: activeCam.position,
      listenerForward: { x: fwd.x, y: fwd.y, z: fwd.z },
    });
  }

  renderFrame(dt) {
    let fear = 0.07;
    let exhaust = 0;
    if (this.run && ['playing', 'paused', 'note', 'log', 'dying', 'dead', 'endingOut'].includes(this.state)) {
      fear = clamp(1 - this.run.composure / 100, 0, 1);
      exhaust = clamp(1 - this.stamina / 100, 0, 1) * (this.stamina < 40 ? 1 : 0.35);
    }
    if (this.state === 'title') { fear = 0.08; exhaust = 0; }
    if (this.state === 'ending') { fear = 0; exhaust = 0; }
    if (this.state === 'cutscene') { fear = 0.045; exhaust = 0; }
    let damage = 0;
    if (this.state === 'dying' && this.dying) {
      damage = this.dying.cause === 'hound' ? clamp(this.dying.damage || 0, 0, 1) : smoothstep(0.02, 0.55, this.dying.t) * 0.9;
    }
    let buzzFx = this.state === 'playing' || this.state === 'dying' ? this.buzzLevel : 0;
    if (this.ears && this.state === 'playing') buzzFx *= 0.35;
    let danger = this.state === 'title' ? 0 : this.postDanger;
    if (this.state === 'cutscene' && this.cine) {
      if (this.cine.mode === 'sighting') danger = 0.2 + 0.4 * smoothstep(1.3, 1.9, this.cine.t);
      else danger = 0;
    }
    // Render the right scene through the shared post chain.
    if (this.cine) {
      if (this.cine.ownScene && this.cine.scene) this.postfx.setScene(this.cine.scene, this.cine.camera);
      else this.postfx.setScene(this.scene, this.camera);
    }
    const p = {
      fear,
      danger,
      eyelock: this.state === 'title' ? 0 : this.eyelockGlow,
      buzz: buzzFx,
      red: this.zoneDamp.red,
      blackout: this.zoneDamp.blackout,
      exhaust,
      damage,
      flash: this.flash,
      flashColor: this.flashColor,
      fade: this.fadeValue,
      fadeColor: this.fadeColor,
    };
    this.postfx.render(this.time, p);
  }

  simulate(dt) {
    const run = this.run;
    if (!run || !this.layout || !this.world) return;
    const l1 = this.levelId === 'level1';
    const l2 = this.levelId === 'level2';
    run.time += dt;

    const cx = Math.floor(this.player.x / CELL);
    const cz = Math.floor(this.player.z / CELL);
    const zone = this.layout.cellType(cx, cz);

    // Level 2 zone names are namespaced so shared names (brick, storage) do not
    // suppress their first-entry toasts after Level 0 or Level 1.
    const zoneKey = l2 ? `l2:${zone}` : zone;
    if (!run.visitedZones.has(zoneKey)) {
      run.visitedZones.add(zoneKey);
      if (l1) {
        // Base Alpha is announced by its checkpoint toast; the other zones here.
        if (zone !== 'base' && ZONE_TOASTS_1[zone]) {
          this.toast(ZONE_TOASTS_1[zone], { kind: 'info', duration: 4600 });
        }
      } else if (l2) {
        // Arrival is announced by the level intro; the camp by its checkpoint.
        if (zone !== 'arrival' && zone !== 'camp' && ZONE_TOASTS_2[zone]) {
          this.toast(ZONE_TOASTS_2[zone], { kind: zone === 'hot' || zone === 'pump' ? 'warn' : 'info', duration: 4600 });
        }
      } else if (ZONE_TOASTS[zone]) {
        this.toast(ZONE_TOASTS[zone], { kind: zone === 'red' ? 'danger' : 'info', duration: 4600 });
      }
    }

    if (l1) this.checkLevel1Checkpoint(zone);
    else if (l2) this.checkLevel2Checkpoint(zone);
    else this.checkManilaCheckpoint(zone);

    // ---- Movement ----
    const k = this.keys;
    const moveF = (k.has('KeyW') ? 1 : 0) - (k.has('KeyS') ? 1 : 0);
    const moveR = (k.has('KeyD') ? 1 : 0) - (k.has('KeyA') ? 1 : 0);
    this.ears = !l1 && !l2 && k.has('KeyR');
    const shift = k.has('ShiftLeft') || k.has('ShiftRight');
    const fh = this._updateForwardHorizontal();
    const target = this.items.update(this.player, fh);
    this.targetItem = target;

    const ex = this.layout.exit;
    let breachNear = false;
    if (ex && ex.breach) {
      const bd = Math.hypot(this.player.x - ex.breach.x, this.player.z - ex.breach.z);
      breachNear = bd < 2.85 && zone === 'exit';
    }
    this.breach.near = breachNear;
    const holdingBreach = breachNear && !target && k.has('KeyE');
    if (holdingBreach) {
      this.breach.hold = clamp(this.breach.hold + dt / 1.85, 0, 1);
      this.shake = Math.max(this.shake, 0.03);
      if (this.breach.hold >= 1) { this.finishLevel(); return; }
    } else {
      this.breach.hold = Math.max(0, this.breach.hold - dt * 1.5);
    }

    // ---- Level 1 exit to Level 2: walk into the service passage threshold ----
    if (l1 && ex && ex.type === 'level2' && zone === 'exit2') {
      const td = Math.hypot(this.player.x - ex.x, this.player.z - ex.z);
      if (td < 1.75) { this.finishLevel1(); return; }
    }
    // ---- Level 2 exit to Level 3: walk through the red fire door ----
    if (l2 && ex && ex.type === 'level3' && zone === 'exit3') {
      // Tight trigger at the door itself, clear of the exit note and bottle.
      const td = Math.hypot(this.player.x - ex.x, this.player.z - ex.z);
      if (td < 1.05) { this.finishLevel2(); return; }
    }

    const moving = (moveF !== 0 || moveR !== 0) && !holdingBreach;
    this.sprinting = shift && moving && !this.crouch && !this.ears && this.stamina > 0 && !this.exhausted;
    let speed = 2.35;
    if (this.crouch) speed = 1.45;
    else if (this.ears) speed = 1.6;
    else if (this.sprinting) speed = 3.95;
    if (!moving) speed = 0;

    let dx = -Math.sin(this.yaw) * moveF + Math.cos(this.yaw) * moveR;
    let dz = -Math.cos(this.yaw) * moveF - Math.sin(this.yaw) * moveR;
    const dl = Math.hypot(dx, dz);
    if (dl > 1e-4) { dx /= dl; dz /= dl; } else { dx = 0; dz = 0; }
    this.vel.x = damp(this.vel.x, dx * speed, moving ? 13 : 17, dt);
    this.vel.z = damp(this.vel.z, dz * speed, moving ? 13 : 17, dt);
    if (Math.abs(this.vel.x) < 0.002) this.vel.x = 0;
    if (Math.abs(this.vel.z) < 0.002) this.vel.z = 0;
    const prevX = this.player.x;
    const prevZ = this.player.z;
    this.player.x += this.vel.x * dt;
    this.player.z += this.vel.z * dt;
    this.world.resolveCircle(this.player, 0.3);
    // Use where the player actually ended up: walking into a wall must not
    // count as movement for footsteps, noise, head-bob or the Hound.
    const movedDist = Math.hypot(this.player.x - prevX, this.player.z - prevZ);
    const realSp = dt > 1e-5 ? movedDist / dt : 0;

    // Stamina.
    if (this.sprinting && moving) {
      this.stamina = Math.max(0, this.stamina - 12 * dt);
      this.staminaDelay = 0.9;
      if (this.stamina <= 0) {
        this.exhausted = true;
        this.sprinting = false;
        this.toast('OUT OF BREATH — SLOW DOWN.', { kind: 'warn', duration: 2200 });
      }
    } else {
      this.staminaDelay -= dt;
      if (this.staminaDelay <= 0) this.stamina = Math.min(100, this.stamina + (this.crouch ? 22 : 16) * dt);
      if (this.exhausted && this.stamina > 28) this.exhausted = false;
    }

    // Footsteps, bob & noise.
    const kind = this.sprinting ? 'sprint' : this.crouch ? 'crouch' : 'walk';
    const strideLen = this.sprinting ? 1.42 : this.crouch ? 0.62 : 0.78;
    if (movedDist > 0.0002 && realSp > 0.35) {
      this.footAccum += movedDist;
      if (this.footAccum >= strideLen) {
        this.footAccum -= strideLen;
        const wet = l1 ? Math.random() < 0.38 : l2 ? (zone === 'hot' || zone === 'pump' || zone === 'cool' ? Math.random() < 0.55 : Math.random() < 0.24) : (zone === 'red' || zone === 'blackout' ? Math.random() < 0.45 : Math.random() < 0.2);
        this.audio.playStep(kind, wet);
        let loud = this.sprinting ? 0.95 : this.crouch ? 0.14 : 0.42;
        if (this.ears) loud *= 0.22;
        if (this.hound) this.hound.onNoise(this.player.x, this.player.z, clamp(loud, 0, 1), this.player);
      }
    } else {
      this.footAccum = Math.min(this.footAccum, strideLen * 0.6);
    }
    const bobRate = this.crouch ? 5.4 : this.sprinting ? 9.4 : 8.1;
    this.moveK = damp(this.moveK, realSp > 0.3 ? clamp(realSp / 2.35, 0, 1.3) : 0, 9, dt);
    this.bobPhase += dt * bobRate * clamp(realSp / 2.35, 0, 1.25);
    this.crouchBlend = damp(this.crouchBlend, this.crouch ? 1 : 0, 10, dt);

    this.updateCamera(dt);
    if (l1) {
      this.updateFlicker(dt, zone, run);
      this.updateCrates(dt);
    } else if (l2) {
      this.updateSteam(dt, zone, run);
    } else {
      this.updateSpike(dt, zone, run);
    }
    this.updateComposure(dt, zone, run);
    if (this.state !== 'playing') return;
    if (l1) this.updateShades(dt, zone, run);
    else if (!l2 && this.hound) this.updateHound(dt, zone, run);
  }

  // ---- Level 2: timed steam leaks and the camp checkpoint --------------------

  // Every harmful leak shares one clock with its shader: phase = (t + jet.phase)
  // mod jet.period. The last 0.85 s hisses as a warning; the burst burns for
  // jet.onTime seconds. Walls shoot along (dx,dz); floor vents burn in a circle.
  updateSteam(dt, zone, run) {
    const st = this.steam || (this.steam = freshSteam());
    const jets = this.layout.steamJets || [];
    const px = this.player.x, pz = this.player.z;
    const t = this.time;
    const yaw = this.yaw;
    const rx = Math.cos(yaw), rz = -Math.sin(yaw);
    st.hitCd = Math.max(0, (st.hitCd || 0) - dt);
    st.hitAge = (st.hitAge ?? 99) + dt;
    let warnLeft = 0, warnJet = null, burstLeft = 0, burstJet = null, burstDist = 99;
    let inCloud = false;
    for (const j of jets) {
      if (!j.harmful) continue;
      const cyc = Math.floor((t + j.phase) / j.period);
      const ph = ((t + j.phase) % j.period + j.period) % j.period;
      const dx = px - j.x, dz = pz - j.z;
      const dist = Math.hypot(dx, dz);
      const wall = j.kind === 'wall';
      // Signed distance inside the hazardous footprint (<= 0 means inside).
      let inside = 1e9;
      let pushX = 0, pushZ = 0;
      if (wall) {
        const dl = Math.hypot(j.dx, j.dz) || 1;
        const ux = j.dx / dl, uz = j.dz / dl;
        const along = dx * ux + dz * uz;
        const perp = Math.abs(dx * uz - dz * ux);
        const reach = j.radius || 2.2;
        const eAlong = Math.max(0.1 - along, along - reach);
        const ePerp = perp - 0.95;
        inside = Math.max(eAlong, ePerp);
        // Knockback: away from the nozzle, biased sideways off the jet axis.
        const back = along > 0.1 ? -1 : 1;
        const sideSign = (dx * uz - dz * ux) >= 0 ? 1 : -1;
        pushX = ux * back * 2.4 + uz * sideSign * 1.2;
        pushZ = uz * back * 2.4 - ux * sideSign * 1.2;
      } else {
        const hurt = 1.35;
        inside = dist - hurt;
        const inv = 1 / (dist || 1);
        pushX = dx * inv;
        pushZ = dz * inv;
      }
      const pl = Math.hypot(pushX, pushZ) || 1;
      pushX /= pl; pushZ /= pl;
      // Warning hiss during the last STEAM_WARN seconds before the wrap.
      if (ph >= j.period - STEAM_WARN) {
        const left = j.period - ph;
        const nearK = clamp(1 - dist / 11, 0, 1);
        if (nearK > 0.02 && (!warnJet || left < warnLeft)) { warnJet = j; warnLeft = left; }
        if (dist < 10 && j._warnCyc !== cyc) {
          j._warnCyc = cyc;
          const pan = clamp((dx * rx + dz * rz) / 8, -0.9, 0.9);
          this.audio.playSteamWarn(pan, 0.3 + 0.45 * nearK);
        }
      }
      // Burst.
      if (ph < j.onTime) {
        const left = j.onTime - ph;
        const nearK = clamp(1 - dist / 13, 0, 1);
        if (dist < 12) {
          if (!burstJet || left > burstLeft) { burstJet = j; burstLeft = left; burstDist = dist; }
        }
        if (dist < 13 && j._burstCyc !== cyc) {
          j._burstCyc = cyc;
          const pan = clamp((dx * rx + dz * rz) / 9, -0.9, 0.9);
          this.audio.playSteamBurst(pan, 0.35 + 0.6 * nearK);
          if (dist < 9) this.shake = Math.max(this.shake, 0.16 * nearK);
        }
        const canBurn = zone !== 'camp' && st.hitCd <= 0 && inside <= 0.12;
        if (inCloud || inside <= 0.2) inCloud = true;
        if (canBurn) {
          st.hitCd = 1.15;
          st.hitAge = 0;
          st.lastHit = j.id;
          run.composure = clamp(run.composure - (j.damage || 14), 0, 100);
          // Scald knockback: shove the player clear of the cloud and resolve walls.
          const push = 0.42;
          this.player.x += pushX * push;
          this.player.z += pushZ * push;
          this.world.resolveCircle(this.player, 0.3);
          this.vel.x += pushX * 2.2;
          this.vel.z += pushZ * 2.2;
          this.flash = Math.max(this.flash, 0.34);
          this.flashColor = [1, 0.8, 0.62];
          this.shake = Math.max(this.shake, 0.62);
          this.toast('SCALDED BY STEAM — STEP OUT OF THE CLOUD. FIND COOL AIR OR THE CAMP.', { kind: 'danger', duration: 3000 });
        }
      }
    }
    st.warnJet = warnJet ? warnJet.id : null;
    st.warnLeft = warnJet ? warnLeft : 0;
    st.burstJet = burstJet ? burstJet.id : null;
    st.burstLeft = burstJet ? burstLeft : 0;
    st.burstDist = burstDist;
    st.safe = !inCloud;
  }

  checkLevel2Checkpoint(zone) {
    const run = this.run;
    const camp = this.layout.camp;
    if (zone !== 'camp' || !camp) return;
    const cp = run.checkpoint;
    if (cp && cp.level === 'level2' && /camp/i.test(cp.label || '')) return;
    run.checkpoint = {
      x: camp.respawn.x, z: camp.respawn.z, yaw: camp.respawn.yaw,
      label: camp.label, level: 'level2', at: Math.round(run.time),
    };
    this.audio.playPickup();
    this.toast('CHECKPOINT — AIDING STRAGGLERS CAMP. NOTHING HUNTS YOU HERE. GAME SAVED.', { kind: 'good', duration: 5400 });
    this.persistRun();
  }

  // ---- Level 1: Flickering cycle, crates, duller shades, checkpoints --------

  // The Flickering: strip lights stutter (warn), die (dark) while dullers come
  // out, then struggle back on (return) and a few crates appear behind your back.
  updateFlicker(dt, zone, run) {
    const f = this.flicker;
    const inBase = zone === 'base';
    switch (f.phase) {
      case 'idle': {
        f.dark = 0;
        if (!inBase) {
          f.cooldown -= dt;
          if (f.cooldown <= 0) {
            f.phase = 'warn';
            f.timer = 4.2;
            f.cue1 = false;
            this.audio.playWhoosh(0.45);
            this.toast('THE LIGHTS STUTTER — FLICKERING INCOMING. REACH BASE ALPHA OR A SMALL ROOM. DO NOT RUN.', { kind: 'warn', duration: 4200 });
          }
        } else {
          f.cooldown = Math.max(f.cooldown, 10);
        }
        break;
      }
      case 'warn': {
        // Base Alpha's lamps never fail: a Flickering that starts outside is cut
        // short the moment you get inside.
        if (inBase) {
          f.phase = 'idle'; f.dark = 0; f.cue1 = false;
          f.cooldown = 9 + Math.random() * 5;
          break;
        }
        f.timer -= dt;
        const k = clamp(1 - f.timer / 4.2, 0, 1);
        // Escalating light stutter; the panels dim harder as the timer runs out.
        f.dark = k * 0.22 * (Math.sin(this.time * (9 + k * 22)) > 0 ? 0.4 + 0.6 * k : 0.15 + 0.5 * k);
        if (k > 0.45 && !f.cue1) {
          f.cue1 = true;
          this.audio.playScratch(0, 0.35);
          this.audio.playWhoosh(0.5);
        }
        if (f.timer <= 0) {
          f.phase = 'dark';
          const dur = 12 + Math.random() * 4.5;
          f.timer = dur;
          f.dark = 1;
          f.count = (run.flickers || 0) + 1;
          run.flickers = f.count;
          f.maxShades = Math.min(4, 2 + Math.floor((f.count - 1) / 2));
          f.drip = 1.2 + Math.random() * 2.5;
          this.audio.playScratch(0, 0.5);
          this.audio.playWhoosh(0.7);
          this.audio.playWhisper(0, 0.5);
          this.shake = Math.max(this.shake, 0.22);
          this.flash = Math.max(this.flash, 0.2);
          this.flashColor = [0.6, 0.72, 0.9];
          if (this.shades) this.shades.spawnTimer = 0.9;
          this.toast('BLACKOUT — LIGHT OFF. REACH BASE ALPHA OR A SMALL ROOM. DO NOT RUN.', { kind: 'danger', duration: 4600 });
        }
        break;
      }
      case 'dark': {
        f.timer -= dt;
        f.dark = 1;
        f.drip -= dt;
        // Sparse audio cues during the dark so the silence never settles.
        if (f.drip <= 0) {
          f.drip = 3.4 + Math.random() * 4.2;
          if (Math.random() < 0.55) this.audio.playWhisper(clamp((Math.random() - 0.5) * 1.4, -0.8, 0.8), 0.36);
          else this.audio.playCreak(clamp((Math.random() - 0.5) * 1.2, -0.8, 0.8), 0.32);
        }
        if (f.timer <= 0) {
          f.phase = 'return';
          f.timer = 1.6;
        }
        break;
      }
      case 'return': {
        f.timer -= dt;
        const k = clamp(1 - f.timer / 1.6, 0, 1);
        f.dark = 1 - k;
        if (!f.cue1) {
          f.cue1 = true;
          this.audio.playWhoosh(0.75);
          this.audio.playScratch(0, 0.28);
          this._refreshCrates(2 + (Math.random() < 0.5 ? 1 : 0));
          this.flash = Math.max(this.flash, 0.32);
          this.flashColor = [0.92, 0.98, 0.94];
        }
        if (f.timer <= 0) {
          f.phase = 'idle';
          f.dark = 0;
          f.cooldown = 38 + Math.random() * 14;
          f.cue1 = false;
        }
        break;
      }
      default:
        f.phase = 'idle';
        f.dark = 0;
        f.cooldown = 24;
    }
    this._updateDrawCue(dt, zone);
    this.flickerDark = damp(this.flickerDark, f.dark, f.phase === 'dark' ? 14 : 9, dt);
    if (f.dark === 0 && this.flickerDark < 0.002) this.flickerDark = 0;
  }

  // Light and running draw the dullers: make that legible with a danger toast
  // when either starts during a Halls blackout.
  _updateDrawCue(dt, zone) {
    const cue = this._drawCue || (this._drawCue = { light: false, run: false, cd: 0 });
    if (!(this.flicker.phase === 'dark' && L1_HUNT_ZONES.has(zone))) {
      cue.light = false;
      cue.run = false;
      cue.cd = 0;
      return;
    }
    cue.cd = Math.max(0, cue.cd - dt);
    const light = !!this.lightOn;
    const run = !!this.sprinting;
    const startsLight = light && !cue.light;
    const startsRun = run && !cue.run;
    if ((startsLight || startsRun) && cue.cd <= 0) {
      let msg;
      if (light && run) {
        msg = 'LIGHT AND RUNNING — THE DULLERS ARE DRAWN TO YOU. THEY MOVE FASTER AND COME SOONER. [F] LIGHT OFF · STOP RUNNING.';
      } else if (light) {
        msg = 'YOUR LIGHT CUTS THE DARK — THE DULLERS ARE DRAWN TO IT. THEY MOVE FASTER. [F] SWITCH IT OFF.';
      } else {
        msg = 'YOUR RUNNING ECHOES — THE DULLERS ARE DRAWN TO IT. THEY COME SOONER. STOP RUNNING.';
      }
      this.toast(msg, { kind: 'danger', duration: 3900 });
      this.audio.playWhisper(0, light ? 0.55 : 0.36);
      if (light) this.audio.playScratch(0, 0.24);
      cue.cd = 3.2;
    }
    cue.light = light;
    cue.run = run;
  }

  updateShades(dt, zone, run) {
    const sh = this.shades;
    if (!sh) return;
    this._updateForwardHorizontal();
    const inHunt = L1_HUNT_ZONES.has(zone);
    sh.update(dt, this.time, {
      px: this.player.x,
      pz: this.player.z,
      fx: this._fh.x,
      fz: this._fh.z,
      dark: this.flickerDark,
      phase: this.flicker.phase,
      inHunt,
      lightOn: this.lightOn,
      sprinting: this.sprinting,
      alive: this.state === 'playing',
      maxShades: this.flicker.maxShades || 3,
      flickerCount: this.flicker.count || 0,
    });
  }

  // Crates appear and vanish when nobody is looking: reposition inactive crates
  // out of sight (and behind the player) after a Flickering event.
  _refreshCrates(count) {
    const layout = this.layout;
    if (!layout || !layout.crates || !this.items) return;
    const fx = -Math.sin(this.yaw), fz = -Math.cos(this.yaw);
    const px = this.player.x, pz = this.player.z;
    const spots = layout.crates.filter((c) => !c.active);
    if (!spots.length) return;
    // Shuffle with Math.random for variety between flickers.
    for (let i = spots.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [spots[i], spots[j]] = [spots[j], spots[i]];
    }
    let shown = 0;
    for (const c of spots) {
      if (shown >= count) break;
      const dx = c.x - px, dz = c.z - pz;
      const dist = Math.hypot(dx, dz);
      // Keep them a short walk away and preferably outside the view cone.
      if (dist < 5.5 || dist > 34) continue;
      const dot = (dx * fx + dz * fz) / dist;
      if (dot > 0.1 && dist < 18) continue;
      c.opened = false;
      layout.setCrateActive(c, true);
      shown++;
    }
    // If few qualified, fall back to any inactive crate not in view.
    if (shown < count) {
      for (const c of spots) {
        if (shown >= count) break;
        if (c.active) continue;
        const dx = c.x - px, dz = c.z - pz;
        const dist = Math.hypot(dx, dz);
        if (dist < 3.2) continue;
        const dot = (dx * fx + dz * fz) / Math.max(dist, 0.01);
        if (dot > 0.3 && dist < 16) continue;
        c.opened = false;
        layout.setCrateActive(c, true);
        shown++;
      }
    }
    this.items.syncCrates();
  }

  // Unopened crates left behind your back disappear once you stop looking.
  updateCrates(dt) {
    if (this.crateTimer > 0) {
      this.crateTimer -= dt;
      return;
    }
    const layout = this.layout;
    if (!layout || !layout.crates || !this.items) { this.crateTimer = 2.5; return; }
    this.crateTimer = 2.2 + Math.random() * 1.6;
    const fx = -Math.sin(this.yaw), fz = -Math.cos(this.yaw);
    const px = this.player.x, pz = this.player.z;
    let changed = false;
    for (const c of layout.crates) {
      if (!c.active || c.opened) continue;
      // Never vanish the crate the player is standing at.
      const dist = Math.hypot(c.x - px, c.z - pz);
      if (dist < 3.6) continue;
      const dot = ((c.x - px) * fx + (c.z - pz) * fz) / dist;
      if (dot < -0.25 && Math.random() < 0.16) {
        layout.setCrateActive(c, false);
        changed = true;
      }
    }
    if (changed) this.items.syncCrates();
  }

  checkLevel1Checkpoint(zone) {
    const run = this.run;
    if (zone !== 'base' || !this.layout.base) return;
    const cp = run.checkpoint;
    const here = Math.hypot(this.player.x - this.layout.base.respawn.x, this.player.z - this.layout.base.respawn.z);
    // Only re-mark when the player is actually inside the base and the mark is not already Base Alpha.
    if (here > 7.5) return;
    if (cp && cp.level === 'level1' && /base alpha/i.test(cp.label || '') && run.baseSaved) return;
    run.baseSaved = true;
    run.checkpoint = {
      x: this.layout.base.respawn.x, z: this.layout.base.respawn.z, yaw: this.layout.base.respawn.yaw,
      label: 'M.E.G. Base Alpha', level: 'level1', at: Math.round(run.time),
    };
    this.audio.playPickup();
    if (!cp || cp.label !== 'M.E.G. Base Alpha') {
      this.toast('CHECKPOINT — M.E.G. BASE ALPHA. THE LAMPS STAY LIT HERE. GAME SAVED.', { kind: 'good', duration: 5400 });
    }
    this.persistRun();
  }

  updateCamera(dt) {
    const speedK = this.moveK;
    const sprintMul = this.sprinting ? 1.12 : 1;
    const bobY = Math.sin(this.bobPhase * 2) * 0.024 * speedK * sprintMul * (1 - 0.45 * this.crouchBlend);
    const sway = Math.sin(this.bobPhase) * 0.014 * speedK * (1 - 0.3 * this.crouchBlend);
    const eyeTarget = lerp(EYE_HEIGHT, CROUCH_EYE_HEIGHT, this.crouchBlend);
    this.eyeH = damp(this.eyeH, eyeTarget, 12, dt);
    const rightX = Math.cos(this.yaw);
    const rightZ = -Math.sin(this.yaw);
    let py = this.eyeH + bobY;
    const fear = this.run ? clamp(1 - this.run.composure / 100, 0, 1) : 0;
    const buzzShake = (this.ears ? 0 : this.buzzLevel) * 0.0045;
    const camYaw = this.yaw + Math.sin(this.time * 0.9) * 0.006 * fear + this.shake * 0.02 * Math.sin(this.time * 61);
    const camPitch = this.pitch + Math.cos(this.bobPhase * 2) * 0.006 * speedK + Math.sin(this.time * 1.3) * 0.005 * fear +
      this.shake * 0.02 * Math.sin(this.time * 73) + Math.sin(this.time * 37) * buzzShake;
    let roll = Math.sin(this.bobPhase) * 0.008 * speedK + Math.sin(this.time * 0.7) * 0.008 * fear +
      this.shake * 0.035 * Math.sin(this.time * 47) + Math.sin(this.time * 29) * buzzShake * 1.8;
    // Leaning into the breach while holding E.
    if (this.breach.hold > 0.01 && this.breach.near) {
      const h = this.breach.hold;
      py += Math.sin(this.time * 9) * 0.007 * h;
      roll += Math.sin(this.time * 13) * 0.018 * h;
    }
    this.camera.position.set(this.player.x + rightX * sway, py, this.player.z + rightZ * sway);
    this.camera.rotation.set(camPitch, camYaw, roll);
    this._updateForwardVec();
  }

  updateSpike(dt, zone, run) {
    const sp = this.spike;
    const safe = zone === 'manila' || zone === 'blackout' || zone === 'dark';
    if ((sp.phase === 'warn' || sp.phase === 'peak') && safe) {
      sp.phase = 'fade';
      sp.timer = Math.min(sp.timer, 0.9);
      sp.cooldown = 5.5;
    }
    switch (sp.phase) {
      case 'idle':
        sp.target = 0;
        if (safe) {
          sp.cooldown = Math.max(sp.cooldown, 4.0);
        } else {
          sp.cooldown -= dt;
          if (sp.cooldown <= 0) {
            sp.phase = 'warn';
            sp.timer = 2.6;
            this.toast('LIGHT SPIKE INCOMING — HOLD [R] TO COVER YOUR EARS', { kind: 'warn', duration: 3400 });
          }
        }
        break;
      case 'warn':
        sp.timer -= dt;
        sp.target = 0.04 + 0.42 * clamp(1 - sp.timer / 2.6, 0, 1);
        if (sp.timer <= 0) { sp.phase = 'peak'; sp.timer = 4.2; }
        break;
      case 'peak':
        sp.timer -= dt;
        sp.target = clamp(0.8 + 0.14 * Math.sin(this.time * 17.3) + 0.07 * Math.sin(this.time * 43.1), 0.5, 1);
        if (sp.timer <= 0) { sp.phase = 'fade'; sp.timer = 1.5; }
        break;
      case 'fade':
        sp.timer -= dt;
        sp.target = 0.78 * Math.max(0, sp.timer / 1.5);
        if (sp.timer <= 0) {
          sp.phase = 'idle';
          sp.timer = 0;
          sp.target = 0;
          sp.cooldown = 50 + Math.random() * 18;
        }
        break;
      default:
        sp.phase = 'idle';
        sp.target = 0;
    }
    this.buzzLevel = damp(this.buzzLevel, sp.target, sp.phase === 'peak' ? 18 : 9, dt);
    if (sp.target === 0 && this.buzzLevel < 0.002) this.buzzLevel = 0;

    if (sp.phase === 'peak' && this.buzzLevel > 0.2) {
      if (this.ears) {
        run.composure = Math.min(100, run.composure + 0.75 * dt);
      } else {
        run.composure -= 8.6 * this.buzzLevel * dt;
        this.shake = Math.max(this.shake, 0.045 * this.buzzLevel);
      }
    }
    return this.buzzLevel;
  }

  updateComposure(dt, zone, run) {
    let delta = 0;
    const l1 = this.levelId === 'level1';
    const l2 = this.levelId === 'level2';
    if (l1) {
      const dark = this.flickerDark > 0.55;
      const inHall = zone === 'hall';
      const inCorridor = zone === 'corridor';
      const inPassage = zone === 'exit2';
      if (zone === 'base') delta += 9.0;
      else if (inHall) delta += dark ? -2.2 : 0.15;
      else if (inPassage) delta += dark ? -1.2 : -0.5;
      else if (inCorridor) delta += dark ? -0.9 : 0.35;
      else delta += 0.35;
      // Standing in the dark with the camcorder light on draws the dullers.
      if ((inHall || inCorridor || inPassage) && dark && this.lightOn) delta -= 0.5;
    } else if (l2) {
      // Level 2: heat and brownouts wear the nerve down; cool air and the camp restore it.
      if (zone === 'camp') delta += 9.0;
      else if (zone === 'hot' || zone === 'pump') delta += -1.15;
      else if (zone === 'brownout') delta += this.lightOn ? -0.35 : -0.5;
      else if (zone === 'cool') delta += 0.45;
      else if (zone === 'tram' || zone === 'storage') delta += 0.05;
      else if (zone === 'exit3') delta += 0.2;
      else delta += 0.12;
    } else {
      if (zone === 'blackout' || zone === 'dark') delta += this.lightOn ? -0.35 : -1.5;
      else if (zone === 'red') delta += -1.1;
      else if (zone === 'manila') delta += 11.0;
      else if (zone === 'exit') delta += -0.25;
      else if (zone === 'wet') delta += -0.35;
      else if (zone === 'storage') delta += 0.0;
      else delta += 0.12;
    }

    const h = this.hound;
    if (h && h.active && zone !== 'manila') {
      const d = Math.hypot(this.player.x - h.x, this.player.z - h.z);
      if (h.state === 'chase') delta -= 2.1 * clamp(1.2 - d / 22, 0.25, 1);
      else if (h.state === 'eyelock') delta -= 0.9 * clamp(1.1 - d / 20, 0.2, 1);
      else if ((h.state === 'stalk' || h.state === 'investigate') && d < 11) delta -= 0.5;
    }
    if (l1 && this.shades && zone !== 'base') {
      const nd = this.shades.nearestDist;
      if (nd < 9) delta -= clamp(1 - nd / 9, 0, 1) * (this.flickerDark > 0.55 ? 1.6 : 0.6);
    }
    run.composure = clamp(run.composure + delta * dt, 0, 100);
    if (run.composure <= 50 && !run.warned50) {
      run.warned50 = true;
      if (l1) {
        this.toast(zone === 'hall'
          ? 'YOUR HANDS ARE SHAKING. FIND A GREEN EXIT SIGN — OR M.E.G. BASE ALPHA. DRINK [Q].'
          : 'YOUR HANDS ARE SHAKING. BASE ALPHA IS YOUR SAFE BED. DRINK [Q].', { kind: 'warn', duration: 4400 });
      } else if (l2) {
        this.toast(zone === 'hot' || zone === 'pump'
          ? 'YOUR HANDS ARE SHAKING. THE HEAT IS TOO MUCH. FIND COOL AIR OR THE AIDING STRAGGLERS CAMP. DRINK [Q].'
          : 'YOUR HANDS ARE SHAKING. FIND THE COOL VENT PASSAGE OR THE CAMP. DRINK [Q].', { kind: 'warn', duration: 4400 });
      } else {
        this.toast('YOUR HANDS ARE SHAKING. FIND THE MANILA ROOM. DRINK [Q].', { kind: 'warn', duration: 4200 });
      }
    }
    if (run.composure <= 25 && !run.warned25) {
      run.warned25 = true;
      this.toast(l1
        ? 'EVERYTHING IS TOO CLOSE. YOU NEED ALMOND WATER — [Q] — OR A WARM LAMP AT BASE ALPHA.'
        : l2
          ? 'EVERYTHING IS TOO HOT. YOU NEED ALMOND WATER — [Q] — OR THE LAMPS AT THE CAMP.'
          : 'EVERYTHING IS TOO LOUD. YOU NEED ALMOND WATER — [Q].', { kind: 'danger', duration: 4200 });
    }
    if (run.composure > 60) run.warned50 = false;
    if (run.composure > 35) run.warned25 = false;
    if (run.composure <= 0) {
      let cause;
      if (l1) cause = (L1_HUNT_ZONES.has(zone) && this.flickerDark > 0.5) || (this.shades && this.shades.nearestDist < 6 && this.flickerDark > 0.5) ? 'shade' : 'collapse';
      else if (l2) cause = this.steam && this.steam.hitAge < 2.5 ? 'steam' : 'collapse';
      else cause = this.buzzLevel > 0.15 && !this.ears ? 'buzz' : 'collapse';
      this.die(cause);
    }
  }

  computeManilaRespawn() {
    const m = this.layout.manila;
    if (!m) return { x: this.layout.spawn.x, z: this.layout.spawn.z, yaw: 0 };
    const [dx, dz] = DIR_VEC[m.portalSide];
    const x = m.center.x - dx * 1.25;
    const z = m.center.z - dz * 1.25;
    const yaw = Math.atan2(-dx, -dz);
    return { x, z, yaw };
  }

  checkManilaCheckpoint(zone) {
    const run = this.run;
    if (zone !== 'manila' || run.checkpoint || !this.layout.manila) return;
    const cp = this.computeManilaRespawn();
    run.checkpoint = { x: cp.x, z: cp.z, yaw: cp.yaw, label: 'Manila Room', at: Math.round(run.time) };
    this.audio.playPickup();
    this.toast('CHECKPOINT — THE MANILA ROOM. IT WILL NOT FOLLOW YOU IN HERE. GAME SAVED.', { kind: 'good', duration: 5400 });
    this.persistRun();
  }

  updateHound(dt, zone, run) {
    const h = this.hound;
    const pcx = Math.floor(this.player.x / CELL);
    const pcz = Math.floor(this.player.z / CELL);
    const ridx = this.layout.routeAt(pcx, pcz);

    // Scheduled appearance (first stalk, or after waking up).
    if (!h.activated && this.houndTriggered) {
      if (this.houndCooldown > 0) this.houndCooldown -= dt;
      if (this.houndCooldown <= 0 && zone !== 'manila') {
        h.activate(this.player);
        if (h.activated) {
          this.toast('A HOWL ROLLS THROUGH THE WALLS. IT KNOWS YOU ARE HERE.', { kind: 'danger', duration: 5200 });
        } else {
          this.houndCooldown = 2.5;
        }
      }
    }

    // Story trigger: after the Hound note, deep along the route, or after a long wander.
    if (!this.houndTriggered && zone !== 'manila') {
      const archIdx = this.layout.arch ? this.layout.arch.index : 4;
      const readHound = run.notesRead.has('hound');
      const deepEnough = ridx !== undefined && ridx >= archIdx + 4;
      if ((readHound && ridx !== undefined && ridx >= archIdx + 2) || deepEnough || run.time > 95) {
        this.houndTriggered = true;
        // First time: a short cinematic sighting if a clear corridor view exists.
        if (!run.sightingSeen && this.tryStartSighting(ridx)) return;
        this.houndCooldown = 0.9;
      }
    }

    // Entering the exit chamber starts the scripted final chase.
    if (zone === 'exit' && !run.exitEntered) {
      run.exitEntered = true;
      this.houndTriggered = true;
      this.houndCooldown = 0;
      h.triggerFinalChase(this.player);
      this.toast('IT IS COMING. HOLD ITS EYES, THEN HOLD [E] AT THE FLICKERING WALL.', { kind: 'danger', duration: 5600 });
    }

    const prevState = h.state;
    this._updateForwardVec();
    h.update(dt, this.time, {
      player: this.player,
      cameraPos: this.camera.position,
      cameraDir: this._fwd,
      playerZone: zone,
      crouching: this.crouch || this.crouchBlend > 0.5,
      lightOn: this.lightOn,
    });
    if (h.state !== prevState) this.onHoundStateChange(prevState, h.state, h);
    this.lastHoundState = h.state;

    // Attack lands after the lunge commits.
    if (h.state === 'attack') {
      const d = Math.hypot(this.player.x - h.x, this.player.z - h.z);
      if (h.attackTimer > 0.3 && d < 2.55) this.die('hound');
    }
  }

  // First Entity 8 encounter: freeze the run, frame the Hound at the end of a
  // corridor, let it twitch, rear and dart into the dark, then hand control back.
  tryStartSighting(ridx) {
    if (!this.hound || !this.world || !this.layout || !this.cine) return false;
    const h = this.hound;
    const route = this.layout.route;
    const pcx = Math.floor(this.player.x / CELL);
    const pcz = Math.floor(this.player.z / CELL);
    const candidates = [];
    if (ridx !== undefined) {
      for (let d = 2; d <= 5; d++) {
        const i = ridx + d;
        if (i < route.length - 1) candidates.push(route[i]);
      }
    }
    for (let dz = -5; dz <= 5; dz++) {
      for (let dx = -5; dx <= 5; dx++) {
        const man = Math.abs(dx) + Math.abs(dz);
        if (man < 3 || man > 6) continue;
        candidates.push({ x: pcx + dx, z: pcz + dz });
      }
    }
    for (const c of candidates) {
      const type = this.layout.cellType(c.x, c.z);
      if (['manila', 'red', 'exit', 'wet', 'storage', 'dark'].includes(type)) continue;
      const hx = (c.x + 0.5) * CELL;
      const hz = (c.z + 0.5) * CELL;
      const d = Math.hypot(hx - this.player.x, hz - this.player.z);
      if (d < 4.2 || d > 11.5) continue;
      if (!this.world.hasLOS(this.player.x, this.player.z, hx, hz, true)) continue;
      const wantYaw = Math.atan2(-(hx - this.player.x), -(hz - this.player.z));
      const dyaw = Math.atan2(Math.sin(wantYaw - this.yaw), Math.cos(wantYaw - this.yaw));
      if (Math.abs(dyaw) > 1.2) continue;
      if (!h._pathExists(pcx, pcz, c.x, c.z)) continue;
      const houndYaw = Math.atan2(this.player.x - hx, this.player.z - hz);
      const pos = { x: hx, z: hz };
      this.world.resolveCircle(pos, 0.42);
      h.x = pos.x; h.z = pos.z;
      h.yaw = houndYaw;
      h.activated = true;
      h.root.visible = true;
      h.root.position.set(h.x, 0, h.z);
      h.root.rotation.y = h.yaw;
      h.state = 'stalk';
      h.speed = 0; h.waypoints = []; h.repathTimer = 0; h.idleTimer = 0;
      h.gaze = 0; h.gazeHold = 0; h.gazeImmune = 99; h.finalChase = false;
      h.distance = d;
      h.model.cur.rear = 0;
      h.lastKnown = { x: this.player.x, z: this.player.z };
      this.run.sightingSeen = true;
      this.simZone = this.layout.cellType(pcx, pcz);
      this.keys.clear();
      this.vel.x = 0; this.vel.z = 0;
      this.breach.hold = 0;
      this.crouch = false; this.ears = false; this.sprinting = false;
      this.state = 'cutscene';
      this.last = performance.now();
      this.updateLockHint();
      this.cine.startSighting({
        hx: pos.x, hz: pos.z, houndYaw,
        dartX: Math.cos(houndYaw), dartZ: -Math.sin(houndYaw),
      });
      return true;
    }
    return false;
  }

  onHoundStateChange(prev, cur, h) {
    if (cur === 'eyelock' && prev !== 'eyelock') {
      this.toast('IT STOPPED — HOLD ITS EYES. DO NOT LOOK AWAY.', { kind: 'danger', duration: 2400 });
    } else if (cur === 'chase' && prev !== 'chase') {
      this.toast(prev === 'eyelock' ? 'IT SHRIEKS AND LUNGES. RUN.' : 'IT SEES YOU — RUN, OR STARE IT DOWN.', { kind: 'danger', duration: 2800 });
    } else if (prev === 'chase' && cur === 'investigate') {
      this.toast('IT LOST YOU. STAY QUIET AND KEEP MOVING.', { kind: 'good', duration: 3200 });
    } else if (cur === 'retreat' && prev === 'eyelock') {
      this.toast('IT IS BACKING OFF. GO — QUIETLY.', { kind: 'good', duration: 3200 });
    }
  }

  computeDanger() {
    if (!this.run) return 0;
    if (this.levelId === 'level1') {
      let v = 0;
      const fd = this.flickerDark || 0;
      if (this.flicker.phase === 'warn') v = Math.max(v, 0.12 + 0.2 * (1 - clamp(this.flicker.timer / 4.2, 0, 1)));
      if (fd > 0.1) v = Math.max(v, fd * 0.34);
      const sh = this.shades;
      if (sh && sh.nearestDist < 12) v = Math.max(v, clamp(1 - sh.nearestDist / 12, 0, 1) * 0.85 * clamp(fd, 0.2, 1));
      return clamp(v, 0, 1);
    }
    if (this.levelId === 'level2') {
      // Level 2 tension comes from the steam leaks, not from a pursuer.
      const st = this.steam;
      if (!st) return 0;
      let v = 0;
      if (st.warnLeft > 0) v = Math.max(v, 0.1 + 0.16 * clamp(1 - st.warnLeft / STEAM_WARN, 0, 1));
      if (st.burstLeft > 0) {
        const near = clamp(1 - (st.burstDist ?? 99) / 10, 0, 1);
        v = Math.max(v, st.safe ? 0.2 + 0.3 * near : 0.75);
      }
      if (st.hitAge < 1.6) v = Math.max(v, 0.85 * clamp(1 - st.hitAge / 1.6, 0, 1));
      return clamp(v, 0, 1);
    }
    if (!this.hound || !this.hound.active) return 0;
    if (this.simZone === 'manila') return 0.04;
    const h = this.hound;
    const d = typeof h.distance === 'number' ? h.distance : Math.hypot(this.player.x - h.x, this.player.z - h.z);
    const near = clamp(1 - d / 15, 0, 1);
    let v = 0;
    switch (h.state) {
      case 'chase': v = 0.5 + 0.5 * near; break;
      case 'eyelock': v = 0.42 + 0.4 * near; break;
      case 'attack': v = 1; break;
      case 'investigate': v = 0.16 + 0.34 * near; break;
      case 'stalk': v = 0.08 + 0.38 * near; break;
      case 'retreat': v = 0.1 * near; break;
      default: v = 0;
    }
    return clamp(v, 0, 1);
  }

  skipDying() {
    if (this.state !== 'dying' || !this.dying || this.dying.cause !== 'hound') return;
    if (this.dying.t < 0.4) return;
    this.showDeath('hound');
  }

  // Stage the kill: the Hound leaps in from where it attacked, the camera is
  // knocked onto the carpet, and the whole thing plays as a short film.
  _beginHoundKill() {
    const h = this.hound;
    const px = this.player.x, pz = this.player.z;
    let nx = -Math.sin(this.yaw), nz = -Math.cos(this.yaw);
    let len = 1.5;
    if (h) {
      const dx = h.x - px, dz = h.z - pz;
      const dl = Math.hypot(dx, dz);
      if (dl > 0.2 && dl < 4.5) { nx = dx / dl; nz = dz / dl; len = dl; }
    }
    let D = clamp(len, 1.3, 1.65);
    for (let i = 0; i < 4; i++) {
      const tx = px + nx * D, tz = pz + nz * D;
      const pt = { x: tx, z: tz };
      const hit = this.world && this.world.resolveCircle(pt, 0.5);
      if (!hit || Math.hypot(pt.x - tx, pt.z - tz) < 0.25) break;
      D = Math.max(0.95, D - 0.22);
    }
    const floor = { x: px - nx * 0.38, z: pz - nz * 0.38 };
    if (this.world) this.world.resolveCircle(floor, 0.22);
    const yaw = Math.atan2(-nx, -nz);
    this.dying.kill = {
      nx, nz, D0: D, yawToHound: yaw,
      startYaw: this.yaw, startPitch: this.pitch, startEye: this.eyeH || EYE_HEIGHT,
      floorX: floor.x, floorZ: floor.z,
    };
    if (h) {
      h.activated = true;
      h.root.visible = true;
      h.x = px + nx * D; h.z = pz + nz * D; h.yaw = yaw;
      h.root.position.set(h.x, 0, h.z);
      h.root.rotation.y = yaw;
      h.state = 'attack';
      h.speed = 0;
      h.model.cur.rear = 0.3; h.model.cur.jaw = 0.95; h.model.cur.lunge = 0.35; h.model.cur.headPitch = -0.1;
      h.debugLabel = 'kill';
    }
    this.camera.fov = 72;
    this.camera.updateProjectionMatrix();
    this._el.hud.classList.add('hidden');
    this._el.lockhint.classList.add('hidden');
    if (this.cine) this.cine.setOverlay({ show: true, cam: 'REC · LEVEL 0 · 02:47 AM', cap: '', skip: true, flash: 0 });
    if (this.audio) {
      // The attack growl already fired from _startAttack; only add the body hit.
      this.audio.cue('impact', { gain: 0.55, rate: 1.15 });
    }
  }

  _simulateHoundKill(dt, d, h) {
    const T = d.t, K = d.kill, ev = d.ev;
    if (T >= 3.6) { this.showDeath('hound'); return; }
    const px = this.player.x, pz = this.player.z;

    // ---- Hound performance (direct, scripted pose) ----
    let D, rear, jaw, headPitch, headYaw = 0, lunge, hop = 0;
    if (T < 0.28) {
      // It leaps in from where it attacked and lands over the fallen camera.
      const k = smoothstep(0, 0.28, T);
      D = lerp(K.D0 + 0.45, 1.34, k);
      rear = lerp(0.3, 0.75, k); jaw = 1.0; lunge = lerp(0.3, 0.5, k);
      headPitch = -0.08; hop = 0.12 * Math.sin(k * Math.PI);
    } else if (T < 1.4) {
      // It drops onto its forepaws and brings its face down to the lens.
      const k = smoothstep(0.28, 0.85, T);
      D = lerp(1.34, 1.12, k);
      rear = lerp(0.75, 0.04, k);
      jaw = lerp(0.92, 0.56, k) + 0.05 * Math.sin(T * 11) * smoothstep(0.5, 0.9, T);
      jaw = lerp(jaw, 1.0, smoothstep(1.15, 1.4, T));
      lunge = lerp(0.5, 0.82, k) + 0.15 * smoothstep(1.15, 1.4, T);
      headPitch = lerp(-0.08, 0.64, smoothstep(0.35, 1.1, T)) + 0.03 * Math.sin(T * 2.6);
      headYaw = 0.14 * Math.sin(T * 1.5) * (1 - smoothstep(0.95, 1.3, T));
    } else if (T < 1.88) {
      // First strike: the jaws snap shut right in front of the lens.
      const strike = smoothstep(1.4, 1.54, T);
      const recoil = smoothstep(1.62, 1.88, T);
      D = lerp(1.12, 0.99, strike) + 0.02 * recoil;
      rear = lerp(0.04, 0.10, strike) + 0.24 * recoil;
      jaw = 1.0 - 0.96 * smoothstep(1.48, 1.575, T);
      lunge = lerp(0.97, 1.12, strike) - 0.06 * recoil;
      headPitch = lerp(0.60, 0.50, strike);
      headYaw = 0.06 * Math.sin(T * 42) * recoil;
    } else if (T < 2.46) {
      // Mauling: head whips side to side, teeth worrying the camera.
      const a = T - 1.88;
      D = 1.0 + 0.03 * Math.sin(T * 8);
      rear = 0.42 + 0.06 * Math.sin(T * 9);
      jaw = 0.26 + 0.20 * Math.abs(Math.sin(T * 9.5));
      lunge = 0.98 + 0.08 * Math.sin(T * 12);
      headPitch = 0.42 + 0.09 * Math.sin(T * 10.5);
      headYaw = 0.30 * Math.sin(a * 11.5) * Math.exp(-a * 1.1);
    } else if (T < 3.0) {
      // Second strike: it rears and lunges through the lens.
      const k = smoothstep(2.46, 2.7, T);
      const close = smoothstep(2.76, 2.9, T);
      D = lerp(1.0, 0.98, k);
      rear = lerp(0.42, 0.72, k);
      lunge = lerp(0.98, 1.14, k);
      jaw = (0.35 + 0.65 * smoothstep(2.46, 2.6, T)) * (1 - close) + 0.02;
      headPitch = lerp(0.42, 0.30, k);
      headYaw = 0.05 * Math.sin((T - 2.46) * 22) * (1 - close);
    } else {
      D = 0.98; rear = 0.72; lunge = 1.14; jaw = 0.02; headPitch = 0.30; headYaw = 0.02 * Math.sin(T * 30);
    }
    const hx = px + K.nx * D, hz = pz + K.nz * D;
    h.x = hx; h.z = hz; h.yaw = K.yawToHound;
    h.root.position.set(hx, hop, hz);
    h.root.rotation.y = K.yawToHound;
    h.root.visible = true;
    h.model.update(dt, this.time, { speed: 0, rear, jaw, headYaw, headPitch, lunge, attacking: true, direct: true });
    h.root.updateMatrixWorld(true);
    const hp = h.model.headWorld(this._tmpV);

    // ---- sound cues ----
    if (T >= 0.62 && !ev.has('growl1')) { ev.add('growl1'); this.audio.playHound('growl', null, { state: 'eyelock' }); }
    if (T >= 1.05 && !ev.has('snarl1')) { ev.add('snarl1'); this.audio.playHound('snarl'); }
    if (T >= 1.56 && !ev.has('bite1')) {
      ev.add('bite1');
      this.audio.cue('killBite', { gain: 1.0, rate: 1.02 });
      this.flash = Math.max(this.flash, 0.42); this.flashColor = [0.5, 0.02, 0.015];
      this.shake = Math.max(this.shake, 0.75);
    }
    if (T >= 1.95 && !ev.has('snarl2')) { ev.add('snarl2'); this.audio.playHound('snarl'); }
    if (T >= 2.5 && !ev.has('lunge2')) {
      ev.add('lunge2');
      this.audio.playHound('growl', null, { state: 'eyelock' });
      this.audio.playHound('snarl');
    }
    if (T >= 2.78 && !ev.has('bite2')) {
      ev.add('bite2');
      this.audio.cue('killBite', { gain: 1.0, rate: 0.84 });
      this.audio.cue('impact', { gain: 0.6, rate: 0.9 });
      this.flash = Math.max(this.flash, 0.5); this.flashColor = [0.42, 0.015, 0.012];
      this.shake = Math.max(this.shake, 1.0);
    }
    if (T >= 3.05 && !ev.has('ring')) { ev.add('ring'); this.audio.cue('tinnitus', { gain: 0.45 }); }

    // ---- camera: knocked onto the carpet, looking up at the Hound ----
    const knockK = smoothstep(0, 0.24, T);
    const camX = lerp(px, K.floorX, knockK);
    const camZ = lerp(pz, K.floorZ, knockK);
    let camY = lerp(K.startEye, 0.44, knockK);
    camY += -0.06 * smoothstep(1.5, 1.62, T) - 0.05 * smoothstep(1.62, 1.9, T) - 0.13 * smoothstep(2.72, 2.94, T);
    camY = Math.max(0.13, camY);

    const aimDrop = lerp(0.04, 0.0, smoothstep(2.46, 2.7, T)) + 0.10 * (1 - smoothstep(0.3, 0.8, T));
    const dxT = hp.x - camX, dyT = (hp.y - aimDrop) - camY, dzT = hp.z - camZ;
    const aimYaw = Math.atan2(-dxT, -dzT);
    const aimPitch = Math.atan2(dyT, Math.max(0.2, Math.hypot(dxT, dzT)));
    const aimK = smoothstep(0.0, 0.26, T);
    let dyaw = aimYaw - K.startYaw;
    dyaw = Math.atan2(Math.sin(dyaw), Math.cos(dyaw));
    let yaw = K.startYaw + dyaw * aimK;
    let pitch = lerp(K.startPitch, aimPitch, aimK);
    let roll = 0.22 * knockK + 0.02 * Math.sin(T * 2.7);
    roll += 0.24 * smoothstep(1.56, 1.75, T) * (1 - 0.35 * smoothstep(2.0, 2.4, T));
    roll += 0.52 * smoothstep(2.72, 3.02, T);

    const shakeAmp = 0.05 * this.shake + 0.010
      + 0.05 * Math.exp(-Math.pow((T - 1.56) / 0.06, 2))
      + 0.07 * Math.exp(-Math.pow((T - 2.78) / 0.07, 2));
    const jx = shakeAmp * (Math.sin(this.time * 58) + 0.55 * Math.sin(this.time * 83 + 1.3));
    const jy = shakeAmp * (Math.sin(this.time * 67 + 0.7) + 0.55 * Math.sin(this.time * 91 + 2.1));
    const maul = smoothstep(1.9, 2.0, T) * (1 - smoothstep(2.4, 2.5, T));
    pitch += jx + maul * 0.07 * Math.sin(T * 14);
    yaw += jy + maul * 0.09 * Math.sin(T * 12 + 0.6);
    roll += jx * 1.4;
    this.yaw = yaw; this.pitch = pitch;
    this.camera.position.set(camX, camY, camZ);
    this.camera.rotation.set(pitch, yaw, roll);
    this._updateForwardVec();

    let fov = lerp(72, 56, smoothstep(0.0, 0.55, T));
    fov += 9 * Math.exp(-T * 7) + 7 * Math.exp(-Math.pow((T - 1.52) / 0.12, 2)) + 8 * Math.exp(-Math.pow((T - 2.72) / 0.14, 2));
    fov = clamp(fov, 48, 84);
    if (Math.abs(this.camera.fov - fov) > 0.03) { this.camera.fov = fov; this.camera.updateProjectionMatrix(); }

    d.damage = clamp(0.32 + 0.4 * knockK + 0.34 * smoothstep(1.5, 1.62, T) + 0.3 * smoothstep(2.72, 2.9, T), 0, 1);
    this.fadeColor = [0.03, 0.005, 0.004];
    this.fadeValue = smoothstep(2.88, 3.36, T);
  }

  simulateDying(dt) {
    const d = this.dying;
    if (!d) return;
    d.t += dt;
    const h = this.hound;
    if (d.cause === 'hound') {
      if (h && d.kill) this._simulateHoundKill(dt, d, h);
      else if (d.t >= 1.08) this.showDeath('hound');
      return;
    }
    const k = smoothstep(0, 0.75, d.t);
    this.eyeH = lerp(this.eyeH, 0.42, 1 - Math.exp(-6 * dt));
    this.camera.position.set(this.player.x + Math.sin(this.time * 1.3) * 0.03 * k, this.eyeH, this.player.z);
    this.camera.rotation.set(this.pitch + 0.16 * k, this.yaw + Math.sin(this.time * 0.7) * 0.12 * k, 0.4 * k * Math.sin(this.time * 1.1));
    this.fadeValue = smoothstep(0.15, 0.85, d.t) * 0.95;
    this.fadeColor = [0.015, 0.012, 0.008];
    if (d.t >= 0.95) this.showDeath(d.cause);
  }

  // Exit cinematic: the tear swells, the camera is pulled through into cold
  // black, then Level 1's fluorescent light slams on and whites out into the ending.
  simulateEndingOut(dt) {
    const e = this.endingOut;
    if (!e || !this.layout.exit) return;
    if (e.loading) return;
    // Level 1 → Level 2: walk the smooth threshold as pipes and dials close in.
    if (e.mode === 'level2') {
      e.t += dt;
      const t = e.t;
      const ev = e.ev;
      this._updateForwardHorizontal();
      const sp = t < 1.7 ? 2.1 : Math.max(0, 2.1 - (t - 1.7) * 2.4);
      this.player.x += this._fh.x * sp * dt;
      this.player.z += this._fh.z * sp * dt;
      this.world.resolveCircle(this.player, 0.25);
      const k = smoothstep(0.15, 2.3, t);
      this.camera.position.set(
        this.player.x + Math.sin(this.time * 41) * 0.012 * (1 - k),
        lerp(EYE_HEIGHT, EYE_HEIGHT - 0.08, k) + Math.sin(t * 6.2) * 0.01,
        this.player.z
      );
      this.camera.rotation.set(
        this.pitch * (1 - k * 0.5) + Math.sin(t * 2.1) * 0.01,
        this.yaw + Math.sin(t * 1.15) * 0.028 * k,
        Math.sin(t * 0.95) * 0.016 * k
      );
      this.shake = Math.max(0, this.shake - dt * 2);
      // Warm amber wash: Level 2's caged lamps and pipe haze close in.
      if (t < 2.25) {
        this.fadeColor = [0.82, 0.68, 0.46];
        this.fadeValue = smoothstep(0.45, 2.25, t) * 0.86;
        if (!ev.has('w1') && t > 0.12) { ev.add('w1'); this.audio.playWhoosh(0.6); }
      } else {
        const fl = Math.sin(t * 52) > -0.1 ? 1 : 0.55;
        this.fadeColor = [0.97, 0.86, 0.66];
        this.fadeValue = Math.min(1, 0.86 + (t - 2.25) * 0.6) * (0.92 + 0.08 * fl);
        if (!ev.has('white') && t > 2.4) { ev.add('white'); this.audio.playWhoosh(0.45); }
      }
      if (!ev.has('c1') && t > 1.2) { ev.add('c1'); this.audio.playClank(0.15, 0.5); }
      if (!ev.has('h1') && t > 1.85) { ev.add('h1'); this.audio.playSteamWarn(0, 0.5); }
      if (!ev.has('s1') && t > 2.55) { ev.add('s1'); this.audio.playSteamBurst(0, 0.62); this.shake = Math.max(this.shake, 0.35); }
      if (t >= 3.05) this._beginEnterLevel2();
      return;
    }
    // Level 2 → Level 3: the red fire door gives way to a hot electric haze.
    if (e.mode === 'level3') {
      e.t += dt;
      const t = e.t;
      const ev = e.ev;
      this._updateForwardHorizontal();
      const sp = t < 1.9 ? 2.2 : 0;
      this.player.x += this._fh.x * sp * dt;
      this.player.z += this._fh.z * sp * dt;
      this.world.resolveCircle(this.player, 0.25);
      const k = smoothstep(0.15, 2.4, t);
      this.camera.position.set(
        this.player.x + Math.sin(this.time * 43) * 0.012 * (1 - k),
        lerp(EYE_HEIGHT, EYE_HEIGHT - 0.1, k) + Math.sin(t * 6.4) * 0.012,
        this.player.z
      );
      this.camera.rotation.set(
        this.pitch * (1 - k * 0.5) + Math.sin(t * 2.2) * 0.012,
        this.yaw + Math.sin(t * 1.2) * 0.03 * k,
        Math.sin(t * 1.0) * 0.018 * k
      );
      this.shake = Math.max(0, this.shake - dt * 2);
      if (!ev.has('w1') && t > 0.1) { ev.add('w1'); this.audio.playWhoosh(0.6); }
      if (!ev.has('c1') && t > 0.65) { ev.add('c1'); this.audio.playClank(0.2, 0.5); }
      if (!ev.has('s1') && t > 1.3) { ev.add('s1'); this.audio.playSteamBurst(0.1, 0.55); }
      if (t < 2.6) {
        this.fadeColor = [0.4, 0.13, 0.05];
        this.fadeValue = smoothstep(0.3, 2.5, t) * 0.94;
      } else {
        // Level 3's arc light strobes through the red haze.
        const fl = Math.sin(t * 63) > -0.2 ? 1 : 0.45;
        this.fadeColor = [0.98, 0.76, 0.44];
        this.fadeValue = Math.min(1, 0.94 + (t - 2.6) * 0.5) * (0.9 + 0.1 * fl);
        if (!ev.has('white') && t > 2.75) { ev.add('white'); this.audio.playWhoosh(0.45); }
      }
      if (t >= 3.4) this.showEnding();
      return;
    }
    e.t += dt;
    const t = e.t;
    const ev = e.ev;
    const b = this.layout.exit.breach;
    if (!b) { this._beginEnterLevel1(); return; }
    const dirx = b.x - this.player.x;
    const dirz = b.z - this.player.z;
    const len = Math.hypot(dirx, dirz) || 1;
    const nx = dirx / len;
    const nz = dirz / len;
    const sp = smoothstep(0.0, 0.8, t) * 3.4;
    if (t < 1.25) {
      this.player.x += nx * sp * dt;
      this.player.z += nz * sp * dt;
      this.world.resolveCircle(this.player, 0.2);
    }
    const k = smoothstep(0.15, 1.2, t);
    this.camera.position.set(
      this.player.x + Math.sin(this.time * 55) * 0.022 * Math.max(0, 1 - t * 0.9),
      lerp(EYE_HEIGHT + 0.06, 1.25, k) + Math.sin(t * 9) * 0.02,
      this.player.z
    );
    this.camera.rotation.set(
      0.02 + Math.sin(this.time * 39) * 0.03 * Math.max(0, 1 - t * 0.8) - 0.03 * k,
      Math.atan2(-nx, -nz) + Math.sin(this.time * 31) * 0.05 * Math.max(0, 1 - t * 1.3),
      Math.sin(this.time * 47) * 0.07 * Math.max(0, 1 - t * 1.4) + 0.04 * k
    );
    if (t < 1.2) {
      this.fadeValue = 0;
      this.flash = Math.max(this.flash, clamp(0.8 - t * 0.8, 0, 1));
      this.flashColor = [1, 0.97, 0.9];
      this.fadeColor = [0.008, 0.01, 0.016];
      this.shake = Math.max(this.shake, 0.16 + 0.55 * k);
      if (!ev.has('w1')) { ev.add('w1'); this.audio.playWhoosh(0.86); }
      if (t > 0.42 && !ev.has('w2')) { ev.add('w2'); this.audio.playWhoosh(1.14); }
      if (t > 0.82 && !ev.has('over')) {
        ev.add('over');
        this.cine && this.cine.setOverlay({ cam: 'REC · THE BREACH', cap: 'THE LOBBY LETS GO.', skip: true });
      }
    } else if (t < 1.85) {
      this.fadeColor = [0.008, 0.01, 0.016];
      this.fadeValue = smoothstep(1.2, 1.85, t);
      this.flash = Math.max(0, this.flash - dt * 2.4);
      if (!ev.has('black')) { ev.add('black'); this.cine && this.cine.setOverlay({ cam: '', cap: '', skip: true }); }
    } else if (t < 2.65) {
      this.fadeColor = [0.008, 0.01, 0.016];
      this.fadeValue = 1;
      if (!ev.has('void')) {
        ev.add('void');
        this.cine && this.cine.setOverlay({ cam: '', cap: 'YOU FALL THROUGH.', skip: true });
      }
    } else if (t < 3.05) {
      // Level 1's strip lights stutter on through the dark: cold white flicker.
      this.fadeColor = [0.93, 0.95, 0.89];
      const fl = Math.sin((t - 2.65) * 64) > -0.25 ? 1 : 0.32;
      this.fadeValue = 0.72 + 0.28 * fl;
      if (!ev.has('white')) {
        ev.add('white');
        this.cine && this.cine.setOverlay({ cam: '', cap: '', skip: false });
        this.audio.playWhoosh(0.5);
      }
    } else {
      // The Lobby lets go: build Level 1 and wake up in the Habitable Zone.
      this._beginEnterLevel1();
    }
  }

  updateHud(dt) {
    const el = this._el;
    const run = this.run;
    const h = this.hound;
    const layout = this.layout;
    if (!run || !layout) return;
    const playing = this.state === 'playing';

    // Vitals.
    const comp = clamp(run.composure, 0, 100);
    el['sanity-fill'].style.width = `${comp.toFixed(1)}%`;
    el['sanity-fill'].classList.toggle('low', comp < 35);
    el['sanity-fill'].classList.toggle('mid', comp >= 35 && comp < 62);
    el['sanity-val'].textContent = String(Math.round(comp));
    const stam = clamp(this.stamina, 0, 100);
    el['stamina-fill'].style.width = `${stam.toFixed(1)}%`;
    el['stamina-fill'].classList.toggle('low', stam < 25 || this.exhausted);
    el['stamina-val'].textContent = String(Math.round(stam));
    const l1 = layout.id === 'level1';
    const l2 = layout.id === 'level2';
    el['chip-water'].textContent = `ALMOND WATER ×${run.bottles}`;
    el['chip-water'].classList.toggle('chip-empty', run.bottles <= 0);
    el['chip-notes'].textContent = `FIELD LOG ${this._notesFound()}/${layout.noteCount}`;

    const cx = Math.floor(this.player.x / CELL);
    const cz = Math.floor(this.player.z / CELL);
    const zone = layout.cellType(cx, cz);
    el['chip-zone'].textContent = l1 ? (ZONE_LABELS_1[zone] || 'THE HALLS') : l2 ? (ZONE_LABELS_2[zone] || 'UTILITY TUNNEL') : (ZONE_LABELS[zone] || 'THE LOBBY');
    el['chip-zone'].classList.toggle('chip-safe', l1 ? (zone === 'base' || zone === 'corridor' || zone === 'infirmary' || zone === 'office' || zone === 'rubber' || zone === 'brick' || zone === 'art') : l2 ? (zone === 'camp' || zone === 'cool') : zone === 'manila');
    el['chip-light'].textContent = this.lightOn ? 'LIGHT ON' : 'LIGHT OFF';
    el['chip-light'].classList.toggle('chip-on', this.lightOn);
    el['chip-light'].classList.toggle('chip-danger', l1 && this.lightOn && this.flicker.phase === 'dark' && zone === 'hall');
    el['rec-time'].textContent = formatTime(run.time);

    // Exit signal.
    const sig = layout.signalAt(this.player.x, this.player.z);
    const bars = sig.strength > 0 ? Math.max(1, Math.round(clamp(sig.strength, 0, 1) * 8)) : 0;
    if (this._barsOn !== bars) {
      this._barsOn = bars;
      el.signalBars.forEach((b, i) => b.classList.toggle('on', i < bars));
    }
    let sigText;
    if (sig.strength <= 0) sigText = 'NO SIGNAL';
    else if (l1) {
      if (sig.steps === 0) sigText = sig.target === 'exit-door' ? 'GREEN EXIT' : 'LEVEL 2 THRESHOLD';
      else sigText = `${sig.steps} STEP${sig.steps === 1 ? '' : 'S'} ${sig.target === 'exit-door' ? 'TO EXIT' : 'TO LEVEL 2'}`;
    } else if (l2) {
      if (sig.steps === 0) sigText = 'RED FIRE EXIT';
      else sigText = `${sig.steps} STEP${sig.steps === 1 ? '' : 'S'} TO EXIT`;
    } else {
      sigText = sig.steps === 0 ? 'FLICKERING WALL' : `${sig.steps} ROOM${sig.steps === 1 ? '' : 'S'} AWAY`;
    }
    el['signal-text'].textContent = sigText;
    el['hud-signal'].classList.toggle('signal-near', sig.near);

    // Gaze / eyelock indicator.
    let showGaze = false;
    if (playing && h && h.active && zone !== 'manila') {
      if (h.state === 'eyelock') showGaze = true;
      else if (h.gazing && h.gaze > 0.04 && ['chase', 'stalk', 'investigate'].includes(h.state)) showGaze = true;
    }
    el['hud-gaze'].classList.toggle('hidden', !showGaze);
    el.crosshair.classList.toggle('gaze-on', showGaze);
    el.crosshair.classList.toggle('gaze-lock', showGaze && !!h && h.state === 'eyelock');
    if (showGaze && h) {
      el['gaze-fill'].style.width = `${Math.round(clamp(h.gaze, 0, 1) * 100)}%`;
      const locked = h.state === 'eyelock';
      el['gaze-label'].textContent = locked ? 'HOLD YOUR GAZE' : 'KEEP STARING';
      el['gaze-sub'].textContent = locked ? 'IT HAS STOPPED — DO NOT LOOK AWAY' : 'EYE CONTACT SLOWS IT — IT STOPS WHEN YOU STARE';
      el['hud-gaze'].classList.toggle('gaze-near', h.gaze > 0.75);
    }

    // Hazard indicator: light spike (Level 0), Flickering (Level 1), steam (Level 2).
    const sp = this.spike;
    const fk = this.flicker;
    const st = l2 ? this.steam : null;
    const steamShow = !!(st && (st.warnLeft > 0 || st.burstLeft > 0));
    const showSpike = l1 ? (playing && fk.phase !== 'idle') : l2 ? (playing && steamShow) : (playing && (sp.phase !== 'idle' || this.buzzLevel > 0.02));
    el['hud-spike'].classList.toggle('hidden', !showSpike);
    el.hud.classList.toggle('spike-on', showSpike);
    if (showSpike && l2 && st) {
      let warn;
      let sub;
      let fill = 0;
      let safe = true;
      const bursting = st.burstLeft > 0;
      if (bursting) {
        warn = st.safe ? 'STEAM BURST NEARBY — STAY CLEAR' : 'STEAM BURST — YOU ARE BEING SCALDED';
        sub = st.safe ? `HOLD BACK — ${Math.max(0, st.burstLeft).toFixed(1)} SEC` : `STEP OUT OF THE CLOUD — ${Math.max(0, st.burstLeft).toFixed(1)} SEC`;
        fill = clamp(st.burstLeft / 1.9, 0.15, 1);
        safe = st.safe;
      } else {
        warn = 'STEAM HISS — STEP BACK';
        sub = `BURST IN ${Math.max(0, st.warnLeft).toFixed(1)} SEC`;
        fill = clamp(1 - st.warnLeft / STEAM_WARN, 0, 1) * 0.6;
        safe = true;
      }
      if (this._spikeWarn !== warn) {
        this._spikeWarn = warn;
        el['spike-warn'].innerHTML = `<span class="spike-icon">!!</span> ${warn}`;
      }
      el['spike-sub'].textContent = sub;
      el['spike-fill'].style.width = `${Math.round(clamp(fill, 0, 1) * 100)}%`;
      el['hud-spike'].classList.toggle('safe', safe);
      el['hud-spike'].classList.toggle('draw-on', false);
    } else if (showSpike && l1) {
      let warn;
      let sub;
      let fill = 0;
      let safe = true;
      let drawOn = false;
      if (fk.phase === 'warn') {
        warn = 'FLICKERING INCOMING — REACH BASE ALPHA OR A SMALL ROOM';
        sub = `LIGHTS FAILING — ${Math.max(0, fk.timer).toFixed(1)} SEC`;
        fill = clamp(1 - fk.timer / 4.2, 0, 1) * 0.5;
      } else if (fk.phase === 'dark') {
        const draws = [];
        const unsafe = L1_HUNT_ZONES.has(zone);
        if (unsafe) {
          if (this.lightOn) draws.push('LIGHT ON');
          if (this.sprinting) draws.push('RUNNING');
        }
        warn = unsafe ? 'BLACKOUT — NO LIGHT · NO RUNNING' : zone === 'base' ? 'BLACKOUT OUTSIDE — THE LAMPS HOLD HERE' : 'BLACKOUT — THE ROOM HOLDS';
        sub = `DARK — ${Math.max(0, fk.timer).toFixed(1)} SEC`;
        if (draws.length) {
          sub += ` · ${draws.join(' + ')}: DRAWS DULLERS`;
          drawOn = true;
        }
        fill = 1;
        safe = false;
      } else {
        warn = 'THE STRIP LIGHTS ARE COMING BACK';
        sub = 'HOLD ON…';
        fill = clamp(fk.timer / 1.6, 0, 1) * 0.6;
      }
      if (this._spikeWarn !== warn) {
        this._spikeWarn = warn;
        el['spike-warn'].innerHTML = `<span class="spike-icon">!!</span> ${warn}`;
      }
      el['spike-sub'].textContent = sub;
      el['spike-fill'].style.width = `${Math.round(clamp(fill, 0, 1) * 100)}%`;
      el['hud-spike'].classList.toggle('safe', safe);
      el['hud-spike'].classList.toggle('draw-on', drawOn);
    } else if (showSpike) {
      let warn;
      let sub;
      if (sp.phase === 'warn') {
        warn = 'LIGHT SPIKE INCOMING — HOLD <kbd>R</kbd> TO COVER YOUR EARS';
        sub = `BRACE — ${Math.max(0, sp.timer).toFixed(1)} SEC`;
      } else if (sp.phase === 'peak') {
        warn = this.ears ? 'EARS COVERED — HOLD ON' : 'COVER YOUR EARS — HOLD <kbd>R</kbd>';
        sub = this.ears ? `PROTECTED — ${Math.max(0, sp.timer).toFixed(1)} SEC` : `EXPOSED — ${Math.max(0, sp.timer).toFixed(1)} SEC`;
      } else {
        warn = 'THE LIGHT IS SETTLING — KEEP HOLDING <kbd>R</kbd>';
        sub = 'HOLD ON…';
      }
      if (this._spikeWarn !== warn) {
        this._spikeWarn = warn;
        el['spike-warn'].innerHTML = `<span class="spike-icon">!!</span> ${warn}`;
      }
      el['spike-sub'].textContent = sub;
      el['spike-fill'].style.width = `${Math.round(clamp(this.buzzLevel, 0, 1) * 100)}%`;
      el['hud-spike'].classList.toggle('safe', this.ears || sp.phase !== 'peak');
    }
    el['hud-ears'].classList.toggle('hidden', !(playing && this.ears && !l1 && !l2));

    // Interaction prompt.
    let prompt = null;
    if (playing) {
      if (this.targetItem) {
        prompt = this.items.promptFor(this.targetItem);
      } else if (this.breach.near && layout.exit && layout.exit.breach) {
        const holding = this.keys.has('KeyE');
        prompt = { key: 'E', hold: true, text: holding ? "DON'T LET GO — HOLD [E]" : 'HOLD [E] — THROW YOURSELF THROUGH THE WALL' };
      }
    }
    const sig2 = prompt ? `${prompt.key}|${prompt.text}|${prompt.hold ? 1 : 0}` : '';
    if (sig2 !== this.lastPromptSig) {
      this.lastPromptSig = sig2;
      if (prompt) {
        el['hud-prompt'].classList.remove('hidden');
        el['hud-prompt'].classList.toggle('prompt-hold', !!prompt.hold);
        el['prompt-key'].textContent = prompt.key;
        el['prompt-text'].textContent = prompt.text;
      } else {
        el['hud-prompt'].classList.add('hidden');
      }
    }
    const showBreach = playing && this.breach.hold > 0.015 && layout.exit && layout.exit.breach;
    el['hud-breach'].classList.toggle('hidden', !showBreach);
    if (showBreach) {
      el['breach-fill'].style.width = `${Math.round(this.breach.hold * 100)}%`;
      el['breach-label'].textContent = `THROW YOURSELF THROUGH — ${Math.round(this.breach.hold * 100)}%`;
    }
  }

  // ---------------------------------------------------------------------------
  // Debug / QA helpers (used by automated visual checks; harmless in play)
  // ---------------------------------------------------------------------------

  async debugStart(seed, opts = {}) {
    if (this.busy) return false;
    const s = parseSeed(seed ?? this._el['seed-input'].value);
    this._el['seed-input'].value = formatSeed(s);
    if (this.state !== 'title') await this.goTitle();
    this.audio.start().catch(() => {});
    if (!this.layout || this.layout.seed !== s) {
      await this.reshape(s, 'Debug: reshaping the Lobby…');
      this.hideBoot();
    }
    this.startNewRun(s, { intro: opts.intro === true });
    return true;
  }

  async debugStartIntro(seed = 'LOBBY26') {
    if (this.busy) return false;
    const s = parseSeed(seed);
    this._el['seed-input'].value = formatSeed(s);
    if (this.state !== 'title') await this.goTitle();
    this.audio.start().catch(() => {});
    if (!this.layout || this.layout.seed !== s) {
      await this.reshape(s, 'Debug: reshaping the Lobby…');
      this.hideBoot();
    }
    this.startNewRun(s, { intro: true });
    return true;
  }

  debugLookAt(x, z, y = 1.2) {
    const dx = x - this.player.x;
    const dz = z - this.player.z;
    this.yaw = Math.atan2(-dx, -dz);
    this.pitch = clamp(Math.atan2(y - EYE_HEIGHT, Math.max(0.3, Math.hypot(dx, dz))), -1.3, 1.3);
    this.syncCameraImmediate();
  }

  debugLookAtHound(pitchBias = 0) {
    const h = this.hound;
    if (!h) return;
    const hp = h.headPosition(this._tmpV);
    const dx = hp.x - this.player.x;
    const dz = hp.z - this.player.z;
    this.yaw = Math.atan2(-dx, -dz);
    this.pitch = clamp(Math.atan2(hp.y - EYE_HEIGHT, Math.max(0.3, Math.hypot(dx, dz))) + pitchBias, -1.3, 1.3);
    this.syncCameraImmediate();
  }

  debugCalmHound() {
    if (!this.hound) return;
    this.hound.deactivate();
    this.houndTriggered = true;
    this.houndCooldown = 99999;
    this.lastHoundState = 'dormant';
  }

  async _debugPlace(x, z, yaw, opts = {}) {
    const layout = this.layout;
    if (!this.run) return null;
    if (opts.calm !== false) this.debugCalmHound();
    this.keys.clear();
    this.vel.x = 0; this.vel.z = 0;
    this.breach.hold = 0;
    this.crouch = false; this.crouchBlend = 0; this.ears = false;
    this.stamina = 100; this.exhausted = false; this.exhausted = false;
    if (opts.resetSpike !== false) {
      this.spike = { phase: 'idle', timer: 0, cooldown: 32, target: 0 };
      this.buzzLevel = 0;
    }
    if (opts.clearToasts !== false) this._el.toasts.textContent = '';
    const zc = layout.cellType(Math.floor(x / CELL), Math.floor(z / CELL));
    layout.signalMap && this.run.visitedZones.add(zc);
    this._placePlayerAt(x, z, yaw);
    if (opts.pitch !== undefined) { this.pitch = opts.pitch; this.syncCameraImmediate(); }
    if (opts.lookAt) this.debugLookAt(opts.lookAt.x, opts.lookAt.z, opts.lookAt.y ?? 1.2);
    await this.world.preload(this.player.x, this.player.z);
    this._barsOn = -1;
    this.zoneDamp.red = zc === 'red' ? 1 : 0;
    this.zoneDamp.blackout = zc === 'blackout' ? 1 : 0;
    this.zoneDamp.manila = zc === 'manila' ? 1 : 0;
    this.zoneDamp.manila = zc === 'manila' ? 1 : 0;
    this.simZone = zc;
    return { x: this.player.x, z: this.player.z, yaw: this.yaw, zone: zc };
  }

  async debugGotoRoute(idx, opts = {}) {
    const layout = this.layout;
    if (!layout || !this.run) return null;
    const i = clamp(Math.round(idx), 0, layout.route.length - 1);
    const c = layout.route[i];
    const dir = layout.dirsAlong[Math.min(i, layout.dirsAlong.length - 1)];
    const [dx, dz] = DIR_VEC[dir];
    const yaw = (opts.yaw !== undefined) ? opts.yaw : Math.atan2(-dx, -dz) + (opts.yawOffset || 0);
    if (i === layout.exitIndex) this.run.exitEntered = true;
    return this._debugPlace((c.x + 0.5) * CELL, (c.z + 0.5) * CELL, yaw, opts);
  }

  async debugGotoSite(type, opts = {}) {
    const layout = this.layout;
    if (!layout || !this.run) return null;
    const face = (dx, dz) => Math.atan2(-dx, -dz) + (opts.yawOffset || 0);
    let x;
    let z;
    let yaw;
    if (type === 'spawn') {
      const s = layout.spawn; x = s.x; z = s.z; yaw = s.yaw ?? 0;
    } else if (type === 'arch' && layout.arch) {
      const c = layout.arch.cell; const [dx, dz] = DIR_VEC[layout.arch.dir];
      x = (c.x + 0.5) * CELL; z = (c.z + 0.5) * CELL; yaw = face(dx, dz);
    } else if (type === 'manila' && layout.manila) {
      const cp = this.computeManilaRespawn(); x = cp.x; z = cp.z; yaw = cp.yaw + (opts.yawOffset || 0);
    } else if (type === 'manilaOut' && layout.manila) {
      const m = layout.manila; const c = layout.route[m.index]; const [dx, dz] = DIR_VEC[m.portalSide];
      x = (c.x + 0.5) * CELL; z = (c.z + 0.5) * CELL; yaw = face(dx, dz);
    } else if (type === 'red' && layout.red) {
      const r = layout.red; x = r.center.x + r.awayX * 0.65; z = r.center.z + r.awayZ * 0.65; yaw = face(r.awayX, r.awayZ);
    } else if (type === 'redOut' && layout.red) {
      const r = layout.red; const c = layout.route[r.index]; const [dx, dz] = DIR_VEC[r.portalSide];
      x = (c.x + 0.5) * CELL; z = (c.z + 0.5) * CELL; yaw = face(dx, dz);
    } else if (type === 'blackout' && layout.blackout) {
      const c = layout.route[layout.blackout.start]; const [dx, dz] = DIR_VEC[layout.dirsAlong[layout.blackout.start]];
      x = (c.x + 0.5) * CELL; z = (c.z + 0.5) * CELL; yaw = face(dx, dz);
    } else if (type === 'blackoutMid' && layout.blackout) {
      const idx = layout.blackout.start + 1; const c = layout.route[idx]; const [dx, dz] = DIR_VEC[layout.dirsAlong[idx]];
      x = (c.x + 0.5) * CELL; z = (c.z + 0.5) * CELL; yaw = face(dx, dz);
    } else if (type === 'exit' && layout.exit) {
      const c = layout.exit.cell; const [nx, nz] = DIR_VEC[layout.exit.breachSide];
      x = (c.x + 0.5) * CELL; z = (c.z + 0.5) * CELL; yaw = face(nx, nz); this.run.exitEntered = true;
    } else if (type === 'breach' && layout.exit) {
      const b = layout.exit.breach; const c = layout.exit.center;
      // Stand near the room centre so the whole 1.7 m x 2.3 m breach stays in frame.
      x = c.x - b.nx * 0.1; z = c.z - b.nz * 0.1; yaw = face(b.nx, b.nz); this.run.exitEntered = true;
    } else if (['wet', 'storage', 'dark'].includes(type) && layout[type]) {
      const r = layout[type];
      x = r.center.x - r.awayX * 0.95; z = r.center.z - r.awayZ * 0.95; yaw = face(r.awayX, r.awayZ);
    } else if (['wetOut', 'storageOut', 'darkOut'].includes(type) && layout[type.slice(0, -3)]) {
      const r = layout[type.slice(0, -3)]; const c = layout.route[r.index]; const [dx, dz] = DIR_VEC[r.portalSide];
      x = (c.x + 0.5) * CELL; z = (c.z + 0.5) * CELL; yaw = face(dx, dz);
    } else if (type === 'hole' && layout.holeList && layout.holeList.length) {
      const h = layout.holeList[opts.index ?? 0];
      const mx = h.kind === 'v' ? h.k * CELL : (h.i + 0.5) * CELL;
      const mz = h.kind === 'v' ? (h.i + 0.5) * CELL : h.k * CELL;
      const nx = h.kind === 'v' ? -1 : 0;
      const nz = h.kind === 'h' ? -1 : 0;
      x = mx + nx * (opts.dist ?? 2.1); z = mz + nz * (opts.dist ?? 2.1); yaw = face(-nx, -nz);
    } else {
      return null;
    }
    return this._debugPlace(x, z, yaw, opts);
  }

  debugPoseHound(mode = 'stalk', dist = 3.2) {
    const h = this.hound;
    const run = this.run;
    if (!h || !run || !this.world) return null;
    this._updateForwardHorizontal();
    let hx = this.player.x + this._fh.x * dist;
    let hz = this.player.z + this._fh.z * dist;
    for (let i = 0; i < 16; i++) {
      const d = Math.max(1.25, dist - i * 0.2);
      const tx = this.player.x + this._fh.x * d;
      const tz = this.player.z + this._fh.z * d;
      const cpos = { x: tx, z: tz };
      const hit = this.world.resolveCircle(cpos, 0.45);
      if (hit && Math.hypot(cpos.x - tx, cpos.z - tz) > 0.04) continue;
      if (!this.world.hasLOS(tx, tz, this.player.x, this.player.z, false)) continue;
      hx = tx; hz = tz;
      break;
    }
    h.activated = true;
    h.root.visible = true;
    h.x = hx; h.z = hz;
    h.waypoints = []; h.speed = 0; h.repathTimer = 0; h.idleTimer = 0; h.lostTimer = 0;
    h.attackTimer = 0; h.attackEmitted = false; h.retreatTimer = 0; h.finalChase = false;
    h.yaw = Math.atan2(this.player.x - hx, this.player.z - hz);
    h.state = mode;
    h.gaze = mode === 'eyelock' ? 0.14 : 0;
    h.gazeHold = 0;
    h.gazeImmune = mode === 'eyelock' ? 0 : 40;
    h.lastKnown = { x: this.player.x, z: this.player.z };
    h.distance = Math.hypot(this.player.x - hx, this.player.z - hz);
    h.model.cur.rear = 0;
    h.model.cur.jaw = 0.25;
    h.debugLabel = mode;
    this.houndTriggered = true;
    this.houndCooldown = 99999;
    this.lastHoundState = 'dormant';
    if (mode === 'eyelock') this.debugLookAtHound();
    else this.debugLookAtHound(0.12);
    this.updateLockHint();
    return { x: hx, z: hz, dist: h.distance, state: h.state };
  }

  debugFreeze(flag = true) {
    this.debugNoSim = !!flag;
  }

  debugSpike(mode = 'peak') {
    if (mode === 'peak') { this.spike.phase = 'peak'; this.spike.timer = 4.2; this.spike.target = 0.9; this.buzzLevel = 0.9; }
    else if (mode === 'warn') { this.spike.phase = 'warn'; this.spike.timer = 2.0; this.spike.target = 0.4; this.buzzLevel = 0.35; }
    else { this.spike.phase = 'idle'; this.spike.timer = 0; this.spike.target = 0; this.spike.cooldown = 50; this.buzzLevel = 0; }
  }

  async debugEnterLevel1(seed, opts = {}) {
    if (this.busy) return false;
    const s = parseSeed(seed ?? (this.layout ? formatSeed(this.layout.seed) : 'LOBBY26'));
    this.audio.start().catch(() => {});
    if (this.state === 'title') await this.goTitle();
    this.run = this.run || freshRun(s);
    this.run.seed = s;
    await this.buildSession(s, 'level1', () => {});
    if (opts.autoRun !== false) {
      this.resetSystems();
      this.items.resetState();
      this.items.syncCrates();
      const run = this.run;
      run.level = 'level1';
      const sp = this.layout.spawn;
      this._placePlayerAt(sp.x, sp.z, sp.yaw ?? 0);
      run.checkpoint = { x: sp.x, z: sp.z, yaw: sp.yaw ?? 0, label: 'The Halls — Arrival', level: 'level1' };
      this.flicker = { phase: 'idle', timer: 0, cooldown: opts.cooldown ?? 30, dark: 0, count: 0, maxShades: 3, cue1: false, drip: 0 };
      this.flickerDark = 0;
      this.crateTimer = 2.5;
      this.breach.hold = 0; this.breach.near = false;
      if (this.cine) this.cine.clear();
      this.endingOut = null; this.dying = null;
      this.shake = 0; this.flash = 0; this.fadeValue = 0; this.fadeColor = [0, 0, 0];
      this.postDanger = 0; this.eyelockGlow = 0;
      this.buzzLevel = 0;
      this.zoneDamp = { red: 0, blackout: 0, manila: 0 };
      this._el.death.classList.add('hidden'); this._el.pause.classList.add('hidden');
      this._el.fieldlog.classList.add('hidden'); this._el.note.classList.add('hidden');
      this._el.title.classList.add('hidden'); this._el.boot.classList.add('hidden');
      this._el.ending.classList.add('hidden');
      this._el['hud-seed'].textContent = `SEED ${formatSeed(s)}`;
      this._el.hud.classList.remove('hidden');
      this.simZone = this.layout.initialZone || 'hall';
      this.state = 'playing';
      this._syncLevelUi();
      this.updateHud(0.016, true);
    }
    return true;
  }

  async debugGoto1(spot, opts = {}) {
    const layout = this.layout;
    if (!layout || layout.id !== 'level1' || !this.run) return null;
    const sp = layout.debugSpots[spot];
    if (!sp) return null;
    if (this.shades) this.shades.reset();
    this.keys.clear(); this.vel.x = 0; this.vel.z = 0;
    this.breach.hold = 0; this.breach.near = false;
    this.crouch = false; this.crouchBlend = 0; this.ears = false;
    this.stamina = 100; this.exhausted = false;
    this.flicker.phase = 'idle'; this.flicker.dark = 0; this.flicker.cooldown = 24; this.flicker.cue1 = false; this.flickerDark = 0;
    this._drawCue = { light: false, run: false, cd: 0 };
    if (opts.clearToasts !== false) this._el.toasts.textContent = '';
    this._placePlayerAt(sp.x, sp.z, sp.yaw ?? 0);
    if (opts.lookAt) this.debugLookAt(opts.lookAt.x, opts.lookAt.z, opts.lookAt.y ?? 1.2);
    await this.world.preload(this.player.x, this.player.z);
    this.world.refreshPool(this.player);
    this._barsOn = -1;
    const zc = layout.cellType(Math.floor(this.player.x / CELL), Math.floor(this.player.z / CELL));
    this.simZone = zc;
    if (opts.flicker === 'dark') this.debugFlicker('dark');
    else if (opts.flicker === 'warn') this.debugFlicker('warn');
    if (opts.persist !== false) this.persistRun();
    this.updateHud(0.016, true);
    return { x: this.player.x, z: this.player.z, yaw: this.yaw, zone: zc };
  }

  async debugEnterLevel2(seed, opts = {}) {
    if (this.busy) return false;
    const s = parseSeed(seed ?? (this.layout ? formatSeed(this.layout.seed) : 'LOBBY26'));
    this.audio.start().catch(() => {});
    if (this.state === 'title') await this.goTitle();
    this.run = this.run || freshRun(s);
    this.run.seed = s;
    await this.buildSession(s, 'level2', () => {});
    if (opts.autoRun !== false) {
      this.resetSystems();
      this.items.resetState();
      this.items.syncCrates();
      const run = this.run;
      run.level = 'level2';
      const sp = this.layout.spawn;
      this._placePlayerAt(sp.x, sp.z, sp.yaw ?? 0);
      run.checkpoint = { x: sp.x, z: sp.z, yaw: sp.yaw ?? 0, label: 'The Arrival Stub', level: 'level2', at: Math.round(run.time) };
      this.steam = freshSteam();
      this.breach.hold = 0; this.breach.near = false;
      if (this.cine) this.cine.clear();
      this.endingOut = null; this.dying = null;
      this.shake = 0; this.flash = 0; this.fadeValue = 0; this.fadeColor = [0, 0, 0];
      this.postDanger = 0; this.eyelockGlow = 0;
      this.buzzLevel = 0;
      this.zoneDamp = { red: 0, blackout: 0, manila: 0 };
      this._el.death.classList.add('hidden'); this._el.pause.classList.add('hidden');
      this._el.fieldlog.classList.add('hidden'); this._el.note.classList.add('hidden');
      this._el.title.classList.add('hidden'); this._el.boot.classList.add('hidden');
      this._el.ending.classList.add('hidden');
      this._el['hud-seed'].textContent = `SEED ${formatSeed(s)}`;
      this._el.hud.classList.remove('hidden');
      this.simZone = this.layout.initialZone || 'arrival';
      this.state = 'playing';
      this.last = performance.now();
      this._syncLevelUi();
      this.updateHud(0.016, true);
    }
    return true;
  }

  async debugGoto2(spot, opts = {}) {
    const layout = this.layout;
    if (!layout || layout.id !== 'level2' || !this.run) return null;
    const sp = layout.debugSpots[spot];
    if (!sp) return null;
    this.keys.clear(); this.vel.x = 0; this.vel.z = 0;
    this.breach.hold = 0; this.breach.near = false;
    this.crouch = false; this.crouchBlend = 0; this.ears = false;
    this.stamina = 100; this.exhausted = false;
    this.steam = freshSteam();
    if (opts.clearToasts !== false) this._el.toasts.textContent = '';
    this._placePlayerAt(sp.x, sp.z, sp.yaw ?? 0);
    if (opts.lookAt) this.debugLookAt(opts.lookAt.x, opts.lookAt.z, opts.lookAt.y ?? 1.2);
    await this.world.preload(this.player.x, this.player.z);
    this.world.refreshPool(this.player);
    this._barsOn = -1;
    const zc = layout.cellType(Math.floor(this.player.x / CELL), Math.floor(this.player.z / CELL));
    this.simZone = zc;
    this.run.visitedZones.add(`l2:${zc}`);
    if (opts.persist !== false) this.persistRun();
    this.updateHud(0.016, true);
    return { x: this.player.x, z: this.player.z, yaw: this.yaw, zone: zc };
  }

  debugFlicker(mode = 'dark') {
    const f = this.flicker;
    this._drawCue = { light: false, run: false, cd: 0 };
    if (mode === 'dark') {
      f.phase = 'dark'; f.timer = 14; f.dark = 1; f.cue1 = false; f.drip = 1.2;
      f.count = (this.run?.flickers || 0) + 1;
      if (this.run) this.run.flickers = f.count;
      f.maxShades = 3;
      this.flickerDark = 1;
      if (this.shades) this.shades.spawnTimer = 0.4;
    } else if (mode === 'warn') {
      f.phase = 'warn'; f.timer = 2.0; f.dark = 0.15; f.cue1 = false;
    } else if (mode === 'return') {
      f.phase = 'return'; f.timer = 1.2; f.dark = 0.5; f.cue1 = false;
    } else {
      f.phase = 'idle'; f.timer = 0; f.dark = 0; f.cooldown = 30; f.cue1 = false;
      this.flickerDark = 0;
      if (this.shades) this.shades.reset();
    }
  }

  debugTriggerFinal() {
    if (!this.hound || !this.run) return;
    this.run.exitEntered = true;
    this.houndTriggered = true;
    this.hound.triggerFinalChase(this.player);
  }

  debugKill(cause = 'hound') {
    this.die(cause);
  }

  debugEnding() {
    if (!this.run) return;
    this.hound && this.hound.deactivate();
    this.showEnding();
    this._endingFlash = 0;
    if (this.cine) this.cine.setOverlay({ show: false, flash: 0 });
  }

  debugSkipCutscene() {
    if (this.state === 'cutscene' && this.cine) this.cine.skip();
  }

  async debugSighting() {
    if (!this.run || !this.layout) return null;
    this.debugCalmHound();
    this.houndTriggered = false;
    this.run.sightingSeen = false;
    const idx = this.layout.routeAt(Math.floor(this.player.x / CELL), Math.floor(this.player.z / CELL));
    const ok = this.tryStartSighting(idx);
    return { ok, state: this.state };
  }

  debugCutsceneInfo() {
    if (!this.cine) return null;
    const el = this.cine._el;
    return {
      active: this.cine.active,
      mode: this.cine.mode,
      t: Number(this.cine.t.toFixed(2)),
      ownScene: this.cine.ownScene,
      phase: this.cine._phase,
      cam: el && el.cam ? el.cam.textContent : '',
      cap: el && el.cap ? el.cap.textContent : '',
      title: el && el.title ? el.title.textContent : '',
      sub: el && el.sub ? el.sub.textContent : '',
      skipOn: !!(el && el.skip && el.skip.classList.contains('on')),
      overlayHidden: !!(el && el.root && el.root.classList.contains('hidden')),
    };
  }

  // Advance only the cutscene (no full render per step) for automated QA.
  debugStepCine(seconds, dt = 1 / 30) {
    if (!this.cine || !this.cine.active) return null;
    const n = Math.max(1, Math.round(seconds / dt));
    for (let i = 0; i < n; i++) {
      this.time += dt;
      this.cine.update(dt, this.time);
      if (!this.cine.active) break;
    }
    if (this.world) {
      const focus = this.cine.ownScene ? this.player : this.camera.position;
      this.world.update(0.016, this.time, focus, { stream: false, buzz: 0 });
    }
    this.flash = 0;
    this.last = performance.now();
    return this.debugCutsceneInfo();
  }

  debugMusic() {
    return this.audio ? this.audio.debugMusic() : null;
  }

  debugState() {
    const h = this.hound;
    return {
      state: this.state,
      seed: this.layout ? formatSeed(this.layout.seed) : null,
      routeLen: this.layout ? this.layout.route.length : 0,
      player: { x: Number(this.player.x.toFixed(2)), z: Number(this.player.z.toFixed(2)), yaw: Number(this.yaw.toFixed(2)), pitch: Number(this.pitch.toFixed(2)) },
      zone: this.simZone,
      level: this.layout ? this.layout.id : 'level0',
      flicker: { phase: this.flicker.phase, timer: Number(this.flicker.timer.toFixed(1)), dark: Number(this.flickerDark.toFixed(2)), count: this.flicker.count || 0 },
      shades: this.shades ? { active: this.shades.activeCount, nearest: Number.isFinite(this.shades.nearestDist) ? Number(this.shades.nearestDist.toFixed(2)) : null, draw: this.shades.drawState || null } : null,
      crates: this.layout && this.layout.crates ? { active: this.layout.crates.filter((c) => c.active).length, opened: this.layout.crates.filter((c) => c.opened).length } : null,
      composure: this.run ? Number(this.run.composure.toFixed(1)) : null,
      stamina: Number(this.stamina.toFixed(1)),
      bottles: this.run ? this.run.bottles : null,
      notes: this.run ? [...this.run.notesRead] : [],
      checkpoint: this.run ? this.run.checkpoint : null,
      spike: this.spike.phase,
      buzz: Number(this.buzzLevel.toFixed(2)),
      steam: this.layout && this.layout.id === 'level2' && this.steam ? { warn: Number((this.steam.warnLeft || 0).toFixed(2)), burst: Number((this.steam.burstLeft || 0).toFixed(2)), safe: this.steam.safe !== false, hitAge: Number((this.steam.hitAge ?? 99).toFixed(1)), lastHit: this.steam.lastHit || '' } : null,
      hound: h ? { state: h.state, active: h.active, gaze: Number(h.gaze.toFixed(2)), dist: typeof h.distance === 'number' ? Number(h.distance.toFixed(2)) : null } : null,
      chunks: this.world ? this.world.loadedCount : 0,
      time: this.run ? Number(this.run.time.toFixed(1)) : 0,
      audio: this.audio ? { ready: this.audio.ready, started: this.audio.started, ctx: this.audio.ctx ? this.audio.ctx.state : 'none' } : null,
    };
  }
}
