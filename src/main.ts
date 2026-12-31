import './base.css';
import './style.css';
import { loadLocalFonts } from './fonts';
import * as THREE from 'three';

loadLocalFonts();
import type { CameraPreset, CameraPresetId, MapDataset, QualitySettings } from './world/types';
import { classifyBuilding } from './world/classify';
import { SequentialCityBuilder, type CityBuildResult } from './world/buildings';
import { createGround } from './world/ground';
import { createStreetscape, CURB_HEIGHT } from './world/streetscape';
import { createLandmarks } from './world/landmarks';
import { buildStreetLife } from './world/streetLife';
import { createDoors, type DoorAnchor, type DoorPick, type DoorSystem } from './world/doors';
import { createStorefronts, type StorefrontSystem } from './world/storefronts';
import { buildPeople, type PeopleSystem } from './world/people';
import { buildRoadNetwork } from './world/roads';
import { buildTraffic, type TrafficSystem } from './world/traffic';
import { createTextureLibrary } from './render/textures';
import { applyWeather, createSkyDome, getAtmosphereState, type AtmosphereState, type SkyDome } from './render/atmosphere';
import { createVolumetricSystem, type VolumetricEmitter, type VolumetricSystem } from './render/volumetric';
import { RenderPipeline } from './render/pipeline';
import { createRain, type RainSystem } from './render/rain';
import {
  createWeatherEngine,
  isWeatherKind,
  type WeatherEngine,
  type WeatherKind,
  type WeatherSnapshot,
} from './render/weather';
import { getInteriorSpec, getLandmarkSpec, type InteriorLandmark, type InteriorSpec } from './interiors/spec';
import { fitInteriorSpec, interiorInward } from './interiors/fit';
import { buildInterior, frontWindowLayout, type InteriorRuntime } from './interiors/generator';
import {
  STAIR_BOTTOM_X_OFFSET,
  STAIR_FRONT_Z_CLEAR,
  STAIR_TOP_X_INSET,
  WALKER_RADIUS,
  rampT,
  storeyConfig,
} from './interiors/layout';
import { buildInteriorShells, ROOM_RECESS, type InteriorShells, type ShellEntry } from './interiors/shells';
import { createUi, type UiController } from './ui';

/* -------------------------------------------------------------------------- */
/* Art direction: camera presets and featured addresses                       */
/* -------------------------------------------------------------------------- */

const PRESET_ORDER: CameraPresetId[] = ['seventh', 'times', 'empire', 'skyline'];

const PRESETS: Record<CameraPresetId, CameraPreset> = {
  seventh: {
    id: 'seventh',
    label: '7th Avenue',
    caption: 'Eye-level walk down the avenue toward Times Square',
    position: [204.4, 1.68, -431.3],
    target: [27, 6.4, -88],
    fov: 64,
  },
  times: {
    id: 'times',
    label: 'Times Square',
    caption: 'Billboards and yellow cabs inside the bowtie',
    position: [-6, 16, -40],
    target: [-30, 24, 122],
    fov: 64,
  },
  empire: {
    id: 'empire',
    label: 'Empire State',
    caption: 'Art Deco crown above 34th Street',
    position: [-150, 240, 650],
    target: [25, 250, 950],
    fov: 56,
  },
  skyline: {
    id: 'skyline',
    label: 'Skyline',
    caption: 'Midtown from the east over the rooftops',
    position: [1320, 390, 720],
    target: [-80, 150, 160],
    fov: 50,
  },
};

const PRESET_PHASE: Record<CameraPresetId, number> = {
  seventh: 0.2,
  times: 1.7,
  empire: 3.1,
  skyline: 4.6,
};

const PRESET_HERO: Record<CameraPresetId, string> = {
  seventh: '1024795', // lobby building beside the 7th Avenue start
  times: '1024684', // Times Square Theatre
  empire: '1015862', // Empire State Building
  skyline: '1036156', // Chrysler Building
};

const FEATURED_IDS = [
  '1024714', // Minskoff Theatre
  '1024684', // Times Square Theatre
  '1015862', // Empire State Building
  '1036156', // Chrysler Building
  '1035381', // Grand Central Terminal
  '1034194', // New York Public Library
  '1087268', // Bank of America Tower
  '1077284', // Rockefeller Plaza
];

const DEFAULT_QUALITY: QualitySettings = {
  reflections: true,
  bloom: true,
  volumetric: true,
  colorGrade: true,
  rain: true,
  shadows: true,
};

const ALL_FEATURES = {
  instancing: true,
  pbrTextures: true,
  planarReflection: true,
  emissiveBloom: true,
  volumetricLight: true,
  colorGrading: true,
  interiorsForEveryBuilding: true,
  realOpenableDoors: true,
  seamlessWalkIn: true,
  interiorShellsInWorld: true,
  upperFloorRooms: true,
  walkableStairs: true,
  realStorefronts: true,
  streetLifeProps: true,
  pedestrians: true,
  realTraffic: true,
  trafficSignals: true,
  oneWayStreets: true,
  crosswalks: true,
  parkedCars: true,
  buses: true,
  persistentResidents: true,
  realHomes: true,
  shoppingMalls: true,
  shoppingTrips: true,
  dayNightCycle: true,
  dynamicWeather: true,
  minimalUi: true,
} as const;

/** Real seconds for a full 24 h day at 1× speed: 12 minutes. */
const HOURS_PER_SECOND = 24 / (12 * 60);
const DAY_SPEEDS = [0, 0.5, 1, 4];
const EYE_HEIGHT = 1.68;
/** Interiors stream into the map as the walker gets this close to their door. */
const STREAM_RADIUS = 40;
const STREAM_MAX_NEAR = 3;
const STREAM_MAX_TOTAL = 6;
const MAX_DOOR_CUTS = 6;
const WALK_SPEED = 3.0;
const RUN_SPEED = 5.4;
const AUTO_WALK_SPEED = 3.3;
const WALK_BOUNDS = 1360;
/** Max height the walker can step up in one move (a stair stride; storeys are far taller). */
const CLIMB_STEP = 1.25;

function isPresetId(value: unknown): value is CameraPresetId {
  return typeof value === 'string' && (PRESET_ORDER as string[]).includes(value);
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, v));
}

function wrapHour(value: number): number {
  if (!Number.isFinite(value)) return 18.6;
  return ((value % 24) + 24) % 24;
}

function formatNumber(value: number): string {
  return Number(value).toLocaleString('en-US');
}

/* -------------------------------------------------------------------------- */
/* Runtime state types                                                        */
/* -------------------------------------------------------------------------- */

interface StreamedInterior {
  index: number;
  spec: InteriorSpec;
  runtime: InteriorRuntime;
  anchor: DoorAnchor;
  cos: number;
  sin: number;
  ox: number;
  oz: number;
  lights: THREE.Light[];
  /** Lights grouped per storey so only the occupied floor burns. */
  levelLights: THREE.Light[][];
  lightsOn: boolean;
}

interface AutoWalk {
  points: Array<{ x: number; z: number }>;
}

interface WalkSpot {
  ok: boolean;
  inside: number;
  /** World elevation of the floor under the walker. */
  y: number;
  /** Storey index inside the interior (0 = ground floor). */
  level: number;
}

interface OpenDoor {
  holdUntil: number;
}

interface NycApi {
  ready: boolean;
  errors: string[];
  getState: () => Record<string, unknown>;
  setPreset: (id: CameraPresetId) => boolean;
  setHour: (hour: number) => void;
  setQuality: (partial: Partial<QualitySettings>) => void;
  setAutoTour: (on: boolean) => void;
  setDaySpeed: (speed: number) => void;
  setWeather: (mode: WeatherKind | 'auto') => void;
  goToDoor: (idOrIndex: string | number) => boolean;
  enterBuilding: (idOrIndex?: string | number) => boolean;
  exitInterior: () => boolean;
  selectBuilding: (idOrIndex: string | number) => boolean;
}

const api: NycApi = {
  ready: false,
  errors: [],
  getState: () => ({}),
  setPreset: () => false,
  setHour: () => undefined,
  setQuality: () => undefined,
  setAutoTour: () => undefined,
  setDaySpeed: () => undefined,
  setWeather: () => undefined,
  goToDoor: () => false,
  enterBuilding: () => false,
  exitInterior: () => false,
  selectBuilding: () => false,
};
(window as unknown as { __nyc: NycApi }).__nyc = api;

window.addEventListener('error', (event) => {
  api.errors.push(String(event.error?.stack || event.message || 'Unknown window error'));
});
window.addEventListener('unhandledrejection', (event) => {
  api.errors.push(String((event.reason as Error)?.stack || event.reason || 'Unhandled rejection'));
});

/* -------------------------------------------------------------------------- */
/* Boot                                                                       */
/* -------------------------------------------------------------------------- */

