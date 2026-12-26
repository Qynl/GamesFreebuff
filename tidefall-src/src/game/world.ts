import { MeshData, buildBoatMesh } from './geometry';
import { fbm2, ridged2, smoothstep } from './noise';
import { LOOKS, LookName, SceneLook, cloneLook } from './waves';

export interface IslandSpec {
  name: string;
  cx: number;
  cz: number;
  rx: number;
  rz: number;
  peak: number;
  seed: number;
  peaks: Array<[number, number, number, number]>; // u, v, radius, height factor
}

/**
 * Blackreach Archipelago: a ring of high volcanic islands around a broad
 * channel, with high islands to the north behind every break and green
 * getaways to the south and east for the open-water voyage.
 */
export const ISLANDS: IslandSpec[] = [
  {
    name: 'Blackreach Head',
    cx: 430,
    cz: -400,
    rx: 310,
    rz: 195,
    peak: 136,
    seed: 3.1,
    peaks: [
      [-0.38, -0.05, 0.34, 0.58],
      [0.08, 0.12, 0.3, 0.42],
      [0.5, -0.08, 0.26, 0.34],
    ],
  },
  {
    name: 'Cauldron Isle',
    cx: 1060,
    cz: -600,
    rx: 300,
    rz: 205,
    peak: 176,
    seed: 7.7,
    peaks: [
      [-0.3, 0.05, 0.32, 0.5],
      [0.35, -0.05, 0.3, 0.35],
    ],
  },
  {
    name: 'Ember Isle',
    cx: 1690,
    cz: -370,
    rx: 280,
    rz: 180,
    peak: 124,
    seed: 12.4,
    peaks: [
      [-0.3, 0.0, 0.34, 0.5],
      [0.22, -0.12, 0.32, 0.45],
    ],
  },
  {
    name: 'Crown Head',
    cx: 2180,
    cz: -650,
    rx: 430,
    rz: 270,
    peak: 218,
    seed: 19.3,
    peaks: [
      [-0.3, 0.02, 0.32, 0.46],
      [0.25, -0.05, 0.34, 0.4],
    ],
  },
  {
    name: 'Green Room Cay',
    cx: 690,
    cz: 800,
    rx: 340,
    rz: 215,
    peak: 140,
    seed: 23.9,
    peaks: [
      [-0.28, 0.0, 0.32, 0.44],
      [0.3, 0.08, 0.3, 0.38],
    ],
  },
  {
    name: 'Crown Cay',
    cx: 1430,
    cz: 870,
    rx: 370,
    rz: 235,
    peak: 156,
    seed: 31.6,
    peaks: [
      [-0.34, 0.04, 0.34, 0.5],
      [0.24, -0.06, 0.3, 0.36],
    ],
  },
  {
    name: 'Sunward Isle',
    cx: 2390,
    cz: 270,
    rx: 350,
    rz: 245,
    peak: 166,
    seed: 37.2,
    peaks: [
      [-0.3, 0.02, 0.32, 0.48],
      [0.26, -0.08, 0.3, 0.4],
    ],
  },
  {
    name: 'West Watch',
    cx: -150,
    cz: -280,
    rx: 300,
    rz: 220,
    peak: 126,
    seed: 41.8,
    peaks: [
      [-0.3, 0.0, 0.34, 0.52],
      [0.28, 0.06, 0.28, 0.36],
    ],
  },
  {
    name: 'Salt Cay',
    cx: -230,
    cz: 560,
    rx: 270,
    rz: 200,
    peak: 112,
    seed: 47.3,
    peaks: [
      [-0.26, 0.02, 0.32, 0.46],
      [0.3, -0.04, 0.28, 0.34],
    ],
  },
  // Distant backdrop islands beyond the sail line.
  {
    name: 'Far Cauldron',
    cx: 820,
    cz: -1120,
    rx: 420,
    rz: 260,
    peak: 205,
    seed: 53.7,
    peaks: [
      [-0.3, 0.02, 0.34, 0.46],
      [0.28, -0.04, 0.3, 0.38],
    ],
  },
  {
    name: 'Far Ember',
    cx: 2050,
    cz: -1160,
    rx: 460,
    rz: 280,
    peak: 228,
    seed: 59.2,
    peaks: [
      [-0.3, 0.0, 0.32, 0.44],
      [0.3, 0.05, 0.32, 0.4],
    ],
  },
];

