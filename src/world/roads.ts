import type { StreetData } from './types';

/**
 * roads.ts
 * --------
 * The drivable and walkable road network of Midtown, rebuilt from the real
 * street centerlines in MapDataset.
 *
 *  - Street blocks that belong to the same named avenue or street are chained
 *    into long corridors (W 42 St + E 42 St -> "St 42", 36 blocks -> 7th Avenue).
 *  - Corridors that cross become intersections (nodes). Every node runs a
 *    fixed-time two-phase signal: avenue group green, yellow, all-red, then
 *    cross-street group green, yellow, all-red. Avenue offsets are timed for a
 *    green wave at WAVE_SPEED, as on real NYC corridors.
 *  - Real New York one-way rules: 6th, 8th, 10th, 12th, 1st, 3rd, Lexington
 *    and Madison run north; 5th, 7th, 9th, 11th, Park and 2nd run south; even
 *    numbered streets run east and odd streets run west, with 34th and 42nd
 *    two-way. Broadway and Columbus stay two-way.
 *  - A sidewalk graph (both sides of every corridor, corner turns and
 *    crosswalks at every intersection) lets residents walk from their real
 *    home door to a real shop door and wait at the curb for the walk light.
 */

export interface P2 {
  x: number;
  z: number;
}

export type SignalState = 'green' | 'yellow' | 'red';

export interface Corridor {
  id: number;
  key: string;
  name: string;
  kind: 'avenue' | 'street';
  pts: P2[];
  cum: number[];
  len: number;
  width: number;
  lanes: number;
  /** +1: legal travel follows pts order, -1: against it, 0: two-way. */
  oneWay: 1 | -1 | 0;
  /** Free-flow target speed in m/s. */
  speed: number;
  /** Signed lateral lane offsets, metres right of the travel direction. */
  laneOffsets: number[];
  avenue: boolean;
  core: boolean;
  /** Park Ave carriageways: the side that faces the planted median (no sidewalk there). */
  medianSide?: 1 | -1;
}

export interface RoadNode {
  id: number;
  x: number;
  z: number;
  /** Corridor a is the "avenue group" (normally the avenue of the pair). */
  a: number;
  sa: number;
  b: number;
  sb: number;
  halfA: number;
  halfB: number;
  tax: number;
  taz: number;
  tbx: number;
  tbz: number;
  /** Cycle phase offset in seconds. */
  offset: number;
  signal: boolean;
  core: boolean;
}

export interface CorridorNodeRef {
  node: number;
  s: number;
}

/** One walkable sidewalk segment in the pedestrian graph. */
export interface PedVertex {
  x: number;
  z: number;
  corridor: number;
  side: 1 | -1;
  s: number;
}

/**
 * Edge kinds: 0 = plain sidewalk, 1 = corner turn, 2 = crossing a roadway.
 * For kind 2, `cross` is the corridor whose traffic must be stopped (red) and
 * `node` is the signalized intersection that controls the crossing.
 */
export interface PedEdge {
  to: number;
  w: number;
  kind: 0 | 1 | 2;
  node: number;
  cross: number;
}

export interface SidewalkSnap {
  corridor: number;
  side: 1 | -1;
  s: number;
  /** Closed point on the sidewalk line where a person leaves the doorway. */
  x: number;
  z: number;
  /** Nearest graph vertex on that sidewalk line. */
  v: number;
  /** Distance from the door to the sidewalk point, in metres. */
  dist: number;
}

export interface PedGraph {
  verts: PedVertex[];
  adj: PedEdge[][];
  edgeCount: number;
  shortestPath(from: number, to: number): number[] | null;
}

export interface RoadNetwork {
  corridors: Corridor[];
  nodes: RoadNode[];
  /** Per corridor: its intersections sorted by arc length. */
  nodesByCorridor: CorridorNodeRef[][];
  /** All corridors that share a normalized street name. */
  byKey: Map<string, number[]>;
  coreCount: number;
  /** Signal state for the corridor group at one node at absolute time t (s). */
  signalState(node: number, corridor: number, time: number): { state: SignalState; remaining: number };
  /** True while pedestrians may cross `crossed` at this node (the other group has green). */
  pedWalk(node: number, crossed: number, time: number): boolean;
  /** Snap a street door to the nearest sidewalk line and graph vertex. */
  snapDoor(x: number, z: number, streetName: string): SidewalkSnap | null;
  /** Nearest drivable corridor point, used as a fallback for off-grid doors. */
  nearestCorridor(x: number, z: number): { corridor: number; s: number; dist: number } | null;
  sample(corridor: number, s: number): { x: number; z: number; tx: number; tz: number };
  /** World point on the sidewalk of `corridor` at arc length s. */
  sidewalkPoint(corridor: number, side: 1 | -1, s: number): { x: number; z: number; tx: number; tz: number };
  /** World point on a travel lane. */
  lanePoint(corridor: number, s: number, dir: 1 | -1, laneOffset: number): { x: number; z: number };
  ped: PedGraph;
}

export const SIDEWALK_OFFSET = 2.35;
export const SIGNAL_CYCLE = 40;
/** Avenue green-wave speed in m/s (~22 mph). */
export const WAVE_SPEED = 10;
/** Avenue group: green [0,16), yellow [16,19), all-red [19,21). */
export const GROUP_A = { greenEnd: 16, yellowEnd: 19 };
/** Cross-street group: green [21,35), yellow [35,38), all-red [38,40). */
export const GROUP_B = { greenStart: 21, greenEnd: 35, yellowEnd: 38 };

const JOIN_TOL = 16;
const MIN_CORRIDOR_LEN = 45;
const NODE_LIMIT = 1470;
const ROUTE_LIMIT = 1480;
/** Busy Midtown core: 8th Avenue to Park Avenue, Times Square to 34th Street. */
const CORE = { minX: -300, maxX: 820, minZ: -560, maxZ: 1120 };

