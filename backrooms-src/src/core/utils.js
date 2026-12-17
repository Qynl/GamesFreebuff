// Deterministic math, hashing and seed helpers shared by every level.

export const TAU = Math.PI * 2;
export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const invLerp = (a, b, v) => clamp((v - a) / (b - a));
export const smoothstep = (a, b, v) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const damp = (current, target, lambda, dt) => current + (target - current) * (1 - Math.exp(-lambda * dt));
export const mod = (n, m) => ((n % m) + m) % m;

export function angleDelta(a, b) {
  let d = (b - a) % TAU;
  if (d > Math.PI) d -= TAU;
  if (d < -Math.PI) d += TAU;
  return d;
}

export function dampAngle(current, target, lambda, dt) {
  return current + angleDelta(current, target) * (1 - Math.exp(-lambda * dt));
}

// 32-bit integer hash -> [0, 1)
export function hash2(x, y, seed = 0) {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(seed | 0, 2246822519);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

export function hash3(x, y, z, seed = 0) {
  let h =
    Math.imul(x | 0, 374761393) ^
    Math.imul(y | 0, 668265263) ^
    Math.imul(z | 0, 1274126177) ^
    Math.imul(seed | 0, 2246822519);
  h = Math.imul(h ^ (h >>> 13), 3266489917);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

export function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function rand() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Smooth value noise. `period` makes it tile seamlessly over [0, 1).
export function tileNoise(u, v, period, seed = 0) {
  const x = mod(u, 1) * period;
  const y = mod(v, 1) * period;
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const x0 = mod(ix, period);
  const x1 = mod(ix + 1, period);
  const y0 = mod(iy, period);
  const y1 = mod(iy + 1, period);
  const a = hash2(x0, y0, seed);
  const b = hash2(x1, y0, seed);
  const c = hash2(x0, y1, seed);
  const d = hash2(x1, y1, seed);
  return lerp(lerp(a, b, sx), lerp(c, d, sx), sy);
}

export function fbmTile(u, v, period, seed = 0, octaves = 3) {
  let amp = 0.5;
  let sum = 0;
  let norm = 0;
  let p = period;
  for (let o = 0; o < octaves; o++) {
    sum += tileNoise(u, v, p, seed + o * 101) * amp;
    norm += amp;
    amp *= 0.5;
    p *= 2;
  }
  return sum / norm;
}

export function formatSeed(seed) {
  const hex = (seed >>> 0).toString(16).toUpperCase().padStart(8, '0');
  return `${hex.slice(0, 4)}-${hex.slice(4)}`;
}

export function parseSeed(input) {
  const raw = String(input ?? '').trim();
  if (!raw) return (Math.random() * 0xffffffff) >>> 0;
  const compact = raw.replace(/-/g, '');
  if (/^[0-9a-fA-F]{8}$/.test(compact)) return parseInt(compact, 16) >>> 0;
  return hashString(raw.toUpperCase()) || 0x1a2b3c4d;
}

// Shared flicker shape. The CPU light pool and the panel shader both use this idea.
export function flickerValue(seed, t) {
  const s = Math.floor(seed * 9973) + 13;
  const x = t * 6.7 + seed * 23.0;
  const step = Math.floor(x);
  const a = hash2(step, 17, s);
  const b = hash2(Math.floor(x * 0.33), 91, s + 5);
  if (b < 0.3) return a > 0.85 ? 0.97 : 0.04;
  return 0.93 + 0.07 * Math.sin(t * 27 + seed * 31);
}

export function pick(obj, r) {
  const keys = Object.keys(obj);
  return obj[keys[Math.min(keys.length - 1, Math.floor(r * keys.length))]];
}