function islandHeight(spec: IslandSpec, u: number, v: number): number {
  const r = Math.hypot(u, v);
  const ang = Math.atan2(v, u);
  const edgeN = fbm2(Math.cos(ang) * 1.9 + spec.seed, Math.sin(ang) * 1.9 + spec.seed * 1.37, 3) - 0.5;
  const coastR = 0.86 + edgeN * 0.3;
  const warp = (fbm2(u * 2.4 + spec.seed * 2.0, v * 2.4 + spec.seed * 0.8, 3) - 0.5) * 0.2;
  const inside = 1 - smoothstep(coastR * 0.58, coastR * 1.0, r + warp);
  if (inside <= 0) return -4.5 - r * 2.0;
  // Broad shield dome + eroded ridges + soft summits, like a real high island.
  const ridge = ridged2(u * 1.65 + spec.seed, v * 1.65 + spec.seed * 0.73, 4);
  const ridge2 = ridged2(u * 4.2 + spec.seed * 1.9 + 3.1, v * 4.2 - spec.seed * 0.6, 3);
  const dome = fbm2(u * 1.15 + spec.seed * 0.5, v * 1.15 + spec.seed * 1.3, 3);
  let h = spec.peak * inside * (0.14 + 0.46 * Math.pow(ridge, 1.15) + 0.22 * dome);
  h += spec.peak * inside * (ridge2 - 0.42) * 0.11 * Math.pow(ridge, 1.25);
  for (const [pu, pv, pr, ph] of spec.peaks) {
    const dx = (u - pu) / pr;
    const dz = (v - pv) / pr;
    const g = Math.exp(-(dx * dx + dz * dz) * 1.55);
    h += spec.peak * ph * g * 0.82 * inside;
  }
  const detail = (fbm2(u * 6.2 + spec.seed * 3.0, v * 6.2, 4) - 0.5) * 9 * inside;
  return h + detail - 1.8;
}

/** Builds the whole archipelago as one terrain mesh. */
export function buildIslandMesh(): { positions: Float32Array; normals: Float32Array; indices: Uint32Array; indexCount: number } {
  const NX = 104;
  const NZ = 70;
  const positions: number[] = [];
  const normals: number[] = [];
  const indices: number[] = [];
  let baseVertex = 0;

  for (const spec of ISLANDS) {
    // Skip far backdrop islands from the high-res pass: keep them slightly coarser.
    const nx = spec.cx > 600 && spec.cz < -900 ? Math.round(NX * 0.7) : NX;
    const nz = spec.cx > 600 && spec.cz < -900 ? Math.round(NZ * 0.7) : NZ;
    const cols = nx + 1;
    const heights = new Float32Array(cols * (nz + 1));
    const wxArr = new Float32Array(cols);
    const wzArr = new Float32Array(nz + 1);
    const dx = (2 * spec.rx) / nx;
    const dz = (2 * spec.rz) / nz;
    for (let ix = 0; ix <= nx; ix++) {
      const u = (ix / nx) * 2 - 1;
      wxArr[ix] = spec.cx + u * spec.rx;
    }
    for (let iz = 0; iz <= nz; iz++) {
      const v = (iz / nz) * 2 - 1;
      wzArr[iz] = spec.cz + v * spec.rz;
      for (let ix = 0; ix <= nx; ix++) {
        const u = (ix / nx) * 2 - 1;
        heights[iz * cols + ix] = islandHeight(spec, u, v);
      }
    }
    for (let iz = 0; iz <= nz; iz++) {
      for (let ix = 0; ix <= nx; ix++) {
        const k = iz * cols + ix;
        const hl = heights[iz * cols + Math.max(0, ix - 1)];
        const hr = heights[iz * cols + Math.min(nx, ix + 1)];
        const hd = heights[Math.max(0, iz - 1) * cols + ix];
        const hu = heights[Math.min(nz, iz + 1) * cols + ix];
        const sx = (ix === 0 ? 1 : ix === nx ? 1 : 2) * dx;
        const sz = (iz === 0 ? 1 : iz === nz ? 1 : 2) * dz;
        let nx2 = -(hr - hl) / sx;
        let ny2 = 1;
        let nz2 = -(hu - hd) / sz;
        const nl = Math.hypot(nx2, ny2, nz2) || 1;
        nx2 /= nl;
        ny2 /= nl;
        nz2 /= nl;
        positions.push(wxArr[ix], heights[k], wzArr[iz]);
        normals.push(nx2, ny2, nz2);
      }
    }
    for (let iz = 0; iz < nz; iz++) {
      for (let ix = 0; ix < nx; ix++) {
        const a = baseVertex + iz * cols + ix;
        const b = a + 1;
        const c = a + cols;
        const d = c + 1;
        indices.push(a, c, b, b, c, d);
      }
    }
    baseVertex += cols * (nz + 1);
  }

  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    indices: new Uint32Array(indices),
    indexCount: indices.length,
  };
}