function clamp(v: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, v));
}

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash2(x: number, z: number): number {
  const s = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453;
  return s - Math.floor(s);
}

export function normStreetName(name: string): string {
  let s = name.trim().replace(/\s+/g, ' ');
  const m = /^([WE])\s+(\d+)\s+St$/i.exec(s);
  if (m) return `St ${Number(m[2])}`;
  if (/^Park Ave/i.test(s)) return 'Park Ave';
  if (/^Broadway/i.test(s)) return 'Broadway';
  return s;
}

function parsePoints(pts: number[]): P2[] {
  const out: P2[] = [];
  for (let i = 0; i + 1 < pts.length; i += 2) {
    const x = pts[i];
    const z = pts[i + 1];
    if (!Number.isFinite(x) || !Number.isFinite(z)) continue;
    const prev = out[out.length - 1];
    if (prev && Math.hypot(prev.x - x, prev.z - z) < 0.05) continue;
    out.push({ x, z });
  }
  return out;
}

function cumulative(pts: P2[]): { cum: number[]; len: number } {
  const cum = [0];
  for (let i = 1; i < pts.length; i++) {
    cum.push(cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z));
  }
  return { cum, len: cum[cum.length - 1] ?? 0 };
}

function median(values: number[]): number {
  if (values.length === 0) return 16;
  const sorted = values.slice().sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

/* -------------------------------------------------------------------------- */
/* Corridor chaining                                                          */
/* -------------------------------------------------------------------------- */

interface Chain {
  pts: P2[];
  widths: number[];
  lanes: number[];
  names: string[];
  /** Set when the street-name one-way rule must not decide the direction. */
  oneWay?: 1 | -1 | 0;
}

function endDir(pts: P2[], atEnd: boolean): P2 {
  if (atEnd) {
    const a = pts[Math.max(0, pts.length - 2)];
    const b = pts[pts.length - 1];
    const l = Math.hypot(b.x - a.x, b.z - a.z) || 1;
    return { x: (b.x - a.x) / l, z: (b.z - a.z) / l };
  }
  const a = pts[0];
  const b = pts[1];
  const l = Math.hypot(b.x - a.x, b.z - a.z) || 1;
  return { x: (b.x - a.x) / l, z: (b.z - a.z) / l };
}

function tryJoin(a: Chain, b: Chain): Chain | null {
  const a0 = a.pts[0];
  const a1 = a.pts[a.pts.length - 1];
  const b0 = b.pts[0];
  const b1 = b.pts[b.pts.length - 1];
  const tol = JOIN_TOL;
  const aEnd = endDir(a.pts, true);
  const aStart = endDir(a.pts, false);
  const bEnd = endDir(b.pts, true);
  const bStart = endDir(b.pts, false);
  const merge = (pts: P2[]): Chain => ({
    pts,
    widths: [...a.widths, ...b.widths],
    lanes: [...a.lanes, ...b.lanes],
    names: [...a.names, ...b.names],
  });
  if (Math.hypot(a1.x - b0.x, a1.z - b0.z) <= tol && aEnd.x * bStart.x + aEnd.z * bStart.z > 0.45) {
    return merge([...a.pts, ...b.pts.slice(1)]);
  }
  if (Math.hypot(a1.x - b1.x, a1.z - b1.z) <= tol && aEnd.x * -bEnd.x + aEnd.z * -bEnd.z > 0.45) {
    return merge([...a.pts, ...b.pts.slice().reverse().slice(1)]);
  }
  if (Math.hypot(a0.x - b1.x, a0.z - b1.z) <= tol && aStart.x * bEnd.x + aStart.z * bEnd.z > 0.45) {
    return merge([...b.pts, ...a.pts.slice(1)]);
  }
  if (Math.hypot(a0.x - b0.x, a0.z - b0.z) <= tol && -(aStart.x * bStart.x + aStart.z * bStart.z) > 0.45) {
    return merge([...b.pts.slice().reverse(), ...a.pts.slice(1)]);
  }
  return null;
}

const EXCLUDED_NAME = /lincoln|tunnel|underpass|\bpath\b|central park (exit|entrance)|queens midtown|approach|\bramp\b|\bexit\b|\bentrance\b/i;

/* -------------------------------------------------------------------------- */
/* Park Avenue repair                                                         */
/* -------------------------------------------------------------------------- */

/**
 * Park Ave is one straight 140 ft boulevard whose planted malls trace
 * x = 1002.432 - 0.55321 z from 62nd St down to 30th St. The street-centerline
 * extract is clean north of 42nd St (two carriageways, with the viaduct
 * looping around Grand Central), but south of 42nd St it digitises the median
 * as three to five overlapping, crossing "roadways" 9-13 m wide. Those made
 * the avenue a ~30 m slab of asphalt with lanes on top of each other. Raw
 * pieces south of 42nd St are dropped here and two straight carriageways are
 * generated on either side of the malls instead (west: southbound, east:
 * northbound, as the real avenue runs).
 */
const PARK_X0 = 1002.432;
const PARK_SLOPE = -0.55321;
/** Unit tangent pointing south along the avenue, and the unit normal pointing east. */
const PARK_TX = -0.48405;
const PARK_TZ = 0.87497;
const PARK_NX = 0.87497;
const PARK_NZ = 0.48405;
/** Axis position (metres, measured from z = 0) of the 42nd St crossing. */
const PARK_42_ALONG = 620;
const PARK_SOUTH_Z0 = 528;
/** 32nd St: south of it the avenue narrows to Park Ave South (one 18.5 m roadway). */
const PARK_SOUTH_Z1 = 1238;
const PARK_ROAD_OFFSET = 11.0;
const PARK_ROAD_WIDTH = 12.6;
const PARK_ROAD_LANES = 3;
const PARK_AVE_SOUTH_WIDTH = 18.5;
const PARK_AVE_SOUTH_END = 1384;

function parkAlong(x: number, z: number): number {
  return (x - PARK_X0) * PARK_TX + z * PARK_TZ;
}

function parkLateral(x: number, z: number): number {
  return (x - (PARK_X0 + PARK_SLOPE * z)) * PARK_NX;
}

function parkPoint(z: number, lat: number): P2 {
  return { x: PARK_X0 + PARK_SLOPE * z + lat * PARK_NX, z: z + lat * PARK_NZ };
}

/**
 * The rebuilt south Park Ave: two 12.6 m carriageways (3 lanes each) either
 * side of the malls from 42nd St to 32nd St, then Park Ave South as one
 * 18.5 m two-way roadway down to 30th St (the narrower avenue south of 32nd).
 */
function parkSouthChains(): Chain[] {
  const out: Chain[] = [];
  const sides: Array<{ lat: number; oneWay: 1 | -1 }> = [
    { lat: PARK_ROAD_OFFSET, oneWay: -1 }, // east roadway: northbound
    { lat: -PARK_ROAD_OFFSET, oneWay: 1 }, // west roadway: southbound
  ];
  for (const side of sides) {
    out.push({
      pts: [parkPoint(PARK_SOUTH_Z0, side.lat), parkPoint(PARK_SOUTH_Z1, side.lat)],
      widths: [PARK_ROAD_WIDTH],
      lanes: [PARK_ROAD_LANES],
      names: ['Park Ave'],
      oneWay: side.oneWay,
    });
  }
  out.push({
    pts: [parkPoint(PARK_SOUTH_Z1, 0), parkPoint(PARK_AVE_SOUTH_END, 0)],
    widths: [PARK_AVE_SOUTH_WIDTH],
    lanes: [6],
    names: ['Park Ave S'],
    oneWay: 0,
  });
  return out;
}

function buildCorridors(streets: StreetData[]): Corridor[] {
  const groups = new Map<string, StreetData[]>();
  for (const s of streets) {
    if (s.kind !== 'avenue' && s.kind !== 'street') continue;
    if (EXCLUDED_NAME.test(s.name)) continue;
    if (!(s.width >= 5.5)) continue;
    const key = normStreetName(s.name);
    // Park Ave south of 42nd St is rebuilt from the clean axis below. The
    // remaining raw pieces are split into the east (northbound) and west
    // (southbound) carriageways so the viaduct loop around Grand Central
    // cannot chain the two directions into one U-shaped corridor.
    let groupKey = key;
    if (key === 'Park Ave') {
      const pts = parsePoints(s.pts);
      if (pts.length >= 2) {
        const a = pts[0];
        const b = pts[pts.length - 1];
        const mx = (a.x + b.x) * 0.5;
        const mz = (a.z + b.z) * 0.5;
        if (parkAlong(mx, mz) > PARK_42_ALONG + 6) continue;
        groupKey = parkLateral(mx, mz) >= 0 ? 'Park Ave|E' : 'Park Ave|W';
      }
    }
    const list = groups.get(groupKey);
    if (list) list.push(s);
    else groups.set(groupKey, [s]);
  }

  const corridors: Corridor[] = [];
  for (const [groupKey, segs] of groups) {
    const key = groupKey.startsWith('Park Ave|') ? 'Park Ave' : groupKey;
    let chains: Chain[] = [];
    for (const s of segs) {
      const pts = parsePoints(s.pts);
      if (pts.length < 2) continue;
      chains.push({ pts, widths: [s.width], lanes: [s.lanes], names: [s.name] });
    }
    // Greedily join chains end to end. Same-named blocks form one long street.
    let joined = true;
    while (joined) {
      joined = false;
      for (let i = 0; i < chains.length && !joined; i++) {
        for (let j = i + 1; j < chains.length && !joined; j++) {
          const merged = tryJoin(chains[i], chains[j]);
          if (merged) {
            chains[i] = merged;
            chains.splice(j, 1);
            joined = true;
          }
        }
      }
    }
    if (groupKey === 'Park Ave|E') chains.push(...parkSouthChains());
    for (const chain of chains) {
      const { cum, len } = cumulative(chain.pts);
      if (len < MIN_CORRIDOR_LEN) continue;
      const width = clamp(median(chain.widths), 7, 30);
      const kind: Corridor['kind'] = median(sortKind(segs)) === 0 ? 'avenue' : 'street';
      const nameCounts = new Map<string, number>();
      for (const n of chain.names) nameCounts.set(n, (nameCounts.get(n) ?? 0) + 1);
      let name = chain.names[0];
      let best = 0;
      for (const [n, c] of nameCounts) if (c > best) { best = c; name = n; }
      const avenue = kind === 'avenue';
      const dir = oneWayRule(key, avenue);
      let oneWay: 1 | -1 | 0 = 0;
      if (chain.oneWay !== undefined) {
        oneWay = chain.oneWay;
      } else if (dir) {
        const a = chain.pts[0];
        const b = chain.pts[chain.pts.length - 1];
        const dot = (b.x - a.x) * dir.x + (b.z - a.z) * dir.z;
        if (Math.abs(dot) > 0.5) oneWay = dot >= 0 ? 1 : -1;
      }
      // Lateral offset of the chain from the Park Ave axis (median of three samples).
      let parkLat = 0;
      if (key === 'Park Ave') {
        const lats = [0.3, 0.5, 0.7].map((f) => {
          const q = sampleRaw({ pts: chain.pts, cum, len } as Corridor, len * f);
          return parkLateral(q.x, q.z);
        });
        lats.sort((a, b) => a - b);
        parkLat = lats[1] ?? 0;
      }
      // Park Ave is two-way: the east roadway runs north, the west roadway
      // runs south, whichever way the raw points happen to be ordered. The
      // single Park Ave South roadway on the axis keeps its own rule (two-way).
      if (key === 'Park Ave' && Math.abs(parkLat) >= 4) {
        const a = chain.pts[0];
        const b = chain.pts[chain.pts.length - 1];
        const northDot = (b.x - a.x) * -PARK_TX + (b.z - a.z) * -PARK_TZ;
        const north: 1 | -1 = northDot >= 0 ? 1 : -1;
        oneWay = parkLat >= 0 ? north : north === 1 ? -1 : 1;
      }
      const laneOffsets = makeLaneOffsets(width, oneWay);
      let core = false;
      for (const p of chain.pts) {
        if (p.x >= CORE.minX && p.x <= CORE.maxX && p.z >= CORE.minZ && p.z <= CORE.maxZ) {
          core = true;
          break;
        }
      }
      const corridor: Corridor = {
        id: corridors.length,
        key,
        name,
        kind,
        pts: chain.pts,
        cum,
        len,
        width,
        lanes: Math.max(1, Math.round(median(chain.lanes))),
        oneWay,
        speed: avenue ? (oneWay === 0 ? 8.8 : 10.2) : oneWay === 0 ? 7.6 : 8.2,
        laneOffsets,
        avenue,
        core,
      };
      // Park Ave carriageways: remember which side faces the planted median so
      // no sidewalk band is laid over the malls (they are raised islands).
      if (key === 'Park Ave' && Math.abs(parkLat) >= 4 && Math.abs(parkLat) <= 24) {
        const q = sampleRaw(corridor, len * 0.5);
        // Side +1 is right of travel. The median lies toward the axis.
        const dot = -q.tz * -Math.sign(parkLat) * PARK_NX + q.tx * -Math.sign(parkLat) * PARK_NZ;
        corridor.medianSide = dot >= 0 ? 1 : -1;
      }
      corridors.push(corridor);
    }
  }
  return corridors;
}

function sortKind(segs: StreetData[]): number[] {
  // just a stable way to recover the majority kind of a chain's name group
  return segs.map((s) => (s.kind === 'avenue' ? 0 : 1));
}

const NORTHBOUND = new Set(['1st Avenue', '3rd Avenue', 'Ave Of The Americas', '8th Avenue', '10th Avenue', '12th Avenue', 'Lexington Ave', 'Madison Ave']);
const SOUTHBOUND = new Set(['2nd Avenue', 'Park Ave', '5th Avenue', '7th Avenue', '9th Avenue', '11th Avenue']);
const TWO_WAY_STREETS = new Set([14, 23, 34, 42, 57, 59, 65, 66, 72, 79, 86, 96]);

function oneWayRule(key: string, avenue: boolean): P2 | null {
  if (avenue) {
    if (NORTHBOUND.has(key)) return { x: 0, z: -1 };
    if (SOUTHBOUND.has(key)) return { x: 0, z: 1 };
    return null;
  }
  const m = /^St (\d+)$/.exec(key);
  if (!m) return null;
  const n = Number(m[1]);
  if (TWO_WAY_STREETS.has(n)) return null;
  return n % 2 === 0 ? { x: 1, z: 0 } : { x: -1, z: 0 };
}

export function makeLaneOffsets(width: number, oneWay: 1 | -1 | 0): number[] {
  if (oneWay !== 0) {
    const n = clamp(Math.round((width - 4.6) / 3.2), 1, 5);
    const out: number[] = [];
    for (let i = 0; i < n; i++) out.push(Number(((i - (n - 1) / 2) * 3.2).toFixed(2)));
    return out;
  }
  const maxOffset = width * 0.5 - 2.15;
  const out = [1.25, 4.2, 7.15].filter((o) => o <= maxOffset);
  if (out.length === 0) out.push(Number(Math.max(0.85, width * 0.5 - 2.4).toFixed(2)));
  return out;
}

/* -------------------------------------------------------------------------- */
/* Sampling helpers                                                           */
/* -------------------------------------------------------------------------- */

function sampleRaw(c: Corridor, s: number): { x: number; z: number; tx: number; tz: number } {
  const cum = c.cum;
  const pts = c.pts;
  const clamped = clamp(s, 0, c.len);
  let lo = 0;
  let hi = cum.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (cum[mid] <= clamped) lo = mid;
    else hi = mid;
  }
  const i = Math.max(0, Math.min(pts.length - 2, lo));
  const a = pts[i];
  const b = pts[i + 1];
  const segLen = Math.max(1e-6, cum[i + 1] - cum[i]);
  const t = clamp((clamped - cum[i]) / segLen, 0, 1);
  const tx = (b.x - a.x) / segLen;
  const tz = (b.z - a.z) / segLen;
  return { x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t, tx, tz };
}

