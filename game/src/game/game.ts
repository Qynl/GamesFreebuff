/**
 * LAST RETURN — game controller.
 * Owns the render loop, run state, interactions, the Still, UI orchestration and persistence.
 */

import * as THREE from 'three';
import {
  GRID,
  TILE,
  Tile,
  bfsGrid,
  cellCenter,
  generateLayout,
  hasLineOfSight,
  planRoomProps,
  tileAt,
  type BeaconSpec,
  type CacheSpec,
  type EchoSpec,
  type Layout,
  type LockerSpec,
  type NoteSpec,
  type Room,
  type RoomFeature,
} from './generator';
import { World, type WorldFrameState } from './world';
import { Player } from './player';
import { StillEntity } from './entity';
import { PostFX } from './postfx';
import { buildTextureLibrary, type TextureLibrary } from './textures';
import { Atmosphere, makeBeamMaterial } from './effects';
import { createStillRig, STILL_METRICS, type StillRig } from './stillModel';
import { audio } from './audio';
import {
  GameUI,
  type ArchiveItem,
  type CompassMarker,
  type HudModel,
  type PauseInfo,
  type SummaryModel,
  type UIActions,
} from './ui';
import {
  addArchiveEntry,
  formatTime,
  loadSave,
  recordRun,
  writeSave,
  type Difficulty,
  type Quality,
  type RunRecord,
  type SaveData,
  type Settings,
} from './save';
import { clamp, dailySeedCode, hashString, mulberry32, normalizeSeed, randomSeedCode, type RNG } from './rng';
import {
  COMMS,
  ECHO_CONTENT,
  ENDINGS,
  GHOST_HUD,
  SCARE_CAPTIONS,
  THEMES,
  THEME_LABEL,
  WHISPERS,
  noteContent,
  type NoteType,
  type Theme,
} from './lore';
import {
  beaconInteractPos,
  breakerInteractPos,
  cacheInteractPos,
  coreInteractPos,
  echoInteractPos,
  liftInteractPos,
  lockerDoorPos,
  noteInteractPos,
} from './props';

type Phase = 'boot' | 'title' | 'playing' | 'ended';
type EndingKey = keyof typeof ENDINGS;
type InteractKind = 'breaker' | 'beacon' | 'lift' | 'keypad' | 'core' | 'echo' | 'note' | 'cache' | 'locker' | 'exit-locker';

interface Interactable {
  id: string;
  kind: InteractKind;
  index: number;
  x: number;
  y: number;
  z: number;
  range: number;
  hold: number;
  enabled: boolean;
  label: string;
  detail: string;
}

interface AttractState {
  t: number;
  cx: number;
  cz: number;
  rx: number;
  rz: number;
  a0: number;
  dir: number;
  lookBias: number;
  pulseTimer: number;
  telemetryTimer: number;
  ghostTimer: number;
  rng: RNG;
}

interface PerfState {
  frames: number;
  elapsed: number;
  fps: number;
  windows: number[];
  frameMs: number[];
  lastAdaptAt: number;
}

const MODE_LABEL: Record<Difficulty, string> = { guided: 'GUIDED', field: 'FIELD', deep: 'DEEP' };
const QUALITIES: Quality[] = ['low', 'medium', 'high', 'ultra'];
const MODES: Difficulty[] = ['guided', 'field', 'deep'];
const POINT_BUDGET: Record<Quality, number> = { ultra: 92000, high: 68000, medium: 48000, low: 34000 };
const MODE_TUNING: Record<Difficulty, { pulseCost: number; torchDrain: number; regen: number; regenDelay: number; cacheBoost: number }> = {
  guided: { pulseCost: 7, torchDrain: 0.19, regen: 2.0, regenDelay: 6.5, cacheBoost: 40 },
  field: { pulseCost: 8, torchDrain: 0.22, regen: 1.6, regenDelay: 8, cacheBoost: 35 },
  deep: { pulseCost: 9, torchDrain: 0.25, regen: 1.25, regenDelay: 9.5, cacheBoost: 30 },
};
const TORCH_RECOVER = 0.5;
const TORCH_INTENSITY = 128;
const TORCH_ANGLE = 0.46;
/** Tension cycle: long quiet, then a slow build that cuts to hard silence, then exactly one hit. */
const DREAD_BUILD_MIN = 6.5;
const DREAD_BUILD_MAX = 9.5;
const DREAD_SILENCE_MIN = 1.05;
const DREAD_SILENCE_MAX = 1.45;
const DREAD_RELEASE_MIN = 38;
const DREAD_RELEASE_MAX = 62;
const SCARE_DURATION = 1.12;
const SCARE_SCALE = 1.15;
const PULSE_COOLDOWN = 1.05;
const NOTE_TYPES: NoteType[] = ['protocol', 'history', 'incident', 'still', 'survive', 'archive_code', 'handwritten', 'archive_core'];
const ARCHIVE_TOTAL = THEMES.length + NOTE_TYPES.length;

function nextFrame(): Promise<void> {
  return new Promise((res) => requestAnimationFrame(() => res()));
}

function wait(ms: number): Promise<void> {
  return new Promise((res) => window.setTimeout(res, ms));
}

function tileWalkable(x: number, z: number, grid: Uint8Array): boolean {
  const t = tileAt(grid, x, z);
  return t === Tile.Room || t === Tile.Corridor;
}

export class Game {
  private readonly canvas: HTMLCanvasElement;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly ui: GameUI;
  private readonly save: SaveData;
  private settings: Settings;
  private readonly params: URLSearchParams;
  private readonly muted: boolean;
  private readonly adaptive: boolean;
  private readonly autoStart: boolean;
  private readonly forceTouch: boolean;
  private readonly sessionRng: RNG;

  private textures: TextureLibrary | null = null;
  private postfx: PostFX | null = null;
  private flashlight!: THREE.SpotLight;
  private titleSeed: string;
  private uiMode: Difficulty;

  private phase: Phase = 'boot';
  private mode: Difficulty = 'field';
  private world: World | null = null;
  private layout: Layout | null = null;
  private atmosphere: Atmosphere | null = null;
  private player: Player | null = null;
  private still: StillEntity | null = null;
  private attract: AttractState | null = null;
  private titleTier: Quality | null = null;
  private torchBeam: THREE.Mesh | null = null;
  private torchBeamMat: THREE.ShaderMaterial | null = null;
  private scareRig: StillRig | null = null;
  private scareKey: THREE.PointLight | null = null;
  private scareRim: THREE.PointLight | null = null;
  private scareActive = false;
  private scareClock = 0;
  private scareHold: number | null = null;
  private scareEnergy = 0;
  private scareReduced = false;
  private readonly scarePos = new THREE.Vector3();
  private readonly scareQuat = new THREE.Quaternion();
  private readonly scareEuler = new THREE.Euler(0, 0, 0, 'YXZ');

  private width: number;
  private height: number;
  private titleNow = 0;
  private simNow = 0;
  private runTime = 0;
  private timeScale = 1;
  private simFrozen = false;

  // Run state
  private battery = 100;
  private composure = 100;
  private torchOn = true;
  private torchDebugScale = 1;
  private pulseCooldown = 0;
  private pulsesFired = 0;
  private breakerOn = false;
  private beaconsOn = [false, false, false];
  private archiveUnlocked = false;
  private lockdown = false;
  private coreTaken = false;
  private hasCore = false;
  private codeFound = false;
  private collectedEchoes = new Set<string>();
  private collectedNotes = new Set<string>();
  private collectedCaches = new Set<string>();
  private discovered = new Set<string>();
  private currentLocker: LockerSpec | null = null;
  private hideKnown = false;

  private lastDamageAt = -100;
  private lastSeeStillLineAt = -100;
  private nextScareAt = 20;
  private scareBag: string[] = [];
  private lastScareKind = '';
  private visitedRooms = new Set<number>();
  private themeEventUsed = new Set<number>();
  private pendingThemeEvent: { roomId: number; at: number; armed?: boolean } | null = null;
  private roomStayTime = 0;
  private roomStayId = -1;
  private glimpseCooldownUntil = 0;
  private readonly tmpFwd = new THREE.Vector3();
  private nextGhostHudAt = 0;
  // Tension director state (quiet -> build -> silence -> hit -> release -> quiet).
  private dreadPhase: 'quiet' | 'build' | 'silence' | 'release' = 'quiet';
  private dreadBuildStart = 0;
  private dreadBuildUntil = 0;
  private dreadPhaseUntil = 0;
  private dreadCycles = 0;
  private dreadCuePlayed = false;
  private dreadGlimpseDone = false;
  private roomGradeCur: [number, number, number] = [1, 1, 1];
  private torchBeamPower = 0;
  private markerPingUntil = 0;
  private pendingEchoGhost = false;
  private pendingKeypadTimeout: number | null = null;
  private warnLowBattery = false;
  private warnLowComposure = false;

  // Interaction / input state
  private eKeyDown = false;
  private mouseInteract = false;
  private touchInteract = false;
  private interactEdge = false;
  private interactLocked = false;
  private holdTargetId = '';
  private holdProgress = 0;
  private currentPrompt: Interactable | null = null;

  // Flow state
  private extracting = false;
  private extractionTimer = 0;
  private dead = false;
  private deathTimer = 0;
  private deathCause = '';
  private modalBlocksGameplay = false;
  private settingsFrom: 'title' | 'pause' | null = null;
  private pauseOpenedAt = -1000;
  private expectUnlock = false;
  private hadPointerLock = false;

  // Visual state
  private fear = 0.05;
  private glitch = 0;
  private forcedGlitch = 0;
  private screenFlash = 0;
  private renderScale = 1;
  private runRng: RNG = mulberry32(1);

  // Loop / perf
  private lastFrameMs = 0;
  private hudAccum = 0;
  private readonly perf: PerfState = { frames: 0, elapsed: 0, fps: 60, windows: [], frameMs: [], lastAdaptAt: 0 };
  private lastRender = { calls: 0, triangles: 0, points: 0 };
  private layoutSummary: Record<string, unknown> | null = null;
  private resizeRaf = 0;

