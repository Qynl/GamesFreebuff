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
  /** Curl multiplier for the pitching lip (set per wave). */
  CURL: 1.0,
};

/** Applies the physical shape of one wave. */
export function setWaveShape(height: number, curl: number, peelBase: number, peelGain: number): void {
  WAVE.H0 = height;
  WAVE.CURL = curl;
  WAVE.O_MAX = 18.5 * curl;
  WAVE.D_MAX = 11.2 * curl;
  WAVE.PEEL_BASE = peelBase;
  WAVE.PEEL_GAIN = peelGain;
}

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
    const p = v / WAVE.V_FACE_END;
    if (p < 0) {
      // Extend the face just below the sea surface so the ocean plane cuts it
      // with a clean waterline instead of a sharp ramp edge.
      const pp = clamp(p, -0.12, 0);
      return { y: 0.08 + 2.45 * pp, z: -WAVE.ZC * pp };
    }
    const pc = clamp(p, 0, 1);
    return { y: h * Math.pow(pc, WAVE.FACE_P) + 0.08 * (1 - pc), z: -WAVE.ZC * pc };
  }
  const l = clamp((v - WAVE.V_FACE_END) / (1 - WAVE.V_FACE_END), 0, 1);
  const c = curlAt(d, time);
  const size = clamp(h / Math.max(1, WAVE.H0), 0.35, 1.06);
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
  // The tube only opens near the break (small d) and high on the face, so the
  // rider has to climb with A and stay in the pocket with S to pull in.
  const wd = smoothstep(20.5, 11.5, d) * smoothstep(1.5, 3.4, d);
  const wp = smoothstep(0.57, 0.69, p) * (1 - smoothstep(0.90, 0.985, p));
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
const CLEAN_ND = 320;
const FACE_SEGS = 48;
const LIP_SEGS = 34;
const CLEAN_NV = FACE_SEGS + LIP_SEGS;

export function buildWaveGeometry(xb: number, time: number): WaveGeometry {
  const cols = CLEAN_NV + 1;
  const rows = CLEAN_ND + 1;
  const count = rows * cols;
  const positions = new Float32Array(count * 3);
  const normals = new Float32Array(count * 3);
  const infos = new Float32Array(count * 3);
  const indices = new Uint16Array(CLEAN_ND * CLEAN_NV * 6);

  // Pass 1: sample every grid point once.
  for (let i = 0; i < rows; i++) {
    const f = i / CLEAN_ND;
    const d = CLEAN_D0 + (CLEAN_D1 - CLEAN_D0) * Math.pow(f, 1.06);
    for (let j = 0; j < cols; j++) {
      const k = i * cols + j;
      let v: number;
      let zone: number;
      let param: number;
      if (j <= FACE_SEGS) {
        const p = -0.12 + (j / FACE_SEGS) * 1.12;
        v = p * WAVE.V_FACE_END;
        zone = 0;
        param = Math.max(0, p);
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
    }
  }

  // Pass 2: normals from the sampled grid, so the crest seam stays smooth.
  for (let i = 0; i < rows; i++) {
    const i0 = Math.max(0, i - 1);
    const i1 = Math.min(rows - 1, i + 1);
    for (let j = 0; j < cols; j++) {
      const j0 = Math.max(0, j - 1);
      const j1 = Math.min(cols - 1, j + 1);
      const k = i * cols + j;
      const ka = i0 * cols + j;
      const kb = i1 * cols + j;
      const kc = i * cols + j0;
      const kd = i * cols + j1;
      const tdx = positions[kb * 3] - positions[ka * 3];
      const tdy = positions[kb * 3 + 1] - positions[ka * 3 + 1];
      const tdz = positions[kb * 3 + 2] - positions[ka * 3 + 2];
      const tvx = positions[kd * 3] - positions[kc * 3];
      const tvy = positions[kd * 3 + 1] - positions[kc * 3 + 1];
      const tvz = positions[kd * 3 + 2] - positions[kc * 3 + 2];
      const nx = tdy * tvz - tdz * tvy;
      const ny = tdz * tvx - tdx * tvz;
      const nz = tdx * tvy - tdy * tvx;
      const nl = Math.hypot(nx, ny, nz) || 1;
      normals[k * 3] = nx / nl;
      normals[k * 3 + 1] = ny / nl;
      normals[k * 3 + 2] = nz / nl;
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

const HEAP_D0 = -90;
const HEAP_D1 = -3.6;
const HEAP_ND = 96;
const HEAP_NV = 26;

export function heapPoint(xb: number, d: number, p: number, time: number): Vec3 {
  const pp = clamp(p, 0, 1);
  // Keep the heap on the wave itself (z <= ~3.8) and behind the break front so
  // the channel-side camera always has a clear view of the face and the surfer.
  const z = 3.8 - 26.0 * pp;
  const env = Math.pow(Math.max(0, Math.sin(pp * Math.PI)), 0.58);
  const back = smoothstep(HEAP_D0, HEAP_D0 + 42, d);
  const front = 1 - smoothstep(-9.5, -3.6, d);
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
  y += amp * env * (1.0 - smoothstep(-8.5, -4.6, d)) * 10.0;
  return [xb + d, y, z + (n2 - 0.5) * 1.2 * env];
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
