import { MeshData, buildBoatMesh } from './geometry';
import { fbm2, ridged2, smoothstep } from './noise';

interface IslandSpec {
  cx: number;
  cz: number;
  rx: number;
  rz: number;
  peak: number;
  seed: number;
  peaks: Array<[number, number, number, number]>; // u, v, radius, height factor
}

const ISLANDS: IslandSpec[] = [
  {
    cx: 500,
    cz: -760,
    rx: 330,
    rz: 210,
    peak: 126,
    seed: 3.1,
    peaks: [
      [-0.38, -0.05, 0.34, 0.58],
      [0.08, 0.12, 0.3, 0.42],
      [0.5, -0.08, 0.26, 0.34],
    ],
  },
  {
    cx: 900,
    cz: 238,
    rx: 300,
    rz: 150,
    peak: 76,
    seed: 7.7,
    peaks: [
      [-0.3, 0.05, 0.32, 0.5],
      [0.35, -0.05, 0.3, 0.35],
    ],
  },
  {
    cx: 1120,
    cz: -470,
    rx: 380,
    rz: 230,
    peak: 186,
    seed: 12.4,
    peaks: [
      [-0.3, 0.0, 0.34, 0.5],
      [0.22, -0.12, 0.32, 0.45],
    ],
  },
  {
    cx: 2150,
    cz: 80,
    rx: 560,
    rz: 310,
    peak: 186,
    seed: 19.3,
    peaks: [
      [-0.3, 0.02, 0.32, 0.46],
      [0.25, -0.05, 0.34, 0.4],
    ],
  },
  {
    cx: 3150,
    cz: -260,
    rx: 640,
    rz: 420,
    peak: 220,
    seed: 23.9,
    peaks: [
      [-0.28, 0.0, 0.32, 0.44],
      [0.3, 0.08, 0.3, 0.38],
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

/** Builds all distant islands as one vertex-coloured-free terrain mesh. */
export function buildIslandMesh(): { positions: Float32Array; normals: Float32Array; indices: Uint32Array; indexCount: number } {
  const NX = 112;
  const NZ = 76;
  const positions: number[] = [];
  const normals: number[] = [];
  const indices: number[] = [];
  let baseVertex = 0;

  for (const spec of ISLANDS) {
    const cols = NX + 1;
    const heights = new Float32Array(cols * (NZ + 1));
    const wxArr = new Float32Array(cols);
    const wzArr = new Float32Array(NZ + 1);
    const dx = (2 * spec.rx) / NX;
    const dz = (2 * spec.rz) / NZ;
    for (let ix = 0; ix <= NX; ix++) {
      const u = (ix / NX) * 2 - 1;
      wxArr[ix] = spec.cx + u * spec.rx;
    }
    for (let iz = 0; iz <= NZ; iz++) {
      const v = (iz / NZ) * 2 - 1;
      wzArr[iz] = spec.cz + v * spec.rz;
      for (let ix = 0; ix <= NX; ix++) {
        const u = (ix / NX) * 2 - 1;
        heights[iz * cols + ix] = islandHeight(spec, u, v);
      }
    }
    for (let iz = 0; iz <= NZ; iz++) {
      for (let ix = 0; ix <= NX; ix++) {
        const k = iz * cols + ix;
        const hl = heights[iz * cols + Math.max(0, ix - 1)];
        const hr = heights[iz * cols + Math.min(NX, ix + 1)];
        const hd = heights[Math.max(0, iz - 1) * cols + ix];
        const hu = heights[Math.min(NZ, iz + 1) * cols + ix];
        const sx = (ix === 0 ? 1 : ix === NX ? 1 : 2) * dx;
        const sz = (iz === 0 ? 1 : iz === NZ ? 1 : 2) * dz;
        let nx = -(hr - hl) / sx;
        let ny = 1;
        let nz = -(hu - hd) / sz;
        const nl = Math.hypot(nx, ny, nz) || 1;
        nx /= nl;
        ny /= nl;
        nz /= nl;
        positions.push(wxArr[ix], heights[k], wzArr[iz]);
        normals.push(nx, ny, nz);
      }
    }
    for (let iz = 0; iz < NZ; iz++) {
      for (let ix = 0; ix < NX; ix++) {
        const a = baseVertex + iz * cols + ix;
        const b = a + 1;
        const c = a + cols;
        const d = c + 1;
        // +x right, +z away; CCW when seen from above (+y) is (a, c, b).
        indices.push(a, c, b, b, c, d);
      }
    }
    baseVertex += cols * (NZ + 1);
  }

  const indexCount = indices.length;
  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    indices: new Uint32Array(indices),
    indexCount,
  };
}

export interface BoatSpec {
  x: number;
  z: number;
  scale: number;
  yaw: number;
  bob: number;
}

export const BOATS: BoatSpec[] = [
  { x: 505, z: 58, scale: 0.92, yaw: -0.5, bob: 0.0 },
  { x: 1040, z: 172, scale: 1.05, yaw: -1.15, bob: 1.7 },
  { x: 1740, z: 60, scale: 1.1, yaw: -0.85, bob: 3.1 },
];

export { buildBoatMesh };
export type { MeshData };