function closestOnCorridor(c: Corridor, x: number, z: number): { s: number; dist: number } {
  let bestS = 0;
  let bestD = Infinity;
  for (let i = 0; i + 1 < c.pts.length; i++) {
    const a = c.pts[i];
    const b = c.pts[i + 1];
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const l2 = dx * dx + dz * dz;
    const t = l2 < 1e-9 ? 0 : clamp(((x - a.x) * dx + (z - a.z) * dz) / l2, 0, 1);
    const px = a.x + dx * t;
    const pz = a.z + dz * t;
    const d = Math.hypot(x - px, z - pz);
    if (d < bestD) {
      bestD = d;
      bestS = c.cum[i] + Math.sqrt(l2) * t;
    }
  }
  return { s: bestS, dist: bestD };
}

/* -------------------------------------------------------------------------- */
/* Intersections                                                              */
/* -------------------------------------------------------------------------- */

function segIntersect(ax: number, az: number, bx: number, bz: number, cx: number, cz: number, dx: number, dz: number): { x: number; z: number; t: number; u: number } | null {
  const d1x = bx - ax;
  const d1z = bz - az;
  const d2x = dx - cx;
  const d2z = dz - cz;
  const den = d1x * d2z - d1z * d2x;
  if (Math.abs(den) < 1e-7) return null;
  const t = ((cx - ax) * d2z - (cz - az) * d2x) / den;
  const u = ((cx - ax) * d1z - (cz - az) * d1x) / den;
  if (t < -0.004 || t > 1.004 || u < -0.004 || u > 1.004) return null;
  return { x: ax + d1x * t, z: az + d1z * t, t: clamp(t, 0, 1), u: clamp(u, 0, 1) };
}