async function boot(): Promise<void> {
  const params = new URLSearchParams(window.location.search);
  const still = params.get('still') === '1';
  const hideUi = params.get('ui') === '0';
  const shotParam = params.get('shot');
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = reducedMotionQuery.matches;

  const canvas = document.getElementById('scene') as HTMLCanvasElement | null;
  const uiRoot = document.getElementById('ui') as HTMLElement | null;
  const srStatus = document.getElementById('sr-status') as HTMLElement | null;
  if (!canvas || !uiRoot) throw new Error('The scene canvas or UI root is missing.');

  let currentPreset: CameraPresetId = isPresetId(shotParam) ? shotParam : 'seventh';
  let hour = wrapHour(Number(params.get('hour') ?? '18.6'));
  const speedRaw = params.get('speed');
  const speedParam = speedRaw === null || speedRaw === '' ? NaN : Number(speedRaw);
  let daySpeed = still ? 0 : DAY_SPEEDS.includes(speedParam) ? speedParam : 1;
  let autoTour = false;
  let quality: QualitySettings = { ...DEFAULT_QUALITY };
  let selectedIndex = 0;
  let cityResult: CityBuildResult | null = null;
  let cityComplete = false;
  let uiReady = false;
  let tourClock = 0;

  const isSmallViewport = window.innerWidth <= 760 || /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);

  /* ------------------------------- Weather -------------------------------- */

  const weatherParam = params.get('weather');
  const seedParam = Number(params.get('seed'));
  const seed = Number.isFinite(seedParam) && seedParam > 0 ? Math.floor(seedParam) : (Math.random() * 0x7fffffff) >>> 0;
  let weatherMode: WeatherKind | 'auto' = isWeatherKind(weatherParam) ? weatherParam : 'auto';
  const weatherEngine: WeatherEngine = createWeatherEngine({
    seed,
    initial: isWeatherKind(weatherParam) ? weatherParam : undefined,
    auto: weatherMode === 'auto',
    immediate: true,
  });
  if (weatherMode !== 'auto') weatherEngine.pin(weatherMode);
  let weatherSnap: WeatherSnapshot = weatherEngine.snapshot();

  /* ------------------------------- UI first ------------------------------- */

  let ui!: UiController;
  ui = createUi(uiRoot, {
    onHourChange: (next) => setHour(next),
    onPresetChange: (id) => setPreset(id, true),
    onQualityChange: (key, value) => setQuality({ [key]: value } as Partial<QualitySettings>),
    onAutoTourChange: (value) => setAutoTour(value),
    onReset: () => resetView(),
    onDaySpeedChange: (speed) => setDaySpeed(speed),
    onWeatherChange: (mode) => setWeatherMode(mode),
  });
  if (hideUi) {
    uiRoot.style.display = 'none';
    uiRoot.setAttribute('aria-hidden', 'true');
  }
  ui.setHour(hour);
  ui.setPreset(currentPreset);
  ui.setQuality(quality);
  ui.setDaySpeed(daySpeed);
  ui.setWeather(weatherMode, weatherSnap);
  ui.setLoading(3, 'Reading NYC Open Data footprints…');

  /* ------------------------------ Data source ----------------------------- */

  const response = await fetch(`${import.meta.env.BASE_URL}data/midtown.json`, { cache: 'force-cache' });
  if (!response.ok) throw new Error(`Map data request failed with HTTP ${response.status}.`);
  const dataset = (await response.json()) as MapDataset;
  const buildings = dataset.buildings;
  const total = buildings.length;
  if (total === 0) throw new Error('The map data has no buildings.');
  const indexById = new Map<string, number>();
  for (let i = 0; i < total; i++) indexById.set(buildings[i].id, i);

  /* ------------------------------- Renderer ------------------------------- */

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
    alpha: false,
    stencil: false,
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setClearColor(0x060810, 1);

  // Software rasterizers (SwiftShader, llvmpipe) get a lighter render scale so
  // the scene stays interactive in VMs and remote browsers. Real GPUs keep
  // full resolution and MSAA.
  const glContext = renderer.getContext();
  const gpuInfo = glContext.getExtension('WEBGL_debug_renderer_info');
  const gpuName = gpuInfo ? String(glContext.getParameter(gpuInfo.UNMASKED_RENDERER_WEBGL)) : '';
  const softwareGpu = /swiftshader|llvmpipe|softpipe|software/i.test(gpuName);
  const qualityLabel = isSmallViewport ? 'Mobile' : softwareGpu ? 'Lite' : 'High';
  const initialDpr = softwareGpu ? 0.4 : Math.min(window.devicePixelRatio || 1, isSmallViewport ? 1.25 : 1.5);
  renderer.setPixelRatio(initialDpr);
  renderer.setSize(window.innerWidth, window.innerHeight, false);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x3b4468, 0.00023);
  scene.environmentIntensity = 0.8;

  const camera = new THREE.PerspectiveCamera(64, window.innerWidth / window.innerHeight, 0.2, 5600);
  const worldGroup = new THREE.Group();
  worldGroup.name = 'MidtownWorld';
  scene.add(worldGroup);

  /* --------------------------- Environment probe -------------------------- */

  const envCanvas = document.createElement('canvas');
  envCanvas.width = 512;
  envCanvas.height = 256;
  const envCtx = envCanvas.getContext('2d');
  let pmremTarget: THREE.WebGLRenderTarget | null = null;
  if (envCtx) {
    const g = envCtx.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, '#3a5b90');
    g.addColorStop(0.36, '#8ea3c2');
    g.addColorStop(0.5, '#d7bd9d');
    g.addColorStop(0.57, '#e8c99d');
    g.addColorStop(0.66, '#6a6068');
    g.addColorStop(1, '#2a2830');
    envCtx.fillStyle = g;
    envCtx.fillRect(0, 0, 512, 256);
    const sunGrad = envCtx.createRadialGradient(100, 86, 4, 100, 86, 120);
    sunGrad.addColorStop(0, 'rgba(255,245,222,0.95)');
    sunGrad.addColorStop(0.25, 'rgba(255,214,160,0.55)');
    sunGrad.addColorStop(1, 'rgba(255,190,140,0)');
    envCtx.fillStyle = sunGrad;
    envCtx.fillRect(0, 10, 320, 190);
    const envTex = new THREE.CanvasTexture(envCanvas);
    envTex.mapping = THREE.EquirectangularReflectionMapping;
    envTex.colorSpace = THREE.SRGBColorSpace;
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    pmremTarget = pmrem.fromEquirectangular(envTex);
    scene.environment = pmremTarget.texture;
    envTex.dispose();
    pmrem.dispose();
  }

  /* ------------------------------ PBR textures ---------------------------- */

  ui.setLoading(7, 'Mixing PBR textures · brick, limestone, glass, wet asphalt…');
  await new Promise<void>((resolve) => window.setTimeout(resolve, 0));
  const textures = createTextureLibrary();

  /* ------------------------------ Atmosphere ------------------------------ */

  const sky: SkyDome = createSkyDome();
  sky.mesh.renderOrder = -100;
  worldGroup.add(sky.mesh);

  const hemi = new THREE.HemisphereLight(0x9fb6e6, 0x5c5048, 0.9);
  worldGroup.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff0dc, 3.4);
  sun.castShadow = true;
  const shadowSize = isSmallViewport ? 1024 : 2048;
  sun.shadow.mapSize.set(shadowSize, shadowSize);
  sun.shadow.camera.left = -900;
  sun.shadow.camera.right = 900;
  sun.shadow.camera.top = 900;
  sun.shadow.camera.bottom = -900;
  sun.shadow.camera.near = 20;
  sun.shadow.camera.far = 3800;
  sun.shadow.bias = -0.00035;
  sun.shadow.normalBias = 2.4;
  worldGroup.add(sun);
  worldGroup.add(sun.target);
  const fillLight = new THREE.DirectionalLight(0x8fb0ff, 0.3);
  fillLight.position.set(700, 850, -450);
  worldGroup.add(fillLight);

  /* -------------------------------- Ground -------------------------------- */

  // Real road network first: the raised sidewalks, curbs, gutters and lane
  // paint are built from the same corridors the traffic and residents use.
  const roads = buildRoadNetwork(dataset.streets);

  ui.setLoading(12, 'Paving 1,726 street segments, sidewalks and curbs…');
  const ground = createGround(dataset, textures);
  worldGroup.add(ground.mesh);

  /* --------------------------- Instanced street life ----------------------- */

  ui.setLoading(14, 'Placing street lamps, trees, benches and sidewalk clutter…');
  await new Promise<void>((resolve) => window.setTimeout(resolve, 0));
  const streetLife = buildStreetLife(
    { buildings, streets: dataset.streets, parks: dataset.parks, roads },
    { carCount: 0, lampSpacing: 38, treeCount: 520, seed: 20261227 },
  );
  worldGroup.add(streetLife.group);

  const streetscape = createStreetscape(roads, buildings, textures, { lamps: streetLife.lampEmitters });
  worldGroup.add(streetscape.group);
  ground.setStreetGlow(streetscape.glowTexture);

  /* --------------------- Real streets, lanes and traffic ------------------- */

  // Real road network: long corridors, one-way rules from the real avenues,
  // westbound cross streets and lane offsets (curb lane excluded: parked cars
  // and buses). The signalized grid (built above) now gets the moving traffic
  // that obeys it; vehicles ride the carriageway plane, one curb below the
  // sidewalk tops.
  const traffic: TrafficSystem = buildTraffic(roads, {
    carCount: isSmallViewport ? 700 : 2000,
    busCount: isSmallViewport ? 20 : 48,
    parkedCount: isSmallViewport ? 800 : 1900,
    seed: 20261228,
  });
  traffic.group.position.y = -CURB_HEIGHT;
  worldGroup.add(traffic.group);

  /* --------------------------- Real doors (instanced) ---------------------- */

  ui.setLoading(17, 'Hanging 6,225 street doors, stone portals, lanterns and street numbers…');
  await new Promise<void>((resolve) => window.setTimeout(resolve, 0));
  const doors: DoorSystem = createDoors(buildings, dataset.streets, dataset.streets);
  worldGroup.add(doors.group);
  doors.group.updateMatrixWorld(true);

  /* --------------------- Storefronts and shop windows ---------------------- */

  ui.setLoading(18, 'Fitting shopfronts, awnings, sign bands and display windows…');
  await new Promise<void>((resolve) => window.setTimeout(resolve, 0));
  const storefronts: StorefrontSystem = createStorefronts(buildings, doors.anchors, {
    // Real shop bays near the viewer cut openings in the facade so their 3D
    // interiors (halls, theatre foyers, cinemas) show through instead of flat posters.
    onShopCuts: (cuts) => cityBuilder.setShopCuts(cuts),
    // A loaded walk-in room takes over the shop bays of its own building only
    // while the walker stands at that door or is inside; every other building
    // keeps its deep streamed hall behind the shop windows.
    roomFor: (index) => {
      if (index !== engagedRoom) return null;
      const si = streamed.get(index);
      // +0.5 lets the bays beside the door (cut to the full frontage) be owned by
      // the room; the room's outer shell wall sits right behind their outer edges.
      return si ? { halfWidth: si.spec.width / 2 + 0.5 } : null;
    },
    roomEpoch: () => roomEpoch,
  });
  worldGroup.add(storefronts.group);

  /* -------------------- Persistent residents of Midtown -------------------- */

  ui.setLoading(20, 'Moving residents into their homes, jobs and shops…');
  await new Promise<void>((resolve) => window.setTimeout(resolve, 0));
  const people: PeopleSystem = buildPeople(
    { buildings, anchors: doors.anchors, roads, parks: dataset.parks },
    {
      count: isSmallViewport ? 2200 : 11500,
      seed: 20261228,
      focusX: PRESETS.seventh.position[0],
      focusZ: PRESETS.seventh.position[2],
      startHour: hour,
    },
  );
  worldGroup.add(people.group);

  const customEmitters: VolumetricEmitter[] = [
    { x: -72, y: 15, z: 64, color: '#ff5a6a', height: 15, radius: 7, intensity: 0.95 },
    { x: -8, y: 14, z: 20, color: '#63dcff', height: 14, radius: 6, intensity: 0.9 },
    { x: -58, y: 20, z: 150, color: '#ffb75d', height: 20, radius: 9, intensity: 1.05 },
    { x: 16, y: 12, z: 100, color: '#ff4f8b', height: 12, radius: 6, intensity: 0.85 },
    { x: -40, y: 16, z: -40, color: '#ffc76a', height: 16, radius: 6, intensity: 0.8 },
  ];
  const lampEmitters: VolumetricEmitter[] = streetLife.lampEmitters.map((e) => ({
    x: e.x,
    y: e.y,
    z: e.z,
    color: e.color,
    height: Math.min(e.y * 0.9, 15),
    radius: 2.1,
    intensity: 0.52,
  }));
  const volumetric: VolumetricSystem = createVolumetricSystem([...lampEmitters, ...customEmitters], {
    rayStrength: 0.95,
  });
  worldGroup.add(volumetric.group);

  /* -------------------------------- Pipeline ------------------------------- */

  const pipeline = new RenderPipeline(renderer, scene, camera, ground, volumetric);
  pipeline.setQuality(quality);

  /* ------------------------------ Landmarks ------------------------------- */

  ui.setLoading(17, 'Lighting the Times Square screens and Art Deco crowns…');
  const landmarks = createLandmarks(dataset, textures);
  worldGroup.add(landmarks.group);

  /* --------------------------------- Rain ---------------------------------- */

  const rain: RainSystem = createRain(isSmallViewport ? 750 : 1150);
  worldGroup.add(rain.mesh);
  rain.setEnabled(false);

  /* --------------------- Sequential city construction --------------------- */

  const cityBuilder = new SequentialCityBuilder(buildings, textures);
  const reflectionsUniform = ground.material.uniforms;

  /* ------------------------ Footprint collision grid ----------------------- */

  const COLL_CELL = 48;
  const collisionGrid = new Map<string, number[]>();
  const bBox = new Float32Array(total * 4);
  for (let i = 0; i < total; i++) {
    const pts = buildings[i].pts;
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;
    for (let k = 0; k + 1 < pts.length; k += 2) {
      const px = pts[k];
      const pz = pts[k + 1];
      if (px < minX) minX = px;
      if (px > maxX) maxX = px;
      if (pz < minZ) minZ = pz;
      if (pz > maxZ) maxZ = pz;
    }
    bBox[i * 4] = minX;
    bBox[i * 4 + 1] = maxX;
    bBox[i * 4 + 2] = minZ;
    bBox[i * 4 + 3] = maxZ;
    const ix0 = Math.floor(minX / COLL_CELL);
    const ix1 = Math.floor(maxX / COLL_CELL);
    const iz0 = Math.floor(minZ / COLL_CELL);
    const iz1 = Math.floor(maxZ / COLL_CELL);
    for (let ix = ix0; ix <= ix1; ix++) {
      for (let iz = iz0; iz <= iz1; iz++) {
        const key = `${ix}|${iz}`;
        const list = collisionGrid.get(key);
        if (list) list.push(i);
        else collisionGrid.set(key, [i]);
      }
    }
  }

  function pointInPolygon(pts: number[], x: number, z: number): boolean {
    let inside = false;
    const n = pts.length / 2;
    for (let i = 0, j = n - 1; i < n; j = i++) {
      const xi = pts[i * 2];
      const zi = pts[i * 2 + 1];
      const xj = pts[j * 2];
      const zj = pts[j * 2 + 1];
      if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
    }
    return inside;
  }

  function buildingAtPoint(x: number, z: number): number {
    const list = collisionGrid.get(`${Math.floor(x / COLL_CELL)}|${Math.floor(z / COLL_CELL)}`);
    if (!list) return -1;
    for (const idx of list) {
      const b = buildings[idx];
      if (x < bBox[idx * 4] || x > bBox[idx * 4 + 1] || z < bBox[idx * 4 + 2] || z > bBox[idx * 4 + 3]) continue;
      if (pointInPolygon(b.pts, x, z)) return idx;
    }
    return -1;
  }

  /* ------------------------------ Camera state ----------------------------- */

  const tmpOffset = new THREE.Vector3();
  const tmpQuat = new THREE.Quaternion();
  const tmpEuler = new THREE.Euler(0, 0, 0, 'YXZ');
  const rayDirection = new THREE.Vector3();
  const upVec = new THREE.Vector3(0, 1, 0);
  const lookMat = new THREE.Matrix4();

  let manualYaw = 0;
  let manualPitch = 0;
  let manualZoom = 1;

  function lookAngles(from: THREE.Vector3, to: THREE.Vector3): { yaw: number; pitch: number } {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const dz = to.z - from.z;
    const flat = Math.hypot(dx, dz) || 1;
    return { yaw: Math.atan2(-dx, -dz), pitch: Math.atan2(dy, flat) };
  }

  const currentPos = new THREE.Vector3(...PRESETS[currentPreset].position);
  const currentTarget = new THREE.Vector3(...PRESETS[currentPreset].target);
  let currentFov = PRESETS[currentPreset].fov;

  /* ---------------------- Single continuous walker state ------------------- */

  const walkStart = new THREE.Vector3(PRESETS.seventh.position[0], EYE_HEIGHT, PRESETS.seventh.position[2]);
  const walkStartLook = lookAngles(walkStart, new THREE.Vector3(...PRESETS.seventh.target));
  let walkMode = currentPreset === 'seventh';
  const walkPos = walkStart.clone();
  let walkYaw = walkStartLook.yaw;
  let walkPitch = walkStartLook.pitch;
  let walkFov = PRESETS.seventh.fov;
  /** World elevation of the floor under the walker's feet (stairs raise it). */
  let walkFeetY = 0;
  let bobPhase = 0;
  let bobAmp = 0;
  let autoWalk: AutoWalk | null = null;
  let keys = new Set<string>();

  /** Interiors that are physically present in the world right now. */
  const streamed = new Map<number, StreamedInterior>();
  /** Permanent hollow room lining inside every footprint (two merged meshes). */
  let interiorShells: InteriorShells | null = null;
  let interiorShellStats = { storeys: 0, upperBuildings: 0, maxStoreys: 1 };
  let currentInsideIndex = -1;
  /** Bumped whenever a walk-in room loads or evicts, so shop fronts rebuild their bays. */
  let roomEpoch = 0;
  /** Verification switch: when off, walk-in rooms stay evicted so streamed halls can be inspected. */
  let roomStreaming = true;
  /** Radius around a street door where its walk-in room replaces the shop hall. */
  const ROOM_ENGAGE = 8.5;
  /** Building whose walk-in room currently owns the shop bays (-1 for none). */
  let engagedRoom = -1;
  /** Storey the walker stands on inside the active interior. */
  let currentStorey = 0;
  let insideBlend = 0;
  let hoverDoorIndex: number | null = null;
  let hoverSource: 'pointer' | 'walk' | null = null;
  const openedDoors = new Map<number, OpenDoor>();
  let cutCount = 0;
  let windowCutCount = 0;

  function syncOrbitFromCamera(): void {
    currentPos.copy(camera.position);
    camera.getWorldDirection(rayDirection);
    currentTarget.copy(camera.position).addScaledVector(rayDirection, 120);
    currentFov = camera.fov;
  }

  function applyWalkCamera(): void {
    const bob = still || reducedMotion ? 0 : Math.sin(bobPhase) * 0.022 * bobAmp;
    camera.position.set(walkPos.x, walkFeetY + EYE_HEIGHT + bob, walkPos.z);
    tmpEuler.set(walkPitch, walkYaw, 0, 'YXZ');
    camera.quaternion.setFromEuler(tmpEuler);
    camera.fov = walkFov;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
  }

  function applyOrbitCamera(): void {
    camera.position.copy(currentPos);
    camera.fov = currentFov;
    camera.lookAt(currentTarget);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
  }

  if (currentPreset === 'seventh') {
    applyWalkCamera();
  } else {
    applyOrbitCamera();
  }

  function desiredCamera(id: CameraPresetId, elapsed: number): { position: THREE.Vector3; target: THREE.Vector3; fov: number } {
    const def = PRESETS[id];
    const target = new THREE.Vector3(def.target[0], def.target[1], def.target[2]);
    const basePos = new THREE.Vector3(def.position[0], def.position[1], def.position[2]);
    if (!still && !reducedMotion) {
      const ph = PRESET_PHASE[id];
      target.x += Math.sin(elapsed * 0.11 + ph) * 2.2;
      target.z += Math.cos(elapsed * 0.085 + ph) * 1.7;
      target.y += Math.sin(elapsed * 0.07 + ph * 1.3) * 0.5;
    }
    tmpOffset.copy(basePos).sub(target).multiplyScalar(manualZoom);
    tmpEuler.set(clamp(manualPitch, -0.55, 0.72), manualYaw, 0, 'YXZ');
    tmpQuat.setFromEuler(tmpEuler);
    tmpOffset.applyQuaternion(tmpQuat);
    const position = target.clone().add(tmpOffset);
    position.y = Math.max(position.y, 2.2);
    return { position, target, fov: def.fov };
  }

  function snapCameraToPreset(): void {
    if (currentPreset === 'seventh') {
      walkPos.copy(walkStart);
      const look = lookAngles(walkPos, new THREE.Vector3(...PRESETS.seventh.target));
      walkYaw = look.yaw;
      walkPitch = look.pitch;
      walkFov = PRESETS.seventh.fov;
      walkFeetY = 0;
      currentStorey = 0;
      bobAmp = 0;
      autoWalk = null;
      currentPos.copy(walkPos);
      currentTarget.set(...PRESETS.seventh.target);
      currentFov = PRESETS.seventh.fov;
      applyWalkCamera();
      return;
    }
    const desired = desiredCamera(currentPreset, simElapsed);
    currentPos.copy(desired.position);
    currentTarget.copy(desired.target);
    currentFov = desired.fov;
    applyOrbitCamera();
  }

  /* ------------------------ World-space interior helpers ------------------- */

  function interiorUiInfo(si: StreamedInterior, storey: number): Record<string, unknown> {
    const spec = si.spec;
    const floor = si.runtime.floors[Math.min(storey, si.runtime.floors.length - 1)];
    return {
      id: spec.id,
      title: spec.title,
      subtitle: spec.subtitle,
      buildingId: spec.buildingId,
      kind: spec.kind,
      purpose: spec.purpose,
      floorLabel: floor?.label ?? spec.floorLabel,
      storey: storey + 1,
      storeys: si.runtime.floors.length,
      floorY: Number((si.runtime.group.position.y + (floor?.y ?? 0)).toFixed(3)),
    };
  }

  function localOf(si: StreamedInterior, x: number, z: number): { lx: number; lz: number } {
    const dx = x - si.ox;
    const dz = z - si.oz;
    return { lx: dx * si.cos - dz * si.sin, lz: dx * si.sin + dz * si.cos };
  }

  function localToWorld(si: StreamedInterior, lx: number, lz: number): { x: number; z: number } {
    return { x: si.ox + lx * si.cos + lz * si.sin, z: si.oz - lx * si.sin + lz * si.cos };
  }

  /** Walkable half-width through the doorway (inside the jamb and the swinging leaf). */
  function doorPassHalfWidth(si: StreamedInterior): number {
    return clamp(0.64 * si.anchor.scale - 0.07, 0.3, 0.56);
  }

  const fittedSpecCache = new Map<number, InteriorSpec>();
  // Street-front theme per building: the same theme as the streamed hall behind its
  // shop windows, so the walk-in room shows the same place as the window does.
  const hallThemeByIndex = new Map<number, number>();
  for (const hb of storefronts.hallBoxes) hallThemeByIndex.set(hb.index, hb.theme);

  /**
   * Fit the generated room inside the real footprint, glued behind the street
   * door. Large footprints fill the house; small houses get a compact room.
   */
  function fitSpecForBuilding(index: number, anchor: DoorAnchor): InteriorSpec {
    const cached = fittedSpecCache.get(index);
    if (cached) return cached;
    const building = buildings[index];
    const base = getInteriorSpec(building, index, hallThemeByIndex.get(index));
    const fitted = fitInteriorSpec(base, building, anchor, interiorInward(building, anchor));
    // Shop bays of this building: the walk-in room opens its street wall at
    // these positions, and the facade is cut at them while the room is loaded.
    fitted.bays = storefronts.shellBays[index] ?? [];
    fittedSpecCache.set(index, fitted);
    return fitted;
  }

  function setInteriorLights(si: StreamedInterior, on: boolean): void {
    if (si.lightsOn === on) return;
    si.lightsOn = on;
    for (const light of si.lights) light.visible = on;
  }

  /**
   * Build the interior and place it inside the real footprint, flush with the
   * street wall so its doorway lines up with the swinging street door. From
   * then on the room is ordinary map geometry: you walk straight into it.
   */
  function ensureInterior(index: number): StreamedInterior | null {
    const existing = streamed.get(index);
    if (existing) return existing;
    const anchor = doors.getAnchor(index);
    if (!anchor) return null;
    const spec = fitSpecForBuilding(index, anchor);
    let runtime: InteriorRuntime;
    try {
      runtime = buildInterior(spec, textures);
    } catch (error) {
      api.errors.push(`Interior generation failed: ${String((error as Error)?.stack || error)}`);
      return null;
    }
    const yaw = anchor.yaw;
    const c = Math.cos(yaw);
    const s = Math.sin(yaw);
    // Interior wall spans frontZ .. frontZ + wallThickness. Its outer face sits
    // ROOM_RECESS metres INSIDE the facade: the room is entirely within the
    // footprint, behind the building wall, never a box stuck on the street.
    const dx = runtime.entranceX;
    const dz = runtime.frontZ + runtime.wallThickness;
    const wx = dx * c + dz * s;
    const wz = -dx * s + dz * c;
    runtime.group.rotation.y = yaw;
    runtime.group.position.set(anchor.x - wx - anchor.nx * ROOM_RECESS, 0.02, anchor.z - wz - anchor.nz * ROOM_RECESS);
    runtime.group.updateMatrixWorld(true);
    const lights: THREE.Light[] = [];
    runtime.group.traverse((obj) => {
      if ((obj as THREE.Light).isLight) {
        const light = obj as THREE.Light;
        light.visible = false;
        lights.push(light);
      }
    });
    worldGroup.add(runtime.group);
    const levelLights: THREE.Light[][] = [];
    if (runtime.levelLights && runtime.levelLights.length === runtime.floors.length) {
      for (const groupLights of runtime.levelLights) levelLights.push(groupLights);
    } else {
      levelLights.push(lights);
    }
    const si: StreamedInterior = {
      index,
      spec,
      runtime,
      anchor,
      cos: c,
      sin: s,
      ox: runtime.group.position.x,
      oz: runtime.group.position.z,
      lights,
      levelLights,
      lightsOn: false,
    };
    streamed.set(index, si);
    roomEpoch += 1;
    return si;
  }

  function evictInterior(index: number): void {
    if (index === currentInsideIndex) return;
    const si = streamed.get(index);
    if (!si) return;
    worldGroup.remove(si.runtime.group);
    si.runtime.dispose();
    streamed.delete(index);
    roomEpoch += 1;
    openedDoors.delete(index);
    if (hoverDoorIndex === index) clearHover();
    doors.setOpen(index, false);
  }

  function evictAllInteriors(): void {
    for (const index of [...streamed.keys()]) {
      if (index !== currentInsideIndex) evictInterior(index);
    }
  }

  /**
   * The walk-in room of the building whose door the walker stands at (or is
   * inside) owns that building's shop bays; all other buildings keep their
   * streamed halls, so the theatre foyer and cinema lobby never give way to a
   * generic room unless the walker is right at the door.
   */
  function updateRoomEngagement(): void {
    let want = -1;
    if (walkMode) {
      if (currentInsideIndex >= 0) want = currentInsideIndex;
      else {
        let best = ROOM_ENGAGE * ROOM_ENGAGE;
        for (const si of streamed.values()) {
          const dx = si.anchor.x - walkPos.x;
          const dz = si.anchor.z - walkPos.z;
          const d2 = dx * dx + dz * dz;
          if (d2 <= best) {
            best = d2;
            want = si.index;
          }
        }
      }
    }
    if (want !== engagedRoom) {
      engagedRoom = want;
      roomEpoch += 1;
    }
  }

  /**
   * Decide where the walker may stand. Interiors are real rooms in world
   * space, so collision is sampled in world space too: room floors and the
   * doorway passage are allowed, everything else follows the real footprints.
   */
  function sampleSpot(x: number, z: number, ignoreFurniture = false, feetY = walkFeetY): WalkSpot {
    if (Math.abs(x) > WALK_BOUNDS || Math.abs(z) > WALK_BOUNDS) return { ok: false, inside: -1, y: 0, level: 0 };
    const order: StreamedInterior[] = [];
    if (currentInsideIndex >= 0) {
      const cur = streamed.get(currentInsideIndex);
      if (cur) order.push(cur);
    }
    for (const si of streamed.values()) {
      if (si.index !== currentInsideIndex) order.push(si);
    }
    for (const si of order) {
      const rt = si.runtime;
      const { lx, lz } = localOf(si, x, z);
      const hw = doorPassHalfWidth(si);
      const ex = rt.entranceX;
      const innerLimitZ = rt.frontZ - 0.34;
      const outerZ = rt.frontZ + rt.wallThickness + 0.5;
      const inPlan = lx >= rt.bounds.minX && lx <= rt.bounds.maxX && lz >= rt.bounds.minZ && lz <= innerLimitZ;
      const inDoorway = Math.abs(lx - ex) <= hw && lz > innerLimitZ && lz < outerZ;
      const inWallBand = lx >= rt.bounds.minX && lx <= rt.bounds.maxX && lz > innerLimitZ && lz <= outerZ;

      if (inPlan) {
        const baseY = rt.group.position.y;
        // Highest floor or stair surface the walker can reach in one step.
        let best: { y: number; level: number } | null = null;
        for (let k = 0; k < rt.floors.length; k++) {
          if (k > 0) {
            const sh = rt.stairs[k - 1];
            if (sh && lx > sh.xTop && lx < sh.xBottom && lz > sh.zBack && lz < sh.zFront) continue;
          }
          const y = baseY + rt.floors[k].y;
          if (y > feetY + CLIMB_STEP || y < feetY - CLIMB_STEP) continue;
          if (!best || y > best.y) best = { y, level: k };
        }
        for (let k = 0; k < rt.stairs.length; k++) {
          const sh = rt.stairs[k];
          if (lx >= sh.xTop && lx <= sh.xBottom && lz >= sh.zBack - 0.02 && lz <= sh.zFront + 0.02) {
            const t = rampT(sh, lx);
            const y = baseY + sh.yLow + (sh.yHigh - sh.yLow) * t;
            if (y > feetY + CLIMB_STEP || y < feetY - CLIMB_STEP) continue;
            if (!best || y > best.y + 0.03) best = { y, level: t >= 0.5 ? k + 1 : k };
          }
        }
        if (!best) return { ok: false, inside: si.index, y: walkFeetY, level: currentStorey };
        // Only the storey the walker is next to bounds furniture and railings.
        for (const lvl of rt.floors) {
          if (Math.abs(baseY + lvl.y - feetY) > 1.4) continue;
          for (const b of lvl.blockers) {
            if (Math.abs(lx - b.x) < b.hw + WALKER_RADIUS && Math.abs(lz - b.z) < b.hd + WALKER_RADIUS) {
              return { ok: false, inside: si.index, y: best.y, level: best.level };
            }
          }
          if (!ignoreFurniture) {
            for (const c of lvl.colliders) {
              if (Math.abs(lx - c.x) < c.hw + WALKER_RADIUS && Math.abs(lz - c.z) < c.hd + WALKER_RADIUS) {
                return { ok: false, inside: si.index, y: best.y, level: best.level };
              }
            }
          }
        }
        return { ok: true, inside: si.index, y: best.y, level: best.level };
      }
      if (inDoorway) {
        if (feetY > 1.2) return { ok: false, inside: si.index, y: feetY, level: currentStorey };
        if (doors.openProgress(si.index) > 0.42 || currentInsideIndex === si.index) {
          return { ok: true, inside: -1, y: 0, level: 0 };
        }
        return { ok: false, inside: si.index, y: 0, level: 0 };
      }
      // Solid street wall on both sides of the doorway (never walk through it).
      if (inWallBand) return { ok: false, inside: si.index, y: feetY, level: currentStorey };
    }
    if (buildingAtPoint(x, z) < 0) return { ok: true, inside: -1, y: 0, level: 0 };
    return { ok: false, inside: -1, y: 0, level: 0 };
  }

  function tryMove(dx: number, dz: number, ignoreFurniture = false): { moved: boolean; inside: number; y: number; level: number } {
    const nx = walkPos.x + dx;
    const nz = walkPos.z + dz;
    const full = sampleSpot(nx, nz, ignoreFurniture);
    if (full.ok) {
      walkPos.x = nx;
      walkPos.z = nz;
      walkFeetY = full.y;
      return { moved: true, inside: full.inside, y: full.y, level: full.level };
    }
    const sx = sampleSpot(nx, walkPos.z, ignoreFurniture);
    const sz = sampleSpot(walkPos.x, nz, ignoreFurniture);
    if (sx.ok && (!sz.ok || Math.abs(dx) >= Math.abs(dz))) {
      walkPos.x = nx;
      walkFeetY = sx.y;
      return { moved: true, inside: sx.inside, y: sx.y, level: sx.level };
    }
    if (sz.ok) {
      walkPos.z = nz;
      walkFeetY = sz.y;
      return { moved: true, inside: sz.inside, y: sz.y, level: sz.level };
    }
    return { moved: false, inside: -1, y: walkFeetY, level: currentStorey };
  }

  /* ------------------------------ Door helpers ----------------------------- */

  function clearHover(): void {
    hoverDoorIndex = null;
    hoverSource = null;
    doors.setHighlight(null);
    canvas!.style.cursor = '';
  }

  function openDoorAt(index: number, holdSeconds: number): boolean {
    const anchor = doors.getAnchor(index);
    if (!anchor) return false;
    if (!streamed.has(index)) ensureInterior(index);
    doors.setOpen(index, true);
    const prev = openedDoors.get(index);
    const holdUntil = Math.max(prev?.holdUntil ?? 0, simElapsed + holdSeconds);
    openedDoors.set(index, { holdUntil });
    return true;
  }

  function nearestDoor(maxDist: number, minFacing: number): DoorPick | null {
    const fx = -Math.sin(walkYaw);
    const fz = -Math.cos(walkYaw);
    let best: DoorPick | null = null;
    let bestScore = Infinity;
    for (let i = 0; i < doors.anchors.length; i++) {
      const a = doors.anchors[i];
      const dx = a.x - walkPos.x;
      const dz = a.z - walkPos.z;
      const d = Math.hypot(dx, dz);
      if (d > maxDist) continue;
      const facing = d > 0.05 ? (dx * fx + dz * fz) / d : 1;
      if (facing < minFacing) continue;
      const score = d - facing * 0.8;
      if (score < bestScore) {
        bestScore = score;
        best = { index: i, anchor: a };
      }
    }
    return best;
  }

  /* --------------------------- Streaming interiors ------------------------- */

  function streamUpdate(elapsed: number, allowBuild = true): void {
    if (!walkMode || !roomStreaming) {
      evictAllInteriors();
      return;
    }
    // Pick what should exist right now: the room we are in, rooms with open
    // doors next to us, then the closest door within room reach. Rooms stay
    // local so every other shop front keeps its deep streamed hall.
    const keep = new Set<number>();
    if (currentInsideIndex >= 0) keep.add(currentInsideIndex);
    if (hoverDoorIndex !== null) {
      const ha = doors.anchors[hoverDoorIndex];
      if (ha && Math.hypot(ha.x - walkPos.x, ha.z - walkPos.z) <= ROOM_ENGAGE + 2) keep.add(hoverDoorIndex);
    }
    for (const idx of openedDoors.keys()) {
      const a = doors.anchors[idx];
      if (!a) continue;
      const d = Math.hypot(a.x - walkPos.x, a.z - walkPos.z);
      if (d <= ROOM_ENGAGE + 4 || idx === currentInsideIndex) keep.add(idx);
    }
    const near: Array<{ index: number; d: number }> = [];
    for (let i = 0; i < doors.anchors.length; i++) {
      const a = doors.anchors[i];
      const d = Math.hypot(a.x - walkPos.x, a.z - walkPos.z);
      if (d <= ROOM_ENGAGE) near.push({ index: i, d });
    }
    near.sort((p, q) => p.d - q.d);
    for (const item of near) {
      if (keep.size >= STREAM_MAX_NEAR + 1) break;
      keep.add(item.index);
    }
    // Hard cap so a cluster of open doors cannot flood the renderer.
    if (keep.size > STREAM_MAX_TOTAL) {
      const trimmed = [...keep].slice(0, STREAM_MAX_TOTAL);
      keep.clear();
      for (const idx of trimmed) keep.add(idx);
      if (currentInsideIndex >= 0) keep.add(currentInsideIndex);
    }
    // Evict rooms that drifted away.
    for (const idx of [...streamed.keys()]) {
      if (!keep.has(idx)) evictInterior(idx);
    }
    if (allowBuild) {
      let built = 0;
      for (const idx of keep) {
        if (streamed.has(idx)) continue;
        if (built >= 1) break;
        const a = doors.anchors[idx];
        if (!a) continue;
        if (Math.hypot(a.x - walkPos.x, a.z - walkPos.z) > ROOM_ENGAGE + 4 && idx !== currentInsideIndex) continue;
        ensureInterior(idx);
        built += 1;
      }
    }
    // Only the room (and storey) the walker actually stands in has its lights on.
    for (const si of streamed.values()) {
      const active = si.index === currentInsideIndex;
      if (active) {
        const want = Math.min(currentStorey, si.levelLights.length - 1);
        for (let k = 0; k < si.levelLights.length; k++) {
          for (const light of si.levelLights[k]) light.visible = k === want;
        }
        si.lightsOn = true;
        si.runtime.update(elapsed, 0.016);
      } else {
        setInteriorLights(si, false);
      }
    }
  }

  function prestreamStart(): void {
    const near: Array<{ index: number; d: number }> = [];
    for (let i = 0; i < doors.anchors.length; i++) {
      const a = doors.anchors[i];
      const d = Math.hypot(a.x - walkStart.x, a.z - walkStart.z);
      if (d <= ROOM_ENGAGE + 4) near.push({ index: i, d });
    }
    near.sort((p, q) => p.d - q.d);
    const chosen: number[] = [];
    for (const n of near) {
      if (chosen.length >= STREAM_MAX_NEAR) break;
      chosen.push(n.index);
    }
    for (const idx of chosen) ensureInterior(idx);
  }

  /* ------------------------ Walking, doors, interiors ---------------------- */

  function startAutoWalk(points: Array<{ x: number; z: number }>): void {
    autoWalk = { points: points.filter((p) => Number.isFinite(p.x) && Number.isFinite(p.z)) };
    keys.clear();
  }

  function buildEnterPoints(si: StreamedInterior): Array<{ x: number; z: number }> {
    const rt = si.runtime;
    const a = si.anchor;
    const deepZ = Math.max(rt.bounds.minZ + 1.0, rt.frontZ - 2.4);
    const inside = localToWorld(si, rt.entranceX, deepZ);
    return [
      { x: a.x + a.nx * 0.3, z: a.z + a.nz * 0.3 },
      inside,
    ];
  }

  function buildExitRoute(si: StreamedInterior): Array<{ x: number; z: number }> {
    const rt = si.runtime;
    const a = si.anchor;
    const pts: Array<{ x: number; z: number }> = [];
    const add = (lx: number, lz: number): void => {
      const p = localToWorld(si, lx, lz);
      pts.push({ x: p.x, z: p.z });
    };
    /** Landing point on the inner side of either stair end, clear of the front rail. */
    const landX = (sh: { xTop: number }): number => Math.max(sh.xTop - STAIR_TOP_X_INSET, rt.bounds.minX + 0.06);
    let level = currentInsideIndex === si.index ? currentStorey : 0;
    const { lx, lz } = localOf(si, walkPos.x, walkPos.z);
    if (rt.stairs.length > 0) {
      if (level > 0) {
        const startLevel = rt.floors[Math.min(level, rt.floors.length - 1)];
        const room = startLevel.rooms.find((r) => lx > r.minX && lx < r.maxX && lz > r.minZ && lz < r.maxZ);
        if (room) {
          add(room.doorX, room.doorZ);
          add(room.doorX, room.doorZ - 0.9);
        }
      }
      // On the ground floor, a walker in the stair strip steps out through the nearest
      // landing gap instead of walking through the guard rail.
      if (level === 0) {
        const sh0 = rt.stairs[0];
        const zMid0 = (sh0.zBack + sh0.zFront) / 2;
        if (lz < sh0.zFront + 0.35 && lx > sh0.xTop - 0.45) {
          const onFlight = lx > sh0.xTop + 0.05 && lx < sh0.xBottom - 0.05 && lz < sh0.zFront - 0.05;
          const rightSide = onFlight || lx >= sh0.xBottom - 0.05;
          const x0 = rightSide ? sh0.xBottom + STAIR_BOTTOM_X_OFFSET : landX(sh0);
          add(x0, zMid0);
          add(x0, sh0.zFront + STAIR_FRONT_Z_CLEAR);
        }
      }
      for (let k = level; k >= 1; k--) {
        const sh = rt.stairs[Math.min(k - 1, rt.stairs.length - 1)];
        const zMidS = (sh.zBack + sh.zFront) / 2;
        add(landX(sh), sh.zFront + STAIR_FRONT_Z_CLEAR);
        add(landX(sh), zMidS);
        add(sh.xBottom + STAIR_BOTTOM_X_OFFSET, zMidS);
        add(sh.xBottom + STAIR_BOTTOM_X_OFFSET, sh.zFront + STAIR_FRONT_Z_CLEAR);
      }
    }
    pts.push(localToWorld(si, rt.entranceX, rt.frontZ - 0.75));
    pts.push({ x: a.x + a.nx * 0.25, z: a.z + a.nz * 0.25 });
    pts.push({ x: a.x + a.nx * 3.1, z: a.z + a.nz * 3.1 });
    return pts;
  }

  function startAutoWalkOut(): boolean {
    if (currentInsideIndex < 0) return false;
    const si = streamed.get(currentInsideIndex);
    if (!si) return false;
    // Short hold only: the door is refreshed every frame while we are inside
    // or near it, then swings shut about a second after we leave the doorstep.
    openDoorAt(si.index, 2);
    startAutoWalk(buildExitRoute(si));
    return true;
  }

  function updateDoorsNearPlayer(elapsed: number): void {
    // Inside a room its own door stays open so the street is always reachable.
    if (currentInsideIndex >= 0) {
      const si = streamed.get(currentInsideIndex);
      if (si) {
        if (doors.openProgress(si.index) < 0.99) doors.setOpen(si.index, true);
        const prev = openedDoors.get(si.index);
        if (!prev || prev.holdUntil < elapsed + 0.5) openedDoors.set(si.index, { holdUntil: elapsed + 1.2 });
      }
    } else {
      // Walking straight at a closed street door opens it just before you reach it.
      const near = nearestDoor(1.45, -1);
      if (near && !openedDoors.has(near.index)) {
        if (!streamed.has(near.index)) ensureInterior(near.index);
        doors.setOpen(near.index, true);
        openedDoors.set(near.index, { holdUntil: elapsed + 1.6 });
      }
    }
    // Doors swing shut again once the walker has stepped well away.
    for (const [index, entry] of [...openedDoors]) {
      if (index === currentInsideIndex) continue;
      const a = doors.anchors[index];
      if (!a) {
        openedDoors.delete(index);
        continue;
      }
      const d = Math.hypot(a.x - walkPos.x, a.z - walkPos.z);
      if (d <= 4.2) {
        // Standing at the doorstep keeps the door open; stepping away lets it
        // close a moment later, no matter how long the door was open before.
        entry.holdUntil = elapsed + 0.3;
        continue;
      }
      if (elapsed >= entry.holdUntil) {
        openedDoors.delete(index);
        doors.setOpen(index, false);
      }
    }
  }

  function updateNearHighlight(): void {
    if (hoverSource === 'pointer' || currentInsideIndex >= 0) return;
    const near = nearestDoor(5.2, 0.15);
    if (near) {
      if (hoverDoorIndex !== near.index || hoverSource !== 'walk') {
        hoverDoorIndex = near.index;
        hoverSource = 'walk';
        doors.setHighlight(near.index);
        canvas!.style.cursor = 'pointer';
      }
    } else if (hoverSource === 'walk') {
      clearHover();
    }
  }

  function onInsideChanged(previous: number, next: number): void {
    if (next >= 0) {
      const si = streamed.get(next);
      const title = si ? si.spec.title : buildings[next]?.name || `Building ${buildings[next]?.id ?? ''}`;
      const kind = si ? si.spec.kind : 'Interior';
      document.body.dataset.mode = 'interior';
      const levels = si ? si.runtime.floors.length : 1;
      const stairsNote = levels > 1 ? ` Take the stairs to any of the ${levels} floors.` : '';
      if (srStatus) srStatus.textContent = `Inside ${title} · ${kind}.${stairsNote} Walk back out through the door when you like.`;
    } else if (previous >= 0) {
      delete document.body.dataset.mode;
      if (srStatus) srStatus.textContent = 'Back on the street.';
    }
  }

  function onStoreyChanged(index: number, previous: number, next: number): void {
    if (index < 0 || previous === next) return;
    const si = streamed.get(index);
    if (!si || !srStatus) return;
    const lvl = si.runtime.floors[Math.min(next, si.runtime.floors.length - 1)];
    if (lvl) srStatus.textContent = `${lvl.label} · ${si.spec.title}. ${next + 1} of ${si.runtime.floors.length} floors.`;
  }

  function updateWalk(moveDt: number): void {
    let moving = false;

    if (autoWalk) {
      const target = autoWalk.points[0];
      if (!target) {
        autoWalk = null;
      } else {
        const dx = target.x - walkPos.x;
        const dz = target.z - walkPos.z;
        const dist = Math.hypot(dx, dz);
        if (dist < 0.09) {
          autoWalk.points.shift();
          if (autoWalk.points.length === 0) autoWalk = null;
        } else {
          const step = Math.min(dist, AUTO_WALK_SPEED * moveDt + 0.02);
          const ux = dx / dist;
          const uz = dz / dist;
          walkYaw = Math.atan2(-ux, -uz);
          walkPitch += (0.01 - walkPitch) * Math.min(1, moveDt * 6);
          const res = tryMove(ux * step, uz * step, true);
          if (res.moved) moving = true;
          else autoWalk = null;
        }
      }
    } else {
      const turn = (keys.has('ArrowLeft') ? 1 : 0) - (keys.has('ArrowRight') ? 1 : 0);
      if (turn !== 0) walkYaw += turn * moveDt * 1.8;
      const f = (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0);
      const r = (keys.has('KeyD') ? 1 : 0) - (keys.has('KeyA') ? 1 : 0);
      if (f !== 0 || r !== 0) {
        const inv = 1 / Math.hypot(f, r);
        const speed = (keys.has('ShiftLeft') || keys.has('ShiftRight') ? RUN_SPEED : WALK_SPEED) * moveDt;
        const fx = -Math.sin(walkYaw);
        const fz = -Math.cos(walkYaw);
        const rx = Math.cos(walkYaw);
        const rz = -Math.sin(walkYaw);
        const res = tryMove((fx * f + rx * r) * inv * speed, (fz * f + rz * r) * inv * speed);
        moving = res.moved;
      }
    }

    const spot = sampleSpot(walkPos.x, walkPos.z);
    if (spot.ok) walkFeetY = spot.y;
    const nextInside = spot.ok ? spot.inside : -1;
    if (nextInside !== currentInsideIndex) {
      const prev = currentInsideIndex;
      currentInsideIndex = nextInside;
      currentStorey = 0;
      onInsideChanged(prev, nextInside);
      if (nextInside < 0) clearHover();
    }
    const nextStorey = nextInside >= 0 && spot.ok ? spot.level : 0;
    if (nextStorey !== currentStorey) {
      const prevStorey = currentStorey;
      currentStorey = nextStorey;
      onStoreyChanged(nextInside, prevStorey, nextStorey);
    }

    updateDoorsNearPlayer(simElapsed);
    if (currentInsideIndex < 0) {
      updateNearHighlight();
    } else if (hoverSource === 'walk') {
      clearHover();
    }

    bobAmp += ((moving && !still && !reducedMotion ? 1 : 0) - bobAmp) * Math.min(1, moveDt * 8);
    if (moving) bobPhase += moveDt * 9.6;
  }

  /* ------------------------------ Selection API ---------------------------- */

  function buildingName(index: number): string {
    return buildings[index]?.name || `Building ${buildings[index]?.id ?? ''}`;
  }

  function resolveIndex(arg: string | number | undefined): number | null {
    if (arg === undefined) return selectedIndex;
    if (typeof arg === 'number') {
      return Number.isInteger(arg) && arg >= 0 && arg < total ? arg : null;
    }
    const asId = indexById.get(arg);
    if (asId !== undefined) return asId;
    if (/^\d+$/.test(arg)) {
      const n = Number(arg);
      if (Number.isInteger(n) && n >= 0 && n < total && buildings[n]?.id !== undefined) return n;
    }
    const lower = arg.toLowerCase();
    const byName = buildings.findIndex((b) => (b.name ?? '').toLowerCase() === lower);
    return byName >= 0 ? byName : null;
  }

  function selectHeroForPreset(id: CameraPresetId): void {
    const heroId = PRESET_HERO[id];
    const idx = indexById.get(heroId);
    selectedIndex = idx !== undefined ? idx : 0;
  }

  /* -------------------------------- Actions -------------------------------- */

  function setHour(next: number): void {
    hour = wrapHour(next);
    ui.setHour(hour);
  }

  function applyQuality(next: QualitySettings): void {
    quality = { ...next };
    ui.setQuality(quality);
    pipeline.setQuality(quality);
  }

  function setQuality(partial: Partial<QualitySettings>): void {
    applyQuality({ ...quality, ...partial });
  }

  function setDaySpeed(speed: number): void {
    const value = Number.isFinite(speed) ? speed : 1;
    daySpeed = clamp(value, 0, 8);
    ui.setDaySpeed(daySpeed);
  }

  function syncWeatherUi(): void {
    weatherSnap = weatherEngine.snapshot();
    ui.setWeather(weatherMode, { kind: weatherSnap.kind, label: weatherSnap.label, auto: weatherSnap.auto });
  }

  function setWeatherMode(mode: WeatherKind | 'auto'): void {
    if (mode === 'auto') {
      weatherMode = 'auto';
      weatherEngine.pin('auto');
    } else if (isWeatherKind(mode)) {
      weatherMode = mode;
      weatherEngine.pin(mode);
    } else {
      return;
    }
    syncWeatherUi();
  }

  function setAutoTour(on: boolean): void {
    const enable = Boolean(on);
    if (enable && (currentInsideIndex >= 0 || walkMode)) {
      // Tours orbit the landmarks; step out of the street walker first.
      if (currentInsideIndex >= 0) startAutoWalkOut();
      walkMode = false;
      currentPreset = 'times';
      manualYaw = 0;
      manualPitch = 0;
      manualZoom = 1;
      ui.setPreset('times');
      snapCameraToPreset();
      evictAllInteriors();
      clearHover();
    }
    autoTour = enable;
    tourClock = 0;
    ui.setAutoTour(autoTour);
  }

  function advanceTour(): void {
    const next = PRESET_ORDER[(PRESET_ORDER.indexOf(currentPreset) + 1) % PRESET_ORDER.length];
    setPreset(next, false);
  }

  function setPreset(id: CameraPresetId, fromUser = false): boolean {
    if (!isPresetId(id)) return false;
    autoWalk = null;
    keys.clear();
    clearHover();
    currentPreset = id;
    manualYaw = 0;
    manualPitch = 0;
    manualZoom = 1;
    tourClock = 0;
    ui.setPreset(id);
    if (fromUser || !cityComplete) selectHeroForPreset(id);
    if (id === 'seventh') {
      walkMode = true;
      autoTour = false;
      ui.setAutoTour(false);
      snapCameraToPreset();
    } else {
      walkMode = false;
      if (currentInsideIndex >= 0) {
        const prev = currentInsideIndex;
        currentInsideIndex = -1;
        onInsideChanged(prev, -1);
      }
      walkFeetY = 0;
      currentStorey = 0;
      evictAllInteriors();
      snapCameraToPreset();
    }
    return true;
  }

  /** Walk mode is enabled and the walker takes position on the pavement outside a door. */
  function goToDoor(index: number): boolean {
    const anchor = doors.getAnchor(index);
    if (!anchor) return false;
    if (currentInsideIndex >= 0) {
      const cur = streamed.get(currentInsideIndex);
      if (cur && cur.index !== index) {
        openedDoors.delete(currentInsideIndex);
        doors.setOpen(currentInsideIndex, false);
      }
    }
    walkMode = true;
    currentPreset = 'seventh';
    autoTour = false;
    ui.setAutoTour(false);
    ui.setPreset('seventh');
    autoWalk = null;
    keys.clear();
    clearHover();
    walkPos.set(anchor.x + anchor.nx * 3.0, EYE_HEIGHT, anchor.z + anchor.nz * 3.0);
    walkYaw = anchor.yaw;
    walkPitch = 0.01;
    walkFov = 62;
    bobAmp = 0;
    currentInsideIndex = -1;
    currentStorey = 0;
    walkFeetY = 0;
    delete document.body.dataset.mode;
    openedDoors.delete(index);
    doors.setOpen(index, false);
    ensureInterior(index);
    const spot = sampleSpot(walkPos.x, walkPos.z, false, 0);
    currentInsideIndex = spot.ok ? spot.inside : -1;
    applyWalkCamera();
    selectedIndex = index;
    if (srStatus) srStatus.textContent = `Facing the door of ${buildingName(index)}. Walk forward to go inside.`;
    return true;
  }

  function resetView(): void {
    autoWalk = null;
    keys.clear();
    if (walkMode && currentInsideIndex >= 0) {
      startAutoWalkOut();
      return;
    }
    if (walkMode) {
      snapCameraToPreset();
      return;
    }
    manualYaw = 0;
    manualPitch = 0;
    manualZoom = 1;
    snapCameraToPreset();
  }

  /* ------------------------------- Frame state ------------------------------ */

  let simElapsed = 0;
  let baseAtmos: AtmosphereState = getAtmosphereState(hour);
  let atmosphere: AtmosphereState = applyWeather(baseAtmos, weatherSnap);
  const lastStats = {
    fps: 0,
    drawCalls: 0,
    triangles: 0,
    buildings: total,
    built: 0,
    total,
    instances: streetLife.stats.instances + people.stats.instances + traffic.stats.instances,
    programs: 0,
    quality: qualityLabel,
  };
  let pendingFirstFrame = false;
  let lastNow = performance.now();
  let fpsSmooth = 0;
  let statsClock = 0;
  let worldsBuilt = 0;
  let lastWeatherUiKey = '';
  const NEUTRAL_SUN = new THREE.Color(1, 1, 1);

  function updateWorld(elapsed: number, dt: number, doorDt: number): void {
    weatherSnap = weatherEngine.snapshot();
    baseAtmos = getAtmosphereState(hour);
    atmosphere = applyWeather(baseAtmos, weatherSnap);
    sky.update(atmosphere, elapsed);
    streetscape.setAtmosphere(atmosphere);

    const insideWeight = insideBlend;
    const shade = 1 - 0.72 * insideWeight;
    hemi.color.copy(atmosphere.hemiSky);
    hemi.groundColor.copy(atmosphere.hemiGround);
    hemi.intensity = atmosphere.hemiIntensity * 1.15 * shade * (1 + 1.7 * atmosphere.flash * (1 - insideWeight));

    // Pull the low sun toward white so facades and sidewalks keep their own
    // colour at golden hour instead of turning uniformly orange.
    sun.color.copy(atmosphere.sunColor).lerp(NEUTRAL_SUN, 0.5);
    sun.intensity = atmosphere.sunIntensity * 1.95 * (1 - 0.85 * insideWeight);
    sun.position.copy(atmosphere.sunDir).multiplyScalar(1600);
    sun.target.position.set(0, 8, 0);
    sun.target.updateMatrixWorld();

    fillLight.intensity = (0.14 + 0.2 * atmosphere.nightFactor) * (1 - 0.55 * insideWeight);

    if (scene.fog instanceof THREE.FogExp2) {
      scene.fog.color.copy(atmosphere.fogColor);
      scene.fog.density = atmosphere.fogDensity * 1.08;
    }
    scene.environmentIntensity = 0.72 + 0.18 * (1 - atmosphere.nightFactor);

    cityBuilder.update(atmosphere.windowGlow, elapsed);
    landmarks.update(elapsed, atmosphere.windowGlow);
    streetLife.update(dt, elapsed, atmosphere.nightFactor);
    traffic.update(
      dt,
      elapsed,
      atmosphere.nightFactor,
      (x, z, radius) => people.countNear(x, z, radius) > 0,
      walkMode ? walkPos.x : currentTarget.x,
      walkMode ? walkPos.z : currentTarget.z,
    );
    updateRoomEngagement();
    storefronts.update(
      atmosphere.windowGlow,
      walkMode ? walkPos.x : currentPos.x,
      walkMode ? walkPos.z : currentPos.z,
    );
    // Carve the active shop halls out of the permanent shell lining.
    interiorShells?.setHallCuts(storefronts.activeHallBoxes);
    doors.update(doorDt, elapsed, atmosphere.windowGlow);
    const insideNow = currentInsideIndex >= 0 ? streamed.get(currentInsideIndex) : null;
    people.update(dt, elapsed, {
      focusX: walkMode ? walkPos.x : currentTarget.x,
      focusZ: walkMode ? walkPos.z : currentTarget.z,
      precip: weatherSnap.precip,
      hour,
      // Eye-level walking draws only residents within 270 m; they keep walking
      // in the simulation and come back into view as the player moves.
      cullRadius: walkMode && currentInsideIndex < 0 ? 270 : 0,
      hide: insideNow
        ? { x: insideNow.anchor.x, z: insideNow.anchor.z, nx: insideNow.anchor.nx, nz: insideNow.anchor.nz, halfWidth: insideNow.spec.width / 2, depth: insideNow.spec.depth }
        : undefined,
    });
  }

  function currentInteriorInfo(): Record<string, unknown> | null {
    if (currentInsideIndex < 0) return null;
    const si = streamed.get(currentInsideIndex);
    if (!si) return null;
    return interiorUiInfo(si, currentStorey);
  }

  function viewTarget(): THREE.Vector3 {
    if (walkMode) {
      camera.getWorldDirection(rayDirection);
      return camera.position.clone().addScaledVector(rayDirection, 10);
    }
    return currentTarget.clone();
  }

  function collectDoorCuts(): Array<{ x: number; z: number; nx: number; nz: number; halfWidth: number; height: number }> {
    const cuts: Array<{ x: number; z: number; nx: number; nz: number; halfWidth: number; height: number; d: number }> = [];
    for (const index of openedDoors.keys()) {
      if (doors.openProgress(index) <= 0.02) continue;
      const a = doors.anchors[index];
      if (!a) continue;
      cuts.push({
        x: a.x,
        z: a.z,
        nx: a.nx,
        nz: a.nz,
        halfWidth: 0.8 * a.scale,
        height: 2.64,
        d: Math.hypot(a.x - walkPos.x, a.z - walkPos.z),
      });
    }
    cuts.sort((p, q) => p.d - q.d);
    return cuts.slice(0, MAX_DOOR_CUTS);
  }

  /** Real window openings cut through the facade of the nearest streamed house. */
  function collectWindowCuts(): Array<{ x: number; z: number; nx: number; nz: number; halfWidth: number; bottom: number; top: number }> {
    let best: StreamedInterior | null = null;
    let bestD = Infinity;
    for (const si of streamed.values()) {
      if (si.index === currentInsideIndex) {
        best = si;
        break;
      }
      const d = Math.hypot(si.anchor.x - walkPos.x, si.anchor.z - walkPos.z);
      if (d < bestD) {
        bestD = d;
        best = si;
      }
    }
    const wins = best?.runtime.frontWindows;
    if (!best || !wins || wins.length === 0) return [];
    const rt = best.runtime;
    const zFacade = rt.frontZ + rt.wallThickness + ROOM_RECESS;
    const cuts: Array<{ x: number; z: number; nx: number; nz: number; halfWidth: number; bottom: number; top: number }> = [];
    for (const w of wins) {
      const p = localToWorld(best, w.x, zFacade);
      cuts.push({
        x: p.x,
        z: p.z,
        nx: best.anchor.nx,
        nz: best.anchor.nz,
        halfWidth: w.halfWidth,
        bottom: rt.group.position.y + w.bottom,
        top: rt.group.position.y + w.top,
      });
    }
    return cuts;
  }

  function frame(now: number): void {
    window.requestAnimationFrame(frame);
    const rawDt = Math.max(0.0001, (now - lastNow) / 1000);
    lastNow = now;
    if (!cityResult || !cityComplete) return;

    const dt = Math.min(0.05, rawDt);
    const elapsed = still ? 9.5 : (simElapsed += dt);

    if (rawDt >= 0.008 && rawDt < 2) {
      const instantFps = Math.min(120, 1 / rawDt);
      fpsSmooth = fpsSmooth <= 0 ? instantFps : fpsSmooth * 0.88 + instantFps * 0.12;
    }

    // Day cycle and weather fronts advance with the world clock.
    if (!still) {
      const dtHours = dt * HOURS_PER_SECOND * daySpeed;
      hour = wrapHour(hour + dtHours);
      weatherEngine.update(dt, dtHours);
      weatherSnap = weatherEngine.snapshot();
    }

    const moveDt = Math.min(0.2, rawDt);

    if (walkMode) {
      updateWalk(moveDt);
    } else {
      const desired = desiredCamera(currentPreset, elapsed);
      const smooth = still ? 1 : 1 - Math.exp(-dt * 3.4);
      currentPos.lerp(desired.position, smooth);
      currentTarget.lerp(desired.target, smooth);
      currentFov += (desired.fov - currentFov) * smooth;
    }

    const insideTarget = currentInsideIndex >= 0 ? 1 : 0;
    if (still) insideBlend = insideTarget;
    else insideBlend += (insideTarget - insideBlend) * Math.min(1, dt * 5.2);

    weatherSnap = weatherEngine.snapshot();
    updateWorld(elapsed, dt, Math.min(0.35, rawDt));
    streamUpdate(elapsed, true);
    const cuts = walkMode ? collectDoorCuts() : [];
    cityBuilder.setDoorCuts(cuts);
    cutCount = cuts.length;
    const winCuts = walkMode ? collectWindowCuts() : [];
    cityBuilder.setWindowCuts(winCuts);
    windowCutCount = winCuts.length;

    if (walkMode) {
      applyWalkCamera();
    } else {
      applyOrbitCamera();
    }

    if (!still && autoTour && currentInsideIndex < 0) {
      tourClock += rawDt;
      if (tourClock >= 11) {
        tourClock = 0;
        advanceTour();
      }
    }

    const nearInside = insideBlend > 0.05;
    const rainOn = quality.rain && !nearInside && weatherSnap.precip > 0.02;
    rain.setEnabled(rainOn);
    if (rainOn) {
      rain.setIntensity(weatherSnap.precip, weatherSnap.wind);
      rain.update(camera, elapsed, dt);
    }

    // Shadow-map passes are costly on CPU rasterizers; real GPUs keep them on.
    sun.castShadow = quality.shadows && !softwareGpu && insideBlend < 0.5;

    const exposure = atmosphere.exposure * (1 - insideBlend) + 1.0 * insideBlend;
    const reflections = quality.reflections && !nearInside;
    const volumetricOn = quality.volumetric && !nearInside;

    pipeline.render(elapsed, atmosphere, {
      delta: dt,
      reflections,
      volumetric: volumetricOn,
      bloom: quality.bloom,
      colorGrade: quality.colorGrade,
      exposure,
    });

    const info = renderer.info;
    lastStats.fps = Math.max(0, fpsSmooth);
    lastStats.drawCalls = info.render.calls;
    lastStats.triangles = info.render.triangles;
    lastStats.programs = info.programs ? info.programs.length : 0;
    lastStats.built = worldsBuilt;
    lastStats.instances = streetLife.stats.instances + people.stats.instances + traffic.stats.instances;

    if (pendingFirstFrame) {
      pendingFirstFrame = false;
      onFirstFrame();
    }

    statsClock += rawDt;
    if (statsClock >= 0.25 && !still) {
      statsClock = 0;
      ui.setHour(hour);
      const key = `${weatherMode}|${weatherSnap.kind}|${weatherSnap.label}`;
      if (key !== lastWeatherUiKey) {
        lastWeatherUiKey = key;
        ui.setWeather(weatherMode, { kind: weatherSnap.kind, label: weatherSnap.label, auto: weatherSnap.auto });
      }
    }
  }

  function onFirstFrame(): void {
    if (uiReady) return;
    uiReady = true;
    api.ready = true;
    selectHeroForPreset(currentPreset);
    ui.setLoading(100, 'Midtown is open.');
    ui.finishLoading();
    if (srStatus) {
      srStatus.textContent = `Midtown Manhattan is ready. ${formatNumber(total)} real building footprints built, each with a street door that opens straight into a room inside the footprint, and stairs up to real upper-floor rooms. Walk with W A S D, drag to look around, and open the settings button in the top right for time, weather and render layers.`;
    }
  }

  /* ------------------------------ Scene resizing ---------------------------- */

  function handleResize(): void {
    const w = Math.max(320, window.innerWidth);
    const h = Math.max(240, window.innerHeight);
    const dpr = softwareGpu ? 0.4 : Math.min(window.devicePixelRatio || 1, isSmallViewport ? 1.25 : 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    pipeline.resize(w, h, dpr);
  }
  window.addEventListener('resize', handleResize);
  handleResize();

  /* ------------------------------ Input: pointer ---------------------------- */

  let dragging = false;
  let dragPointer = -1;
  let dragLastX = 0;
  let dragLastY = 0;
  let dragDownX = 0;
  let dragDownY = 0;
  let dragDistance = 0;
  let lastHoverCheck = 0;

  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();

  function setRayFromClient(clientX: number, clientY: number): void {
    const rect = canvas!.getBoundingClientRect();
    pointerNdc.set(
      ((clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1,
      -((clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1,
    );
    camera.updateMatrixWorld();
    raycaster.setFromCamera(pointerNdc, camera);
  }

  /** Ray-test doorways first, then the ground-floor part of any facade. */
  function pickDoorAt(clientX: number, clientY: number): DoorPick | null {
    if (!cityComplete || !walkMode || currentInsideIndex >= 0) return null;
    setRayFromClient(clientX, clientY);
    doors.pickMesh.updateWorldMatrix(true, false);
    const doorHit = doors.pick(raycaster);
    if (doorHit) return doorHit;
    if (!cityResult) return null;
    const hits = raycaster.intersectObjects(cityResult.meshes, false);
    if (hits.length === 0) return null;
    const hit = hits[0];
    if (hit.point.y > 6.4) return null;
    const map = cityResult.faceToBuilding.get(hit.object as THREE.Mesh);
    if (!map || hit.faceIndex === null || hit.faceIndex === undefined) return null;
    const idx = map[hit.faceIndex];
    if (idx === undefined || idx >= total) return null;
    const anchor = doors.getAnchor(idx);
    return anchor ? { index: idx, anchor } : null;
  }

  function onPointerDown(event: PointerEvent): void {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (!cityComplete) return;
    if (walkMode && currentInsideIndex >= 0) return;
    dragging = true;
    dragPointer = event.pointerId;
    dragLastX = dragDownX = event.clientX;
    dragLastY = dragDownY = event.clientY;
    dragDistance = 0;
    canvas!.classList.add('is-dragging');
    try {
      canvas!.setPointerCapture(event.pointerId);
    } catch {
      /* pointer capture can fail for synthetic events */
    }
  }

  function onPointerMove(event: PointerEvent): void {
    if (!dragging) {
      if (event.pointerType === 'mouse' && (walkMode && currentInsideIndex >= 0)) {
        if (hoverSource === 'pointer') clearHover();
        return;
      }
      const now = performance.now();
      if (now - lastHoverCheck < 60) return;
      lastHoverCheck = now;
      if (!walkMode || currentInsideIndex >= 0) {
        if (hoverSource === 'pointer') clearHover();
        return;
      }
      const pick = pickDoorAt(event.clientX, event.clientY);
      if (pick) {
        doors.setHighlight(pick.index);
        canvas!.style.cursor = 'pointer';
        hoverDoorIndex = pick.index;
        hoverSource = 'pointer';
      } else if (hoverSource === 'pointer') {
        clearHover();
      }
      return;
    }
    if (event.pointerId !== dragPointer) return;
    const dx = event.clientX - dragLastX;
    const dy = event.clientY - dragLastY;
    dragLastX = event.clientX;
    dragLastY = event.clientY;
    dragDistance += Math.abs(dx) + Math.abs(dy);
    if (walkMode) {
      walkYaw -= dx * 0.0036;
      walkPitch = clamp(walkPitch - dy * 0.003, -0.82, 0.78);
      if (autoWalk) autoWalk = null;
      if (hoverSource === 'walk') clearHover();
    } else {
      manualYaw -= dx * 0.004;
      manualPitch = clamp(manualPitch - dy * 0.003, -0.55, 0.72);
      // Orbit drags respond on the event itself so they stay crisp even when
      // the renderer is slow (software rasterizers, busy GPUs).
      const desired = desiredCamera(currentPreset, simElapsed);
      currentPos.copy(desired.position);
      currentTarget.copy(desired.target);
      currentFov = desired.fov;
      applyOrbitCamera();
    }
  }

  function onPointerUp(event: PointerEvent): void {
    if (!dragging || event.pointerId !== dragPointer) return;
    dragging = false;
    dragPointer = -1;
    canvas!.classList.remove('is-dragging');
    try {
      canvas!.releasePointerCapture(event.pointerId);
    } catch {
      /* already released */
    }
    if (!walkMode || currentInsideIndex >= 0) return;
    const distance = Math.hypot(event.clientX - dragDownX, event.clientY - dragDownY);
    if (distance < 7 && dragDistance < 10) {
      const pick = pickDoorAt(event.clientX, event.clientY);
      if (!pick) return;
      const away = Math.hypot(walkPos.x - pick.anchor.x, walkPos.z - pick.anchor.z);
      if (away <= 28) {
        if (openDoorAt(pick.index, 24)) {
          if (srStatus) srStatus.textContent = `Door open — ${buildingName(pick.index)}. Walk straight in through the doorway.`;
        }
      }
    }
  }

  function onPointerLeave(): void {
    if (!dragging && hoverSource === 'pointer') clearHover();
  }

  function onWheel(event: WheelEvent): void {
    if (!cityComplete) return;
    event.preventDefault();
    if (walkMode) {
      walkFov = clamp(walkFov + event.deltaY * 0.02, 36, 82);
    } else {
      manualZoom = clamp(manualZoom * (1 + event.deltaY * 0.0009), 0.45, 1.85);
    }
  }

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointercancel', onPointerUp);
  canvas.addEventListener('pointerleave', onPointerLeave);
  canvas.addEventListener('wheel', onWheel, { passive: false });

  /* ------------------------------ Input: keyboard --------------------------- */

  const MOVE_CODES = new Set([
    'KeyW',
    'KeyA',
    'KeyS',
    'KeyD',
    'ArrowUp',
    'ArrowDown',
    'ArrowLeft',
    'ArrowRight',
    'ShiftLeft',
    'ShiftRight',
  ]);

  window.addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const target = event.target as HTMLElement | null;
    const tag = target?.tagName ?? '';
    const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || Boolean(target?.isContentEditable);
    const isButtonLike = tag === 'BUTTON' || tag === 'A';
    const key = event.key;
    const code = event.code;

    if (key === 'Escape') {
      if (ui.isSettingsOpen()) {
        event.preventDefault();
        ui.closeSettings('gear');
        return;
      }
      if (walkMode && currentInsideIndex >= 0) {
        event.preventDefault();
        if (startAutoWalkOut() && srStatus) srStatus.textContent = 'Stepping back out through the door.';
      }
      return;
    }

    if (isTyping) return;
    if (ui.isSettingsOpen()) return;

    if (key === '1' || key === '2' || key === '3' || key === '4') {
      event.preventDefault();
      setPreset(PRESET_ORDER[Number(key) - 1], true);
      return;
    }
    if (key === ' ' || key === 'Spacebar') {
      if (isButtonLike) return;
      event.preventDefault();
      setAutoTour(!autoTour);
      return;
    }
    if (key === 'e' || key === 'E') {
      if (isButtonLike) return;
      event.preventDefault();
      if (walkMode && currentInsideIndex < 0) {
        const near = nearestDoor(6.2, 0.25);
        if (near && openDoorAt(near.index, 24)) {
          if (srStatus) srStatus.textContent = `Door open — ${buildingName(near.index)}. Walk straight in through the doorway.`;
        }
      }
      return;
    }
    if (key === '[' || key === ']') {
      event.preventDefault();
      setHour(hour + (key === ']' ? 0.25 : -0.25));
      return;
    }
    if (key === 'r' || key === 'R') {
      if (!isButtonLike) {
        event.preventDefault();
        resetView();
      }
      return;
    }

    if (walkMode) {
      if (MOVE_CODES.has(code)) {
        event.preventDefault();
        if (autoWalk && (MOVE_CODES.has(code))) autoWalk = null;
        keys.add(code);
      }
      return;
    }

    if (tag === 'CANVAS') {
      if (key === 'ArrowLeft' || key === 'a' || key === 'A') {
        event.preventDefault();
        manualYaw += 0.055;
      } else if (key === 'ArrowRight' || key === 'd' || key === 'D') {
        event.preventDefault();
        manualYaw -= 0.055;
      } else if (key === 'ArrowUp' || key === 'w' || key === 'W') {
        event.preventDefault();
        manualPitch = clamp(manualPitch + 0.04, -0.55, 0.72);
      } else if (key === 'ArrowDown' || key === 's' || key === 'S') {
        event.preventDefault();
        manualPitch = clamp(manualPitch - 0.04, -0.55, 0.72);
      }
    }
  });

  window.addEventListener('keyup', (event) => {
    keys.delete(event.code);
  });
  window.addEventListener('blur', () => keys.clear());
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) keys.clear();
  });

  reducedMotionQuery.addEventListener('change', (event) => {
    reducedMotion = event.matches;
  });

  /* ---------------------------- Build the city ------------------------------ */

  /**
   * Build the permanent hollow-room lining for all footprints. Each shell is
   * the same fitted plan as the detailed room (walls, floor, ceiling, doorway)
   * sitting directly behind the facade inside the real footprint.
   */
  function buildShellsForAllBuildings(): void {
    const entries: ShellEntry[] = [];
    let storeyTotal = 0;
    let upperBuildings = 0;
    let maxStoreys = 1;
    for (let i = 0; i < buildings.length; i++) {
      const a = doors.anchors[i];
      if (!a) continue;
      const spec = fitSpecForBuilding(i, a);
      const { storeys, upperHeight } = storeyConfig(spec.storeys, spec.upperHeight, spec.width, spec.depth);
      storeyTotal += storeys;
      if (storeys > 1) upperBuildings += 1;
      if (storeys > maxStoreys) maxStoreys = storeys;
      const wallThickness = spec.landmark === 'grand-central' ? 0.6 : spec.landmark === 'nypl' ? 0.45 : 0.25;
      // Doorway gap matches the room's real street-wall opening (see
      // generator.ts): generic 1.72 x 2.74 m, NYPL 1.92 x 3.2 m, Grand Central 2.2 x 3.5 m.
      const doorHalf = spec.landmark === 'grand-central' ? 1.17 : spec.landmark === 'nypl' ? 1.03 : 0.93;
      const doorHeight = spec.landmark === 'grand-central' ? 3.56 : spec.landmark === 'nypl' ? 3.26 : 2.8;
      entries.push({
        anchorX: a.x,
        anchorZ: a.z,
        nx: a.nx,
        nz: a.nz,
        width: spec.width,
        depth: spec.depth,
        height: spec.height,
        storeys,
        upperHeight,
        wallThickness,
        doorHalf,
        doorHeight,
        // Landmark rooms keep their own hand-built walls and window pictures.
        windows: spec.landmark ? [] : frontWindowLayout(spec),
        // Shop window bays so near-viewer 3D shop interiors line up with them.
        bays: storefronts.shellBays[i],
        wall: spec.palette.wall,
        floor: spec.palette.floor,
        ceiling: spec.palette.ceiling,
      });
    }
    interiorShells = buildInteriorShells(entries);
    interiorShellStats = { storeys: storeyTotal, upperBuildings, maxStoreys };
    worldGroup.add(interiorShells.group);
  }

  async function buildCityOneByOne(): Promise<void> {
    const chunk = still ? total : 280;
    while (!cityBuilder.isComplete) {
      cityBuilder.buildNext(chunk);
      worldsBuilt = cityBuilder.built;
      const pct = 19 + (worldsBuilt / total) * 77;
      ui.setLoading(
        pct,
        `Building ${formatNumber(worldsBuilt)} of ${formatNumber(total)} · facade, roof, door and interior plan`,
      );
      if (!cityBuilder.isComplete) {
        await new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve()));
      }
    }
    ui.setLoading(97, `Building hollow rooms behind ${formatNumber(total)} facades…`);
    await new Promise<void>((resolve) => window.setTimeout(resolve, still ? 0 : 30));
    cityResult = cityBuilder.finalize();
    worldsBuilt = cityResult.buildings;
    worldGroup.add(cityResult.group);
    cityComplete = true;
    // Every footprint gets its permanent room lining first, so each building is
    // hollow in the world even before its detailed furniture is streamed in.
    buildShellsForAllBuildings();
    // Rooms beside the opening street already stand in the map, so the first
    // door you reach can be walked straight into.
    prestreamStart();
    ui.setLoading(99, 'Opening the camera on Midtown…');
    lastNow = performance.now();
    pendingFirstFrame = true;
  }

  /* -------------------------------- API bridge ------------------------------ */

  function enterBuilding(idOrIndex?: string | number): boolean {
    if (!cityComplete) return false;
    let index: number | null;
    if (typeof idOrIndex === 'string' && idOrIndex.startsWith('poi:')) {
      const key = idOrIndex.slice(4);
      // The Empire State observatory and every landmark are reached through
      // their real street door; the observatory key resolves to the Empire
      // State Building itself.
      const landmarkKey: InteriorLandmark | null = key === 'grand-central' || key === 'nypl' ? key : null;
      if (landmarkKey) {
        const spec = getLandmarkSpec(landmarkKey);
        index = indexById.get(spec.buildingId) ?? null;
      } else if (key === 'observatory') {
        index = indexById.get('1015862') ?? null;
      } else {
        index = null;
      }
    } else {
      index = resolveIndex(idOrIndex);
    }
    if (index === null) return false;
    if (!goToDoor(index)) return false;
    const si = streamed.get(index);
    if (!si) return false;
    openDoorAt(index, 60);
    // Walk in with the same continuous walker the keyboard uses: no cut, no teleport.
    startAutoWalk(buildEnterPoints(si));
    return true;
  }

  function exitInterior(): boolean {
    if (!cityComplete || currentInsideIndex < 0) return false;
    return startAutoWalkOut();
  }

  api.setPreset = (id) => setPreset(id, false);
  api.setHour = (next) => setHour(next);
  api.setQuality = (partial) => setQuality(partial);
  api.setAutoTour = (on) => setAutoTour(on);
  api.setDaySpeed = (speed) => setDaySpeed(speed);
  api.setWeather = (mode) => setWeatherMode(mode);
  api.goToDoor = (arg) => {
    const idx = resolveIndex(arg);
    return idx === null ? false : goToDoor(idx);
  };
  api.enterBuilding = (arg) => enterBuilding(arg);
  api.exitInterior = () => exitInterior();
  api.selectBuilding = (arg) => {
    const idx = resolveIndex(arg);
    if (idx === null) return false;
    selectedIndex = idx;
    if (srStatus) srStatus.textContent = `Selected ${buildingName(idx)}.`;
    return true;
  };
  api.getState = () => {
    const view = viewTarget();
    weatherSnap = weatherEngine.snapshot();
    const openDoors = [...openedDoors.keys()].map((index) => ({
      index,
      progress: Number(doors.openProgress(index).toFixed(3)),
    }));
    return {
      preset: currentPreset,
      hour,
      dayCycle: {
        speed: daySpeed,
        hoursPerSecond: HOURS_PER_SECOND * daySpeed,
        running: !still && daySpeed > 0,
        still,
      },
      weather: {
        kind: weatherSnap.kind,
        label: weatherSnap.label,
        mode: weatherMode,
        auto: weatherMode === 'auto',
        precip: Number(weatherSnap.precip.toFixed(3)),
        cloudCover: Number(weatherSnap.cloudCover.toFixed(3)),
        gray: Number(weatherSnap.gray.toFixed(3)),
        wind: Number(weatherSnap.wind.toFixed(3)),
        lightning: Number(weatherSnap.lightning.toFixed(3)),
        wetness: Number(weatherSnap.wetness.toFixed(3)),
        flash: Number(weatherSnap.flash.toFixed(3)),
        transition: Number(weatherSnap.transition.toFixed(3)),
        remainingHours: Number(weatherSnap.remainingHours.toFixed(3)),
      },
      atmosphere: {
        cloudCover: Number(atmosphere.cloudCover.toFixed(3)),
        overcast: Number(atmosphere.overcast.toFixed(3)),
        wetness: Number(atmosphere.wetness.toFixed(3)),
        precip: Number(atmosphere.precip.toFixed(3)),
        flash: Number(atmosphere.flash.toFixed(3)),
        sunIntensity: Number(atmosphere.sunIntensity.toFixed(3)),
        nightFactor: Number(atmosphere.nightFactor.toFixed(3)),
        windowGlow: Number(atmosphere.windowGlow.toFixed(3)),
        exposure: Number(atmosphere.exposure.toFixed(3)),
        fogDensity: Number(atmosphere.fogDensity.toFixed(6)),
      },
      autoTour,
      quality: { ...quality },
      interior: currentInteriorInfo(),
      built: worldsBuilt,
      total,
      walkMode,
      transitioning: false,
      seamless: true,
      doors: {
        count: doors.anchors.length,
        open: currentInsideIndex >= 0 ? Number(doors.openProgress(currentInsideIndex).toFixed(3)) : 0,
        active: currentInsideIndex,
        highlighted: hoverDoorIndex,
        openDoors,
        cuts: cutCount,
      },
      player: {
        position: [Number(walkPos.x.toFixed(3)), Number((walkFeetY + EYE_HEIGHT).toFixed(3)), Number(walkPos.z.toFixed(3))],
        yaw: Number(walkYaw.toFixed(4)),
        pitch: Number(walkPitch.toFixed(4)),
        inside: currentInsideIndex,
        autoWalking: autoWalk !== null,
        floorY: Number(walkFeetY.toFixed(3)),
        storey: currentInsideIndex >= 0 ? currentStorey + 1 : 0,
        storeys: currentInsideIndex >= 0 ? (streamed.get(currentInsideIndex)?.runtime.floors.length ?? 1) : 0,
      },
      streaming: {
        loaded: [...streamed.keys()],
        loadedCount: streamed.size,
        radius: STREAM_RADIUS,
      },
      interiors: {
        shells: interiorShells ? interiorShells.count : 0,
        shellTriangles: interiorShells ? interiorShells.triangles : 0,
        shellStoreys: interiorShells ? interiorShells.storeys : 0,
        upperFloorBuildings: interiorShellStats.upperBuildings,
        maxStoreys: interiorShellStats.maxStoreys,
        detailedLoaded: streamed.size,
        embeddedInWorld: true,
        recessMeters: ROOM_RECESS,
        realWindowCuts: windowCutCount,
      },
      streetLife: {
        cars: traffic.stats.cars + traffic.stats.buses + traffic.stats.parkedCars + traffic.stats.trucks,
        lamps: streetLife.stats.lamps,
        trees: streetLife.stats.trees,
        sidewalkProps: streetLife.stats.sidewalkProps,
        storefrontBays: storefronts.stats.bays,
        awnings: storefronts.stats.awnings,
        shop3d: { ...storefronts.stats.shop3d },
        pedestrians: people.stats.people,
        pedestrianRoutes: people.stats.routes,
        movingCars: traffic.stats.vehicles,
        parkedCars: traffic.stats.parkedCars,
        buses: traffic.stats.buses,
        trucks: traffic.stats.trucks,
        trafficSignals: traffic.stats.signals,
        crosswalks: traffic.stats.crosswalks,
        trafficLanes: traffic.stats.lanes,
        intersections: roads.nodes.length,
        homes: people.stats.homes,
        shops: people.stats.shops,
        mallShoppers: people.stats.malls,
      },
      camera: {
        position: [camera.position.x, camera.position.y, camera.position.z],
        target: [view.x, view.y, view.z],
        fov: camera.fov,
      },
      stats: { ...lastStats, built: worldsBuilt, total },
      features: { ...ALL_FEATURES },
      reflectionUniforms: reflectionsUniform !== undefined,
    };
  };

  // Small verification hook for scripts/verify.mjs; the public contract is window.__nyc.
  (window as unknown as { __nycVerify?: unknown }).__nycVerify = {
    THREE,
    camera,
    doors,
    walkPos,
    roads,
    traffic,
    people,
    streetscape,
    storefronts,
    /** Verification helpers: set the walker's look angles / pause walk-in room streaming. */
    look: (yaw: number, pitch: number) => {
      walkYaw = yaw;
      walkPitch = pitch;
    },
    setRoomStreaming: (on: boolean) => {
      roomStreaming = on;
    },
    /** Ground-floor plan chosen for a building's walk-in room (for the walk tests). */
    roomPlan: (index: number) => {
      const b = buildings[index];
      const a = doors.getAnchor(index);
      if (!b) return null;
      const sp = a ? fitSpecForBuilding(index, a) : getInteriorSpec(b, index, hallThemeByIndex.get(index));
      return { style: sp.ground.style, kind: sp.kind, floorLabel: sp.floorLabel, storeys: sp.storeys, width: +sp.width.toFixed(1), depth: +sp.depth.toFixed(1) };
    },
    trafficDebug: () => traffic.debug(),
    peopleDebug: () => people.debug(),
    peopleNear: (x: number, z: number, radius = 150) => people.countNear(x, z, radius),
    /** Geometry of a streamed interior in its own local frame (for the walk tests). */
    interiorFrame: (index: number) => {
      const si = streamed.get(index);
      if (!si) return null;
      const rt = si.runtime;
      const first = rt.stairs[0];
      return {
        ox: si.ox,
        oz: si.oz,
        cos: si.cos,
        sin: si.sin,
        baseY: rt.group.position.y,
        width: si.spec.width,
        depth: si.spec.depth,
        bounds: rt.bounds,
        entranceX: rt.entranceX,
        frontZ: rt.frontZ,
        shaft: first ? { xTop: first.xTop, xBottom: first.xBottom, zBack: first.zBack, zFront: first.zFront } : null,
        stairs: rt.stairs,
        purpose: si.spec.purpose,
        frontWindows: rt.frontWindows ?? [],
        floors: rt.floors.map((f) => ({ y: f.y, ceiling: f.ceiling, label: f.label, rooms: f.rooms })),
      };
    },
    /** Send the real walker along local-space waypoints inside a streamed interior. */
    walkToLocal: (index: number, points: Array<{ x: number; z: number }>) => {
      const si = streamed.get(index);
      if (!si || points.length === 0) return false;
      startAutoWalk(points.map((pt) => localToWorld(si, pt.x, pt.z)));
      return true;
    },
    /** Build one house's interior off-screen and dispose it: checks geometry for that house. */
    smokeInterior: (index: number) => {
      const a = doors.anchors[index];
      if (!a) return null;
      const spec = fitSpecForBuilding(index, a);
      const rt = buildInterior(spec, textures);
      const info = {
        purpose: spec.purpose,
        style: spec.ground.style,
        kind: spec.kind,
        storeys: rt.floors.length,
        windows: rt.frontWindows?.length ?? 0,
        windowPlaneY: (rt.frontWindows ?? []).map((w) => [w.storey, Number(w.bottom.toFixed(2)), Number(w.top.toFixed(2))]),
        labels: rt.floors.map((f) => f.label),
      };
      rt.dispose();
      return info;
    },
  };

  selectHeroForPreset(currentPreset);
  window.requestAnimationFrame(frame);
  await buildCityOneByOne();
}

boot().catch((error: unknown) => {
  const message = String((error as Error)?.stack || error);
  api.errors.push(message);
  const label = document.querySelector<HTMLElement>('[data-loading-label]');
  const pct = document.querySelector<HTMLElement>('[data-loading-pct]');
  if (label) label.textContent = `Could not start the scene: ${(error as Error)?.message || 'unknown error'}`;
  if (pct) pct.textContent = '!';
  const overlay = document.getElementById('nyc-loading');
  if (overlay) overlay.classList.add('is-error');
});
