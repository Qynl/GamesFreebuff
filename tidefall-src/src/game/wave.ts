import { clamp, fbm2, smoothstep, valueNoise2 } from './noise';

/**
 * TIDEFALL wave model.
 *
 * World axes: +x runs down the line (direction of travel), +y is up, +z points
 * toward the trough / shore. The wave face rises toward -z and the lip peels
 * over the face toward +z.
 */
export const WAVE = {
  H0: 21.0,
  ZC: 24.0,
  FACE_P: 1.85,
  V_FACE_END: 0.64,
  O_MAX: 18.5,
  D_MAX: 11.2,
  D_START: 13.0,
  P_START: 0.54,
  D_WIPE: 2.6,
  D_END: 176.0,
  PEEL_BASE: 8.2,
  PEEL_GAIN: 3.6,
  XB0: 60.0,
  D_AHEAD: 8.5,
} as const;

export type Vec3 = [number, number, number];

export function peelSpeed(t: number): number {
  return WAVE.PEEL_BASE + WAVE.PEEL_GAIN * (1 - Math.exp(-Math.max(t, 0) / 55));
}

export function breakXAt(t: number): number {
  const tt = Math.max(t, 0);
  return WAVE.XB0 + WAVE.PEEL_BASE * tt + WAVE.PEEL_GAIN * (tt - 55 * (1 - Math.exp(-tt / 55)));
}

/** Local crest height scale along the wave (d = metres ahead of the break). */
export function heightScale(d: number): number {
  const startTaper = smoothstep(-30, -3, d);
  const shoulder = 0.80 + 0.20 * smoothstep(95, 28, d);
  const endTaper = 1 - 0.985 * smoothstep(142, 222, d);
  const breath = 1 + 0.03 * Math.sin(d * 0.12 + 0.6) + 0.016 * Math.sin(d * 0.29 + 2.0);
  return startTaper * shoulder * endTaper * breath;
}

export function crestHeight(d: number): number {
  return WAVE.H0 * heightScale(d);
}

/** Height of the clean face at (d, p). p = 0 trough, p = 1 crest. */
export function faceHeight(d: number, p: number): number {
  const pp = clamp(p, 0, 1);
  return crestHeight(d) * Math.pow(pp, WAVE.FACE_P) + 0.08 * (1 - pp);
}

/** World-space point on the clean face. */
export function facePoint(xb: number, d: number, p: number): Vec3 {
  const pp = clamp(p, 0, 1);
  return [xb + d, faceHeight(d, pp), -WAVE.ZC * pp];
}

/** Outward unit normal of the clean face (finite difference, robust near ends). */
export function faceNormal(d: number, p: number): Vec3 {
  const pp = clamp(p, 0.001, 0.999);
  const dd = 0.35;
  const dp = 0.004;
  const y0 = faceHeight(d, pp);
  const yd = (faceHeight(d + dd, pp) - faceHeight(d - dd, pp)) / (2 * dd);
  const yp = (faceHeight(d, Math.min(1, pp + dp)) - faceHeight(d, Math.max(0, pp - dp))) / (2 * dp);
  // Tangent along d = (1, yd, 0), across p = (0, yp, -ZC). Normal = cross(Td, Tp).
  const nx = -yd * WAVE.ZC;
  const ny = WAVE.ZC;
  const nz = yp;
  const len = Math.hypot(nx, ny, nz) || 1;
  return [nx / len, ny / len, nz / len];
}

export function faceForward(d: number, p: number): Vec3 {
  const n = faceNormal(d, p);
  const dd = 0.6;
  let fx = 2 * dd;
  let fy = faceHeight(d + dd, p) - faceHeight(d - dd, p);
  let fz = 0;
  let len = Math.hypot(fx, fy, fz) || 1;
  fx /= len;
  fy /= len;
  fz /= len;
  const dn = fx * n[0] + fy * n[1] + fz * n[2];
  fx -= n[0] * dn;
  fy -= n[1] * dn;
  fz -= n[2] * dn;
  len = Math.hypot(fx, fy, fz) || 1;
  return [fx / len, fy / len, fz / len];
}