// ------------------------------------------------------------------ breaks

export interface SurfBreak {
  id: string;
  name: string;
  kind: string;
  blurb: string;
  /** World position of the wave's break point (wave peels toward +x along the face). */
  x: number;
  z: number;
  /** Lineup trigger circle in world space. */
  zoneX: number;
  zoneZ: number;
  zoneR: number;
  height: number;
  curl: number;
  peelBase: number;
  peelGain: number;
  section: number;
  lookName: LookName;
  accent: string;
  stars: number;
}

function makeBreak(
  def: Omit<SurfBreak, 'zoneX' | 'zoneZ' | 'zoneR'>,
): SurfBreak {
  return { ...def, zoneX: def.x + 18, zoneZ: def.z + 6, zoneR: 46 };
}

export const BREAKS: SurfBreak[] = [
  makeBreak({
    id: 'blackreach',
    name: 'Blackreach Point',
    kind: 'Point break · 18 m',
    blurb: 'A long glassy wall that peels past the old light. The classic first wave of the archipelago.',
    x: 380,
    z: 60,
    height: 18,
    curl: 0.96,
    peelBase: 8.4,
    peelGain: 3.0,
    section: 190,
    lookName: 'golden',
    accent: '#ffbe6b',
    stars: 3,
  }),
  makeBreak({
    id: 'cauldron',
    name: 'The Cauldron',
    kind: 'Reef barrel · 22 m',
    blurb: 'Deep water slams into a hidden reef and throws a thick, round tube. Get low and stay inside.',
    x: 1030,
    z: 20,
    height: 22,
    curl: 1.08,
    peelBase: 8.9,
    peelGain: 3.0,
    section: 206,
    lookName: 'azure',
    accent: '#72cfff',
    stars: 4,
  }),
  makeBreak({
    id: 'ember',
    name: 'Ember Shelf',
    kind: 'Reef shelf · 16 m',
    blurb: 'Short, fast and steep under a burning sunset sky. The shelf ends in a deep channel.',
    x: 1620,
    z: 90,
    height: 16,
    curl: 0.92,
    peelBase: 8.2,
    peelGain: 2.9,
    section: 172,
    lookName: 'ember',
    accent: '#ff8a63',
    stars: 3,
  }),
  makeBreak({
    id: 'greenroom',
    name: 'The Green Room',
    kind: 'Beach break · 14 m',
    blurb: 'A friendly turquoise wall in the fresh morning light. Easy to read, easy to love.',
    x: 700,
    z: 480,
    height: 14,
    curl: 0.88,
    peelBase: 7.8,
    peelGain: 2.8,
    section: 164,
    lookName: 'jade',
    accent: '#86e8b8',
    stars: 2,
  }),
  makeBreak({
    id: 'crown',
    name: 'The Crown',
    kind: 'Big-wave reef · 25 m',
    blurb: 'The biggest wave in Blackreach. Steep drop, long tunnel, and a violet dusk that watches every turn.',
    x: 1380,
    z: 450,
    height: 25,
    curl: 1.12,
    peelBase: 9.2,
    peelGain: 3.2,
    section: 222,
    lookName: 'titan',
    accent: '#d9a2ff',
    stars: 5,
  }),
];