interface RawNode {
  a: number;
  sa: number;
  b: number;
  sb: number;
  x: number;
  z: number;
  ax: number; az: number; bx: number; bz: number;
}

function buildNodes(corridors: Corridor[]): RawNode[] {
  const raw: RawNode[] = [];
  const boxes = corridors.map((c) => {
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;
    for (const p of c.pts) {
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.z < minZ) minZ = p.z;
      if (p.z > maxZ) maxZ = p.z;
    }
    return { minX, maxX, minZ, maxZ };
  });
  const seen = new Set<string>();
  for (let i = 0; i < corridors.length; i++) {
    const A = corridors[i];
    const ba = boxes[i];
    for (let j = i + 1; j < corridors.length; j++) {
      const B = corridors[j];
      if (A.key === B.key) continue;
      const bb = boxes[j];
      if (ba.maxX < bb.minX || bb.maxX < ba.minX || ba.maxZ < bb.minZ || bb.maxZ < ba.minZ) continue;
      const pairKey = i < j ? `${i}|${j}` : `${j}|${i}`;
      if (seen.has(pairKey)) continue;
      let found = false;
      for (let ea = 0; ea + 1 < A.pts.length && !found; ea++) {
        const p0 = A.pts[ea];
        const p1 = A.pts[ea + 1];
        if (Math.max(p0.x, p1.x) < bb.minX || Math.min(p0.x, p1.x) > bb.maxX) continue;
        if (Math.max(p0.z, p1.z) < bb.minZ || Math.min(p0.z, p1.z) > bb.maxZ) continue;
        for (let eb = 0; eb + 1 < B.pts.length && !found; eb++) {
          const q0 = B.pts[eb];
          const q1 = B.pts[eb + 1];
          const hit = segIntersect(p0.x, p0.z, p1.x, p1.z, q0.x, q0.z, q1.x, q1.z);
          if (!hit) continue;
          if (Math.abs(hit.x) > NODE_LIMIT || Math.abs(hit.z) > NODE_LIMIT) continue;
          const lenA = Math.hypot(p1.x - p0.x, p1.z - p0.z) || 1;
          const lenB = Math.hypot(q1.x - q0.x, q1.z - q0.z) || 1;
          const ta = A.cum[ea] + lenA * hit.t;
          const tb = B.cum[eb] + lenB * hit.u;
          // Prefer the avenue as corridor "a" so signals coordinate on avenues.
          let a = i;
          let b = j;
          let sa = ta;
          let sb = tb;
          let tax = (p1.x - p0.x) / lenA;
          let taz = (p1.z - p0.z) / lenA;
          let tbx = (q1.x - q0.x) / lenB;
          let tbz = (q1.z - q0.z) / lenB;
          if (!A.avenue && B.avenue) {
            a = j;
            b = i;
            sa = tb;
            sb = ta;
            tax = (q1.x - q0.x) / lenB;
            taz = (q1.z - q0.z) / lenB;
            tbx = (p1.x - p0.x) / lenA;
            tbz = (p1.z - p0.z) / lenA;
          }
          raw.push({ a, b, sa, sb, x: hit.x, z: hit.z, ax: tax, az: taz, bx: tbx, bz: tbz });
          found = true;
        }
      }
      if (found) seen.add(pairKey);
    }
  }
  // Collapse two crossings of the same corridor pair that sit within 14 m of
  // each other (dual carriageways, split blocks) into one intersection.
  const grouped: RawNode[] = [];
  for (const n of raw) {
    const dup = grouped.find((g) => {
      if (!((g.a === n.a && g.b === n.b) || (g.a === n.b && g.b === n.a))) return false;
      if (Math.hypot(g.x - n.x, g.z - n.z) > 14) return false;
      if (g.a === n.a && g.b === n.b) return Math.abs(g.sa - n.sa) < 22 && Math.abs(g.sb - n.sb) < 22;
      return true;
    });
    if (!dup) grouped.push(n);
  }
  return grouped;
}