/** Curl strength (0.16 unbroken shoulder → 1 at the pitching lip). */
export function curlAt(d: number, time: number): number {
  if (d < 0) return 1.0;
  const s = smoothstep(38, 6.5, d);
  let c = 0.16 + 0.84 * s;
  const breathe = 1 + 0.055 * Math.sin(d * 0.19 - time * 0.85 + 1.2) * smoothstep(5, 28, d);
  c *= breathe;
  return clamp(c, 0.12, 1.06);
}

export interface WaveLocal {
  y: number;
  z: number;
}

/** Point in the local (z, y) profile at d and v (0..V_FACE_END face, →1 lip). */
export function localProfile(d: number, v: number, time: number): WaveLocal {
  const h = crestHeight(d);
  if (v <= WAVE.V_FACE_END) {
    const p = clamp(v / WAVE.V_FACE_END, 0, 1);
    return { y: h * Math.pow(p, WAVE.FACE_P) + 0.08 * (1 - p), z: -WAVE.ZC * p };
  }
  const l = clamp((v - WAVE.V_FACE_END) / (1 - WAVE.V_FACE_END), 0, 1);
  const c = curlAt(d, time);
  const size = clamp(h / WAVE.H0, 0.35, 1.06);
  const wob = 1 + 0.06 * Math.sin(d * 0.27 + 1.2) + 0.035 * Math.sin(d * 0.61 - time * 0.6);
  const O = WAVE.O_MAX * c * size * wob;
  const D = WAVE.D_MAX * c * size * (1 + 0.055 * Math.sin(d * 0.23 + time * 0.7 + 2.0));

  const p0z = -WAVE.ZC;
  const p0y = h;
  // Crest tangent in (z, y), pointing up and offshore.
  let tz = -WAVE.ZC;
  let ty = h * WAVE.FACE_P;
  const tl = Math.hypot(tz, ty) || 1;
  tz /= tl;
  ty /= tl;
  const p1z = p0z + tz * 2.6;
  const p1y = p0y + ty * 2.6;
  const p2z = p0z + 0.62 * O;
  const p2y = h * 1.014 + 0.12 * D;
  const p3z = p0z + O;
  const p3y = h + 0.25 - D;

  const m = 1 - l;
  const b0 = m * m * m;
  const b1 = 3 * m * m * l;
  const b2 = 3 * m * l * l;
  const b3 = l * l * l;
  return {
    z: b0 * p0z + b1 * p1z + b2 * p2z + b3 * p3z,
    y: b0 * p0y + b1 * p1y + b2 * p2y + b3 * p3y,
  };
}

/** World point on the clean wave (face or lip). */
export function wavePoint(xb: number, d: number, v: number, time: number): Vec3 {
  const lp = localProfile(d, v, time);
  return [xb + d, lp.y, lp.z];
}

/** How enclosed the surfer is under the pitching lip (0..1). */
export function barrelFactor(d: number, p: number): number {
  const wd = smoothstep(22.5, 13.5, d) * smoothstep(1.9, 4.2, d);
  const wp = smoothstep(0.36, 0.52, p) * (1 - smoothstep(0.92, 0.995, p));
  return clamp(wd * wp, 0, 1);
}

// ---------------------------------------------------------------- mesh build

export interface WaveGeometry {
  positions: Float32Array;
  normals: Float32Array;
  infos: Float32Array;
  indices: Uint16Array;
  vertexCount: number;
  indexCount: number;
}

const CLEAN_D0 = -30;
const CLEAN_D1 = 228;
const CLEAN_ND = 300;
const FACE_SEGS = 44;
const LIP_SEGS = 28;
const CLEAN_NV = FACE_SEGS + LIP_SEGS;