export const SPAWN = { x: 232, z: 138, heading: Math.atan2(60 - 138, 380 - 232) };

/** Where the rider starts out: the home waters near Blackreach Point. */
export const HOME = { x: 210, z: 150, heading: Math.atan2(60 - 150, 380 - 210) };

export const WORLD = { cx: 1100, cz: 200, rx: 1560, rz: 720 };

const _lookTmp: SceneLook = cloneLook(LOOKS.golden);

/**
 * The sky, sea and light of the world at a point: blends the neighbouring
 * breaks' moods so the weather changes as you sail across Blackreach.
 */
export function regionLook(x: number, z: number): SceneLook {
  const baseW = 0.06;
  const acc = cloneLook(LOOKS.golden);
  let wSum = baseW;
  scaleLook(acc, baseW);
  for (const b of BREAKS) {
    const dx = x - b.x;
    const dz = z - b.z;
    // 1 at the break, falling off with distance; the 0.06 base keeps open sea golden.
    const w = 1 / ((dx * dx + dz * dz) / (140 * 140) + 1);
    addLook(acc, LOOKS[b.lookName], w);
    wSum += w;
  }
  scaleLook(acc, 1 / wSum);
  const sl = Math.hypot(acc.sunDir[0], acc.sunDir[1], acc.sunDir[2]) || 1;
  acc.sunDir[0] /= sl;
  acc.sunDir[1] /= sl;
  acc.sunDir[2] /= sl;
  return acc;
}

function addLook(a: SceneLook, b: SceneLook, w: number): void {
  for (let i = 0; i < 3; i++) {
    a.sunDir[i] += b.sunDir[i] * w;
    a.sunColor[i] += b.sunColor[i] * w;
    a.zenith[i] += b.zenith[i] * w;
    a.midCool[i] += b.midCool[i] * w;
    a.midWarm[i] += b.midWarm[i] * w;
    a.horizonCool[i] += b.horizonCool[i] * w;
    a.horizonWarm[i] += b.horizonWarm[i] * w;
    a.grade[i] += b.grade[i] * w;
  }
}

function scaleLook(a: SceneLook, s: number): void {
  for (let i = 0; i < 3; i++) {
    a.sunDir[i] *= s;
    a.sunColor[i] *= s;
    a.zenith[i] *= s;
    a.midCool[i] *= s;
    a.midWarm[i] *= s;
    a.horizonCool[i] *= s;
    a.horizonWarm[i] *= s;
    a.grade[i] *= s;
  }
}

void _lookTmp;

export function nearestBreak(x: number, z: number): SurfBreak {
  let best = BREAKS[0];
  let bd = Infinity;
  for (const b of BREAKS) {
    const dx = x - b.x;
    const dz = z - b.z;
    const d = dx * dx + dz * dz;
    if (d < bd) {
      bd = d;
      best = b;
    }
  }
  return best;
}

export function breakById(id: string): SurfBreak | undefined {
  return BREAKS.find((b) => b.id === id);
}