  constructor() {
    const canvas = document.querySelector<HTMLCanvasElement>('#scene');
    if (!canvas) throw new Error('Scene canvas not found');
    this.canvas = canvas;
    this.save = loadSave();
    this.settings = { ...this.save.settings };
    this.params = new URLSearchParams(window.location.search);

    const pq = this.params.get('quality');
    if (pq && (QUALITIES as string[]).includes(pq)) this.settings.quality = pq as Quality;
    const pm = this.params.get('mode');
    this.uiMode = pm && (MODES as string[]).includes(pm) ? (pm as Difficulty) : 'field';
    this.muted = this.params.get('mute') === '1';
    this.adaptive = this.params.get('adaptive') !== '0';
    this.autoStart = this.params.get('autostart') === '1';
    this.forceTouch = this.params.get('touch') === '1';
    this.titleSeed = normalizeSeed(this.params.get('seed') || 'BLACKWATER-01');
    this.sessionRng = mulberry32((hashString(`SESSION::${Date.now()}`) ^ Math.floor(Math.random() * 0xffffffff)) >>> 0);

    this.width = Math.max(320, window.innerWidth);
    this.height = Math.max(240, window.innerHeight);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: false,
      alpha: false,
      stencil: false,
      depth: true,
      powerPreference: 'high-performance',
    });
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.info.autoReset = false;
    this.renderer.autoClear = true;
    this.renderer.setClearColor(0x020405, 1);

    this.camera = new THREE.PerspectiveCamera(66, this.width / this.height, 0.06, 95);
    this.camera.rotation.order = 'YXZ';
    this.camera.position.set((GRID * TILE) / 2, 1.6, (GRID * TILE) / 2);

    const actions: UIActions = {
      onStart: (seed, mode) => this.startRun(seed, mode),
      onRandomSeed: () => this.makeRandomSeed(),
      onDailySeed: () => dailySeedCode(),
      onSeedCommit: (seed) => this.onSeedCommit(seed),
      onModeChange: (mode) => {
        this.uiMode = mode;
      },
      onTitleArchive: () => this.openArchiveFromTitle(),
      onTitleSettings: () => this.openSettingsFromTitle(),
      onTitleHelp: () => this.ui.openHelp(),
      onSettingsChange: (s) => this.applySettings(s),
      onModalClose: () => this.onModalClose(),
      onModalAction: (action) => this.onModalAction(action),
      onKeypadSubmit: (code) => this.onKeypadSubmit(code),
      onSfx: (kind) => this.onSfx(kind),
      onTouchMove: (x, y) => this.player?.setTouchMove(x, y),
      onTouchLook: (dx, dy) => this.player?.addTouchLook(dx, dy),
      onTouchSprint: (on) => this.player?.setTouchSprint(on),
      onTouchAction: (action) => this.onTouchAction(action),
    };
    this.ui = new GameUI(actions, this.settings);
    this.ui.setMode(this.uiMode);

    window.addEventListener('keydown', this.onKeyDown, true);
    window.addEventListener('keyup', this.onKeyUp, true);
    window.addEventListener('mousedown', this.onMouseDown);
    window.addEventListener('mouseup', this.onMouseUp);
    window.addEventListener('resize', this.onResize);
    document.addEventListener('visibilitychange', this.onVisibility);
  }

  // =========================================================================
  // Boot & loop
  // =========================================================================

  async boot(): Promise<void> {
    this.ui.setBoot(0.05, 'CALIBRATING RETURN');
    await nextFrame();

    try {
      await Promise.race([
        Promise.all([
          document.fonts.load('800 64px "Big Shoulders Display"'),
          document.fonts.load('700 32px "Big Shoulders Display"'),
          document.fonts.load('400 14px "IBM Plex Mono"'),
          document.fonts.load('600 14px "IBM Plex Mono"'),
        ]),
        wait(2000),
      ]);
    } catch {
      // Fonts are bundled, but fall back to system faces if the FontFaceSet blocks.
    }

    this.ui.setBoot(0.22, 'BAKING PROCEDURAL SURFACES');
    await nextFrame();

    const maxAniso = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
    this.textures = buildTextureLibrary(maxAniso);
    this.postfx = new PostFX(this.renderer, new THREE.Scene(), this.camera, this.settings.quality, this.width, this.height);
    this.setupFlashlight();
    this.renderer.setSize(this.width, this.height, false);

    this.ui.setBoot(0.5, 'GENERATING SURVEY SITE');
    await nextFrame();
    this.loadTitleWorld(this.titleSeed);
    this.ui.setBoot(0.86, 'CHARTING RETURN');
    await nextFrame();

    this.phase = 'title';
    this.ui.setBoot(1, 'RETURN SYSTEM READY');
    await wait(180);
    this.ui.finishBoot();
    this.ui.showTitle(true);
    audio.setMusicMode('title');
    // QA hooks (including the camera solvers) live in a separate chunk and load only for ?qa=1,
    // so the main production bundle does not carry them and normal players never fetch them.
    if (new URLSearchParams(window.location.search).get('qa') === '1') {
      void import('./qa').then((m) => m.installQaHooks(this));
    }

    this.lastFrameMs = performance.now();
    requestAnimationFrame(this.frame);

    if (this.autoStart) {
      window.setTimeout(() => {
        if (this.phase === 'title') this.startRun(this.titleSeed, this.uiMode);
      }, 260);
    }
  }

  private setupFlashlight(): void {
    // Tight, hard-edged torch with real falloff: a narrow hot core, dark surroundings.
    const light = new THREE.SpotLight(0xfff0d8, 0, 25, TORCH_ANGLE, 0.62, 2);
    light.position.set(0.16, -0.14, 0.02);
    light.target.position.set(0, -0.04, -4.4);
    light.castShadow = true;
    light.shadow.mapSize.set(1024, 1024);
    light.shadow.camera.near = 0.15;
    light.shadow.camera.far = 26;
    light.shadow.bias = -0.0006;
    light.shadow.normalBias = 0.04;
    light.shadow.radius = 3.0;
    this.camera.add(light);
    this.camera.add(light.target);
    this.flashlight = light;
    // Volumetric torch shaft: additive cone with drifting haze lobes; apex sits at the lens.
    const beamMat = makeBeamMaterial(0xffe6c6, 1.15);
    const beam = new THREE.Mesh(new THREE.ConeGeometry(1.62, 5.6, 30, 6, true), beamMat);
    beam.rotation.x = Math.PI / 2;
    beam.position.set(0.16, -0.11, -2.86);
    beam.visible = false;
    beam.frustumCulled = false;
    beam.renderOrder = 4;
    this.camera.add(beam);
    this.torchBeam = beam;
    this.torchBeamMat = beamMat;
  }

  private readonly frame = (nowMs: number): void => {
    requestAnimationFrame(this.frame);
    this.renderer.info.reset();
    const rawDt = (nowMs - this.lastFrameMs) / 1000;
    this.lastFrameMs = nowMs;
    if (rawDt > 0.25) {
      this.perf.frames = 0;
      this.perf.elapsed = 0;
    }
    const dt = clamp(rawDt, 0.0005, 0.05);

    if (this.phase === 'title') {
      this.titleNow += dt;
      if (this.postfx && this.world) {
        this.updateTitle(dt);
        this.postfx.render(dt);
        this.captureRenderInfo();
      }
      this.ui.update(dt);
    } else if (this.phase === 'playing' && this.world && this.player && this.postfx) {
      if (!this.ui.modalKind) {
        if (!this.simFrozen) this.simulate(Math.min(0.08, dt * this.timeScale));
        this.ui.update(dt);
      }
      this.updateJumpscare(Math.min(0.25, rawDt));
      this.postfx.render(dt);
      this.captureRenderInfo();
    } else if (this.phase === 'ended' && this.postfx) {
      // Frozen scene under the summary; the ending cue keeps its own level.
      audio.updateMusic(dt, { tension: 0, lockdown: false, silence: false });
      this.postfx.render(dt);
    }

    this.trackPerf(rawDt, nowMs);
  };

  private captureRenderInfo(): void {
    this.lastRender = {
      calls: this.renderer.info.render.calls,
      triangles: this.renderer.info.render.triangles,
      points: this.renderer.info.render.points,
    };
  }

  private trackPerf(rawDt: number, nowMs: number): void {
    if (rawDt > 1.5 || rawDt <= 0) return;
    this.perf.frames++;
    this.perf.elapsed += rawDt;
    this.perf.frameMs.push(rawDt * 1000);
    if (this.perf.frameMs.length > 180) this.perf.frameMs.shift();
    if (this.perf.elapsed < 0.6) return;
    const fps = this.perf.frames / this.perf.elapsed;
    this.perf.fps = fps;
    this.perf.windows.push(fps);
    if (this.perf.windows.length > 6) this.perf.windows.shift();
    this.perf.frames = 0;
    this.perf.elapsed = 0;

    if (!this.adaptive || !this.postfx) return;
    if (this.phase === 'boot' || this.ui.modalKind) return;
    if (this.perf.windows.length < 4) return;
    if (nowMs - this.perf.lastAdaptAt < 2800) return;
    const recent = this.perf.windows.slice(-4);
    const avg = recent.reduce((a, b) => a + b, 0) / recent.length;
    if (avg < 32 && this.renderScale > 0.7) {
      this.renderScale = Math.max(0.68, this.renderScale - 0.12);
      this.applyRenderScale();
      this.perf.lastAdaptAt = nowMs;
      this.perf.windows.length = 0;
    } else if (avg > 57 && this.renderScale < 0.999) {
      this.renderScale = Math.min(1, this.renderScale + 0.06);
      this.applyRenderScale();
      this.perf.lastAdaptAt = nowMs;
      this.perf.windows.length = 0;
    }
  }

  private applyRenderScale(): void {
    if (!this.postfx) return;
    this.postfx.setRenderScale(this.renderScale);
    this.world?.resize(this.width, this.height, this.postfx.pixelRatio);
    if (this.phase === 'playing') this.ui.toast(`RENDER SCALE ${Math.round(this.renderScale * 100)}% FOR STABILITY`, 2.2);
  }

  // =========================================================================
  // World lifecycle
  // =========================================================================

  private loadWorld(seedRaw: string, tier: Quality): { layout: Layout; world: World } {
    const seed = normalizeSeed(seedRaw);
    const layout = generateLayout(seed);
    if (this.player) {
      this.player.detach();
      this.player = null;
    }
    this.disposeScareRig();
    this.still?.dispose();
    this.still = null;
    if (this.atmosphere) {
      this.atmosphere.dispose();
      this.atmosphere = null;
    }
    if (this.world) {
      this.world.dispose();
      this.world = null;
    }
    const world = new World(
      layout,
      this.renderer,
      this.camera,
      this.textures!,
      tier,
      this.width,
      this.height,
      POINT_BUDGET[tier],
    );
    world.scene.add(this.camera);
    world.setQuality(tier);
    this.world = world;
    this.layout = layout;
    this.atmosphere = new Atmosphere(world.scene, layout.seedNum, tier);
    this.postfx?.setScene(world.scene);
    this.camera.fov = 66;
    this.camera.updateProjectionMatrix();
    this.camera.rotation.set(0, 0, 0);
    this.renderer.setSize(this.width, this.height, false);
    this.layoutSummary = this.summarizeLayout(layout);
    return { layout, world };
  }

  private summarizeLayout(layout: Layout): Record<string, unknown> {
    return {
      seed: layout.seed,
      seedNum: layout.seedNum,
      hash: layout.hash,
      siteName: layout.meta.siteName,
      siteCode: layout.meta.siteCode,
      closedYear: layout.meta.closedYear,
      caseNumber: layout.meta.caseNumber,
      rooms: layout.rooms.length,
      startRoomId: layout.startRoomId,
      breakerRoomId: layout.breakerRoomId,
      beaconRoomIds: layout.beaconRoomIds,
      archiveRoomId: layout.archiveRoomId,
      spawn: layout.spawn,
      breaker: { x: layout.breaker.x, z: layout.breaker.z, roomId: layout.breaker.roomId, rot: layout.breaker.rot },
      lift: { x: layout.lift.x, z: layout.lift.z, roomId: layout.lift.roomId, rot: layout.lift.rot },
      beacons: layout.beacons.map((b) => ({ index: b.index, label: b.label, x: b.x, z: b.z, roomId: b.roomId })),
      archive: {
        roomId: layout.archiveRoomId,
        code: layout.archive.code,
        doors: layout.archive.doors.map((d) => ({ cx: d.cx, cz: d.cz, nx: d.nx, nz: d.nz, x: d.x, z: d.z, keypadX: d.keypadX, keypadZ: d.keypadZ })),
        core: { x: layout.archive.core.x, z: layout.archive.core.z, roomId: layout.archive.core.roomId, rot: layout.archive.core.rot },
      },
      echoes: layout.echoes.map((e) => ({ id: e.id, theme: e.theme, title: e.title, prompt: e.prompt, x: e.x, z: e.z, roomId: e.roomId })),
      notes: layout.notes.map((n) => ({ id: n.id, type: n.type, title: n.title, x: n.x, z: n.z, roomId: n.roomId })),
      caches: layout.caches.map((c) => ({ id: c.id, x: c.x, z: c.z, roomId: c.roomId })),
      lockers: layout.lockers.map((l) => ({ id: l.id, x: l.x, z: l.z, roomId: l.roomId, rot: l.rot })),
      roomList: layout.rooms.map((r) => ({
        id: r.id,
        name: r.name,
        theme: r.theme,
        x: r.x,
        z: r.z,
        w: r.w,
        h: r.h,
        wx: r.wx,
        wz: r.wz,
        shape: r.shape,
        feature: r.feature,
        ceiling: r.ceiling,
        fogDensity: r.fogDensity,
        fogColor: r.fogColor,
        grade: r.grade,
        layoutSeed: r.layoutSeed,
        signature: r.signature,
        carved: r.carved,
        eventLine: r.eventLine,
        eventCaption: r.eventCaption,
        plan: planRoomProps(r),
        builtFeature: r.builtFeature,
        featureFallbackFrom: r.featureFallbackFrom,
        placedKits: r.placedKits,
        builtSignature: r.builtSignature,
      })),
    };
  }

  private loadTitleWorld(seedRaw: string): void {
    const seed = normalizeSeed(seedRaw);
    this.titleSeed = seed;
    const { layout, world } = this.loadWorld(seed, this.settings.quality);
    this.titleTier = this.settings.quality;
    const start = layout.rooms.find((r) => r.id === layout.startRoomId) ?? layout.rooms[0];
    const halfW = Math.max(0.6, (start.w * TILE) / 2 - 1.05);
    const halfD = Math.max(0.6, (start.h * TILE) / 2 - 1.05);
    const rng = mulberry32(layout.seedNum ^ 0xa77ac7);
    this.attract = {
      t: rng() * 18,
      cx: start.wx,
      cz: start.wz,
      rx: Math.max(0.5, halfW * 0.58),
      rz: Math.max(0.5, halfD * 0.58),
      a0: rng() * Math.PI * 2,
      dir: rng() < 0.5 ? 1 : -1,
      lookBias: 1.0 + rng() * 0.55,
      pulseTimer: 1.8 + rng() * 1.2,
      telemetryTimer: 0,
      ghostTimer: 3.2 + rng() * 2.5,
      rng: mulberry32(layout.seedNum ^ 0x7e1e55),
    };
    const themes = THEMES.filter((t) => layout.rooms.some((r) => r.theme === t));
    this.ui.setTitleMeta({
      seed: layout.seed,
      siteName: layout.meta.siteName,
      siteCode: layout.meta.siteCode,
      closedYear: layout.meta.closedYear,
      caseNumber: layout.meta.caseNumber,
      themes,
      roomCount: layout.rooms.length,
    });
    this.refreshTitleStats();
    this.world!.lidar.primeAt(this.camera.position, 8, 0.35);
    this.camera.fov = 62;
    this.camera.updateProjectionMatrix();
    this.updateAttractCamera(0);
    this.flashlight.intensity = 0;
    void world;
  }

  private updateAttractCamera(_dt: number): void {
    const a = this.attract;
    if (!a) return;
    const ang = a.a0 + a.t * 0.07 * a.dir;
    const px = a.cx + Math.cos(ang) * a.rx;
    const pz = a.cz + Math.sin(ang) * a.rz;
    const y = 1.52 + Math.sin(a.t * 0.55) * 0.035;
    this.camera.position.set(px, y, pz);
    const lookA = ang + a.lookBias * a.dir;
    const scale = Math.min(a.rx, a.rz);
    const tx = a.cx + Math.cos(lookA) * scale * 1.35;
    const tz = a.cz + Math.sin(lookA) * scale * 1.35;
    const ty = 1.38 + Math.sin(a.t * 0.31) * 0.14;
    this.camera.lookAt(tx, ty, tz);
    this.camera.fov = 62;
    this.camera.updateProjectionMatrix();
  }

  private updateTitle(dt: number): void {
    const world = this.world;
    const atmo = this.atmosphere;
    const a = this.attract;
    if (!world || !atmo || !a) return;
    this.flashlight.intensity = 0;
    if (this.torchBeam) this.torchBeam.visible = false;
    a.t += dt;
    this.updateAttractCamera(dt);
    const lidar = world.lidar;

    a.pulseTimer -= dt;
    if (a.pulseTimer <= 0) {
      if (!lidar.pulse.active) {
        lidar.fire(this.camera.position, this.titleNow);
        this.screenFlash = Math.max(this.screenFlash, 0.22);
      }
      a.pulseTimer = 4.2 + a.rng() * 2.4;
    }

    this.camera.getWorldDirection(this.tmpFwd);
    lidar.update(dt, this.camera.position, this.titleNow, this.postfx!.pixelRatio, this.tmpFwd);
    const ps = lidar.pulse;
    let radius = -1;
    let intensity = 0;
    if (ps.active) {
      const t = clamp(ps.age / ps.duration, 0, 1);
      radius = ps.radius;
      intensity = Math.pow(1 - t, 1.55);
    }
    const state: WorldFrameState = {
      lockdown: false,
      beaconsOn: [false, false, false],
      coreTaken: false,
      archiveUnlocked: false,
      pulseRadius: radius,
      pulseIntensity: intensity,
      reducedFlashes: this.settings.reducedFlashes,
    };
    world.update(dt, this.titleNow, this.camera.position, state);
    world.resize(this.width, this.height, this.postfx!.pixelRatio);
    atmo.update(dt, this.titleNow, this.camera);
    this.postfx!.setWave(radius, intensity, this.titleNow);
    this.fear = 0.06;
    this.updateGrade(dt, 0);

    // Title score and room ambience follow the live attract scene.
    const here = world.roomAt(this.camera.position.x, this.camera.position.z);
    audio.setRoomScene(here ? here.theme : '', here ? here.feature : '');
    audio.updateMusic(dt, { tension: 0.05, lockdown: false, silence: false });
    // Every so often a figure stands at the edge of the measured room, then is gone.
    a.ghostTimer -= dt;
    if (a.ghostTimer <= 0) {
      a.ghostTimer = 8 + a.rng() * 4;
      if (atmo.activeGhostCount === 0) {
        this.camera.getWorldDirection(this.tmpFwd);
        const fl = Math.hypot(this.tmpFwd.x, this.tmpFwd.z) || 1;
        // Bias the figure to the right of the lens, where the live scene is visible beside the title panel.
        const rx = Math.cos(this.camera.rotation.y);
        const rz = -Math.sin(this.camera.rotation.y);
        const gx = this.tmpFwd.x / fl + rx * 0.42;
        const gz = this.tmpFwd.z / fl + rz * 0.42;
        const gl = Math.hypot(gx, gz) || 1;
        const pcx = Math.floor(this.camera.position.x / TILE);
        const pcz = Math.floor(this.camera.position.z / TILE);
        for (const dist of [6.4, 5.4, 7.4, 4.6]) {
          const x = this.camera.position.x + (gx / gl) * dist;
          const z = this.camera.position.z + (gz / gl) * dist;
          const cx = Math.floor(x / TILE);
          const cz = Math.floor(z / TILE);
          if (!tileWalkable(cx, cz, world.grid)) continue;
          if (this.pointBlocked(x, z, 0.3)) continue;
          if (!hasLineOfSight(world.grid, pcx, pcz, cx, cz)) continue;
          atmo.spawnGhost(x, z, 'stand', { life: 3.6, scale: 1.0 });
          if (audio.ready) audio.whisper(0.2, 0.045);
          break;
        }
      }
    }

    a.telemetryTimer -= dt;
    if (a.telemetryTimer <= 0) {
      a.telemetryTimer = 0.35;
      if (ps.active) {
        this.ui.setTitleTelemetry('PULSE SWEEPING', `RADIUS ${ps.radius.toFixed(1)} M · ${lidar.pointCount.toLocaleString('en-US')} RETURNS`);
      } else {
        this.ui.setTitleTelemetry('UNMEASURED DARK', `SEED ${this.titleSeed} · ${this.layout?.rooms.length ?? 9} ROOMS`);
      }
    }
  }

  // =========================================================================
  // Title actions
  // =========================================================================

  private makeRandomSeed(): string {
    return randomSeedCode(this.sessionRng);
  }

  private onSeedCommit(seedRaw: string): void {
    if (this.phase !== 'title') return;
    const seed = normalizeSeed(seedRaw);
    if (seed === this.titleSeed && this.world) {
      this.ui.setTitleMeta({
        ...this.titleMetaFor(this.layout!),
        seed: this.layout!.seed,
      });
      return;
    }
    this.loadTitleWorld(seed);
  }

  private titleMetaFor(layout: Layout) {
    return {
      seed: layout.seed,
      siteName: layout.meta.siteName,
      siteCode: layout.meta.siteCode,
      closedYear: layout.meta.closedYear,
      caseNumber: layout.meta.caseNumber,
      themes: THEMES.filter((t) => layout.rooms.some((r) => r.theme === t)),
      roomCount: layout.rooms.length,
    };
  }

  private refreshTitleStats(): void {
    const found = this.save.archive.length;
    this.ui.setArchiveCount(Math.min(found, ARCHIVE_TOTAL), ARCHIVE_TOTAL);
    this.ui.setTitleBest(this.bestLabel());
  }

  private bestLabel(): string {
    if (!this.save.bestRank || this.save.bestRank === '—') return 'NO RETURN YET';
    if (this.save.bestTimeSec != null) return `${this.save.bestRank} · ${formatTime(this.save.bestTimeSec)}`;
    return this.save.bestRank;
  }

  private openArchiveFromTitle(): void {
    this.ui.openArchive(this.buildArchiveItems(), {
      echoes: this.save.archive.filter((e) => e.kind === 'echo').length,
      notes: this.save.archive.filter((e) => e.kind === 'note').length,
    });
  }

  private openSettingsFromTitle(): void {
    this.settingsFrom = 'title';
    this.ui.openSettings(this.settings);
  }

  private buildArchiveItems(): ArchiveItem[] {
    const saved = this.save.archive;
    const echoes: ArchiveItem[] = THEMES.map((theme) => {
      const found = [...saved].reverse().find((e) => e.kind === 'echo' && e.id === `echo:${theme}`);
      if (found) return { kind: 'echo', title: found.title || ECHO_CONTENT[theme].title, body: found.body || ECHO_CONTENT[theme].log, source: THEME_LABEL[theme], found: true };
      return { kind: 'echo', title: '', body: '', source: THEME_LABEL[theme], found: false };
    });
    const notes: ArchiveItem[] = NOTE_TYPES.map((type) => {
      const found = [...saved].reverse().find((e) => e.kind === 'note' && e.id === `note:${type}`);
      const c = noteContent(type, this.layout?.archive.code ?? '0000');
      if (found) return { kind: 'note', title: found.title || c.title, body: found.body || c.body, source: found.source || c.kicker, found: true };
      return { kind: 'note', title: '', body: '', source: '', found: false };
    });
    return [...echoes, ...notes];
  }

  // =========================================================================
  // Run lifecycle
  // =========================================================================

  private startRun(seedRaw: string, mode: Difficulty): void {
    const seed = normalizeSeed(seedRaw);
    if (this.pendingKeypadTimeout !== null) {
      window.clearTimeout(this.pendingKeypadTimeout);
      this.pendingKeypadTimeout = null;
    }
    this.clearInputState();
    this.eKeyDown = false;
    this.mouseInteract = false;
    this.touchInteract = false;
    if (this.player) this.player.exitLock();
    this.ui.closeModal();
    this.ui.jumpscare(false);
    this.ui.setLocker(false);
    this.ui.clearComms();
    this.ui.setPrompt(null);
    this.modalBlocksGameplay = false;
    this.settingsFrom = null;
    this.audioPause(false);

    this.mode = mode;
    this.uiMode = mode;
    const { layout } = this.loadWorld(seed, this.settings.quality);
    this.seed = layout.seed;
    this.resetRunState();

    const spawn = layout.spawn;
    const player = new Player(this.camera, this.canvas, spawn.x, spawn.z, spawn.yaw, this.settings);
    this.player = player;
    player.onFootstep = (sprinting, crouching) => this.onFootstep(sprinting, crouching);
    player.onPointerLock = (locked) => this.onPointerLockChange(locked);
    this.camera.fov = 66;
    this.camera.updateProjectionMatrix();
    this.camera.rotation.set(0, 0, 0);
    player.applyCamera(0, 0);

    this.still = new StillEntity(
      this.world!.scene,
      {
        onAttack: (damage) => this.onStillAttack(damage),
        onStun: () => this.onStillStun(),
        onChaseStart: () => this.onStillChaseStart(),
        onGlimpseEnd: (observed) => this.onStillGlimpseEnd(observed),
      },
      layout.seedNum,
    );
    this.still.setDifficulty(mode);
    this.setupScareRig(this.world!, layout.seedNum);

    this.attract = null;
    this.flashlight.intensity = 0;
    this.phase = 'playing';
    this.expectUnlock = false;
    this.hadPointerLock = false;
    this.lastFrameMs = performance.now();

    this.ui.showTitle(false);
    this.ui.setTouchVisible(false);
    this.ui.setTouchVisible(this.detectTouch());
    this.ui.setMode(mode);
    this.ui.showHud(true);
    this.ui.setHud(this.buildHud());

    audio.setMusicMode('explore');
    audio.setMusicDuck(false);
    void this.initAudio();
    for (const line of COMMS.intro) this.say(line, false, 4.3);

    this.world!.forceLampFlicker(layout.startRoomId, 0, 0);
    this.world!.lidar.primeAt(this.camera.position, 4, 0.45);
    const startRoom = this.world!.roomAt(spawn.x, spawn.z);
    if (startRoom) this.markRoomSurveyed(startRoom, true);
    player.requestLock();
  }

  private seed = 'BLACKWATER-01';

  private resetRunState(): void {
    this.battery = 100;
    this.composure = 100;
    this.torchOn = true;
    this.pulseCooldown = 0;
    this.pulsesFired = 0;
    this.breakerOn = false;
    this.beaconsOn = [false, false, false];
    this.archiveUnlocked = false;
    this.lockdown = false;
    this.coreTaken = false;
    this.hasCore = false;
    this.codeFound = false;
    this.collectedEchoes = new Set();
    this.collectedNotes = new Set();
    this.collectedCaches = new Set();
    this.discovered = new Set(['lift']);
    this.currentLocker = null;
    this.hideKnown = false;
    this.lastDamageAt = -100;
    this.lastSeeStillLineAt = -100;
    // Long opening quiet: the first build only starts after the player has settled into the dark.
    this.nextScareAt = 32 + this.sessionRng() * 16;
    this.dreadPhase = 'quiet';
    this.dreadBuildStart = 0;
    this.dreadBuildUntil = 0;
    this.dreadPhaseUntil = 0;
    this.dreadCycles = 0;
    this.dreadCuePlayed = false;
    this.dreadGlimpseDone = false;
    this.roomGradeCur = [1, 1, 1];
    this.torchBeamPower = 0;
    this.scareBag = [];
    this.lastScareKind = '';
    this.visitedRooms = new Set();
    this.themeEventUsed = new Set();
    this.pendingThemeEvent = null;
    this.roomStayTime = 0;
    this.roomStayId = -1;
    this.glimpseCooldownUntil = 0;
    this.nextGhostHudAt = 0;
    this.markerPingUntil = 0;
    this.pendingEchoGhost = false;
    this.warnLowBattery = false;
    this.warnLowComposure = false;
    this.holdTargetId = '';
    this.holdProgress = 0;
    this.currentPrompt = null;
    this.extracting = false;
    this.extractionTimer = 0;
    this.dead = false;
    this.deathTimer = 0;
    this.simFrozen = false;
    this.deathCause = '';
    this.simNow = 0;
    this.runTime = 0;
    this.hudAccum = 0;
    this.fear = 0.05;
    this.glitch = 0;
    this.forcedGlitch = 0;
    this.screenFlash = 0;
    this.runRng = mulberry32((this.layout!.seedNum ^ 0x3f2a91) >>> 0);
  }

  private detectTouch(): boolean {
    if (this.forceTouch) return true;
    try {
      return window.matchMedia('(pointer: coarse)').matches && navigator.maxTouchPoints > 0;
    } catch {
      return false;
    }
  }

  private initAudio(): Promise<void> {
    return audio
      .init()
      .then(() => {
        audio.setVolume(this.effectiveVolume());
        if (this.phase === 'title') audio.setMusicMode('title');
        else if (this.phase === 'playing') audio.setMusicMode('explore');
        if (this.phase === 'playing') audio.setPaused(this.modalBlocksGameplay);
      })
      .catch(() => undefined);
  }

  private effectiveVolume(): number {
    return this.muted ? 0 : this.settings.master;
  }

  private audioPause(paused: boolean): void {
    // Pause and reading modals duck the score; the summary screen keeps it at full level.
    audio.setMusicDuck(paused && this.phase === 'playing');
    if (audio.ready) audio.setPaused(paused);
  }

  private onSfx(kind: 'click' | 'hover' | 'confirm' | 'deny'): void {
    const play = () => {
      const vol = this.effectiveVolume();
      audio.setVolume(vol);
      if (this.muted) return;
      if (kind === 'click') audio.uiClick();
      else if (kind === 'hover') audio.uiHover();
      else if (kind === 'confirm') audio.confirm();
      else audio.deny();
    };
    if (audio.ready) {
      play();
    } else {
      void audio
        .init()
        .then(() => play())
        .catch(() => undefined);
    }
  }

  private applySettings(next: Settings): void {
    const prevQuality = this.settings.quality;
    this.settings = { ...next };
    this.save.settings = { ...next };
    writeSave(this.save);
    this.ui.applySettingsToDom(this.settings);
    this.player?.applySettings(this.settings);
    if (audio.ready) audio.setVolume(this.effectiveVolume());
    if (this.postfx) {
      const qualityChanged = prevQuality !== this.settings.quality;
      this.postfx.setQuality(this.settings.quality);
      this.world?.setQuality(this.settings.quality, POINT_BUDGET[this.settings.quality]);
      this.world?.resize(this.width, this.height, this.postfx.pixelRatio);
      if (qualityChanged) {
        if (this.phase !== 'title') {
          this.renderScale = 1;
          this.postfx.setRenderScale(1);
        }
        if (this.world && this.layout) {
          // Dust density and ghost sprites are tier-dependent too; rebuild them in place.
          this.atmosphere?.dispose();
          this.atmosphere = new Atmosphere(this.world.scene, this.layout.seedNum, this.settings.quality);
        }
      }
    }
  }

  // =========================================================================
  // Simulation
  // =========================================================================

  private simulate(dt: number): void {
    const world = this.world;
    const player = this.player;
    const atmo = this.atmosphere;
    const postfx = this.postfx;
    if (!world || !player || !postfx) return;

    this.simNow += dt;

    if (!this.dead && !this.extracting) {
      this.runTime += dt;
      player.update(dt, world, this.simNow);
      this.updateBatteryAndComposure(dt);
      if (!this.dead) {
        this.handleInteraction(dt);
      }
      if (!this.ui.modalKind && !this.dead) {
        if (this.still) {
          this.still.update(dt, this.simNow, world, player, world.lidar, {
            playerHidden: player.hidden,
            hideKnown: this.hideKnown,
          });
        }
        this.updateDiscovery();
        this.updateRooms(dt);
        this.updateScares(dt);
        this.updateWarnings();
        this.updateFlashlight(dt);
        this.fear = this.computeFear();
      }
      this.updatePulseAndWorld(dt, false);
    } else if (this.extracting) {
      this.extractionTimer -= dt;
      this.fear = 0.14;
      if (this.player) {
        const shake = Math.max(0, 1.7 - this.extractionTimer) * 0.011;
        this.camera.position.y = 1.68 + Math.sin(this.simNow * 27) * shake;
      }
      this.updatePulseAndWorld(dt, true);
      if (this.extractionTimer <= 0) {
        this.finalizeExtraction();
        return;
      }
    } else if (this.dead) {
      this.deathTimer -= dt;
      this.fear = 0.06;
      this.updatePulseAndWorld(dt, true);
      if (this.deathTimer <= 0) {
        this.finalizeFailure();
        return;
      }
    }

    // Glitch decay & grade.
    let blackout = 0;
    if (this.extracting) blackout = clamp(1 - this.extractionTimer / 1.7, 0, 1) * 0.92;
    else if (this.dead) blackout = clamp(1 - this.deathTimer / 1.15, 0, 1) * 0.94;
    const chase = !!(this.still && this.still.active && this.still.state === 'chase');
    const stunned = !!(this.still && this.still.state === 'stunned');
    const glitchTarget = this.dead || this.extracting ? 0.08 : (chase ? 0.34 : 0) + (stunned ? 0.26 : 0) + this.forcedGlitch;
    this.glitch += (glitchTarget - this.glitch) * Math.min(1, dt * 7);
    this.forcedGlitch = Math.max(0, this.forcedGlitch - dt * 1.3);
    this.screenFlash = Math.max(0, this.screenFlash - dt * 2.6);
    this.updateGrade(dt, blackout);

    if (this.phase === 'playing') {
      this.updateAudio(dt);
    }
    atmo?.update(dt, this.simNow, this.camera);

    this.hudAccum += dt;
    if (this.hudAccum >= 0.08) {
      this.hudAccum = 0;
      this.ui.setHud(this.buildHud());
    }
  }

  private updatePulseAndWorld(dt: number, frozenPlayer: boolean): void {
    const world = this.world;
    const atmo = this.atmosphere;
    const postfx = this.postfx;
    if (!world || !postfx) return;
    const lidar = world.lidar;
    this.camera.getWorldDirection(this.tmpFwd);
    lidar.update(dt, this.camera.position, this.simNow, postfx.pixelRatio, this.tmpFwd);
    const ps = lidar.pulse;
    let radius = -1;
    let intensity = 0;
    if (ps.active) {
      const t = clamp(ps.age / ps.duration, 0, 1);
      radius = ps.radius;
      intensity = Math.pow(1 - t, 1.5);
    }
    const state: WorldFrameState = {
      lockdown: this.lockdown,
      beaconsOn: [...this.beaconsOn],
      coreTaken: this.coreTaken,
      archiveUnlocked: this.archiveUnlocked,
      pulseRadius: radius,
      pulseIntensity: intensity,
      reducedFlashes: this.settings.reducedFlashes,
    };
    world.update(dt, this.simNow, this.camera.position, state);
    world.resize(this.width, this.height, postfx.pixelRatio);
    postfx.setWave(radius, intensity, this.simNow);
    // Atmosphere follows the camera: room tone thickness and torch beam on the dust.
    const here = world.roomAt(this.camera.position.x, this.camera.position.z);
    audio.setRoomTone(here ? here.fogDensity : 0.036);
    audio.setRoomScene(here ? here.theme : '', here ? here.feature : '');
    atmo?.setBeam(this.tmpFwd, this.torchBeam && this.torchBeam.visible ? this.torchBeamPower : 0);
    if (frozenPlayer) {
      atmo?.update(dt, this.simNow, this.camera);
    }
  }

  private updateGrade(dt: number, blackout: number): void {
    const postfx = this.postfx;
    if (!postfx) return;
    const g = postfx.gradePass.uniforms;
    g.uTime.value = this.phase === 'playing' ? this.simNow : this.titleNow;
    g.uFear.value = this.fear * (this.settings.reducedFlashes ? 0.65 : 1);
    g.uGlitch.value = this.glitch * (this.settings.reducedFlashes ? 0.22 : 1);
    g.uFlash.value = this.settings.reducedFlashes ? Math.min(0.3, this.screenFlash * 0.3) : Math.min(1, this.screenFlash);
    g.uBlackout.value = blackout;
    g.uScare.value = this.scareActive ? this.scareEnergy * (this.scareReduced || this.settings.reducedMotion ? 0.25 : 1) : 0;
    g.uReduced.value = this.settings.reducedMotion || this.settings.reducedFlashes ? 1 : 0;
    // Room colour grade: eases to the current room's RGB grade as the player crosses a threshold.
    const room = this.phase === 'playing' && this.world ? this.world.roomAt(this.camera.position.x, this.camera.position.z) : null;
    const want = room ? room.grade : [1, 1, 1];
    const k = clamp(dt, 0, 0.05) * 1.4;
    for (let i = 0; i < 3; i++) this.roomGradeCur[i] += (want[i] - this.roomGradeCur[i]) * k;
    (g.uRoomTint.value as THREE.Vector3).set(this.roomGradeCur[0], this.roomGradeCur[1], this.roomGradeCur[2]);
  }

  private updateFlashlight(dt: number): void {
    const t = this.simNow;
    const playing = this.phase === 'playing' && this.torchOn && this.battery > 0 && !this.dead && !this.extracting;
    // Slow breathing: the beam core swells and narrows at ~0.26 Hz, more when composure is low.
    const breath = Math.sin(t * 1.62) * 0.62 + Math.sin(t * 0.77 + 1.3) * 0.38;
    const breathAmt = 1 + clamp((45 - this.composure) / 60, 0, 0.8);
    let target = 0;
    if (playing) {
      const low = this.battery < 14;
      let flick = 1;
      if (low && !this.settings.reducedFlashes) {
        flick = 0.55 + 0.35 * Math.abs(Math.sin(t * 23.1) + Math.sin(t * 37.3)) * 0.5;
      }
      target = TORCH_INTENSITY * (1 + breath * 0.11 * breathAmt) * (low ? 0.72 : 1) * flick;
      if (this.settings.reducedFlashes) target = Math.max(target, TORCH_INTENSITY * 0.72);
    }
    target *= this.torchDebugScale;
    this.flashlight.intensity += (target - this.flashlight.intensity) * Math.min(1, dt * 12);
    const angleTarget = TORCH_ANGLE * (1 + breath * 0.06 * breathAmt);
    this.flashlight.angle += (angleTarget - this.flashlight.angle) * Math.min(1, dt * 5);
    const beamPower = this.phase === 'playing' ? clamp(this.flashlight.intensity / TORCH_INTENSITY, 0, 1.3) : 0;
    this.torchBeamPower = playing ? beamPower : 0;
    if (this.torchBeamMat) {
      (this.torchBeamMat.uniforms.uPower as THREE.IUniform).value = beamPower;
      (this.torchBeamMat.uniforms.uTime as THREE.IUniform).value = t;
    }
    if (this.torchBeam) {
      this.torchBeam.visible = beamPower > 0.02 && this.phase === 'playing';
      const widen = 0.92 + 0.08 * beamPower + breath * 0.025 * breathAmt;
      this.torchBeam.scale.set(widen, 0.88 + 0.12 * beamPower, 1);
    }
  }

  private updateBatteryAndComposure(dt: number): void {
    const tuning = MODE_TUNING[this.mode];
    const player = this.player!;
    if (this.torchOn) {
      this.battery -= tuning.torchDrain * dt;
      if (this.battery <= 0) {
        this.battery = 0;
        this.torchOn = false;
        audio.torchClick();
        this.ui.toast('CELL DEPLETED · TORCH OFF');
      }
    } else {
      this.battery = Math.min(100, this.battery + TORCH_RECOVER * dt);
    }
    this.pulseCooldown = Math.max(0, this.pulseCooldown - dt);

    const still = this.still;
    let drain = 0;
    if (still && still.active && still.stalkLevel >= 1 && still.state !== 'stunned' && !this.dead) {
      const d = still.distanceToPlayer;
      const hiddenSafe = player.hidden && !this.hideKnown;
      if (hiddenSafe) {
        if (this.hideKnown) drain = 1.8;
        else if (d < 5 && still.state === 'chase') drain = 0.3;
      } else if (player.hidden && this.hideKnown) {
        drain = 1.8;
      } else if (still.state === 'chase') {
        drain = d < 5 ? 3.4 : d < 9 ? 1.9 : 0.45;
      } else if (!player.hidden) {
        drain = d < 5 ? 1.45 : d < 8.5 ? 0.55 : 0;
      }
    }
    if (drain > 0) {
      this.composure = Math.max(0, this.composure - drain * dt);
      if (this.composure <= 0) {
        this.beginDeath('COMPOSURE LOST');
      }
    } else if (this.simNow - this.lastDamageAt > tuning.regenDelay) {
      const mult = this.lockdown ? 0.72 : 1;
      this.composure = Math.min(100, this.composure + tuning.regen * mult * dt);
    }
  }

  private computeFear(): number {
    const still = this.still;
    let base = 0.04;
    if (still && still.active && still.stalkLevel >= 1) {
      base = still.fearFactor(this.player!);
      if (still.state === 'chase') base = Math.max(base, 0.56);
      if (this.player?.hidden && this.hideKnown) base = Math.max(base, 0.68);
      if (still.state === 'stunned') base *= 0.5;
    }
    if (this.composure < 36) base = Math.max(base, ((36 - this.composure) / 36) * 0.46);
    return clamp(base, 0, 1);
  }

  /**
   * The director's hard silence as one state for both clocks: true while the silence phase
   * runs, or while an armed room pre-beat waits; false whenever a modal, chase, extraction
   * or death interrupts the cycle. Visual phase and audio duck read this same answer.
   */
  private dreadSilenceActive(): boolean {
    if (this.phase !== 'playing' || this.ui.modalKind) return false;
    const still = this.still;
    const chase = !!(still && still.active && still.state === 'chase');
    if (this.dead || this.extracting || chase) return false;
    if (this.dreadPhase === 'silence') return true;
    const ev = this.pendingThemeEvent;
    return !!(ev && ev.armed && this.simNow < ev.at);
  }

  private updateAudio(dt: number): void {
    const still = this.still;
    const player = this.player;
    let danger = 0;
    if (still && still.active && still.stalkLevel >= 1 && still.state !== 'stunned') {
      danger = clamp(1 - still.distanceToPlayer / 16, 0, 1) * (still.state === 'chase' ? 1 : 0.68);
      if (player?.hidden && !this.hideKnown) danger *= 0.55;
    }
    const silence = this.dreadSilenceActive();
    audio.update(dt, {
      playing: this.phase === 'playing' && !this.ui.modalKind && !this.dead && !this.extracting,
      fear: this.fear,
      danger,
      moving: player?.moving ?? false,
      sprinting: player?.sprinting ?? false,
      crouching: player?.crouching ?? false,
      hidden: player?.hidden ?? false,
      silence,
    });
    // The score follows the Still: explore -> chase, with tension rising through the dread build.
    const chase = !!(still && still.active && still.state === 'chase');
    audio.setMusicMode(chase ? 'chase' : 'explore');
    audio.updateMusic(dt, {
      tension: clamp(this.fear * 0.55 + danger * 0.55, 0, 1),
      lockdown: this.lockdown,
      silence,
    });
  }

  private onFootstep(sprinting: boolean, crouching: boolean): void {
    const room = this.world && this.player ? this.world.roomAt(this.player.x, this.player.z) : null;
    const flooded = !!room && (room.feature === 'flooded' || room.theme === 'hydro');
    audio.footstep(sprinting, crouching, flooded);
    if (!this.settings.reducedMotion) this.player?.addTrauma(sprinting ? 0.028 : 0.012);
    this.forcedGlitch = Math.max(this.forcedGlitch, sprinting ? 0.06 : 0);
  }

  // =========================================================================
  // Interactions
  // =========================================================================

  private isInteractHeld(): boolean {
    return this.eKeyDown || this.mouseInteract || this.touchInteract;
  }

  private buildInteractables(): Interactable[] {
    const L = this.layout;
    const p = this.player;
    if (!L || !p) return [];
    const list: Interactable[] = [];
    if (p.hidden && this.currentLocker) {
      const [fx, fz] = lockerDoorPos(this.currentLocker);
      list.push({
        id: 'exit-locker',
        kind: 'exit-locker',
        index: 0,
        x: fx,
        y: 1.3,
        z: fz,
        range: 5,
        hold: 0,
        enabled: true,
        label: 'LEAVE LOCKER',
        detail: 'Step out quietly.',
      });
      return list;
    }
    const tuning = MODE_TUNING[this.mode];
    if (!this.breakerOn) {
      const [x, z] = breakerInteractPos(L.breaker);
      list.push({
        id: 'breaker',
        kind: 'breaker',
        index: 0,
        x,
        y: 1.45,
        z,
        range: 2.5,
        hold: 1.2,
        enabled: true,
        label: 'RESET DISTRIBUTION BOARD',
        detail: 'Hold. Restores bus power to all beacons.',
      });
    }
    L.beacons.forEach((b: BeaconSpec, i: number) => {
      if (this.beaconsOn[i]) return;
      const [x, z] = beaconInteractPos(b);
      list.push({
        id: `beacon:${i}`,
        kind: 'beacon',
        index: i,
        x,
        y: 1.35,
        z,
        range: 2.6,
        hold: 1.1,
        enabled: this.breakerOn,
        label: `ALIGN BEACON ${String(i + 1).padStart(2, '0')} · ${b.label.toUpperCase()}`,
        detail: this.breakerOn ? 'Hold. Cell +35%, composure +40%.' : 'No bus power. Reset the distribution board first.',
      });
    });
    {
      const [x, z] = liftInteractPos(L.lift);
      list.push({
        id: 'lift',
        kind: 'lift',
        index: 0,
        x,
        y: 1.45,
        z,
        range: 3.0,
        hold: 1.2,
        enabled: this.lockdown,
        label: 'EXTRACTION LIFT',
        detail: this.lockdown ? 'Hold to extract. Bring proof.' : `Interlocked. Align all three beacons (${this.beaconsDone()}/3) first.`,
      });
    }
    if (!this.archiveUnlocked) {
      for (const d of L.archive.doors) {
        list.push({
          id: `keypad:${d.cz},${d.cx}`,
          kind: 'keypad',
          index: 0,
          x: d.keypadX,
          y: 1.35,
          z: d.keypadZ,
          range: 2.3,
          hold: 0,
          enabled: true,
          label: 'ARCHIVE KEYPAD',
          detail: this.codeFound ? 'Press to enter the four-digit code.' : 'Sealed. The code is written on a field note.',
        });
      }
    }
    if (this.archiveUnlocked && !this.coreTaken) {
      const [x, y, z] = coreInteractPos(L.archive.core);
      list.push({
        id: 'core',
        kind: 'core',
        index: 0,
        x,
        y,
        z,
        range: 2.4,
        hold: 0.5,
        enabled: true,
        label: 'TAKE ANOMALY CORE',
        detail: 'Hold. Required for the Last Return ending.',
      });
    }
    L.echoes.forEach((e: EchoSpec, i: number) => {
      if (this.collectedEchoes.has(e.id)) return;
      const [x, y, z] = echoInteractPos(e);
      list.push({
        id: `echo:${e.id}`,
        kind: 'echo',
        index: i,
        x,
        y,
        z,
        range: 2.4,
        hold: 0.9,
        enabled: true,
        label: e.prompt.toUpperCase(),
        detail: 'Hold to listen. An echo is proof.',
      });
    });
    L.notes.forEach((n: NoteSpec, i: number) => {
      if (this.collectedNotes.has(n.id)) return;
      const [x, y, z] = noteInteractPos(n);
      list.push({
        id: `note:${n.id}`,
        kind: 'note',
        index: i,
        x,
        y,
        z,
        range: 2.5,
        hold: 0,
        enabled: true,
        label: 'READ FIELD NOTE',
        detail: n.title,
      });
    });
    L.caches.forEach((c: CacheSpec, i: number) => {
      if (this.collectedCaches.has(c.id)) return;
      const [x, z] = cacheInteractPos(c);
      list.push({
        id: `cache:${c.id}`,
        kind: 'cache',
        index: i,
        x,
        y: 0.78,
        z,
        range: 2.3,
        hold: 0.7,
        enabled: true,
        label: 'OPEN CHARGE CACHE',
        detail: `Hold. Cell +${tuning.cacheBoost}%.`,
      });
    });
    L.lockers.forEach((l: LockerSpec, i: number) => {
      const [x, z] = lockerDoorPos(l);
      list.push({
        id: `locker:${l.id}`,
        kind: 'locker',
        index: i,
        x,
        y: 1.3,
        z,
        range: 2.2,
        hold: 0,
        enabled: true,
        label: 'HIDE IN LOCKER',
        detail: 'Only safe if the Still did not see you enter.',
      });
    });
    return list;
  }

  private findInteractable(): Interactable | null {
    const p = this.player;
    if (!p) return null;
    const fwd = p.forward;
    const all = this.buildInteractables();
    let best: Interactable | null = null;
    let bestScore = -Infinity;
    for (const it of all) {
      const dx = it.x - p.x;
      const dz = it.z - p.z;
      const dist = Math.hypot(dx, dz);
      if (dist > it.range) continue;
      const dirDot = dist > 0.08 ? (dx * fwd.x + dz * fwd.z) / dist : 1;
      if (dist > 0.95 && dirDot < 0.22) continue;
      const score = dirDot - dist * 0.055 + (it.enabled ? 0.12 : 0);
      if (score > bestScore) {
        bestScore = score;
        best = it;
      }
    }
    return best;
  }

  private handleInteraction(dt: number): void {
    const candidate = this.findInteractable();
    this.currentPrompt = candidate;
    const held = this.isInteractHeld();

    if (this.interactEdge) {
      this.interactEdge = false;
      if (candidate) {
        if (!candidate.enabled) {
          audio.scanDenied();
          this.interactLocked = true;
        } else if (candidate.hold <= 0.001) {
          this.interactLocked = true;
          this.triggerInteract(candidate);
          if (this.ui.modalKind || this.extracting || this.dead) {
            this.ui.setPrompt(null);
            this.currentPrompt = null;
            return;
          }
        }
      }
    }

    const cur = this.currentPrompt;
    const canHold = !!(cur && cur.enabled && cur.hold > 0.001 && held && !this.interactLocked);
    if (canHold && cur) {
      if (this.holdTargetId !== cur.id) {
        this.holdTargetId = cur.id;
        this.holdProgress = 0;
      }
      this.holdProgress += dt / cur.hold;
      if (this.holdProgress >= 1) {
        this.holdProgress = 0;
        this.holdTargetId = '';
        this.interactLocked = true;
        this.triggerInteract(cur);
        if (this.ui.modalKind || this.extracting || this.dead) {
          this.ui.setPrompt(null);
          this.currentPrompt = null;
          return;
        }
      }
    } else {
      if (!held) this.interactLocked = false;
      this.holdTargetId = '';
      this.holdProgress = Math.max(0, this.holdProgress - dt * 5);
    }

    const show = this.currentPrompt;
    if (show) {
      const showHold = show.enabled && show.hold > 0.001 && this.holdTargetId === show.id;
      this.ui.setPrompt(
        {
          key: 'E',
          label: show.enabled ? show.label : `${show.label} · LOCKED`,
          detail: show.detail,
          hold: show.enabled && show.hold > 0.001,
        },
        showHold ? this.holdProgress : 0,
      );
    } else {
      this.ui.setPrompt(null);
    }
  }

  private triggerInteract(it: Interactable): void {
    switch (it.kind) {
      case 'exit-locker':
        this.leaveLocker();
        break;
      case 'locker':
        this.enterLocker(this.layout!.lockers[it.index]);
        break;
      case 'breaker':
        this.resetBreaker();
        break;
      case 'beacon':
        this.alignBeacon(it.index);
        break;
      case 'lift':
        this.startExtraction();
        break;
      case 'keypad':
        this.openKeypad();
        break;
      case 'core':
        this.takeCore();
        break;
      case 'echo':
        this.collectEcho(this.layout!.echoes[it.index]);
        break;
      case 'note':
        this.readNote(this.layout!.notes[it.index]);
        break;
      case 'cache':
        this.openCache(this.layout!.caches[it.index]);
        break;
    }
  }

  private beaconsDone(): number {
    return this.beaconsOn.reduce((n, b) => n + (b ? 1 : 0), 0);
  }

  private resetBreaker(): void {
    if (this.breakerOn) return;
    this.breakerOn = true;
    this.discovered.add('breaker');
    audio.breakerOn();
    this.world!.forceLampFlicker(-1, this.simNow, 1.1);
    this.player?.addTrauma(0.22);
    this.composure = Math.min(100, this.composure + 10);
    this.ui.toast('DISTRIBUTION BOARD RESET · BEACONS ONLINE', 3.0);
    this.say(COMMS.breaker[0], false, 3.8);
    this.say(COMMS.breaker[1], false, 4.2);
    this.still?.wake(this.world!, this.player!);
    this.nextScareAt = Math.min(this.nextScareAt, this.simNow + 4.5);
  }

  private alignBeacon(i: number): void {
    if (!this.breakerOn || this.beaconsOn[i] || !this.layout) return;
    this.beaconsOn[i] = true;
    const count = this.beaconsDone();
    const tuning = MODE_TUNING[this.mode];
    this.battery = Math.min(100, this.battery + 35);
    this.composure = Math.min(100, this.composure + 40);
    this.lastDamageAt = Math.min(this.lastDamageAt, this.simNow - tuning.regenDelay);
    this.discovered.add(`beacon:${i}`);
    audio.beaconOn(i);
    this.player?.addTrauma(0.28);
    this.ui.toast(`BEACON ${i + 1} ALIGNED · CELL +35% · COMPOSURE +40%`, 3.2);
    const lines = COMMS.beacon[i] as readonly string[];
    for (const line of lines) this.say(line, false, 4.0);

    if (count >= 3) {
      this.lockdown = true;
      this.discovered.add('lift');
      audio.lockdown();
      this.world!.forceLampFlicker(-1, this.simNow, 2.6);
      this.nextScareAt = this.simNow + 1.6;
      this.screenFlash = Math.max(this.screenFlash, 0.35);
    } else {
      const b = this.layout.beacons[i];
      this.world!.forceLampFlicker(b ? b.roomId : -1, this.simNow, 1.5);
    }
    const preferVisible = count >= 2;
    this.still?.escalate(count, this.world!, this.player!, preferVisible);
  }

  private openCache(spec: CacheSpec): void {
    if (this.collectedCaches.has(spec.id)) return;
    this.collectedCaches.add(spec.id);
    const boost = MODE_TUNING[this.mode].cacheBoost;
    this.battery = Math.min(100, this.battery + boost);
    this.composure = Math.min(100, this.composure + 5);
    audio.pickup('cache');
    this.ui.toast(`CHARGE CACHE · CELL +${boost}%`, 2.8);
    this.player?.addTrauma(0.08);
  }

  private readNote(spec: NoteSpec): void {
    if (this.collectedNotes.has(spec.id) || !this.layout) return;
    this.collectedNotes.add(spec.id);
    if (spec.type === 'archive_code') {
      this.codeFound = true;
      this.discovered.add('archive');
    }
    addArchiveEntry(this.save, { id: `note:${spec.type}`, kind: 'note', title: spec.title, body: spec.body, source: spec.kicker });
    writeSave(this.save);
    audio.pickup('note');
    this.enterModalBlock();
    this.ui.openNote({
      kicker: spec.kicker,
      title: spec.title,
      body: spec.body,
      index: this.collectedNotes.size,
      total: this.layout.notes.length,
      archived: true,
    });
    if (spec.type === 'archive_code') {
      this.say(`SCANNER // Archive code ${this.layout.archive.code} logged. The sealed keypad is on the archive doors.`, false, 4.6);
    }
  }

  private collectEcho(spec: EchoSpec): void {
    if (this.collectedEchoes.has(spec.id) || !this.layout) return;
    this.collectedEchoes.add(spec.id);
    this.world!.collectEcho(spec.id);
    addArchiveEntry(this.save, { id: `echo:${spec.theme}`, kind: 'echo', title: spec.title, body: spec.log, source: THEME_LABEL[spec.theme] });
    writeSave(this.save);
    audio.pickup('echo');
    audio.whisper(0.1, 0.11);
    this.composure = Math.min(100, this.composure + 8);
    this.world!.forceLampFlicker(spec.roomId, this.simNow, 1.6);
    this.pendingEchoGhost = true;
    this.enterModalBlock();
    this.ui.openEcho({
      code: `ECHO ${String(this.collectedEchoes.size).padStart(2, '0')} / MEMORY RESIDUE · ${THEME_LABEL[spec.theme]}`,
      title: spec.title,
      quote: spec.log,
      index: this.collectedEchoes.size,
      total: this.layout.echoes.length,
      archived: true,
    });
    this.ui.toast(`ECHO RECOVERED · ${this.collectedEchoes.size}/${this.layout.echoes.length}`, 2.8);
  }

  private openKeypad(): void {
    if (!this.layout || this.archiveUnlocked) return;
    this.enterModalBlock();
    audio.radioBurst(0.15);
    this.ui.openKeypad(this.codeFound ? this.layout.archive.code : null);
  }

  private onKeypadSubmit(code: string): void {
    const L = this.layout;
    if (!L || this.ui.modalKind !== 'keypad') return;
    if (code === L.archive.code) {
      audio.keypad(true);
      this.ui.keypadResult(true, 'ACCEPTED · ARCHIVE UNSEALED');
      this.unlockArchiveNow();
      if (this.pendingKeypadTimeout !== null) window.clearTimeout(this.pendingKeypadTimeout);
      this.pendingKeypadTimeout = window.setTimeout(() => {
        this.pendingKeypadTimeout = null;
        if (this.ui.modalKind === 'keypad') {
          this.ui.closeModal();
          this.resumeFromModal();
        }
      }, 680);
    } else {
      audio.keypad(false);
      this.ui.keypadResult(false, 'CODE REFUSED · ATTEMPTS ARE LOUD');
      this.composure = Math.max(1, this.composure - 6);
      this.lastDamageAt = this.simNow;
      this.player?.addTrauma(0.35);
      audio.bang(0.3, 0.08);
      this.world!.forceLampFlicker(L.archiveRoomId, this.simNow, 1.2);
      if (this.still && this.still.active && this.still.stalkLevel >= 1) {
        this.still.escalate(this.still.stalkLevel, this.world!, this.player!, false);
      }
      this.nextScareAt = this.simNow + 2.5;
    }
  }

  private unlockArchiveNow(): void {
    if (this.archiveUnlocked || !this.layout) return;
    this.archiveUnlocked = true;
    this.world!.unlockArchive();
    this.world!.forceLampFlicker(-1, this.simNow, 1.3);
    this.discovered.add('archive');
    this.discovered.add('core');
    this.ui.toast('ARCHIVE UNSEALED · ANOMALY CORE EXPOSED', 3.2);
    this.say(COMMS.archiveOpen[0], false, 4.2);
    audio.doorCreak(0.1, 0.08);
  }

  private takeCore(): void {
    if (this.coreTaken || !this.archiveUnlocked || !this.world) return;
    this.coreTaken = true;
    this.hasCore = true;
    this.world.takeCore();
    this.composure = Math.min(100, this.composure + 15);
    this.player?.addTrauma(0.3);
    audio.pickup('core');
    this.world.forceLampFlicker(-1, this.simNow, 1.5);
    this.ui.toast('ANOMALY CORE SECURED · IT REMEMBERS YOU', 3.4);
    this.say('SCANNER // Anomaly core secured. The site knows it is missing.', false, 4.2);
    this.nextScareAt = Math.min(this.nextScareAt, this.simNow + 3.5);
    this.screenFlash = Math.max(this.screenFlash, 0.3);
  }

  private enterLocker(spec: LockerSpec): void {
    const p = this.player;
    if (!p || p.hidden || !this.world) return;
    let hideKnown = false;
    const still = this.still;
    if (still && still.active && still.stalkLevel >= 1 && still.state !== 'stunned') {
      const pc = { x: Math.floor(p.x / TILE), z: Math.floor(p.z / TILE) };
      const sc = { x: Math.floor(still.x / TILE), z: Math.floor(still.z / TILE) };
      const los = hasLineOfSight(this.world.grid, pc.x, pc.z, sc.x, sc.z);
      hideKnown = still.distanceToPlayer < 14 && los && (still.observed || (still.state === 'chase' && still.distanceToPlayer < 6));
    }
    const yaw = spec.rot + Math.PI;
    p.enterLocker(spec.x - Math.sin(spec.rot) * 0.07, spec.z - Math.cos(spec.rot) * 0.07, yaw);
    this.currentLocker = spec;
    this.hideKnown = hideKnown;
    this.holdTargetId = '';
    this.holdProgress = 0;
    audio.locker(true);
    this.ui.setLocker(true, hideKnown ? 'LOCKER SEALED · IT SAW YOU' : 'LOCKER SEALED');
    if (hideKnown) {
      this.ui.toast('IT SAW YOU ENTER', 2.6);
      this.say('SCANNER // It watched you climb in. Do not stay.', true, 3.2);
      this.nextScareAt = this.simNow + 2.0;
    } else {
      this.say('SCANNER // Locker sealed. Stay quiet.', false, 3.0);
      this.composure = Math.min(100, this.composure + 4);
    }
  }

  private leaveLocker(): void {
    const p = this.player;
    const locker = this.currentLocker;
    if (!p || !p.hidden || !locker || !this.world) return;
    const yaw = locker.rot + Math.PI;
    const fwdX = Math.sin(locker.rot);
    const fwdZ = Math.cos(locker.rot);
    let ex = locker.x + fwdX * 0.7;
    let ez = locker.z + fwdZ * 0.7;
    for (const d of [0.55, 0.7, 0.9, 1.1]) {
      for (const side of [0, 0.28, -0.28, 0.5, -0.5]) {
        const cx = locker.x + fwdX * d + fwdZ * side;
        const cz = locker.z + fwdZ * d - fwdX * side;
        if (p.canStand(this.world, cx, cz)) {
          ex = cx;
          ez = cz;
          break;
        }
      }
      if (p.canStand(this.world, ex, ez)) break;
    }
    p.exitLocker(ex, ez, yaw);
    this.currentLocker = null;
    this.hideKnown = false;
    this.holdTargetId = '';
    this.holdProgress = 0;
    audio.locker(false);
    this.ui.setLocker(false);
  }

  private startExtraction(): void {
    if (!this.lockdown || this.extracting || this.dead) return;
    this.extracting = true;
    this.extractionTimer = 1.8;
    this.player?.releaseKeys();
    this.player?.setTouchMove(0, 0);
    this.ui.setPrompt(null);
    this.ui.setLocker(false);
    this.currentPrompt = null;
    this.holdTargetId = '';
    this.holdProgress = 0;
    this.clearInputState();
    this.still?.deactivate(this.world!.scene);
    this.ui.clearComms();
    this.say(COMMS.extraction[0], true, 4.0);
    audio.extraction();
    this.ui.toast('EXTRACTION LIFT RISING', 2.6);
    this.screenFlash = Math.max(this.screenFlash, 0.25);
  }

  private pulse(): void {
    if (this.phase !== 'playing' || this.ui.modalKind || this.dead || this.extracting || !this.world || !this.player) return;
    if (this.pulseCooldown > 0) {
      audio.scanDenied();
      return;
    }
    const cost = MODE_TUNING[this.mode].pulseCost;
    if (this.battery < cost) {
      audio.scanDenied();
      this.ui.toast('CELL TOO LOW FOR PULSE', 2.0);
      return;
    }
    this.battery -= cost;
    this.pulsesFired++;
    this.pulseCooldown = PULSE_COOLDOWN;
    this.markerPingUntil = this.simNow + 9;
    const origin = this.camera.position.clone();
    this.world.lidar.fire(origin, this.simNow);
    audio.pulse();
    if (!this.settings.reducedMotion) this.player.addTrauma(0.1);
    this.screenFlash = Math.max(this.screenFlash, 0.26);
    this.pingDiscoveries();
    // The pulse measures the room the player stands in first, then every room reachable within five
    // walkable tiles (about 16 m) through doors and corridors. Pulsing inside a room never leaves it unmeasured.
    this.surveyReachableRooms(this.player, 5);
    if (this.still) {
      this.still.repel(origin, this.world, this.world.lidar, this.simNow, this.player);
    }
    if (this.player) this.player.applyCamera(0, this.simNow);
  }

  private pingDiscoveries(): void {
    const L = this.layout;
    const p = this.player;
    if (!L || !p) return;
    this.discovered.add('lift');
    if (!this.breakerOn) this.discovered.add('breaker');
    if (this.breakerOn) {
      L.beacons.forEach((_, i) => {
        if (!this.beaconsOn[i]) this.discovered.add(`beacon:${i}`);
      });
    }
    if (!this.archiveUnlocked) this.discovered.add('archive');
    if (this.archiveUnlocked && !this.coreTaken) this.discovered.add('core');
    for (const e of L.echoes) {
      if (this.collectedEchoes.has(e.id)) continue;
      if (Math.hypot(e.x - p.x, e.z - p.z) < 17.5) this.discovered.add(`echo:${e.id}`);
    }
  }

  private toggleTorch(): void {
    if (this.phase !== 'playing' || this.ui.modalKind || this.dead || this.extracting) return;
    if (!this.torchOn && this.battery <= 0.5) {
      audio.scanDenied();
      this.ui.toast('CELL EMPTY · TORCH UNAVAILABLE', 2.0);
      return;
    }
    this.torchOn = !this.torchOn;
    audio.torchClick();
  }

  private toggleMap(): void {
    if (this.phase !== 'playing') return;
    if (this.ui.modalKind === 'map') {
      this.onModalClose();
      return;
    }
    if (this.ui.modalKind || this.dead || this.extracting || !this.layout) return;
    const obj = this.getObjective();
    const archive = this.coreTaken ? 'CORE TAKEN' : this.archiveUnlocked ? 'OPEN' : this.codeFound ? 'CODE HELD' : 'SEALED';
    const still = this.still;
    const contact = !still || !still.active || still.stalkLevel < 1 ? 'NO RETURN' : still.state === 'stunned' ? 'DISRUPTED' : `${Math.round(still.distanceToPlayer)} M · ${still.state.toUpperCase()}`;
    this.enterModalBlock();
    this.ui.openMap(
      { siteName: this.layout.meta.siteName, seed: this.layout.seed, objective: obj.label, archive, contact, rooms: this.layout.rooms.length, surveyed: this.world?.surveyedCount() ?? 0 },
      (ctx, canvas) => this.drawMap(ctx, canvas),
    );
  }

  // =========================================================================
  // Scares & warnings
  // =========================================================================

  private pointBlocked(x: number, z: number, margin: number): boolean {
    if (!this.world) return true;
    for (const c of this.world.colliders) {
      if (x > c.minX - margin && x < c.maxX + margin && z > c.minZ - margin && z < c.maxZ + margin) return true;
    }
    return false;
  }

  private triggerGhostScare(mode: 'ahead' | 'behind' | 'side', ghostMode: 'gaze' | 'stand' | 'rush' = 'stand', scale = 1): boolean {
    const p = this.player;
    const world = this.world;
    const atmo = this.atmosphere;
    if (!p || !world || !atmo || this.dead || this.extracting) return false;
    if (atmo.activeGhostCount >= 2) return false;
    const fwd = p.forward;
    const baseAng = Math.atan2(fwd.x, fwd.z);
    const offsets =
      mode === 'ahead' ? [0, -0.24, 0.24, -0.48, 0.48] : mode === 'behind' ? [Math.PI, Math.PI - 0.3, Math.PI + 0.3] : [Math.PI / 2, -Math.PI / 2, Math.PI / 2 + 0.35, -Math.PI / 2 - 0.35];
    const dists = ghostMode === 'rush' ? [6.6, 5.8, 7.4, 5.0] : mode === 'ahead' ? [5.6, 4.6, 6.6, 3.8] : [5.2, 4.4, 6.2];
    const pc = { x: Math.floor(p.x / TILE), z: Math.floor(p.z / TILE) };
    for (const dist of dists) {
      for (const off of offsets) {
        const a = baseAng + off;
        const x = p.x + Math.sin(a) * dist;
        const z = p.z + Math.cos(a) * dist;
        const cx = Math.floor(x / TILE);
        const cz = Math.floor(z / TILE);
        if (!tileWalkable(cx, cz, world.grid)) continue;
        if (this.pointBlocked(x, z, 0.22)) continue;
        if (ghostMode === 'rush' && !hasLineOfSight(world.grid, pc.x, pc.z, cx, cz)) continue;
        if (ghostMode === 'rush') {
          atmo.spawnGhost(x, z, 'rush', {
            life: 0.88,
            vx: ((p.x - x) / dist) * 5.6,
            vz: ((p.z - z) / dist) * 5.6,
            scale: 1.08,
          });
          audio.stinger(0.5);
          audio.whisper(0.15, 0.12);
          p.addTrauma(0.4);
          this.screenFlash = Math.max(this.screenFlash, 0.22);
          this.forcedGlitch = Math.max(this.forcedGlitch, 0.45);
        } else {
          atmo.spawnGhost(x, z, ghostMode, { life: ghostMode === 'gaze' ? 2.8 : 2.3, scale });
          audio.whisper(off === 0 ? 0.05 : Math.sign(off) * 0.5, 0.09);
          p.addTrauma(ghostMode === 'gaze' ? 0.12 : 0.18);
        }
        return true;
      }
    }
    world.forceLampFlicker(world.roomAt(p.x, p.z)?.id ?? -1, this.simNow, 1.1);
    audio.flicker();
    return false;
  }

  /**
   * Tension director: quiet -> build -> hard silence -> one hit -> release -> quiet.
   * No random scare loop and no ambient whispers: silence and release are what make a hit land.
   */
  private updateScares(dt: number): void {
    const still = this.still;
    const p = this.player;
    const world = this.world;
    if (!p || !world) return;
    const t = this.simNow;
    // Rare corrupted telemetry, only when the player is already afraid. Nothing scheduled otherwise.
    if (t >= this.nextGhostHudAt) {
      this.nextGhostHudAt = t + 32 + this.runRng() * 28;
      if (this.composure < 42 || this.fear > 0.5) {
        this.ui.toast(GHOST_HUD[Math.floor(this.runRng() * GHOST_HUD.length) % GHOST_HUD.length], 3.2);
        this.forcedGlitch = Math.max(this.forcedGlitch, 0.2);
      }
    }
    const chasing = !!(still && still.active && still.state === 'chase');
    const busy = this.dead || this.extracting || chasing || this.ui.modalKind !== null;
    if (busy) {
      // Do not run the cycle while the Still is chasing or a modal is open: freeze its clock.
      // The audio silence follows the same state in updateAudio, so both clocks stay in step.
      if (this.dreadPhase === 'build' || this.dreadPhase === 'silence') {
        this.dreadBuildStart += dt;
        this.dreadBuildUntil += dt;
        this.dreadPhaseUntil += dt;
      }
      audio.setDread(0);
      return;
    }
    if (this.dreadPhase === 'quiet') {
      audio.setDread(0);
      if (t >= this.nextScareAt) this.enterDreadBuild();
      return;
    }
    if (this.dreadPhase === 'build') {
      const dur = Math.max(0.1, this.dreadBuildUntil - this.dreadBuildStart);
      const u = clamp((t - this.dreadBuildStart) / dur, 0, 1);
      audio.setDread(u * 0.95);
      if (!this.dreadCuePlayed && u > 0.16) {
        this.dreadCuePlayed = true;
        const pan = this.runRng() * 1.4 - 0.7;
        world.forceLampFlicker(-1, t, 0.45);
        audio.distantMetal(pan, 0.055);
        audio.breath(pan * 0.4, 0.035);
      }
      if (!this.dreadGlimpseDone && u > 0.42) {
        this.dreadGlimpseDone = true;
        const life = Math.max(1.2, this.dreadBuildUntil - t + (DREAD_SILENCE_MIN + DREAD_SILENCE_MAX) / 2 + 0.4);
        this.peekAtBeamEdge(life);
      }
      if (t >= this.dreadBuildUntil) this.enterDreadSilence();
      return;
    }
    if (this.dreadPhase === 'silence') {
      audio.setDread(0);
      if (t >= this.dreadPhaseUntil) this.fireDreadHit();
      return;
    }
    // Release: no scares and no whispers. Let the player breathe and the sound bed recover.
    audio.setDread(0);
    if (t >= this.dreadPhaseUntil) {
      this.dreadPhase = 'quiet';
      this.nextScareAt = t + 26 + this.runRng() * 20 - (this.composure < 40 ? 6 : 0);
    }
  }

  private enterDreadBuild(): void {
    const t = this.simNow;
    const dur = DREAD_BUILD_MIN + this.runRng() * (DREAD_BUILD_MAX - DREAD_BUILD_MIN);
    this.dreadPhase = 'build';
    this.dreadBuildStart = t;
    this.dreadBuildUntil = t + dur;
    this.dreadPhaseUntil = this.dreadBuildUntil;
    this.dreadCuePlayed = false;
    this.dreadGlimpseDone = false;
    this.dreadCycles++;
  }

  private enterDreadSilence(): void {
    const t = this.simNow;
    const dur = DREAD_SILENCE_MIN + this.runRng() * (DREAD_SILENCE_MAX - DREAD_SILENCE_MIN);
    this.dreadPhase = 'silence';
    this.dreadPhaseUntil = t + dur;
    // Hard silence: updateAudio ducks every bus from this phase, the swell stops, the room holds its breath...
    audio.setDread(0);
  }

  private fireDreadHit(): void {
    const t = this.simNow;
    // ...then exactly one earned scare lands. Never a random volley.
    if (this.still && this.player && this.world && this.still.isGlimpsing) {
      this.still.dismissGlimpse(this.world, this.player, false);
    }
    this.nextAmbientScare();
    this.dreadPhase = 'release';
    this.dreadPhaseUntil = t + DREAD_RELEASE_MIN + this.runRng() * (DREAD_RELEASE_MAX - DREAD_RELEASE_MIN) - (this.composure < 40 ? 10 : 0);
    // nextScareAt is chosen when the release ends (see updateScares), never before.
  }

  /** During the build the Still shows itself at the rim of the torch beam, only half-lit. */
  private peekAtBeamEdge(life: number): void {
    const still = this.still;
    const p = this.player;
    const world = this.world;
    if (!still || !p || !world) return;
    if (still.state === 'stunned' || still.state === 'retreat' || still.isGlimpsing) return;
    if (this.simNow < this.glimpseCooldownUntil) return;
    if (still.forceGlimpse(world, p, Math.max(1.2, Math.min(7.5, life)), { edge: true })) {
      this.glimpseCooldownUntil = this.simNow + 20;
    }
  }

  /** Shuffle-bag so each ambient scare kind fires once before any repeats. */
  private refillScareBag(): void {
    const bag = ['blackout', 'lightKill', 'ghostAhead', 'ghostGaze', 'rush', 'whisperSweep', 'glimpse', 'hudGhost', 'stepsBehind'];
    for (let i = bag.length - 1; i > 0; i--) {
      const j = Math.floor(this.runRng() * (i + 1)) % (i + 1);
      [bag[i], bag[j]] = [bag[j], bag[i]];
    }
    // The bag is consumed with pop(), so the first kind drawn is the last element.
    if (bag[bag.length - 1] === this.lastScareKind) {
      const swap = Math.floor(this.runRng() * (bag.length - 1)) % (bag.length - 1);
      [bag[bag.length - 1], bag[swap]] = [bag[swap], bag[bag.length - 1]];
    }
    this.scareBag = bag;
  }

  private nextAmbientScare(): string {
    if (this.scareBag.length === 0) this.refillScareBag();
    let tries = this.scareBag.length;
    while (tries-- > 0 && this.scareBag.length > 0) {
      const kind = this.scareBag.pop()!;
      if (this.runScareKind(kind)) {
        this.lastScareKind = kind;
        return kind;
      }
      // A kind that could not fire goes back into the bag for a later cycle.
      const at = Math.floor(this.runRng() * (this.scareBag.length + 1)) % (this.scareBag.length + 1);
      this.scareBag.splice(at, 0, kind);
    }
    this.lastScareKind = 'lightKill';
    this.runScareKind('lightKill');
    return 'lightKill';
  }

  private runScareKind(kind: string): boolean {
    const p = this.player;
    const world = this.world;
    const still = this.still;
    if (!p || !world) return false;
    const pan = this.runRng() * 1.4 - 0.7;
    const roomId = world.roomAt(p.x, p.z)?.id ?? -1;
    switch (kind) {
      case 'blackout': {
        world.blackout(this.simNow, 2.0 + this.runRng() * 1.4);
        audio.flicker();
        audio.bang(pan, 0.08);
        this.ui.toast('THE LIGHTS DIE', 2.6);
        p.addTrauma(0.18);
        this.forcedGlitch = Math.max(this.forcedGlitch, 0.3);
        return true;
      }
      case 'lightKill': {
        world.forceLampFlicker(roomId, this.simNow, 1.5);
        audio.flicker();
        audio.bang(pan, 0.07);
        this.ui.toast(SCARE_CAPTIONS[Math.floor(this.runRng() * SCARE_CAPTIONS.length) % SCARE_CAPTIONS.length], 2.8);
        p.addTrauma(0.1);
        return true;
      }
      case 'ghostAhead': {
        const gm = this.runRng() < 0.5 ? 'gaze' : 'stand';
        const ok = this.triggerGhostScare('ahead', gm);
        if (ok) this.ui.toast(this.runRng() < 0.5 ? 'A SHAPE HOLDS IN THE RETURN' : 'SOMETHING STOOD WHERE THE WALL ENDS', 2.8);
        return ok;
      }
      case 'ghostGaze': {
        const ok = this.triggerGhostScare(this.runRng() < 0.5 ? 'ahead' : 'side', 'gaze');
        if (ok) this.ui.toast('IT IS LOOKING AT YOU', 2.6);
        return ok;
      }
      case 'rush': {
        const ok = this.triggerGhostScare('ahead', 'rush');
        if (ok) this.ui.toast('IT RUSHED THE RETURN', 2.6);
        return ok;
      }
      case 'whisperSweep': {
        audio.whisper(pan, 0.12);
        audio.radioBurst(pan * 0.6);
        const line = WHISPERS[Math.floor(this.runRng() * WHISPERS.length) % WHISPERS.length];
        this.ui.queueComms('UNKNOWN CARRIER', line, 3.1);
        this.forcedGlitch = Math.max(this.forcedGlitch, 0.2);
        p.addTrauma(0.06);
        return true;
      }
      case 'glimpse': {
        if (!still || this.simNow < this.glimpseCooldownUntil || still.isGlimpsing || still.state === 'stunned' || still.state === 'retreat') return false;
        if (still.active && still.state === 'chase') return false;
        if (!still.forceGlimpse(world, p, 2.6 + this.runRng() * 0.8)) return false;
        this.glimpseCooldownUntil = this.simNow + 36;
        audio.stinger(0.22);
        audio.whisper(0, 0.08);
        this.ui.toast('SOMETHING STANDS IN THE RETURN', 2.8);
        this.forcedGlitch = Math.max(this.forcedGlitch, 0.16);
        return true;
      }
      case 'hudGhost': {
        this.ui.toast(GHOST_HUD[Math.floor(this.runRng() * GHOST_HUD.length) % GHOST_HUD.length], 3.4);
        this.forcedGlitch = Math.max(this.forcedGlitch, 0.38);
        audio.radioBurst(pan);
        p.addTrauma(0.08);
        return true;
      }
      case 'stepsBehind': {
        audio.stepsBehind(-pan * 0.8, 0.1);
        this.ui.toast('FOOTSTEPS · NOT YOURS', 2.6);
        p.addTrauma(0.12);
        return true;
      }
      default:
        return false;
    }
  }

  /** Rooms the pulse reaches through walkable tiles from `from`, within `maxTiles` grid steps. */
  private surveyReachableRooms(from: { x: number; z: number }, maxTiles = 5): Room[] {
    const L = this.layout;
    const w = this.world;
    if (!L || !w) return [];
    const gx = clamp(Math.floor(from.x / TILE), 0, GRID - 1);
    const gz = clamp(Math.floor(from.z / TILE), 0, GRID - 1);
    const dist = bfsGrid(w.grid, gx, gz, w.isArchiveUnlocked);
    const reached: Room[] = [];
    for (const r of L.rooms) {
      let best = 65535;
      for (let z = r.z; z < r.z + r.h; z++) {
        for (let x = r.x; x < r.x + r.w; x++) {
          if (tileAt(w.grid, x, z) !== Tile.Room) continue;
          const d = dist[z * GRID + x];
          if (d < best) best = d;
        }
      }
      if (best <= maxTiles) reached.push(r);
    }
    // The room under the player gets the toast, comms line and scanner chirp; other reached rooms are
    // stored silently and summarised in one line, so a pulse never reports a neighbour as the room you are in.
    const current = w.roomAt(from.x, from.z);
    reached.sort((a, b) => (a.id === current?.id ? -1 : b.id === current?.id ? 1 : 0) || a.id - b.id);
    let extra = 0;
    let extraPoints = 0;
    for (const r of reached) {
      if (current && r.id === current.id) {
        this.markRoomSurveyed(r);
      } else if (!w.isRoomSurveyed(r.id)) {
        this.markRoomSurveyed(r, true);
        extra++;
        extraPoints += w.roomPointStats(r.id).persistent;
      }
    }
    if (extra > 0) {
      this.say(`SCANNER // +${extra} ADJACENT ROOM${extra === 1 ? '' : 'S'} MAPPED · ${extraPoints.toLocaleString('en-US')} RETURNS`, false, 3.0);
    }
    return reached;
  }

  /** Room visits, scanner surveys and authored one-shot room events. */
  private updateRooms(dt: number): void {
    const L = this.layout;
    const p = this.player;
    const world = this.world;
    if (!L || !p || !world) return;
    const room = world.roomAt(p.x, p.z);
    if (!room) {
      this.pendingThemeEvent = null;
      this.roomStayId = -1;
      this.roomStayTime = 0;
      return;
    }
    if (this.roomStayId !== room.id) {
      this.roomStayId = room.id;
      this.roomStayTime = 0;
      if (!this.visitedRooms.has(room.id)) {
        this.visitedRooms.add(room.id);
        // Authored room event: 60% on first visit, and only in a quiet beat so it never stacks on a scare.
        const quietBeat = this.dreadPhase === 'quiet' && this.nextScareAt - this.simNow > 10;
        if (room.id !== L.startRoomId && !this.themeEventUsed.has(room.id) && quietBeat && this.runRng() < 0.6) {
          this.pendingThemeEvent = { roomId: room.id, at: this.simNow + 1.6 + this.runRng() * 2.2 };
        }
      }
    } else {
      this.roomStayTime += dt;
    }
    // Fallback: lingering in an unsurveyed room maps it even without a pulse.
    if (!world.isRoomSurveyed(room.id) && this.roomStayTime > 3.4) this.markRoomSurveyed(room);
    if (this.pendingThemeEvent) {
      if (this.pendingThemeEvent.roomId !== room.id) {
        this.pendingThemeEvent = null;
      } else if (this.simNow >= this.pendingThemeEvent.at) {
        const ev = this.pendingThemeEvent;
        const chasing = !!(this.still && this.still.active && this.still.state === 'chase');
        if (this.dead || this.extracting || chasing) {
          ev.at = this.simNow + 1.5;
        } else if (!ev.armed) {
          // A beat of silence first: rooms speak out of quiet, never on top of noise.
          ev.armed = true;
          ev.at = this.simNow + 0.85;
        } else {
          this.pendingThemeEvent = null;
          this.themeEventUsed.add(room.id);
          this.runThemeEvent(room);
        }
      }
    }
  }

  /** Map label for a room: its name once measured, UNMEASURED before. */
  private mapRoomLabel(r: Room): string {
    return this.world?.isRoomSurveyed(r.id) ? r.name.toUpperCase() : 'UNMEASURED';
  }

  private markRoomSurveyed(room: Room, silent = false): void {
    const world = this.world;
    if (!world) return;
    if (world.isRoomSurveyed(room.id)) return;
    // World owns the survey state: it stores the persistent cloud points (they never decay
    // and survive quality changes) and is the one set read by HUD, map, labels and debug.
    const stats = world.surveyRoom(room.id);
    this.discovered.add(`room:${room.id}`);
    if (silent) return;
    this.say(`SCANNER // ${room.name.toUpperCase()} MAPPED · ${stats.persistent.toLocaleString('en-US')} RETURNS`, false, 3.4);
    this.ui.toast(`${room.name.toUpperCase()} · MEASURED`, 2.2);
    audio.scanLock();
    // No random reveal scare here: scares belong to the tension cycle, not to the scanner.
  }

  private runThemeEvent(room: Room): void {
    const p = this.player;
    const world = this.world;
    const atmo = this.atmosphere;
    if (!p || !world || !atmo) return;
    // Every room has its own authored line and caption, selected from its theme and structural feature.
    const ev = { line: room.eventLine, caption: room.eventCaption };
    const pan = this.runRng() * 1.2 - 0.6;
    this.say(ev.line, false, 3.8);
    this.ui.toast(ev.caption, 2.8);
    this.forcedGlitch = Math.max(this.forcedGlitch, 0.18);
    p.addTrauma(0.14);
    switch (room.theme) {
      case 'intake':
        audio.intercomCrackle(pan, 0.09);
        this.triggerGhostScare('ahead', 'gaze');
        break;
      case 'lab':
        audio.knock(pan, 0.16, 0);
        audio.knock(pan * 0.8, 0.14, 0.42);
        audio.knock(pan * 1.1, 0.17, 0.86);
        this.triggerGhostScare('ahead', 'stand');
        break;
      case 'hydro':
        world.forceLampFlicker(room.id, this.simNow, 1.9);
        audio.rustle(pan, 0.11);
        this.triggerGhostScare('ahead', 'stand', 0.72);
        break;
      case 'dorm':
        audio.musicBox(pan, 0.075);
        world.forceLampFlicker(room.id, this.simNow, 2.4);
        this.triggerGhostScare('ahead', 'gaze');
        break;
      case 'chapel':
        audio.whisper(pan, 0.12);
        audio.stinger(0.3);
        this.forcedGlitch = Math.max(this.forcedGlitch, 0.4);
        break;
      case 'utility':
        audio.steam(pan, 0.11);
        audio.knock(pan, 0.15, 0.5);
        this.triggerGhostScare('ahead', 'rush');
        break;
    }
    // The room's structural feature answers too: drips in flood water, knocks below stairs, metal on the catwalk...
    const featureSfx = (f: RoomFeature): void => {
      switch (f) {
        case 'pillars':
          audio.knock(pan * 0.8, 0.14, 0.3);
          audio.knock(pan * 0.5, 0.16, 0.85);
          break;
        case 'suspended':
          audio.distantMetal(pan * 0.5, 0.045);
          audio.knock(pan * 0.4, 0.08, 0.55);
          break;
        case 'flooded':
          audio.drip(pan, 0.07, 0.25);
          audio.drip(-pan * 0.7, 0.05, 0.8);
          audio.steam(pan * 0.4, 0.05);
          break;
        case 'catwalk':
          audio.distantMetal(pan, 0.085);
          break;
        case 'stairwell':
          audio.knock(pan, 0.15, 0.3);
          audio.knock(pan * 0.7, 0.12, 0.86);
          audio.knock(pan * 0.9, 0.14, 1.44);
          break;
        case 'collapsed':
          audio.bang(pan, 0.09);
          audio.rustle(pan, 0.1);
          break;
        case 'deadend':
          audio.bang(pan * 0.8, 0.08);
          audio.knock(pan, 0.13, 0.6);
          break;
      }
    };
    featureSfx(room.feature);
  }

  private onStillGlimpseEnd(observed: boolean): void {
    if (observed) {
      this.ui.toast('IT WAS NEVER THERE', 2.4);
      this.forcedGlitch = Math.max(this.forcedGlitch, 0.35);
      audio.glimpseOut();
      this.player?.addTrauma(0.25);
    } else {
      audio.whisper(0, 0.06);
    }
  }

  private updateWarnings(): void {
    const L = this.layout;
    if (!L) return;
    if (this.battery < 20 && !this.warnLowBattery) {
      this.warnLowBattery = true;
      this.say(COMMS.lowBattery[0], false, 4.0);
      this.ui.toast('CELL LOW · TORCH OFF TO RECHARGE', 2.6);
      audio.scanDenied();
    } else if (this.battery > 35) {
      this.warnLowBattery = false;
    }
    if (this.composure < 30 && !this.warnLowComposure) {
      this.warnLowComposure = true;
      this.say(COMMS.lowComposure[0], false, 3.6);
      audio.stinger(0.32);
    } else if (this.composure > 55) {
      this.warnLowComposure = false;
    }
    const still = this.still;
    if (still && still.active && still.stalkLevel >= 1 && still.observed && still.state !== 'stunned' && still.distanceToPlayer < 17) {
      if (this.simNow - this.lastSeeStillLineAt > 30) {
        this.lastSeeStillLineAt = this.simNow;
        this.say(COMMS.seeStill[0], false, 3.2);
        this.ui.toast('UNMATCHED RETURN · HUMANOID · OBSERVED', 2.6);
        audio.radioBurst(0.25);
      }
    }
  }

  private updateDiscovery(): void {
    const L = this.layout;
    const p = this.player;
    if (!L || !p) return;
    if (!this.breakerOn) {
      const b = L.breaker;
      if (Math.hypot(b.x - p.x, b.z - p.z) < 9.5) this.discovered.add('breaker');
    } else {
      L.beacons.forEach((b, i) => {
        if (!this.beaconsOn[i] && Math.hypot(b.x - p.x, b.z - p.z) < 10.5) this.discovered.add(`beacon:${i}`);
      });
    }
    if (!this.archiveUnlocked) {
      for (const d of L.archive.doors) {
        if (Math.hypot(d.keypadX - p.x, d.keypadZ - p.z) < 9.5) {
          this.discovered.add('archive');
          break;
        }
      }
    }
    if (this.archiveUnlocked && !this.coreTaken) {
      const c = L.archive.core;
      if (Math.hypot(c.x - p.x, c.z - p.z) < 9.5) this.discovered.add('core');
    }
    for (const e of L.echoes) {
      if (!this.collectedEchoes.has(e.id) && Math.hypot(e.x - p.x, e.z - p.z) < 6.5) this.discovered.add(`echo:${e.id}`);
    }
  }

  // =========================================================================
  // Still callbacks
  // =========================================================================

  private onStillAttack(damage: number): void {
    if (this.dead || this.extracting || this.phase !== 'playing') return;
    const dmg = Math.round(damage);
    this.composure = Math.max(0, this.composure - dmg);
    this.lastDamageAt = this.simNow;
    this.player?.addTrauma(0.72);
    this.ui.flashHit();
    this.startJumpscare();
    this.screenFlash = 0.3;
    this.forcedGlitch = 1;
    audio.scream((this.runRng() - 0.5) * 1.2);
    audio.jumpscareHit((this.runRng() - 0.5) * 0.8);
    this.say(`SCANNER // CONTACT. COMPOSURE −${dmg}%.`, true, 2.8);
    this.ui.toast(`ATTACK · COMPOSURE −${dmg}`, 2.6);
    const room = this.world?.roomAt(this.player?.x ?? 0, this.player?.z ?? 0);
    this.world?.forceLampFlicker(room?.id ?? -1, this.simNow, 1.1);
    if (this.player?.hidden) this.leaveLocker();
    if (this.composure <= 0) {
      this.beginDeath('COMPOSURE LOST');
    }
  }

  private onStillStun(): void {
    this.ui.toast('RETURN DISRUPTED · SUBJECT DISPLACED', 2.8);
    this.say(COMMS.pulseStun[0], false, 3.0);
    this.player?.addTrauma(0.22);
    this.world?.forceLampFlicker(-1, this.simNow, 0.8);
    audio.stinger(0.3);
    audio.stunBurst();
  }

  private onStillChaseStart(): void {
    this.say('SCANNER // Subject is closing. Keep it observed or break line of sight.', true, 3.4);
    this.ui.toast('IT IS CLOSING', 2.2);
    audio.radioBurst(0.4);
    audio.growl(0.3, 0.11);
    this.player?.addTrauma(0.32);
    this.nextScareAt = Math.min(this.nextScareAt, this.simNow + 2.0);
  }

  private beginDeath(cause: string): void {
    if (this.dead || this.extracting) return;
    this.dead = true;
    this.deathCause = cause;
    this.deathTimer = 1.15;
    this.player?.releaseKeys();
    this.player?.setTouchMove(0, 0);
    this.ui.setPrompt(null);
    this.ui.setLocker(false);
    this.currentPrompt = null;
    this.clearInputState();
    this.eKeyDown = false;
    this.mouseInteract = false;
    this.touchInteract = false;
    audio.death();
    audio.scream(0);
    this.ui.flashHit();
    this.player?.addTrauma(1);
    this.screenFlash = 0.7;
  }

  private finalizeExtraction(): void {
    const echoes = this.collectedEchoes.size;
    let ending: EndingKey = 'unaccounted';
    if (echoes >= 5 && this.hasCore) ending = 'lastReturn';
    else if (echoes >= 3) ending = 'witnessed';
    this.finishRun(true, ending);
  }

  private finalizeFailure(): void {
    this.finishRun(false);
  }

  private scoreRun(extracted: boolean, ending?: EndingKey): { rank: string; score: number } {
    const echoes = this.collectedEchoes.size;
    const notes = this.collectedNotes.size;
    const caches = this.collectedCaches.size;
    const mins = this.runTime / 60;
    if (extracted && ending) {
      const base = ending === 'lastReturn' ? 45 : ending === 'witnessed' ? 34 : 18;
      const extras = echoes * 4 + notes * 2 + caches * 1.5 + (this.archiveUnlocked ? 4 : 0) + (this.hasCore ? 8 : 0) + (this.codeFound ? 2 : 0);
      const timeBonus = Math.max(0, 18 - mins * 1.5);
      const comp = (this.composure / 100) * 10;
      const modeBonus = this.mode === 'deep' ? 7 : this.mode === 'field' ? 3 : 0;
      const score = Math.round(Math.min(100, base + extras + timeBonus + comp + modeBonus));
      const rank = score >= 92 ? 'S' : score >= 78 ? 'A' : score >= 62 ? 'B' : score >= 46 ? 'C' : 'D';
      return { rank, score };
    }
    const base = echoes * 3 + notes + this.beaconsDone() * 3 + (this.breakerOn ? 3 : 0) + (this.hasCore ? 5 : 0);
    const score = Math.round(Math.min(60, base + Math.min(10, mins)));
    return { rank: score >= 26 ? 'C' : 'D', score };
  }

  // =========================================================================
  // In-engine jumpscare
  // =========================================================================

  private setupScareRig(world: World, seedNum: number): void {
    const rig = createStillRig(seedNum, { jumpscare: true, density: 0.6 });
    rig.root.visible = false;
    rig.root.scale.setScalar(SCARE_SCALE);
    rig.root.frustumCulled = false;
    rig.setCloud(0, 0x9fefff);
    world.scene.add(rig.root);
    const key = new THREE.PointLight(0xffe0bf, 0, 9, 1.7);
    key.position.set(0.55, 3.32, 1.2);
    rig.root.add(key);
    const rim = new THREE.PointLight(0x69d9ff, 0, 8, 1.7);
    rim.position.set(-0.95, 3.35, -0.3);
    rig.root.add(rim);
    this.scareRig = rig;
    this.scareKey = key;
    this.scareRim = rim;
  }

  private disposeScareRig(): void {
    if (this.scareRig) {
      this.world?.scene.remove(this.scareRig.root);
      this.scareRig.dispose();
    }
    this.scareRig = null;
    this.scareKey = null;
    this.scareRim = null;
    this.scareActive = false;
    this.scareClock = 0;
    this.scareHold = null;
    this.scareEnergy = 0;
  }

  private startJumpscare(): void {
    if (this.phase !== 'playing' || !this.scareRig) return;
    this.scareActive = true;
    this.scareClock = 0;
    this.scareHold = null;
    this.scareReduced = this.settings.reducedFlashes;
    this.scareEnergy = 1;
    this.scareRig.root.visible = true;
    this.ui.jumpscare(true, this.settings.reducedFlashes || this.settings.reducedMotion);
  }

  private stopJumpscare(): void {
    this.scareActive = false;
    this.scareClock = 0;
    this.scareHold = null;
    this.scareEnergy = 0;
    this.ui.jumpscare(false);
    if (this.scareRig) {
      this.scareRig.root.visible = false;
      this.scareRig.setCloud(0, 0x9fefff);
      this.scareRig.head.scale.set(1, 1, 1);
    }
    if (this.scareKey) this.scareKey.intensity = 0;
    if (this.scareRim) this.scareRim.intensity = 0;
    if (this.torchBeam && this.phase !== 'playing') this.torchBeam.visible = false;
    const g = this.postfx?.gradePass.uniforms;
    if (g) g.uScare.value = 0;
    if (this.player) {
      this.camera.fov = this.player.fov;
      this.camera.updateProjectionMatrix();
    }
  }

  /** Analytic two-bone IK in torso space; rotates the arm and elbow groups so the wrist reaches the target. */
  private solveArmIK(
    arm: THREE.Object3D,
    elbow: THREE.Object3D,
    upperLen: number,
    foreLen: number,
    target: THREE.Vector3,
    poleX: number,
    poleY: number,
    poleZ: number,
  ): void {
    const down = new THREE.Vector3(0, -1, 0);
    const toT = target.clone().sub(arm.position);
    const d = clamp(toT.length(), Math.abs(upperLen - foreLen) + 0.002, (upperLen + foreLen) * 0.996);
    toT.normalize();
    const a = (upperLen * upperLen - foreLen * foreLen + d * d) / (2 * d);
    const h = Math.sqrt(Math.max(0, upperLen * upperLen - a * a));
    const pole = new THREE.Vector3(poleX, poleY, poleZ);
    pole.addScaledVector(toT, -pole.dot(toT));
    if (pole.lengthSq() < 1e-6) pole.set(1, 0, 0);
    pole.normalize();
    const elbowPos = arm.position.clone().addScaledVector(toT, a).addScaledVector(pole, h);
    const upperDir = elbowPos.clone().sub(arm.position).normalize();
    arm.quaternion.setFromUnitVectors(down, upperDir);
    const wrist = arm.position.clone().addScaledVector(toT, d);
    const foreDir = wrist.sub(elbowPos).normalize();
    const foreLocal = foreDir.applyQuaternion(arm.quaternion.clone().invert()).normalize();
    elbow.quaternion.setFromUnitVectors(down, foreLocal);
  }

  private updateJumpscare(sdt: number): void {
    const rig = this.scareRig;
    const g = this.postfx?.gradePass.uniforms;
    if (!rig || !g) return;
    if (this.scareHold !== null) {
      this.scareHold = clamp(this.scareHold, 0, 1);
      this.scareClock = this.scareHold * SCARE_DURATION;
      this.scareActive = true;
      rig.root.visible = true;
    } else if (this.scareActive) {
      this.scareClock += sdt;
      if (this.scareClock >= SCARE_DURATION) {
        this.stopJumpscare();
        return;
      }
    }
    if (!this.scareActive) {
      g.uScare.value = 0;
      return;
    }
    const reduced = this.scareReduced || this.settings.reducedMotion;
    const p = clamp(this.scareClock / SCARE_DURATION, 0, 1);
    const attack = clamp(p / 0.16, 0, 1);
    const lunge = 1 - Math.pow(1 - attack, 2.4);
    const energy = p < 0.86 ? Math.min(1, 0.35 + attack * 0.65) : clamp(1 - (p - 0.86) / 0.14, 0, 1);
    this.scareEnergy = energy;
    const t = this.scareClock;
    const amp = reduced ? 0.3 : 1;
    const jx = (Math.sin(t * 63.0) * 0.016 + Math.sin(t * 27.3 + 0.8) * 0.01) * amp;
    const jy = (Math.cos(t * 57.0) * 0.014 + Math.sin(t * 31.1) * 0.008) * amp;
    const z = -1.75 + lunge * 0.89 + (p > 0.86 ? (p - 0.86) * 0.45 : 0);
    const rootX = 0.08 + jx;
    const rootY = -2.97 + jy + 0.03 * lunge;
    // Rig sits in camera space: its head centre lands on the lens axis.
    this.scareEuler.set(
      0.025 + 0.03 * Math.sin(t * 9.0) * amp,
      Math.sin(t * 6.3) * 0.06 * amp - 0.03,
      Math.sin(t * 7.7 + 0.5) * 0.045 * amp + 0.025,
    );
    this.scareQuat.setFromEuler(this.scareEuler);
    this.scarePos.set(rootX, rootY, z);
    this.camera.updateMatrixWorld();
    this.camera.localToWorld(this.scarePos);
    rig.root.position.copy(this.scarePos);
    rig.root.quaternion.copy(this.camera.quaternion).multiply(this.scareQuat);

    // Performance: torso leans in, jaw snaps wide, head cocks, both arms claw at the lens.
    rig.torso.rotation.set(0.04 + 0.03 * energy, Math.sin(t * 4.1) * 0.05 * amp, 0.025 + Math.sin(t * 5.3) * 0.025 * amp);
    rig.head.rotation.set(
      0.05 - 0.03 * energy + Math.sin(t * 21.0) * 0.02 * amp,
      Math.sin(t * 4.7 + 0.6) * 0.07 * amp + 0.03,
      -0.14 + Math.sin(t * 3.3) * 0.045 + Math.sin(t * 19.0) * 0.018 * amp,
    );
    rig.jaw.rotation.set(0.46 + 0.32 * energy + Math.sin(t * 17.0) * 0.04 * amp, 0, -0.05 + Math.sin(t * 8.0) * 0.02 * amp);
    rig.legL.rotation.set(0.1, 0, 0);
    rig.legR.rotation.set(-0.12, 0, 0);
    // Flesh warps and swells unevenly as it snarls (asymmetric deformation).
    rig.head.scale.set(
      1 + 0.022 * Math.sin(t * 11.0) * amp,
      1 + 0.016 * Math.sin(t * 13.0 + 1.0) * amp,
      1 + 0.024 * Math.sin(t * 9.0 + 0.4) * amp,
    );

    // Two-bone IK: wrists claw in from both sides toward the lens, fingertips pointing at the camera.
    const qRootInv = this.scareEuler;
    const invLocal = new THREE.Quaternion().setFromEuler(this.scareEuler).invert();
    const invTorso = rig.torso.quaternion.clone().invert();
    const toTorso = (wx: number, wy: number, wz: number, out: THREE.Vector3): THREE.Vector3 =>
      out
        .set(wx - rootX, wy - rootY, wz - z)
        .applyQuaternion(invLocal)
        .multiplyScalar(1 / SCARE_SCALE)
        .sub(rig.torso.position)
        .applyQuaternion(invTorso);
    void qRootInv;
    const wristR = toTorso(
      1.14 - lunge * 0.44 + Math.sin(t * 11.0) * 0.02 * amp,
      -0.62 + lunge * 0.7 + Math.sin(t * 9.0) * 0.03 * amp,
      -1.28 + lunge * 0.74 + Math.sin(t * 7.0 + 0.5) * 0.025 * amp,
      new THREE.Vector3(),
    );
    const wristL = toTorso(
      -0.98 + lunge * 0.48 + Math.sin(t * 10.0 + 1.0) * 0.02 * amp,
      -0.8 + lunge * 0.62 + Math.sin(t * 8.4 + 0.7) * 0.03 * amp,
      -1.4 + lunge * 0.72 + Math.sin(t * 6.6 + 1.2) * 0.025 * amp,
      new THREE.Vector3(),
    );
    this.solveArmIK(rig.armR, rig.elbowR, STILL_METRICS.armRUpper, STILL_METRICS.armRFore, wristR, 0.45, -0.85, 0.1);
    this.solveArmIK(rig.armL, rig.elbowL, STILL_METRICS.armLUpper, STILL_METRICS.armLFore, wristL, -0.45, -0.85, 0.1);

    rig.setTime(t * 2.2 + this.simNow * 3.0);
    rig.setShimmer(0.85 + 0.35 * energy);
    rig.setRim(0.9 + 0.3 * energy);
    rig.setCloud(0.12 + 0.1 * energy, 0x9fefff);
    rig.eyeMat.emissiveIntensity = 0.05 + 0.04 * energy + Math.sin(t * 23.0) * 0.015 * amp;
    rig.bodyMat.emissiveIntensity = 0.03 + 0.05 * energy;

    // Lights ride with the rig in its local space. The key sits higher and further out so the face is modelled, not blown out.
    if (this.scareKey) this.scareKey.intensity = 2.0 * energy;
    if (this.scareRim) this.scareRim.intensity = 1.5 * energy;

    // Torch dims under the creature.
    this.flashlight.intensity *= 1 - 0.965 * energy;
    if (this.torchBeamMat) {
      (this.torchBeamMat.uniforms.uPower as THREE.IUniform).value = clamp(this.flashlight.intensity / TORCH_INTENSITY, 0, 1);
      (this.torchBeamMat.uniforms.uTime as THREE.IUniform).value = this.simNow;
    }
    // FOV punch on top of the player camera.
    if (this.player) {
      this.camera.fov = this.player.fov + (reduced ? 2 : 4.5) * energy;
      this.camera.updateProjectionMatrix();
    }
    g.uScare.value = energy * (reduced ? 0.25 : 1);
    g.uFlash.value = Math.min(0.26 * energy, this.screenFlash);
  }

  private finishRun(extracted: boolean, ending?: EndingKey): void {
    const L = this.layout;
    if (!L || this.phase === 'ended') return;
    const { rank } = this.scoreRun(extracted, ending);
    const record: RunRecord = {
      seed: L.seed,
      site: L.meta.siteName,
      ended: extracted ? 'extracted' : 'lost',
      ending: extracted && ending ? ENDINGS[ending].title : 'Composure Lost',
      rank,
      timeSec: Math.round(this.runTime),
      echoes: this.collectedEchoes.size,
      notes: this.collectedNotes.size,
      caches: this.collectedCaches.size,
      date: new Date().toISOString().slice(0, 10),
    };
    const { newBest } = recordRun(this.save, record);
    writeSave(this.save);

    this.phase = 'ended';
    this.still?.deactivate(this.world?.scene);
    this.stopJumpscare();
    this.ui.setLocker(false);
    this.ui.setPrompt(null);
    this.ui.clearComms();
    this.ui.showHud(false);
    this.ui.setTouchVisible(false);
    this.ui.showTitle(false);
    this.player?.releaseKeys();
    this.player?.setTouchMove(0, 0);
    this.player?.setTouchSprint(false);
    this.player?.exitLock();
    this.clearInputState();
    this.audioPause(true);
    audio.setMusicMode(extracted ? 'ended-good' : 'ended-bad');
    this.modalBlocksGameplay = false;
    this.pendingEchoGhost = false;
    if (this.pendingKeypadTimeout !== null) {
      window.clearTimeout(this.pendingKeypadTimeout);
      this.pendingKeypadTimeout = null;
    }

    let endingCode: string;
    let endingTitle: string;
    let endingTag: string;
    let endingNote: string;
    if (extracted && ending) {
      const e = ENDINGS[ending];
      endingCode = e.code;
      endingTitle = e.title;
      endingTag = e.tag;
      endingNote = e.note;
    } else {
      endingCode = 'ENDING 00 / 03';
      endingTitle = 'Composure Lost';
      endingTag = 'The feed cuts out before you reach the lift. The site keeps the measurement.';
      endingNote = `At zero composure the Still reaches you. ${L.meta.siteName} will be different on the next survey, and it will remember this one.`;
    }
    const summary: SummaryModel = {
      failed: !extracted,
      deathCause: extracted ? undefined : this.deathCause || 'COMPOSURE LOST',
      endingCode,
      endingTitle,
      endingTag,
      endingNote,
      rank,
      seed: L.seed,
      siteName: L.meta.siteName,
      modeLabel: MODE_LABEL[this.mode],
      timeSec: this.runTime,
      echoes: [this.collectedEchoes.size, L.echoes.length],
      notes: [this.collectedNotes.size, L.notes.length],
      caches: [this.collectedCaches.size, L.caches.length],
      pulses: this.pulsesFired,
      newBest,
      bestLabel: this.bestLabel(),
    };
    this.ui.openSummary(summary);
  }

  private returnToTitle(seedRaw: string): void {
    this.clearInputState();
    this.eKeyDown = false;
    this.mouseInteract = false;
    this.touchInteract = false;
    if (this.player) this.player.exitLock();
    this.ui.closeModal();
    this.ui.jumpscare(false);
    this.ui.setLocker(false);
    this.ui.setPrompt(null);
    this.ui.clearComms();
    this.ui.showHud(false);
    this.ui.setTouchVisible(false);
    this.modalBlocksGameplay = false;
    this.settingsFrom = null;
    this.extracting = false;
    this.dead = false;
    this.audioPause(false);
    audio.setMusicDuck(false);
    audio.setMusicMode('title');
    this.titleSeed = normalizeSeed(seedRaw);
    this.phase = 'title';
    this.loadTitleWorld(this.titleSeed);
    this.ui.showTitle(true);
    this.flashlight.intensity = 0;
    this.hadPointerLock = false;
    this.expectUnlock = false;
    this.lastFrameMs = performance.now();
  }

  // =========================================================================
  // Modal orchestration
  // =========================================================================

  private pauseInfo(): PauseInfo {
    const L = this.layout!;
    return {
      siteName: L.meta.siteName,
      seed: L.seed,
      modeLabel: MODE_LABEL[this.mode],
      time: this.runTime,
      echoes: [this.collectedEchoes.size, L.echoes.length],
      notes: [this.collectedNotes.size, L.notes.length],
      caches: [this.collectedCaches.size, L.caches.length],
      composure: this.composure,
    };
  }

  private openPause(): void {
    if (this.phase !== 'playing' || this.ui.modalKind || this.dead || this.extracting) return;
    this.pauseOpenedAt = performance.now();
    this.enterModalBlock();
    this.ui.openPause(this.pauseInfo());
  }

  private enterModalBlock(): void {
    this.modalBlocksGameplay = this.phase === 'playing';
    this.clearInputState();
    if (this.player && document.pointerLockElement === this.canvas) this.expectUnlock = true;
    this.player?.exitLock();
    this.player?.setTouchMove(0, 0);
    this.player?.setTouchSprint(false);
    this.holdTargetId = '';
    this.holdProgress = 0;
    this.currentPrompt = null;
    this.ui.setPrompt(null);
    if (this.phase === 'playing') this.audioPause(true);
  }

  private clearInputState(): void {
    this.eKeyDown = false;
    this.mouseInteract = false;
    this.touchInteract = false;
    this.interactEdge = false;
    this.interactLocked = false;
    this.holdTargetId = '';
    this.holdProgress = 0;
    this.currentPrompt = null;
    this.player?.releaseKeys();
    this.player?.setTouchMove(0, 0);
  }

  private resumeFromModal(): void {
    const wasBlocking = this.modalBlocksGameplay;
    this.modalBlocksGameplay = false;
    const ghost = this.pendingEchoGhost;
    this.pendingEchoGhost = false;
    if (this.phase === 'playing' && wasBlocking) {
      this.clearInputState();
      this.audioPause(false);
      this.ui.setPrompt(null);
      this.currentPrompt = null;
      if (ghost) {
        this.triggerGhostScare('ahead', 'gaze');
      }
      if (!this.dead && !this.extracting) this.player?.requestLock();
    }
  }

  private closeModalAndResume(): void {
    this.ui.closeModal();
    this.resumeFromModal();
  }

  private onModalClose(): void {
    const kind = this.ui.modalKind;
    if (!kind || kind === 'summary') return;
    if (kind === 'settings') {
      const from = this.settingsFrom;
      this.settingsFrom = null;
      this.ui.closeModal();
      if (from === 'pause') {
        // Re-open pause on top of the pause state.
        this.pauseOpenedAt = performance.now();
        this.ui.openPause(this.pauseInfo());
      } else {
        if (this.phase === 'title' && this.titleTier !== this.settings.quality) {
          this.loadTitleWorld(this.titleSeed);
        }
      }
      return;
    }
    if (kind === 'pause') {
      this.ui.closeModal();
      this.resumeFromModal();
      return;
    }
    this.closeModalAndResume();
  }

  private onModalAction(action: string): void {
    switch (action) {
      case 'pause-resume':
        this.ui.closeModal();
        this.resumeFromModal();
        break;
      case 'pause-restart':
        this.ui.closeModal();
        this.modalBlocksGameplay = false;
        this.startRun(this.seed, this.mode);
        break;
      case 'pause-new':
        this.ui.closeModal();
        this.modalBlocksGameplay = false;
        this.startRun(this.makeRandomSeed(), this.mode);
        break;
      case 'pause-settings':
        this.settingsFrom = 'pause';
        this.ui.openSettings(this.settings);
        break;
      case 'pause-title':
        this.returnToTitle(this.seed);
        break;
      case 'summary-new':
        this.ui.closeModal();
        this.modalBlocksGameplay = false;
        this.startRun(this.makeRandomSeed(), this.mode);
        break;
      case 'summary-retry':
        this.ui.closeModal();
        this.modalBlocksGameplay = false;
        this.startRun(this.seed, this.mode);
        break;
      case 'summary-title':
        this.returnToTitle(this.seed);
        break;
      default:
        break;
    }
  }

  // =========================================================================
  // HUD, map, markers
  // =========================================================================

  private getObjective(): { label: string; detail: string; progress: number } {
    const done = this.beaconsDone();
    if (this.extracting) {
      return { label: 'EXTRACTION IN PROGRESS', detail: 'Lift rising. Do not look back.', progress: 1 };
    }
    if (this.dead) {
      return { label: 'SIGNAL LOST', detail: 'Composure reached zero.', progress: 1 };
    }
    if (!this.breakerOn) {
      return { label: 'FIND THE DISTRIBUTION BOARD', detail: 'Search the utility room. Press Q to pulse the scanner.', progress: 0 };
    }
    if (done < 3) {
      return {
        label: `ALIGN THE SURVEY BEACONS · ${done} / 3`,
        detail: 'Hold E at each unit. Cell +35%, composure +40%. Pulse pings the beacons.',
        progress: done / 3,
      };
    }
    let detail = 'The Still is faster now. The lift is unlocked.';
    if (this.archiveUnlocked && !this.coreTaken) detail = 'The archive is open. The core is still inside.';
    if (this.coreTaken) detail = 'You carry the Anomaly Core. Reach the lift.';
    return { label: 'REACH THE EXTRACTION LIFT', detail, progress: 1 };
  }

  private bearingTo(x: number, z: number): number {
    const p = this.player;
    if (!p) return 0;
    const dx = x - p.x;
    const dz = z - p.z;
    return ((Math.atan2(dx, -dz) * 180) / Math.PI + 360) % 360;
  }

  private buildMarkers(): CompassMarker[] {
    const p = this.player;
    const L = this.layout;
    if (!p || !L) return [];
    const out: CompassMarker[] = [];
    const add = (x: number, z: number, label: string, tone: CompassMarker['tone']) => {
      out.push({ bearing: this.bearingTo(x, z), label, tone });
    };
    const [lx, lz] = liftInteractPos(L.lift);
    add(lx, lz, 'EXIT', this.lockdown ? 'amber' : 'cyan');
    if (!this.breakerOn && this.discovered.has('breaker')) {
      const [x, z] = breakerInteractPos(L.breaker);
      add(x, z, 'BOARD', 'amber');
    }
    if (this.breakerOn) {
      L.beacons.forEach((b, i) => {
        if (!this.beaconsOn[i] && this.discovered.has(`beacon:${i}`)) add(b.x, b.z, `B${i + 1}`, 'amber');
      });
    }
    if (!this.archiveUnlocked && this.discovered.has('archive')) {
      const d = L.archive.doors[0];
      if (d) add(d.keypadX, d.keypadZ, 'ARCHIVE', 'cyan');
    }
    if (this.archiveUnlocked && !this.coreTaken) {
      add(L.archive.core.x, L.archive.core.z, 'CORE', 'cyan');
    }
    for (const e of L.echoes) {
      if (this.collectedEchoes.has(e.id) || !this.discovered.has(`echo:${e.id}`)) continue;
      add(e.x, e.z, 'ECHO', 'cyan');
    }
    const still = this.still;
    if (still && still.active && still.stalkLevel >= 1 && this.world) {
      const pos = new THREE.Vector3(still.x, 1.4, still.z);
      if (this.world.lidar.isRecentlyScanned(pos, this.simNow)) add(still.x, still.z, 'RETURN', 'red');
    }
    return out;
  }

  private buildHud(): HudModel {
    const L = this.layout;
    const p = this.player;
    if (!L || !p) {
      return {
        siteName: '—',
        roomName: '—',
        objectiveLabel: '',
        objectiveDetail: '',
        objectiveProgress: 0,
        battery: 100,
        torchOn: false,
        pulseReady: true,
        cooldownPct: 0,
        composure: 100,
        composureNote: 'STABLE',
        echoes: [0, 0],
        notes: [0, 0],
        caches: [0, 0],
        archiveLabel: 'SEALED',
        archiveOpen: false,
        markers: [],
        lowComposure: false,
        lowBattery: false,
        pulseActive: false,
        fear: 0,
        bearing: 0,
      };
    }
    const room = this.world?.roomAt(p.x, p.z) ?? null;
    const objective = this.getObjective();
    const cost = MODE_TUNING[this.mode].pulseCost;
    const tune = MODE_TUNING[this.mode];
    const pulseReady = this.pulseCooldown <= 0 && this.battery >= cost;
    const cooldownPct = this.pulseCooldown > 0 ? clamp(this.pulseCooldown / PULSE_COOLDOWN, 0, 1) : 0;
    const c = this.composure;
    const composureNote = c < 25 ? 'CRITICAL' : c < 55 ? 'SHAKEN' : c < 80 ? 'STEADY' : 'STABLE';
    const archiveLabel = this.coreTaken ? 'CORE TAKEN' : this.archiveUnlocked ? 'OPEN' : this.codeFound ? 'CODE HELD' : 'SEALED';
    const pulseActive = !!(this.world && this.world.lidar.pulse.active);
    const bearing = (((-p.yaw * 180) / Math.PI) % 360 + 360) % 360;
    void tune;
    return {
      siteName: L.meta.siteName,
      roomName: room ? `${room.name}${this.world?.isRoomSurveyed(room.id) ? ' · MEASURED' : ' · UNMEASURED'}` : 'SERVICE PASSAGE',
      objectiveLabel: objective.label,
      objectiveDetail: objective.detail,
      objectiveProgress: objective.progress,
      battery: clamp(this.battery, 0, 100),
      torchOn: this.torchOn && this.battery > 0,
      pulseReady,
      cooldownPct,
      composure: Math.round(c),
      composureNote,
      echoes: [this.collectedEchoes.size, L.echoes.length],
      notes: [this.collectedNotes.size, L.notes.length],
      caches: [this.collectedCaches.size, L.caches.length],
      archiveLabel,
      archiveOpen: this.archiveUnlocked,
      markers: this.buildMarkers(),
      lowComposure: c < 45,
      lowBattery: this.battery < 20,
      pulseActive,
      fear: this.fear,
      bearing,
    };
  }

  private drawMap(ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement): void {
    const world = this.world;
    const L = this.layout;
    const p = this.player;
    if (!world || !L || !p) return;
    const size = canvas.width;
    const s = size / GRID;
    const grid = world.grid;
    ctx.clearRect(0, 0, size, size);
    ctx.fillStyle = '#031015';
    ctx.fillRect(0, 0, size, size);

    // Faint grid.
    ctx.strokeStyle = 'rgba(140,243,255,0.055)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID; i++) {
      ctx.beginPath();
      ctx.moveTo(i * s + 0.5, 0);
      ctx.lineTo(i * s + 0.5, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * s + 0.5);
      ctx.lineTo(size, i * s + 0.5);
      ctx.stroke();
    }

    // Cells.
    for (let z = 0; z < GRID; z++) {
      for (let x = 0; x < GRID; x++) {
        const t = tileAt(grid, x, z);
        if (t === Tile.Room) {
          ctx.fillStyle = 'rgba(140,243,255,0.095)';
          ctx.fillRect(x * s, z * s, s, s);
        } else if (t === Tile.Corridor) {
          ctx.fillStyle = 'rgba(140,243,255,0.045)';
          ctx.fillRect(x * s, z * s, s, s);
        } else if (t === Tile.ArchiveDoor) {
          ctx.fillStyle = 'rgba(255,163,77,0.16)';
          ctx.fillRect(x * s, z * s, s, s);
        }
      }
    }

    // Wall strokes on edges touching void.
    const dirs: Array<[number, number, number, number]> = [
      [1, 0, 1, 0],
      [-1, 0, 0, 0],
      [0, 1, 0, 1],
      [0, -1, 0, 0],
    ];
    ctx.strokeStyle = 'rgba(214,232,230,0.78)';
    ctx.lineWidth = 2.1;
    ctx.lineCap = 'square';
    ctx.beginPath();
    for (let z = 0; z < GRID; z++) {
      for (let x = 0; x < GRID; x++) {
        const inside = tileWalkable(x, z, grid);
        const doorCell = tileAt(grid, x, z) === Tile.ArchiveDoor;
        if (!inside && !doorCell) continue;
        for (const [dx, dz, ex, ez] of dirs) {
          const nx = x + dx;
          const nz = z + dz;
          const neighborIn = tileWalkable(nx, nz, grid);
          if (neighborIn) continue;
          // Door cells show hatch instead of ordinary wall.
          if (doorCell) continue;
          const ax = (x + ex) * s;
          const az = (z + ez) * s;
          const bx = (x + ex + (dx !== 0 ? dx : 0) + (dx === 0 ? 1 : 0)) * s;
          const bz = (z + ez + (dz !== 0 ? dz : 0) + (dz === 0 ? 1 : 0)) * s;
          ctx.moveTo(ax, az);
          ctx.lineTo(bx, bz);
          void nx;
        }
      }
    }
    ctx.stroke();

    // Archive door hatching.
    for (let z = 0; z < GRID; z++) {
      for (let x = 0; x < GRID; x++) {
        if (tileAt(grid, x, z) !== Tile.ArchiveDoor) continue;
        ctx.fillStyle = 'rgba(255,163,77,0.2)';
        ctx.fillRect(x * s + 3, z * s + 3, s - 6, s - 6);
        ctx.strokeStyle = '#ffa34d';
        ctx.lineWidth = 1.8;
        ctx.strokeRect(x * s + 3, z * s + 3, s - 6, s - 6);
        ctx.beginPath();
        ctx.moveTo(x * s + 4, z * s + s - 4);
        ctx.lineTo(x * s + s - 4, z * s + 4);
        ctx.stroke();
      }
    }

    // Pulse ring.
    if (world.lidar.pulse.active) {
      const ring = world.lidar.pulse.radius;
      ctx.strokeStyle = 'rgba(140,243,255,0.35)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc((p.x / TILE) * s, (p.z / TILE) * s, (ring / TILE) * s, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Room names.
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const r of L.rooms) {
      const mapped = this.world?.isRoomSurveyed(r.id) ?? false;
      ctx.font = '600 10px "IBM Plex Mono", monospace';
      ctx.fillStyle = mapped ? 'rgba(236,230,214,0.72)' : 'rgba(140,243,255,0.3)';
      ctx.fillText(this.mapRoomLabel(r), (r.wx / TILE) * s, (r.wz / TILE) * s, r.w * s - 8);
    }

    const diamond = (x: number, z: number, color: string, label: string, hollow = false) => {
      const px = (x / TILE) * s;
      const pz = (z / TILE) * s;
      ctx.save();
      ctx.translate(px, pz);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = hollow ? 'rgba(4,16,20,0.9)' : color;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.6;
      ctx.fillRect(-4, -4, 8, 8);
      ctx.strokeRect(-4, -4, 8, 8);
      ctx.restore();
      ctx.font = '600 9px "IBM Plex Mono", monospace';
      ctx.fillStyle = color;
      ctx.fillText(label, px, pz - 12);
    };

    // Task markers.
    if (!this.breakerOn && this.discovered.has('breaker')) {
      const b = L.breaker;
      diamond(b.x, b.z, '#ffa34d', 'BOARD');
    }
    if (this.breakerOn) {
      L.beacons.forEach((b, i) => {
        if (!this.beaconsOn[i] && this.discovered.has(`beacon:${i}`)) diamond(b.x, b.z, '#ffa34d', `B${i + 1}`);
      });
    }
    if (!this.archiveUnlocked && this.discovered.has('archive')) {
      const d = L.archive.doors[0];
      if (d) diamond(d.keypadX, d.keypadZ, '#8cf3ff', 'KEYPAD');
    }
    if (this.archiveUnlocked && !this.coreTaken) {
      diamond(L.archive.core.x, L.archive.core.z, '#8cf3ff', 'CORE', true);
    }
    for (const e of L.echoes) {
      if (this.collectedEchoes.has(e.id) || !this.discovered.has(`echo:${e.id}`)) continue;
      ctx.strokeStyle = '#8cf3ff';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc((e.x / TILE) * s, (e.z / TILE) * s, 5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.font = '600 8px "IBM Plex Mono", monospace';
      ctx.fillStyle = 'rgba(140,243,255,0.85)';
      ctx.fillText('ECHO', (e.x / TILE) * s, (e.z / TILE) * s - 10);
    }
    // Lift.
    {
      const [lx, lz] = liftInteractPos(L.lift);
      const px = (lx / TILE) * s;
      const pz = (lz / TILE) * s;
      ctx.fillStyle = this.lockdown ? '#ffa34d' : '#8cf3ff';
      ctx.fillRect(px - 5, pz - 5, 10, 10);
      ctx.font = '600 9px "IBM Plex Mono", monospace';
      ctx.fillText(this.lockdown ? 'EXIT' : 'LIFT', px, pz - 12);
    }

    // Player + cone.
    {
      const px = (p.x / TILE) * s;
      const pz = (p.z / TILE) * s;
      const fwd = p.forward;
      const ang = Math.atan2(fwd.x, -fwd.z);
      ctx.save();
      ctx.translate(px, pz);
      ctx.rotate(ang);
      const cone = ctx.createRadialGradient(0, 0, 3, 0, 0, s * 3.4);
      cone.addColorStop(0, 'rgba(255,163,77,0.3)');
      cone.addColorStop(1, 'rgba(255,163,77,0)');
      ctx.fillStyle = cone;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, s * 3.4, -Math.PI / 2 - 0.6, -Math.PI / 2 + 0.6);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffa34d';
      ctx.strokeStyle = '#fff0d2';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, -9);
      ctx.lineTo(6.5, 7);
      ctx.lineTo(0, 3.8);
      ctx.lineTo(-6.5, 7);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Frame corners.
    ctx.strokeStyle = 'rgba(140,243,255,0.55)';
    ctx.lineWidth = 2;
    const c = 22;
    for (const [cx, cy, sx, sy] of [
      [1, 1, 1, 1],
      [size - 1, 1, -1, 1],
      [1, size - 1, 1, -1],
      [size - 1, size - 1, -1, -1],
    ] as Array<[number, number, number, number]>) {
      ctx.beginPath();
      ctx.moveTo(cx + sx * c, cy);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx, cy + sy * c);
      ctx.stroke();
    }
  }

  private say(line: string, priority = false, duration?: number): void {
    const idx = line.indexOf(' // ');
    const speaker = idx >= 0 ? line.slice(0, idx) : 'SCANNER';
    const text = idx >= 0 ? line.slice(idx + 4) : line;
    const dur = duration ?? clamp(text.length * 0.052 + 2.0, 3.2, 6.2);
    this.ui.queueComms(speaker, text, dur, priority);
  }

  // =========================================================================
  // Input events
  // =========================================================================

  private readonly onKeyDown = (e: KeyboardEvent): void => {
    const target = e.target as HTMLElement | null;
    if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

    if (e.code === 'Escape') {
      if (this.ui.modalKind) {
        if (this.ui.modalKind !== 'summary') {
          e.preventDefault();
          this.onModalClose();
        }
        e.stopImmediatePropagation();
        return;
      }
      if (this.phase === 'playing') {
        e.stopImmediatePropagation();
        if (performance.now() - this.pauseOpenedAt < 260) return;
        e.preventDefault();
        this.openPause();
      }
      return;
    }

    if (this.phase === 'playing' && this.ui.modalKind) {
      e.stopImmediatePropagation();
      const kind = this.ui.modalKind;
      if (kind === 'keypad') {
        if (e.repeat) return;
        if (e.code.startsWith('Digit') && /^Digit[0-9]$/.test(e.code)) {
          e.preventDefault();
          this.ui.keypadPress(e.code.slice(5));
        } else if (e.code.startsWith('Numpad') && /^Numpad[0-9]$/.test(e.code)) {
          e.preventDefault();
          this.ui.keypadPress(e.code.slice(6));
        } else if (e.code === 'Backspace') {
          e.preventDefault();
          this.ui.keypadPress('C');
        } else if (e.code === 'Enter' || e.code === 'NumpadEnter') {
          e.preventDefault();
          this.ui.keypadPress('OK');
        }
        return;
      }
      if ((kind === 'note' || kind === 'echo') && e.code === 'KeyE' && !e.repeat) {
        e.preventDefault();
        this.onModalClose();
        return;
      }
      if (kind === 'map' && (e.code === 'KeyM' || e.code === 'Tab') && !e.repeat) {
        e.preventDefault();
        this.onModalClose();
        return;
      }
      return;
    }

    if (this.phase !== 'playing') return;

    if (e.repeat) {
      if (e.code === 'Tab' || e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault();
      return;
    }

    switch (e.code) {
      case 'KeyQ':
        this.pulse();
        break;
      case 'KeyF':
        this.toggleTorch();
        break;
      case 'KeyE':
        this.eKeyDown = true;
        if (!this.ui.modalKind && !this.dead && !this.extracting) {
          this.interactEdge = true;
        }
        break;
      case 'KeyM':
      case 'Tab':
        e.preventDefault();
        this.toggleMap();
        break;
      case 'Space':
        e.preventDefault();
        break;
      default:
        break;
    }
  };

  private readonly onKeyUp = (e: KeyboardEvent): void => {
    if (e.code === 'KeyE') {
      this.eKeyDown = false;
      this.releaseInteractIfIdle();
    }
  };

  private readonly onMouseDown = (e: MouseEvent): void => {
    if (this.phase !== 'playing' || this.ui.modalKind || this.dead || this.extracting) return;
    if (e.target !== this.canvas) return;
    if (e.button === 0) {
      this.player?.requestLock();
      this.mouseInteract = true;
      this.interactEdge = true;
    } else if (e.button === 2) {
      this.pulse();
    }
  };

  private readonly onMouseUp = (e: MouseEvent): void => {
    if (e.button === 0) {
      this.mouseInteract = false;
      this.releaseInteractIfIdle();
    }
  };

  private releaseInteractIfIdle(): void {
    if (!this.eKeyDown && !this.mouseInteract && !this.touchInteract) {
      this.interactLocked = false;
    }
  }

  private onTouchAction(action: string): void {
    if (this.phase !== 'playing') return;
    switch (action) {
      case 'pulse':
        this.pulse();
        break;
      case 'torch':
        this.toggleTorch();
        break;
      case 'map':
        this.toggleMap();
        break;
      case 'interact-down':
        if (!this.ui.modalKind && !this.dead && !this.extracting) {
          this.touchInteract = true;
          this.interactEdge = true;
        }
        break;
      case 'interact-up':
        this.touchInteract = false;
        this.releaseInteractIfIdle();
        break;
      default:
        break;
    }
  }

  private onPointerLockChange(locked: boolean): void {
    if (locked) {
      this.hadPointerLock = true;
      this.expectUnlock = false;
      return;
    }
    if (this.expectUnlock) {
      this.expectUnlock = false;
      return;
    }
    const was = this.hadPointerLock;
    this.hadPointerLock = false;
    if (was && this.phase === 'playing' && !this.ui.modalKind && !this.dead && !this.extracting) {
      this.pauseOpenedAt = performance.now();
      this.openPause();
    }
  }

  private readonly onResize = (): void => {
    if (this.resizeRaf) cancelAnimationFrame(this.resizeRaf);
    this.resizeRaf = requestAnimationFrame(() => {
      this.resizeRaf = 0;
      this.width = Math.max(320, window.innerWidth);
      this.height = Math.max(240, window.innerHeight);
      this.camera.aspect = this.width / this.height;
      this.camera.updateProjectionMatrix();
      this.postfx?.setSize(this.width, this.height);
      this.world?.resize(this.width, this.height, this.postfx?.pixelRatio ?? 1);
    });
  };

  private readonly onVisibility = (): void => {
    if (document.hidden && this.phase === 'playing' && !this.ui.modalKind && !this.dead && !this.extracting) {
      this.openPause();
    }
  };

  // =========================================================================
  // Debug / test hooks
  // =========================================================================

  private snapshot(): Record<string, unknown> {
    const L = this.layout;
    const w = this.world;
    const p = this.player;
    const s = this.still;
    const sortedMs = this.perf.frameMs.slice().sort((a, b) => a - b);
    const p95 = sortedMs.length ? sortedMs[Math.min(sortedMs.length - 1, Math.floor(sortedMs.length * 0.95))] : 0;
    return {
      phase: this.phase,
      modal: this.ui.modalKind,
      seed: L?.seed ?? this.titleSeed,
      titleSeed: this.titleSeed,
      siteName: L?.meta.siteName ?? null,
      siteCode: L?.meta.siteCode ?? null,
      mode: this.mode,
      time: this.runTime,
      simNow: this.simNow,
      position: p ? { x: +p.x.toFixed(2), z: +p.z.toFixed(2), yaw: +p.yaw.toFixed(3), pitch: +p.pitch.toFixed(3), hidden: p.hidden } : null,
      room: p && w ? w.roomAt(p.x, p.z)?.name ?? null : null,
      battery: +this.battery.toFixed(1),
      composure: +this.composure.toFixed(1),
      torchOn: this.torchOn,
      pulseCooldown: +this.pulseCooldown.toFixed(2),
      pulseActive: !!w?.lidar.pulse.active,
      pulsesFired: this.pulsesFired,
      surveyed: w?.surveyedCount() ?? 0,
      surveyedRooms: w?.surveyedRoomIds() ?? [],
      visitedRooms: [...this.visitedRooms].sort((a, b) => a - b),
      themeEvents: [...this.themeEventUsed].sort((a, b) => a - b),
      scareBag: [...this.scareBag],
      dread: {
        phase: this.dreadPhase,
        cycles: this.dreadCycles,
        lastKind: this.lastScareKind,
        // Only quiet has a scheduled scare; build, silence and release report 0.
        nextScareIn: +(this.dreadPhase === 'quiet' ? Math.max(0, this.nextScareAt - this.simNow) : 0).toFixed(2),
      },
      breakerOn: this.breakerOn,
      beaconsOn: [...this.beaconsOn],
      lockdown: this.lockdown,
      archiveUnlocked: this.archiveUnlocked,
      coreTaken: this.coreTaken,
      codeFound: this.codeFound,
      echoes: [this.collectedEchoes.size, L?.echoes.length ?? 0],
      notes: [this.collectedNotes.size, L?.notes.length ?? 0],
      caches: [this.collectedCaches.size, L?.caches.length ?? 0],
      archiveSaved: this.save.archive.length,
      hideKnown: this.hideKnown,
      prompt: this.currentPrompt ? { id: this.currentPrompt.id, label: this.currentPrompt.label, enabled: this.currentPrompt.enabled } : null,
      holdProgress: +this.holdProgress.toFixed(2),
      still: s
        ? {
            active: s.active,
            level: s.stalkLevel,
            state: s.state,
            x: +s.x.toFixed(2),
            z: +s.z.toFixed(2),
            distance: +s.distanceToPlayer.toFixed(2),
            observed: s.observed,
            visible: s.root.visible,
            glimpse: s.isGlimpsing,
          }
        : null,
      jumpscare: {
        active: this.scareActive,
        progress: +(clamp(this.scareClock / SCARE_DURATION, 0, 1)).toFixed(2),
      },
      world: w
        ? {
            points: w.pointSample.count,
            triangles: w.buildStats.triangles,
            colliders: w.buildStats.colliders,
            activeLights: w.activeLightCount,
            ghosts: this.atmosphere?.activeGhostCount ?? 0,
            blackout: this.simNow < w.blackoutUntil,
            roomPoints: (L?.rooms ?? []).map((r) => {
              const st = w.roomPointStats(r.id);
              return { id: r.id, name: r.name, total: st.total, persistent: st.persistent, surveyed: w.isRoomSurveyed(r.id) };
            }),
          }
        : null,
      render: {
        quality: this.settings.quality,
        pixelRatio: this.postfx?.pixelRatio ?? 1,
        renderScale: this.renderScale,
        calls: this.lastRender.calls,
        triangles: this.lastRender.triangles,
        points: this.lastRender.points,
      },
      perf: {
        fps: +this.perf.fps.toFixed(1),
        p95FrameMs: +p95.toFixed(2),
        windows: this.perf.windows.map((v) => +v.toFixed(1)),
      },
      touch: this.detectTouch(),
      best: { rank: this.save.bestRank, timeSec: this.save.bestTimeSec },
    };
  }

  private runBench(seconds = 4): Promise<Record<string, unknown>> {
    return new Promise((resolve) => {
      const times: number[] = [];
      const start = performance.now();
      let last = start;
      const step = (t: number) => {
        times.push(t - last);
        last = t;
        if (t - start < seconds * 1000) {
          requestAnimationFrame(step);
          return;
        }
        const sorted = times.slice().sort((a, b) => a - b);
        const avg = times.reduce((a, b) => a + b, 0) / Math.max(1, times.length);
        const p95 = sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * 0.95))] ?? 0;
        resolve({
          seconds,
          frames: times.length,
          fpsAvg: +(1000 / Math.max(0.01, avg)).toFixed(1),
          avgFrameMs: +avg.toFixed(2),
          p95FrameMs: +p95.toFixed(2),
          maxFrameMs: +(sorted[sorted.length - 1] ?? 0).toFixed(2),
          quality: this.settings.quality,
          pixelRatio: +(this.postfx?.pixelRatio ?? 1).toFixed(2),
          renderScale: this.renderScale,
          points: this.world?.pointSample.count ?? 0,
          drawCalls: this.lastRender.calls,
          triangles: this.lastRender.triangles,
          phase: this.phase,
        });
      };
      requestAnimationFrame(step);
    });
  }

}