export function buildWaveGeometry(xb: number, time: number): WaveGeometry {
  const cols = CLEAN_NV + 1;
  const rows = CLEAN_ND + 1;
  const count = rows * cols;
  const positions = new Float32Array(count * 3);
  const normals = new Float32Array(count * 3);
  const infos = new Float32Array(count * 3);
  const indices = new Uint16Array(CLEAN_ND * CLEAN_NV * 6);

  for (let i = 0; i < rows; i++) {
    const f = i / CLEAN_ND;
    // Slightly denser sampling around the pocket / barrel.
    const d = CLEAN_D0 + (CLEAN_D1 - CLEAN_D0) * Math.pow(f, 1.06);
    const dNext = CLEAN_D0 + (CLEAN_D1 - CLEAN_D0) * Math.pow(Math.min(1, (i + 1) / CLEAN_ND), 1.06);
    const dPrev = CLEAN_D0 + (CLEAN_D1 - CLEAN_D0) * Math.pow(Math.max(0, (i - 1) / CLEAN_ND), 1.06);
    for (let j = 0; j < cols; j++) {
      const k = i * cols + j;
      let v: number;
      let zone: number;
      let param: number;
      if (j <= FACE_SEGS) {
        const p = j / FACE_SEGS;
        v = p * WAVE.V_FACE_END;
        zone = 0;
        param = p;
      } else {
        const l = (j - FACE_SEGS) / LIP_SEGS;
        v = WAVE.V_FACE_END + l * (1 - WAVE.V_FACE_END);
        zone = 1;
        param = l;
      }
      const lp = localProfile(d, v, time);
      positions[k * 3] = xb + d;
      positions[k * 3 + 1] = lp.y;
      positions[k * 3 + 2] = lp.z;
      infos[k * 3] = d;
      infos[k * 3 + 1] = param;
      infos[k * 3 + 2] = zone;

      // Normal from grid neighbours (better than analytic at the crest seam).
      const i0 = Math.max(0, i - 1);
      const i1 = Math.min(rows - 1, i + 1);
      const j0 = Math.max(0, j - 1);
      const j1 = Math.min(cols - 1, j + 1);
      let vA: number, vB: number;
      if (j0 <= FACE_SEGS) vA = (j0 / FACE_SEGS) * WAVE.V_FACE_END;
      else vA = WAVE.V_FACE_END + ((j0 - FACE_SEGS) / LIP_SEGS) * (1 - WAVE.V_FACE_END);
      if (j1 <= FACE_SEGS) vB = (j1 / FACE_SEGS) * WAVE.V_FACE_END;
      else vB = WAVE.V_FACE_END + ((j1 - FACE_SEGS) / LIP_SEGS) * (1 - WAVE.V_FACE_END);
      const di = dNext - dPrev || 1;
      const dv = vB - vA || 1e-4;
      const pa = localProfile(dPrev, v, time);
      const pb = localProfile(dNext, v, time);
      const pc = localProfile(d, vA, time);
      const pd = localProfile(d, vB, time);
      const tdx = dNext - dPrev;
      const tdy = pb.y - pa.y;
      const tdz = pb.z - pa.z;
      const tvz = (pd.z - pc.z) / dv;
      const tvy = (pd.y - pc.y) / dv;
      // cross(Td, Tv). x is constant across v, so Tv = (0, tvy, tvz).
      const nx = tdy * tvz - tdz * tvy;
      const ny = -tdx * tvz;
      const nz = tdx * tvy;
      const nl = Math.hypot(nx, ny, nz) || 1;
      normals[k * 3] = nx / nl;
      normals[k * 3 + 1] = ny / nl;
      normals[k * 3 + 2] = nz / nl;
      void di;
    }
  }

  let ptr = 0;
  for (let i = 0; i < CLEAN_ND; i++) {
    for (let j = 0; j < CLEAN_NV; j++) {
      const a = i * cols + j;
      const b = (i + 1) * cols + j;
      const c = i * cols + j + 1;
      const d2 = (i + 1) * cols + j + 1;
      indices[ptr++] = a;
      indices[ptr++] = b;
      indices[ptr++] = c;
      indices[ptr++] = b;
      indices[ptr++] = d2;
      indices[ptr++] = c;
    }
  }

  return { positions, normals, infos, indices, vertexCount: count, indexCount: ptr };
}

const HEAP_D0 = -86;
const HEAP_D1 = 4.6;
const HEAP_ND = 96;
const HEAP_NV = 26;