/** Pushes a point out of islands and back inside the sailable world. */
export function collideWorld(x: number, z: number): { x: number; z: number; hit: boolean } {
  let hit = false;
  for (const s of ISLANDS) {
    // The terrain meets the sea near 0.90 of the island ellipse.
    const ex = s.rx * 0.9;
    const ez = s.rz * 0.9;
    let u = (x - s.cx) / ex;
    let v = (z - s.cz) / ez;
    const m = Math.hypot(u, v);
    if (m < 1) {
      const k = 1 / Math.max(m, 1e-4);
      u *= k;
      v *= k;
      x = s.cx + u * ex;
      z = s.cz + v * ez;
      hit = true;
    }
  }
  let u = (x - WORLD.cx) / WORLD.rx;
  let v = (z - WORLD.cz) / WORLD.rz;
  const m = Math.hypot(u, v);
  if (m > 1) {
    u /= m;
    v /= m;
    x = WORLD.cx + u * WORLD.rx;
    z = WORLD.cz + v * WORLD.rz;
    hit = true;
  }
  return { x, z, hit };
}

export interface SurfHit {
  x: number;
  z: number;
  /** True when the rider ran into the wave wall. */
  hit: boolean;
  /** True when the rider crossed the open front of the rideable face. */
  catch: boolean;
}

/**
 * A breaking wave is part of the world. Its body is a wall the board bumps
 * into, with one open door: the seaward front of the rideable face. Crossing
 * that front along the face catches the wave where the board already is.
 * prevX/prevZ tell which side of the wall the board came from.
 */
export interface WaveBody {
  x0: number;
  x1: number;
  zFront: number;
  zBack: number;
  /** The open door along the seaward front (the rideable stretch). */
  doorFrom: number;
  doorTo: number;
}

/** One source of truth for where a break's body sits in the world. */
export function waveBody(b: { x: number; z: number; section: number }): WaveBody {
  return {
    x0: b.x - 26,
    x1: b.x + 216,
    zFront: b.z + 0.6,
    zBack: b.z - 24,
    doorFrom: b.x + 8,
    doorTo: b.x + b.section - 30,
  };
}

export function collideSurf(
  b: { x: number; z: number; section: number },
  x: number,
  z: number,
  prevX: number,
  prevZ: number,
  door = true,
): SurfHit {
  const { x0, x1, zFront: zF, zBack: zB, doorFrom: eMin, doorTo: eMax } = waveBody(b);
  if (x <= x0 || x >= x1 || z >= zF || z <= zB) return { x, z, hit: false, catch: false };
  if (prevZ >= zF) {
    if (door && x >= eMin && x <= eMax) return { x, z, hit: false, catch: true };
    return { x, z: zF, hit: true, catch: false };
  }
  if (prevZ <= zB) return { x, z: zB, hit: true, catch: false };
  if (prevX <= x0) return { x: x0, z, hit: true, catch: false };
  if (prevX >= x1) return { x: x1, z, hit: true, catch: false };
  // Wave re-formed around the board (should not happen): ease out the nearest side.
  const dl = x - x0;
  const dr = x1 - x;
  const df = zF - z;
  const db = z - zB;
  const m = Math.min(dl, dr, df, db);
  if (m === df) z = zF;
  else if (m === db) z = zB;
  else if (m === dl) x = x0;
  else x = x1;
  return { x, z, hit: true, catch: false };
}

// ------------------------------------------------------------------ boats

export interface BoatSpec {
  x: number;
  z: number;
  scale: number;
  yaw: number;
  bob: number;
}

export const BOATS: BoatSpec[] = [
  { x: 452, z: 126, scale: 0.9, yaw: -0.5, bob: 0.0 },
  { x: 1096, z: 78, scale: 1.02, yaw: -1.15, bob: 1.7 },
  { x: 1700, z: 148, scale: 0.96, yaw: -0.85, bob: 3.1 },
  { x: 776, z: 548, scale: 1.0, yaw: -0.4, bob: 4.6 },
  { x: 1472, z: 522, scale: 1.06, yaw: -1.0, bob: 5.8 },
  { x: 890, z: 300, scale: 0.92, yaw: 0.35, bob: 2.4 },
  { x: 1960, z: 250, scale: 1.0, yaw: 2.3, bob: 6.4 },
];

export { buildBoatMesh };
export type { MeshData };