/* -------------------------------------------------------------------------- */
/* Builder                                                                    */
/* -------------------------------------------------------------------------- */

export function buildRoadNetwork(streets: StreetData[]): RoadNetwork {
  const corridors = buildCorridors(streets);
  const rawNodes = buildNodes(corridors);

  const nodes: RoadNode[] = [];
  const nodesByCorridor: CorridorNodeRef[][] = corridors.map(() => []);
  for (const r of rawNodes) {
    const A = corridors[r.a];
    const B = corridors[r.b];
    const node: RoadNode = {
      id: nodes.length,
      x: Number(r.x.toFixed(3)),
      z: Number(r.z.toFixed(3)),
      a: r.a,
      sa: Number(r.sa.toFixed(3)),
      b: r.b,
      sb: Number(r.sb.toFixed(3)),
      halfA: A.width * 0.5,
      halfB: B.width * 0.5,
      tax: r.ax,
      taz: r.az,
      tbx: r.bx,
      tbz: r.bz,
      offset: 0,
      signal: true,
      core: r.x >= CORE.minX && r.x <= CORE.maxX && r.z >= CORE.minZ && r.z <= CORE.maxZ,
    };
    if (A.avenue || A.oneWay !== 0) {
      const sTravel = A.oneWay === -1 ? A.len - node.sa : node.sa;
      node.offset = ((-(sTravel / WAVE_SPEED) % SIGNAL_CYCLE) + SIGNAL_CYCLE) % SIGNAL_CYCLE;
    } else {
      node.offset = hash2(node.x, node.z) * SIGNAL_CYCLE;
    }
    nodes.push(node);
    nodesByCorridor[r.a].push({ node: node.id, s: node.sa });
    nodesByCorridor[r.b].push({ node: node.id, s: node.sb });
  }
  for (const list of nodesByCorridor) list.sort((p, q) => p.s - q.s);

  const byKey = new Map<string, number[]>();
  for (const c of corridors) {
    const list = byKey.get(c.key);
    if (list) list.push(c.id);
    else byKey.set(c.key, [c.id]);
  }

  const sample = (corridor: number, s: number) => sampleRaw(corridors[corridor], s);
  const sidewalkPoint = (corridor: number, side: 1 | -1, s: number) => {
    const p = sampleRaw(corridors[corridor], s);
    const w = corridors[corridor].width * 0.5 + SIDEWALK_OFFSET;
    // right of the polyline direction: (-tz, tx)
    return { x: p.x + -p.tz * w * side, z: p.z + p.tx * w * side, tx: p.tx, tz: p.tz };
  };
  const lanePoint = (corridor: number, s: number, dir: 1 | -1, laneOffset: number) => {
    const p = sampleRaw(corridors[corridor], s);
    const lat = dir * laneOffset;
    return { x: p.x + -p.tz * lat, z: p.z + p.tx * lat };
  };

  const signalState = (nodeId: number, corridor: number, time: number): { state: SignalState; remaining: number } => {
    const node = nodes[nodeId];
    if (!node || !node.signal) return { state: 'green', remaining: 1 };
    let t = (time + node.offset) % SIGNAL_CYCLE;
    if (t < 0) t += SIGNAL_CYCLE;
    if (corridor === node.a) {
      if (t < GROUP_A.greenEnd) return { state: 'green', remaining: GROUP_A.greenEnd - t };
      if (t < GROUP_A.yellowEnd) return { state: 'yellow', remaining: GROUP_A.yellowEnd - t };
      return { state: 'red', remaining: SIGNAL_CYCLE - t };
    }
    if (corridor === node.b) {
      if (t < GROUP_B.greenStart) return { state: 'red', remaining: GROUP_B.greenStart - t };
      if (t < GROUP_B.greenEnd) return { state: 'green', remaining: GROUP_B.greenEnd - t };
      if (t < GROUP_B.yellowEnd) return { state: 'yellow', remaining: GROUP_B.yellowEnd - t };
      return { state: 'red', remaining: SIGNAL_CYCLE - t };
    }
    return { state: 'red', remaining: 1 };
  };

  /**
   * True while pedestrians may start crossing `crossed` at this node: the
   * crossed corridor must be red and the parallel corridor green or yellow
   * (flashing walk clearance). Callers also check the remaining time against
   * the crossing length.
   */
  const pedWalk = (nodeId: number, crossed: number, time: number): boolean => {
    const node = nodes[nodeId];
    if (!node) return true;
    let t = (time + node.offset) % SIGNAL_CYCLE;
    if (t < 0) t += SIGNAL_CYCLE;
    if (crossed === node.a) return t >= GROUP_B.greenStart && t < GROUP_B.yellowEnd;
    if (crossed === node.b) return t >= 0 && t < GROUP_A.yellowEnd;
    return true;
  };

  /* ------------------------- Sidewalk graph ------------------------------ */

  const pedVerts: PedVertex[] = [];
  const pedAdj: PedEdge[][] = [];
  interface Station {
    s: number;
    v: number;
    node: number;
    end: number;
  }
  // Per corridor: [side -1, side +1] station lists along its sidewalks.
  const stations: Array<[Station[], Station[]]> = corridors.map(() => [[], []]);

  const addVertex = (corridor: number, side: 1 | -1, s: number): number => {
    const p = sidewalkPoint(corridor, side, s);
    const v = pedVerts.length;
    pedVerts.push({ x: p.x, z: p.z, corridor, side, s });
    pedAdj.push([]);
    return v;
  };
  const station = (corridor: number, side: 1 | -1, sRaw: number, node: number, end: number): number => {
    const c = corridors[corridor];
    const s = clamp(sRaw, 0.4, c.len - 0.4);
    const list = stations[corridor][side > 0 ? 1 : 0];
    for (const st of list) {
      if (Math.abs(st.s - s) < 1.2) return st.v;
    }
    const v = addVertex(corridor, side, s);
    list.push({ s, v, node, end });
    return v;
  };

  interface PendingEdge {
    a: number;
    b: number;
    w: number;
    kind: 0 | 1 | 2;
    node: number;
    cross: number;
  }
  const pending: PendingEdge[] = [];
  const addEdge = (a: number, b: number, w: number, kind: 0 | 1 | 2, node: number, cross: number): void => {
    if (a === b) return;
    pending.push({ a, b, w, kind, node, cross });
  };

  for (const node of nodes) {
    const deltaA = node.halfB + SIDEWALK_OFFSET + 1.0;
    const deltaB = node.halfA + SIDEWALK_OFFSET + 1.0;
    // Corner turns: 4 corners join A's sidewalk with B's sidewalk.
    for (const sideA of [-1, 1] as const) {
      for (const sideB of [-1, 1] as const) {
        const vA = station(node.a, sideA, node.sa + sideB * deltaA, node.id, sideB);
        const vB = station(node.b, sideB, node.sb - sideA * deltaB, node.id, -sideA);
        const w = Math.hypot(pedVerts[vA].x - pedVerts[vB].x, pedVerts[vA].z - pedVerts[vB].z);
        addEdge(vA, vB, w, 1, node.id, -1);
      }
    }
    // Crosswalks across A (two of them, on both sides of B) and across B.
    for (const end of [-1, 1] as const) {
      const aPos = station(node.a, 1, node.sa + end * deltaA, node.id, end);
      const aNeg = station(node.a, -1, node.sa + end * deltaA, node.id, end);
      const wA = Math.hypot(pedVerts[aPos].x - pedVerts[aNeg].x, pedVerts[aPos].z - pedVerts[aNeg].z);
      addEdge(aPos, aNeg, wA, 2, node.id, node.a);
      const bPos = station(node.b, 1, node.sb + end * deltaB, node.id, end);
      const bNeg = station(node.b, -1, node.sb + end * deltaB, node.id, end);
      const wB = Math.hypot(pedVerts[bPos].x - pedVerts[bNeg].x, pedVerts[bPos].z - pedVerts[bNeg].z);
      addEdge(bPos, bNeg, wB, 2, node.id, node.b);
    }
  }

  // Sidewalk edges: connect consecutive stations on each (corridor, side).
  for (let c = 0; c < corridors.length; c++) {
    for (let si = 0; si < 2; si++) {
      const list = stations[c][si];
      list.sort((p, q) => p.s - q.s);
      for (let i = 0; i + 1 < list.length; i++) {
        const p = list[i];
        const q = list[i + 1];
        if (Math.abs(q.s - p.s) < 0.05) continue;
        const w = Math.hypot(pedVerts[p.v].x - pedVerts[q.v].x, pedVerts[p.v].z - pedVerts[q.v].z);
        if (p.node >= 0 && p.node === q.node && p.end !== q.end) {
          const node = nodes[p.node];
          const other = node.a === c ? node.b : node.a;
          addEdge(p.v, q.v, w, 2, p.node, other);
        } else {
          addEdge(p.v, q.v, w, 0, -1, -1);
        }
      }
    }
  }

  for (const e of pending) {
    pedAdj[e.a].push({ to: e.b, w: e.w, kind: e.kind, node: e.node, cross: e.cross });
    pedAdj[e.b].push({ to: e.a, w: e.w, kind: e.kind, node: e.node, cross: e.cross });
  }

  /* ------------------------------ A* search ------------------------------- */

  const V = pedVerts.length;
  const gScore = new Float64Array(V);
  const fScore = new Float64Array(V);
  const cameFrom = new Int32Array(V);
  const stamp = new Int32Array(V);
  const closed = new Int32Array(V);
  let searchId = 0;
  const heap: number[] = [];
  const pathCache = new Map<string, number[] | null>();

  const heapPush = (v: number): void => {
    heap.push(v);
    let i = heap.length - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (fScore[heap[parent]] <= fScore[heap[i]]) break;
      const tmp = heap[parent];
      heap[parent] = heap[i];
      heap[i] = tmp;
      i = parent;
    }
  };
  const heapPop = (): number => {
    const top = heap[0];
    const last = heap.pop() as number;
    if (heap.length > 0) {
      heap[0] = last;
      let i = 0;
      for (;;) {
        const l = i * 2 + 1;
        const r = l + 1;
        let m = i;
        if (l < heap.length && fScore[heap[l]] < fScore[heap[m]]) m = l;
        if (r < heap.length && fScore[heap[r]] < fScore[heap[m]]) m = r;
        if (m === i) break;
        const tmp = heap[m];
        heap[m] = heap[i];
        heap[i] = tmp;
        i = m;
      }
    }
    return top;
  };

  const shortestPath = (from: number, to: number): number[] | null => {
    if (from === to) return [from];
    if (from < 0 || to < 0 || from >= V || to >= V) return null;
    const key = from < to ? `${from}:${to}` : `${to}:${from}`;
    const cached = pathCache.get(key);
    if (cached !== undefined) return cached ? (cached[0] === from ? cached : cached.slice().reverse()) : null;
    searchId += 1;
    heap.length = 0;
    const tx = pedVerts[to].x;
    const tz = pedVerts[to].z;
    gScore[from] = 0;
    fScore[from] = Math.hypot(pedVerts[from].x - tx, pedVerts[from].z - tz);
    cameFrom[from] = -1;
    stamp[from] = searchId;
    heapPush(from);
    let found = false;
    let guard = 0;
    while (heap.length > 0 && guard++ < 40000) {
      const cur = heapPop();
      if (closed[cur] === searchId) continue;
      closed[cur] = searchId;
      if (cur === to) {
        found = true;
        break;
      }
      const edges = pedAdj[cur];
      for (let k = 0; k < edges.length; k++) {
        const e = edges[k];
        if (closed[e.to] === searchId) continue;
        const tentative = gScore[cur] + e.w;
        if (stamp[e.to] !== searchId || tentative < gScore[e.to]) {
          stamp[e.to] = searchId;
          gScore[e.to] = tentative;
          cameFrom[e.to] = cur;
          fScore[e.to] = tentative + Math.hypot(pedVerts[e.to].x - tx, pedVerts[e.to].z - tz);
          heapPush(e.to);
        }
      }
    }
    let result: number[] | null = null;
    if (found) {
      const path: number[] = [];
      let cur = to;
      let guard2 = 0;
      while (cur >= 0 && guard2++ < 100000) {
        path.push(cur);
        if (cur === from) break;
        cur = cameFrom[cur];
      }
      path.reverse();
      result = path;
    }
    if (pathCache.size > 24000) pathCache.clear();
    pathCache.set(key, result);
    return result;
  };

  const ped: PedGraph = {
    verts: pedVerts,
    adj: pedAdj,
    edgeCount: pending.length,
    shortestPath,
  };

  /* ------------------------------ Door snaps ------------------------------ */

  /** Grid index of corridor edges for fast fallback nearest-corridor queries. */
  const GRID = 96;
  const edgeGrid = new Map<string, Array<{ c: number; i: number }>>();
  for (const c of corridors) {
    for (let i = 0; i + 1 < c.pts.length; i++) {
      const p = c.pts[i];
      const q = c.pts[i + 1];
      const x0 = Math.floor(Math.min(p.x, q.x) / GRID);
      const x1 = Math.floor(Math.max(p.x, q.x) / GRID);
      const z0 = Math.floor(Math.min(p.z, q.z) / GRID);
      const z1 = Math.floor(Math.max(p.z, q.z) / GRID);
      for (let ix = x0; ix <= x1; ix++) {
        for (let iz = z0; iz <= z1; iz++) {
          const k = `${ix}|${iz}`;
          const list = edgeGrid.get(k);
          if (list) list.push({ c: c.id, i });
          else edgeGrid.set(k, [{ c: c.id, i }]);
        }
      }
    }
  }

  const nearestCorridorPointInCell = (x: number, z: number, cellX: number, cellZ: number, best: { corridor: number; s: number; dist: number }): void => {
    const list = edgeGrid.get(`${cellX}|${cellZ}`);
    if (!list) return;
    for (const ref of list) {
      const c = corridors[ref.c];
      const a = c.pts[ref.i];
      const b = c.pts[ref.i + 1];
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const l2 = dx * dx + dz * dz;
      const t = l2 < 1e-9 ? 0 : clamp(((x - a.x) * dx + (z - a.z) * dz) / l2, 0, 1);
      const d = Math.hypot(x - (a.x + dx * t), z - (a.z + dz * t));
      if (d < best.dist) {
        best.dist = d;
        best.corridor = c.id;
        best.s = c.cum[ref.i] + Math.sqrt(l2) * t;
      }
    }
  };

  const nearestCorridor = (x: number, z: number): { corridor: number; s: number; dist: number } | null => {
    const best = { corridor: -1, s: 0, dist: Infinity };
    const cx = Math.floor(x / GRID);
    const cz = Math.floor(z / GRID);
    for (let ring = 0; ring <= 8; ring++) {
      for (let ix = cx - ring; ix <= cx + ring; ix++) {
        for (let iz = cz - ring; iz <= cz + ring; iz++) {
          if (Math.max(Math.abs(ix - cx), Math.abs(iz - cz)) !== ring) continue;
          nearestCorridorPointInCell(x, z, ix, iz, best);
        }
      }
      // One more ring after the first hit so a closer parallel road is never missed.
      if (best.corridor >= 0 && ring >= 1) break;
    }
    return best.corridor >= 0 ? best : null;
  };

  const snapDoor = (x: number, z: number, streetName: string): SidewalkSnap | null => {
    const key = normStreetName(streetName || '');
    let cands = byKey.get(key);
    if (!cands || cands.length === 0) {
      const near = nearestCorridor(x, z);
      if (!near) return null;
      cands = [near.corridor];
    }
    let best: SidewalkSnap | null = null;
    for (const cid of cands) {
      const c = corridors[cid];
      const { s } = closestOnCorridor(c, x, z);
      const p = sampleRaw(c, s);
      const rx = -p.tz;
      const rz = p.tx;
      const signed = (x - p.x) * rx + (z - p.z) * rz;
      const side: 1 | -1 = signed >= 0 ? 1 : -1;
      const sp = sidewalkPoint(cid, side, s);
      const dist = Math.hypot(x - sp.x, z - sp.z);
      if (best && dist >= best.dist) continue;
      const list = stations[cid][side > 0 ? 1 : 0];
      let v = -1;
      if (list.length > 0) {
        let lo = 0;
        let hi = list.length - 1;
        while (hi - lo > 1) {
          const mid = (lo + hi) >> 1;
          if (list[mid].s <= s) lo = mid;
          else hi = mid;
        }
        v = Math.abs(list[lo].s - s) <= Math.abs(list[hi].s - s) ? list[lo].v : list[hi].v;
      } else {
        // Corridor has no signals at all: make one vertex for this door.
        v = addVertex(cid, side, s);
        stations[cid][side > 0 ? 1 : 0].push({ s, v, node: -1, end: 0 });
      }
      best = { corridor: cid, side, s, x: sp.x, z: sp.z, v, dist };
    }
    return best;
  };

  let coreCount = 0;
  for (const n of nodes) if (n.core) coreCount += 1;

  return {
    corridors,
    nodes,
    nodesByCorridor,
    byKey,
    coreCount,
    signalState,
    pedWalk,
    snapDoor,
    nearestCorridor,
    sample,
    sidewalkPoint,
    lanePoint,
    ped,
  };
}

/**
 * True when a corridor is part of the busy Midtown core used for spawn
 * weighting (7th Avenue, Broadway, Times Square, 34th/42nd, 5th/6th Ave).
 */
export function isHeroCorridor(c: Corridor): boolean {
  if (!c.core) return false;
  if (c.key === '7th Avenue' || c.key === 'Broadway' || c.key === 'Ave Of The Americas' || c.key === '5th Avenue' || c.key === '8th Avenue') return true;
  if (c.key === 'St 34' || c.key === 'St 42') return true;
  return false;
}

export const ROAD_ROUTE_LIMIT = ROUTE_LIMIT;