export function heapPoint(xb: number, d: number, p: number, time: number): Vec3 {
  const pp = clamp(p, 0, 1);
  const z = 6.0 - 29.0 * pp;
  const env = Math.pow(Math.max(0, Math.sin(pp * Math.PI)), 0.58);
  const back = smoothstep(HEAP_D0, HEAP_D0 + 42, d);
  const front = 1 - smoothstep(0.8, 4.6, d);
  const rise = 0.12 + 0.88 * smoothstep(HEAP_D0 + 28, HEAP_D0 + 55, d);
  const amp = back * front * rise;

  const n1 = fbm2(d * 0.19 + 3.1 + time * 0.42, pp * 3.3 - time * 0.12 + 1.7, 3);
  const n2 = valueNoise2(d * 0.58 - time * 0.55, pp * 8.5 + time * 0.22 + 4.0);
  const n3 = valueNoise2(d * 1.4 + time * 0.6 + 11.0, pp * 17.0 - time * 0.35);
  const churn = (n1 - 0.42) * 5.6 + (n2 - 0.48) * 2.4 + (n3 - 0.5) * 0.9;
  const base = 0.25 + env * 12.6;
  let y = base + churn * (0.28 + 0.72 * env);
  y = Math.max(0.1, y) * amp + 0.04;
  // Lift the leading face of the whitewater wall a little, and build the heap
  // up at the break so it hides the clean swell's upstream end.
  y += amp * env * 1.1;
  y += amp * env * (1.0 - smoothstep(-1.5, 1.4, d)) * 10.0;
  return [xb + d, y, z + (n2 - 0.5) * 1.6 * env];
}

export function buildHeapGeometry(xb: number, time: number): WaveGeometry {
  const cols = HEAP_NV + 1;
  const rows = HEAP_ND + 1;
  const count = rows * cols;
  const positions = new Float32Array(count * 3);
  const normals = new Float32Array(count * 3);
  const infos = new Float32Array(count * 3);
  const indices = new Uint16Array(HEAP_ND * HEAP_NV * 6);

  const dAt = (i: number) => HEAP_D0 + ((HEAP_D1 - HEAP_D0) * i) / HEAP_ND;
  for (let i = 0; i < rows; i++) {
    const d = dAt(i);
    for (let j = 0; j < cols; j++) {
      const p = j / HEAP_NV;
      const k = i * cols + j;
      const pt = heapPoint(xb, d, p, time);
      positions[k * 3] = pt[0];
      positions[k * 3 + 1] = pt[1];
      positions[k * 3 + 2] = pt[2];
      infos[k * 3] = d;
      infos[k * 3 + 1] = p;
      infos[k * 3 + 2] = 2;

      const i0 = Math.max(0, i - 1);
      const i1 = Math.min(rows - 1, i + 1);
      const j0 = Math.max(0, j - 1);
      const j1 = Math.min(cols - 1, j + 1);
      const pa = heapPoint(xb, dAt(i0), p, time);
      const pb = heapPoint(xb, dAt(i1), p, time);
      const pc = heapPoint(xb, d, j0 / HEAP_NV, time);
      const pd = heapPoint(xb, d, j1 / HEAP_NV, time);
      const tdx = pb[0] - pa[0];
      const tdy = pb[1] - pa[1];
      const tdz = pb[2] - pa[2];
      const tvx = pd[0] - pc[0];
      const tvy = pd[1] - pc[1];
      const tvz = pd[2] - pc[2];
      let nx = tdy * tvz - tdz * tvy;
      let ny = tdz * tvx - tdx * tvz;
      let nz = tdx * tvy - tdy * tvx;
      const nl = Math.hypot(nx, ny, nz) || 1;
      normals[k * 3] = nx / nl;
      normals[k * 3 + 1] = ny / nl;
      normals[k * 3 + 2] = nz / nl;
    }
  }

  let ptr = 0;
  for (let i = 0; i < HEAP_ND; i++) {
    for (let j = 0; j < HEAP_NV; j++) {
      const a = i * cols + j;
      const b = (i + 1) * cols + j;
      const c = i * cols + j + 1;
      const d2 = (i + 1) * cols + j + 1;
      indices[ptr++] = a;
      indices[ptr++] = b;
      indices[ptr++] = c;
      indices[ptr++] = b;
      indices[ptr++] = d2;
      indices[ptr++] = c;
    }
  }

  return { positions, normals, infos, indices, vertexCount: count, indexCount: ptr };
}
