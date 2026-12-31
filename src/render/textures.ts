/**
 * Procedural PBR texture library for New York: After Rain.
 *
 * Everything is generated at runtime with Canvas 2D. No image files are
 * loaded and no network request is made. Every tile is built from periodic
 * functions so WrapS/WrapT = RepeatWrapping produces clean seams.
 *
 * Colour maps are sRGB. Normal, roughness and AO maps are linear data.
 */
import * as THREE from 'three';
import type { FacadeKind } from '../world/types';

export interface PBRSet {
  map: THREE.Texture;
  normalMap: THREE.Texture;
  roughnessMap: THREE.Texture;
  aoMap: THREE.Texture;
}

export interface TextureLibrary {
  facades: Record<FacadeKind, PBRSet>;
  asphalt: PBRSet;
  paver: PBRSet;
  roof: PBRSet;
  metal: PBRSet;
  grass: PBRSet;
  wood: PBRSet;
  marble: PBRSet;
  carpet: PBRSet;
  tile: PBRSet;
  ceiling: PBRSet;
  billboard: THREE.Texture;
  dispose(): void;
}

const TAU = Math.PI * 2;

interface SampleSink {
  r: number;
  g: number;
  b: number;
  h: number;
  rough: number;
}

type Sampler = (u: number, v: number, out: SampleSink) => void;

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function mix(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function fract(v: number): number {
  return v - Math.floor(v);
}

function mod(a: number, n: number): number {
  return ((a % n) + n) % n;
}

/** Deterministic 32-bit hash in [0, 1). Works for negative integer inputs. */
function hash2(ix: number, iy: number, seed = 0): number {
  let h = Math.imul(ix | 0, 374761393) ^ Math.imul(iy | 0, 668265263) ^ Math.imul(seed | 0, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Value noise that repeats exactly after periodX / periodY cells. */
function periodicNoise(
  u: number,
  v: number,
  periodX: number,
  periodY: number,
  seed = 0,
): number {
  const x = u * periodX;
  const y = v * periodY;
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = x - x0;
  const fy = y - y0;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const xa = mod(x0, periodX);
  const xb = mod(x0 + 1, periodX);
  const ya = mod(y0, periodY);
  const yb = mod(y0 + 1, periodY);
  const h00 = hash2(xa, ya, seed);
  const h10 = hash2(xb, ya, seed);
  const h01 = hash2(xa, yb, seed);
  const h11 = hash2(xb, yb, seed);
  const top = h00 + (h10 - h00) * sx;
  const bot = h01 + (h11 - h01) * sx;
  return top + (bot - top) * sy;
}

/** Periodic fractal noise, returns [0, 1]. */
function fbm(u: number, v: number, base: number, seed: number, octaves = 4): number {
  let amp = 1;
  let sum = 0;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    const p = base << i;
    sum += amp * periodicNoise(u, v, p, p, seed + i * 37);
    norm += amp;
    amp *= 0.5;
  }
  return sum / norm;
}

// ---------------------------------------------------------------------------
// Canvas and PBR map assembly
// ---------------------------------------------------------------------------

function makeTexture(
  pixels: Uint8ClampedArray,
  size: number,
  srgb: boolean,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d', { willReadFrequently: false });
  if (!ctx) throw new Error('Canvas 2D context is not available.');
  const image = ctx.createImageData(size, size);
  image.data.set(pixels);
  ctx.putImageData(image, 0, 0);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  texture.anisotropy = 8;
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Run a tile sampler over every pixel and derive normal / AO maps from the
 * height field. Color is authored in sRGB, roughness and AO are linear data.
 */
function buildSet(
  size: number,
  sampler: Sampler,
  normalStrength: number,
  aoStrength: number,
): PBRSet {
  const n = size * size;
  const color = new Uint8ClampedArray(n * 4);
  const rough = new Uint8ClampedArray(n * 4);
  const normal = new Uint8ClampedArray(n * 4);
  const occlusion = new Uint8ClampedArray(n * 4);
  const heights = new Float32Array(n);
  const out: SampleSink = { r: 0.5, g: 0.5, b: 0.5, h: 0.5, rough: 0.7 };

  for (let y = 0; y < size; y++) {
    const v = (y + 0.5) / size;
    for (let x = 0; x < size; x++) {
      const u = (x + 0.5) / size;
      sampler(u, v, out);
      const i = y * size + x;
      const p = i * 4;
      color[p] = clamp01(out.r) * 255;
      color[p + 1] = clamp01(out.g) * 255;
      color[p + 2] = clamp01(out.b) * 255;
      color[p + 3] = 255;
      heights[i] = out.h;

      const r = Math.round(clamp01(out.rough) * 255);
      rough[p] = r;
      rough[p + 1] = r;
      rough[p + 2] = r;
      rough[p + 3] = 255;
    }
  }

  for (let y = 0; y < size; y++) {
    const ym = y === 0 ? size - 1 : y - 1;
    const yp = y === size - 1 ? 0 : y + 1;
    for (let x = 0; x < size; x++) {
      const xm = x === 0 ? size - 1 : x - 1;
      const xp = x === size - 1 ? 0 : x + 1;
      const p = (y * size + x) * 4;

      const hC = heights[y * size + x];
      const hL = heights[y * size + xm];
      const hR = heights[y * size + xp];
      const hU = heights[ym * size + x];
      const hD = heights[yp * size + x];
      const hUL = heights[ym * size + xm];
      const hUR = heights[ym * size + xp];
      const hDL = heights[yp * size + xm];
      const hDR = heights[yp * size + xp];

      // Sobel gradient. Row 0 is the top of the image and v=1 in WebGL after
      // the default flipY, so d/dv = -d/dy and ny = +d/dy.
      const gx = (hUR + 2 * hR + hDR - hUL - 2 * hL - hDL) * 0.25;
      const gy = (hDL + 2 * hD + hDR - hUL - 2 * hU - hUR) * 0.25;
      let nx = -gx * normalStrength;
      let ny = gy * normalStrength;
      const nz = 1;
      const invLen = 1 / Math.sqrt(nx * nx + ny * ny + nz * nz);
      nx *= invLen;
      ny *= invLen;
      const nzN = nz * invLen;
      normal[p] = (nx * 0.5 + 0.5) * 255;
      normal[p + 1] = (ny * 0.5 + 0.5) * 255;
      normal[p + 2] = (nzN * 0.5 + 0.5) * 255;
      normal[p + 3] = 255;

      // Cavity AO: places lower than their neighbourhood darken softly.
      const avg = (hUL + hU + hUR + hL + hR + hDL + hD + hDR) * 0.125;
      const cavity = Math.max(0, avg - hC);
      const ao = clamp01(1 - cavity * aoStrength) * 0.82 + 0.18 * (0.55 + 0.45 * clamp01(hC));
      const aoByte = Math.round(clamp01(ao) * 255);
      occlusion[p] = aoByte;
      occlusion[p + 1] = aoByte;
      occlusion[p + 2] = aoByte;
      occlusion[p + 3] = 255;
    }
  }

  return {
    map: makeTexture(color, size, true),
    normalMap: makeTexture(normal, size, false),
    roughnessMap: makeTexture(rough, size, false),
    aoMap: makeTexture(occlusion, size, false),
  };
}

// ---------------------------------------------------------------------------
// Facade material samplers
// ---------------------------------------------------------------------------

function sampleGlass(u: number, v: number, o: SampleSink): void {
  const bays = 4;
  const floors = 4;
  const bx = u * bays;
  const by = v * floors;
  const ix = Math.floor(bx);
  const iy = Math.floor(by);
  const fx = bx - ix;
  const fy = by - iy;

  // Curtain-wall mullions: vertical at each bay, horizontal at each floor.
  const mullion = fx < 0.06 || fx > 0.965 || fy < 0.075 || fy > 0.955;
  const rand = hash2(mod(ix, bays), mod(iy, floors) + 3, 41);
  const grain = periodicNoise(u, v, 64, 64, 12) - 0.5;

  if (mullion) {
    const cap = fx < 0.06 || fy < 0.075 ? 0.12 : 0.95;
    o.r = 0.07 + grain * 0.03;
    o.g = 0.085 + grain * 0.03;
    o.b = 0.105 + grain * 0.035;
    o.h = 0.22 + cap * 0.05;
    o.rough = 0.34 + grain * 0.08;
    return;
  }

  // Reflective pane with subtle sky bands and per-pane tint variation.
  const sheen = smoothstep(0.12, 0.95, v + 0.18 * Math.sin(u * TAU * 2)) * 0.1;
  const edge = 1 - 0.1 * (1 - smoothstep(0.06, 0.16, Math.min(fx, 1 - fx)));
  const tint = 0.62 + rand * 0.45;
  const baseR = (0.11 + rand * 0.07 + sheen * 0.9) * tint;
  const baseG = (0.18 + rand * 0.06 + sheen * 1.0) * tint;
  const baseB = (0.25 + rand * 0.08 + sheen * 1.05) * tint;
  o.r = baseR * edge + Math.max(0, grain) * 0.05;
  o.g = baseG * edge + Math.max(0, grain) * 0.05;
  o.b = baseB * edge + Math.max(0, grain) * 0.06;
  // Occasional interior blind or reflection glint.
  const blind = hash2(mod(ix, bays), mod(iy, floors), 97) > 0.86 && fy > 0.62 ? 0.07 : 0;
  o.r += blind;
  o.g += blind * 0.85;
  o.b += blind * 0.6;
  o.h = 0.5 + rand * 0.04 + grain * 0.02;
  o.rough = 0.08 + (1 - rand) * 0.09 + Math.abs(grain) * 0.08;
}

function sampleDeco(u: number, v: number, o: SampleSink): void {
  // Warm Art Deco limestone with tall fluted bays and fine ashlar joints.
  const cols = 2;
  const rows = 6;
  const row = Math.floor(v * rows);
  const bx = u * cols + (row % 2 === 0 ? 0 : 0.5);
  const ix = Math.floor(bx);
  const fx = bx - ix;
  const fy = fract(v * rows);
  const rand = hash2(mod(ix, cols), row, 13);
  const n = fbm(u, v, 8, 23, 3);
  const streak = periodicNoise(u, v, 24, 3, 29);

  const joint = fx < 0.022 || fy < 0.055 || fy > 0.985;
  // Shallow vertical flutes near the centre of each vertical bay.
  const fluteDist = Math.abs(fract(u * 4) - 0.5);
  const flute = smoothstep(0.075, 0.02, fluteDist) * (0.25 + 0.75 * smoothstep(0.18, 0.82, 1 - fy));
  const fluteBand = Math.abs(fx - 0.5) < 0.18 ? 1 : 0;

  if (joint) {
    o.r = 0.43 + n * 0.08;
    o.g = 0.39 + n * 0.07;
    o.b = 0.32 + n * 0.06;
    o.h = 0.22 + n * 0.04;
    o.rough = 0.86 + n * 0.08;
    return;
  }

  const shade = 0.72 + rand * 0.18 + (n - 0.5) * 0.16 - streak * 0.08;
  const fluteShade = 1 - flute * fluteBand * 0.22;
  o.r = (0.68 * shade + 0.05) * fluteShade;
  o.g = (0.61 * shade + 0.045) * fluteShade;
  o.b = (0.51 * shade + 0.03) * fluteShade;
  o.h = 0.48 + rand * 0.08 + n * 0.06 - flute * fluteBand * 0.22;
  o.rough = 0.66 + n * 0.14 + rand * 0.05;
}

function sampleBrick(u: number, v: number, o: SampleSink): void {
  const cols = 8;
  const rows = 14;
  const row = Math.floor(v * rows);
  const bx = u * cols + (row % 2) * 0.5;
  const ix = Math.floor(bx);
  const fx = bx - ix;
  const fy = fract(v * rows);
  const col = mod(ix, cols);
  const rand = hash2(col, mod(row, rows), 5);
  const rand2 = hash2(col, mod(row, rows), 71);
  const grit = periodicNoise(u, v, 96, 96, 8) - 0.5;
  const weather = fbm(u, v, 4, 17, 3);

  const mortar = fx < 0.065 || fy < 0.15 || fy > 0.97;
  if (mortar) {
    const m = 0.56 + grit * 0.12 + (weather - 0.5) * 0.15;
    o.r = 0.48 * m;
    o.g = 0.45 * m;
    o.b = 0.41 * m;
    o.h = 0.2 + grit * 0.04;
    o.rough = 0.94;
    return;
  }

  // Warm red / brown NYC brick with occasional burnt headers.
  const t = rand;
  let br = mix(0.28, 0.43, t);
  let bg = mix(0.16, 0.27, t);
  let bb = mix(0.11, 0.18, t);
  if (rand2 > 0.84) {
    br *= 0.74;
    bg *= 0.76;
    bb *= 0.82;
  } else if (rand2 < 0.12) {
    br += 0.08;
    bg += 0.05;
    bb += 0.03;
  }
  const grain = 1 + grit * 0.32 + (weather - 0.5) * 0.22;
  // Soft bevel near brick edges.
  const bevel = 1 - 0.22 * (smoothstep(0.065, 0.11, fx) === 0 ? 1 : 0) - 0.16 * (1 - smoothstep(0.15, 0.22, fy));
  o.r = br * grain * bevel;
  o.g = bg * grain * bevel;
  o.b = bb * grain * bevel;
  o.h = 0.6 + grit * 0.18 + rand * 0.08 - (1 - smoothstep(0.065, 0.12, fx)) * 0.25 - (1 - smoothstep(0.15, 0.24, fy)) * 0.2;
  o.rough = 0.82 + rand * 0.1 + Math.max(0, grit) * 0.08;
}

function sampleStone(u: number, v: number, o: SampleSink): void {
  const cols = 2;
  const rows = 4;
  const row = Math.floor(v * rows);
  const bx = u * cols + (row % 2) * 0.5;
  const ix = Math.floor(bx);
  const fx = bx - ix;
  const fy = fract(v * rows);
  const rand = hash2(mod(ix, cols), row, 31);
  const cloud = fbm(u, v, 4, 53, 4);
  const speck = periodicNoise(u, v, 128, 128, 33) - 0.5;

  // Wandering calcite veins; periodic because the phases use integer cycles.
  const phaseA = (u * 1 + v * 2 + fbm(u, v, 4, 61, 3) * 1.4) * TAU;
  const phaseB = (u * 2 - v * 1 + fbm(u, v, 8, 67, 2) * 0.9) * TAU;
  const vein =
    Math.pow(1 - Math.abs(Math.sin(phaseA)), 18) * 0.8 +
    Math.pow(1 - Math.abs(Math.sin(phaseB)), 24) * 0.45;

  const joint = fx < 0.024 || fy < 0.04 || fy > 0.992;
  if (joint) {
    o.r = 0.32 + cloud * 0.08;
    o.g = 0.31 + cloud * 0.08;
    o.b = 0.29 + cloud * 0.07;
    o.h = 0.24 + speck * 0.03;
    o.rough = 0.9;
    return;
  }

  const shade = 0.84 + rand * 0.14 + (cloud - 0.5) * 0.2 + speck * 0.08;
  let r = 0.7 * shade;
  let g = 0.685 * shade;
  let b = 0.65 * shade;
  // Cool grey veins with a hint of shadow.
  r = mix(r, 0.38, clamp01(vein) * 0.5);
  g = mix(g, 0.4, clamp01(vein) * 0.5);
  b = mix(b, 0.43, clamp01(vein) * 0.5);
  const soil = smoothstep(0.62, 0.9, fbm(u, v, 6, 79, 3)) * 0.07;
  o.r = r - soil;
  o.g = g - soil * 0.9;
  o.b = b - soil * 0.75;
  o.h = 0.52 + rand * 0.07 + cloud * 0.07 - clamp01(vein) * 0.07 + speck * 0.04;
  o.rough = 0.68 + cloud * 0.13 + rand * 0.05;
}

function sampleConcrete(u: number, v: number, o: SampleSink): void {
  // Board-formed concrete: horizontal form boards, tie holes, rain streaks.
  const rows = 8;
  const row = Math.floor(v * rows);
  const fy = fract(v * rows);
  const streak = periodicNoise(u, v, 36, 2, 101 + mod(row, rows));
  const cloud = fbm(u, v, 4, 107, 4);
  const pores = periodicNoise(u, v, 96, 96, 109) - 0.5;
  const fine = periodicNoise(u, v, 192, 192, 113) - 0.5;

  const boardJoint = fy < 0.07 || fy > 0.985;
  const tieU = fract(u * 4) - 0.5;
  const tieV = fract(v * rows) - 0.5;
  const tieHole = Math.sqrt(tieU * tieU + tieV * tieV) < 0.07;
  const seam = fract(u * 2) < 0.022;

  if (boardJoint || seam) {
    o.r = 0.22 + cloud * 0.06;
    o.g = 0.235 + cloud * 0.06;
    o.b = 0.25 + cloud * 0.065;
    o.h = 0.18 + pores * 0.03;
    o.rough = 0.92;
    return;
  }
  if (tieHole) {
    o.r = 0.14 + cloud * 0.04;
    o.g = 0.15 + cloud * 0.04;
    o.b = 0.16 + cloud * 0.04;
    o.h = 0.1;
    o.rough = 0.96;
    return;
  }

  const shade = 0.78 + cloud * 0.24 + (streak - 0.5) * 0.16 + pores * 0.1;
  const damp = smoothstep(0.55, 0.86, fbm(u, v, 6, 127, 3)) * 0.1;
  o.r = 0.47 * shade - damp * 0.8;
  o.g = 0.49 * shade - damp * 0.7;
  o.b = 0.52 * shade - damp * 0.55;
  o.h = 0.5 + streak * 0.08 + pores * 0.08 + fine * 0.04;
  o.rough = 0.76 + cloud * 0.12 + damp * 0.3 + fine * 0.06;
}

// ---------------------------------------------------------------------------
// Ground, roof and street samplers
// ---------------------------------------------------------------------------

function sampleAsphalt(u: number, v: number, o: SampleSink): void {
  const coarse = fbm(u, v, 8, 201, 4);
  const fine = periodicNoise(u, v, 128, 128, 207);
  const grain = periodicNoise(u, v, 96, 96, 211);
  const macro = fbm(u, v, 3, 223, 3);

  // Aggregate stones sit above the bitumen.
  const stone = fine > 0.71 ? 1 : 0;
  const spark = grain > 0.78 ? 1 : 0;
  const ridgeA = Math.abs(fbm(u, v, 4, 229, 3) - 0.5);
  const ridgeB = Math.abs(fbm(u, v, 7, 233, 2) - 0.5);
  const crack = smoothstep(0.016, 0.002, Math.min(ridgeA, ridgeB * 0.8));
  // Shallow pooled patches: smooth (low roughness), slightly darker.
  const puddle = smoothstep(0.56, 0.72, fbm(u, v, 3, 239, 3));

  const base = 0.065 + macro * 0.055 + (coarse - 0.5) * 0.03;
  let r = base + stone * 0.1 + spark * 0.05;
  let g = base * 1.04 + stone * 0.105 + spark * 0.05;
  let b = base * 1.12 + stone * 0.115 + spark * 0.06;
  r = mix(r, 0.022, crack * 0.9);
  g = mix(g, 0.024, crack * 0.9);
  b = mix(b, 0.028, crack * 0.9);
  r = mix(r, base * 0.72, puddle * 0.55);
  g = mix(g, base * 0.8, puddle * 0.55);
  b = mix(b, base * 0.95, puddle * 0.55);

  o.r = r;
  o.g = g;
  o.b = b;
  o.h = 0.45 + stone * 0.22 + (grain - 0.5) * 0.2 + (coarse - 0.5) * 0.15 - crack * 0.25 - puddle * 0.08;
  o.rough = mix(0.5 + coarse * 0.22 + stone * 0.1, 0.17 + macro * 0.08, puddle) + crack * 0.2;
}

function samplePaver(u: number, v: number, o: SampleSink): void {
  // 4 x 4 pale concrete flags per tile (about 1.15 m each on the ground).
  const cols = 4;
  const rows = 4;
  const row = Math.floor(v * rows);
  const bx = u * cols + (row % 2) * 0.5;
  const ix = Math.floor(bx);
  const fx = bx - ix;
  const fy = fract(v * rows);
  const rand = hash2(mod(ix, cols), mod(row, rows), 251);
  const cloud = fbm(u, v, 6, 257, 4);
  const speck = periodicNoise(u, v, 200, 200, 263) - 0.5;

  // Dark chewing-gum spots, periodic in an 8x8 lattice.
  const gx = fract(u * 8) - 0.5;
  const gy = fract(v * 8) - 0.5;
  const gumCell = hash2(Math.floor(u * 8), Math.floor(v * 8), 269);
  const gum = gumCell > 0.9 ? smoothstep(0.1, 0.045, Math.sqrt(gx * gx + gy * gy)) : 0;

  const joint = fx < 0.026 || fy < 0.026;
  if (joint) {
    o.r = 0.3 + cloud * 0.05;
    o.g = 0.295 + cloud * 0.05;
    o.b = 0.28 + cloud * 0.045;
    o.h = 0.25;
    o.rough = 0.92;
    return;
  }

  const stain = smoothstep(0.58, 0.86, fbm(u, v, 4, 271, 3)) * 0.11;
  const shade = 0.88 + rand * 0.14 + (cloud - 0.5) * 0.2 + speck * 0.1 - stain;
  let r = 0.63 * shade;
  let g = 0.62 * shade;
  let b = 0.595 * shade;
  r = mix(r, 0.16, gum * 0.8);
  g = mix(g, 0.16, gum * 0.8);
  b = mix(b, 0.17, gum * 0.8);
  // Hairline cracks inside each flag.
  const crackLine = Math.abs(fract(fx * 2 + fy * 0.7 + rand) - 0.5) < 0.01 && cloud > 0.56 ? 1 : 0;
  r = mix(r, 0.33, crackLine * 0.42);
  g = mix(g, 0.32, crackLine * 0.42);
  b = mix(b, 0.3, crackLine * 0.42);

  o.r = r;
  o.g = g;
  o.b = b;
  o.h = 0.5 + rand * 0.05 + cloud * 0.07 + speck * 0.08 - gum * 0.05 - crackLine * 0.12;
  o.rough = 0.78 + cloud * 0.12 + speck * 0.08 + gum * 0.14;
}

function sampleRoof(u: number, v: number, o: SampleSink): void {
  const cloud = fbm(u, v, 5, 301, 4);
  const macro = fbm(u, v, 2, 307, 3);
  const grit = periodicNoise(u, v, 160, 160, 311) - 0.5;
  const gravel = periodicNoise(u, v, 80, 80, 313);
  const patch = smoothstep(0.6, 0.66, fbm(u, v, 3, 317, 2));
  const seamU = fract(u * 4);
  const seamV = fract(v * 4);
  const seam = seamU < 0.03 || seamV < 0.03 ? 1 : 0;

  const base = 0.095 + macro * 0.055 + cloud * 0.04;
  let r = base + (gravel > 0.74 ? 0.085 : 0) + grit * 0.06;
  let g = base * 1.02 + (gravel > 0.74 ? 0.082 : 0) + grit * 0.06;
  let b = base * 1.07 + (gravel > 0.74 ? 0.08 : 0) + grit * 0.065;
  // Reflective silver patch coating repairs.
  r = mix(r, 0.3 + cloud * 0.1, patch * 0.42);
  g = mix(g, 0.31 + cloud * 0.1, patch * 0.42);
  b = mix(b, 0.32 + cloud * 0.1, patch * 0.42);
  // Dark tar seams.
  r = mix(r, 0.028, seam * 0.65);
  g = mix(g, 0.03, seam * 0.65);
  b = mix(b, 0.034, seam * 0.65);

  o.r = r;
  o.g = g;
  o.b = b;
  o.h = 0.42 + (gravel - 0.5) * 0.3 + grit * 0.22 + (cloud - 0.5) * 0.14 - seam * 0.06 + patch * 0.08;
  o.rough = 0.82 + grit * 0.18 + (cloud - 0.5) * 0.12 + patch * 0.08 - seam * 0.1;
}

function sampleMetal(u: number, v: number, o: SampleSink): void {
  // Brushed steel / aluminium panels with fine horizontal grain and rivets.
  const brush = periodicNoise(u, v, 4, 128, 401) - 0.5;
  const brush2 = periodicNoise(u, v, 8, 256, 409) - 0.5;
  const cloud = fbm(u, v, 4, 419, 3);
  const px = fract(u * 2);
  const py = fract(v * 2);
  const seam = px < 0.018 || py < 0.018;
  const rivetDist = Math.sqrt(
    Math.pow(Math.min(fract(u * 8), 1 - fract(u * 8)), 2) + Math.pow(Math.min(fract(v * 4), 1 - fract(v * 4)), 2),
  );
  const rivet = px > 0.06 && px < 0.94 && py > 0.06 && py < 0.94 && rivetDist < 0.055 ? 1 : 0;

  let shade = 0.8 + brush * 0.32 + brush2 * 0.16 + (cloud - 0.5) * 0.14;
  let r = 0.56 * shade;
  let g = 0.59 * shade;
  let b = 0.63 * shade;
  if (seam) {
    r = 0.16 + cloud * 0.05;
    g = 0.18 + cloud * 0.05;
    b = 0.2 + cloud * 0.05;
  } else if (rivet) {
    r = 0.72 + brush * 0.2;
    g = 0.75 + brush * 0.2;
    b = 0.78 + brush * 0.2;
  }
  o.r = r;
  o.g = g;
  o.b = b;
  o.h = seam ? 0.26 : 0.52 + brush * 0.06 + cloud * 0.05 + rivet * 0.24;
  o.rough = seam ? 0.62 : 0.26 + Math.abs(brush) * 0.26 + cloud * 0.08 - rivet * 0.08;
}

function sampleGrass(u: number, v: number, o: SampleSink): void {
  const clump = fbm(u, v, 6, 501, 4);
  const blades = periodicNoise(u, v, 128, 128, 509);
  const fine = periodicNoise(u, v, 220, 220, 521) - 0.5;
  const broad = fbm(u, v, 2, 523, 3);
  // Subtle mowing stripes.
  const stripe = 0.5 + 0.5 * Math.sin(u * TAU * 2);
  const dry = smoothstep(0.58, 0.85, fbm(u, v, 5, 541, 2));

  const shade = 0.78 + clump * 0.3 + stripe * 0.05;
  let r = mix(0.12, 0.27, dry) * shade + fine * 0.04;
  let g = mix(0.26, 0.34, dry) * shade + blades * 0.035 + fine * 0.05;
  let b = mix(0.075, 0.11, dry) * shade + fine * 0.02;
  const tuft = smoothstep(0.68, 0.82, blades);
  r += tuft * 0.04;
  g += tuft * 0.08;
  b += tuft * 0.02;

  o.r = r + (broad - 0.5) * 0.025;
  o.g = g + (broad - 0.5) * 0.035;
  o.b = b;
  o.h = 0.42 + clump * 0.14 + blades * 0.24 + fine * 0.2;
  o.rough = 0.88 + clump * 0.08 + fine * 0.05;
}

// ---------------------------------------------------------------------------
// Interior material samplers
// ---------------------------------------------------------------------------

function sampleWood(u: number, v: number, o: SampleSink): void {
  // Warm oak parquet / plank floor, four staggered courses per tile.
  const rows = 4;
  const cols = 2;
  const row = Math.floor(v * rows);
  const bx = u * cols + (row % 2) * 0.5;
  const ix = Math.floor(bx);
  const fx = bx - ix;
  const fy = fract(v * rows);
  const plank = hash2(mod(ix, cols), mod(row, rows), 601);
  // Long grain along U: low frequency across V, high frequency along U.
  const grainA = periodicNoise(u, v, 3, 40, 607 + mod(row, rows) * 7);
  const grainB = periodicNoise(u, v, 6, 96, 613 + mod(ix, cols) * 5);
  const grainC = periodicNoise(u, v, 12, 160, 617);
  const ring = 0.5 + 0.5 * Math.sin((v * rows * 7 + u * 2 + grainA * 3.2) * TAU);
  const seam = fx < 0.018 || fy < 0.032 || fy > 0.986;

  if (seam) {
    o.r = 0.15;
    o.g = 0.09;
    o.b = 0.045;
    o.h = 0.18;
    o.rough = 0.72;
    return;
  }

  const base = 0.76 + plank * 0.34;
  const grain = 0.82 + grainA * 0.3 + (grainB - 0.5) * 0.22 + grainC * 0.1;
  const line = (ring > 0.92 ? 1 : ring < 0.04 ? 1 : 0) * 0.16;
  o.r = (0.66 * base * grain - line) * 0.94;
  o.g = (0.45 * base * grain - line * 0.72) * 0.94;
  o.b = (0.26 * base * grain - line * 0.45) * 0.94;
  o.h = 0.5 + plank * 0.05 + grainA * 0.07 + grainB * 0.04 - (ring > 0.92 ? 0.05 : 0);
  o.rough = 0.43 + Math.abs(grainA - 0.5) * 0.2 + plank * 0.07 + (grainC > 0.7 ? 0.06 : 0);
}

function sampleMarble(u: number, v: number, o: SampleSink): void {
  // Polished white / grey veined marble with slab joints every half tile.
  const cloud = fbm(u, v, 4, 701, 4);
  const cloud2 = fbm(u, v, 9, 709, 3);
  const phaseA = (u * 2 + v * 1 + cloud * 1.5) * TAU;
  const phaseB = (u * 1 - v * 2 + cloud2 * 1.1) * TAU;
  const veinA = Math.pow(1 - Math.abs(Math.sin(phaseA)), 16);
  const veinB = Math.pow(1 - Math.abs(Math.sin(phaseB)), 26);
  const hair = Math.pow(1 - Math.abs(Math.sin(phaseA * 2 + cloud2 * 2)), 30) * 0.35;
  const warmPhase = (u * 3 + v * 2 + fbm(u, v, 7, 719, 2) * 2) * TAU;
  const warmVein = Math.pow(1 - Math.abs(Math.sin(warmPhase)), 22) * 0.35;
  const joint = fract(u * 2) < 0.014 || fract(v * 2) < 0.014;

  if (joint) {
    o.r = 0.48;
    o.g = 0.49;
    o.b = 0.5;
    o.h = 0.3;
    o.rough = 0.65;
    return;
  }

  const base = 0.87 + (cloud - 0.5) * 0.12 + (cloud2 - 0.5) * 0.05;
  let r = 0.9 * base;
  let g = 0.895 * base;
  let b = 0.875 * base;
  const vein = clamp01(veinA * 0.7 + veinB * 0.55 + hair);
  r = mix(r, 0.3, vein * 0.62);
  g = mix(g, 0.32, vein * 0.62);
  b = mix(b, 0.36, vein * 0.62);
  r = mix(r, 0.62, warmVein * 0.35);
  g = mix(g, 0.52, warmVein * 0.35);
  b = mix(b, 0.36, warmVein * 0.35);

  o.r = r;
  o.g = g;
  o.b = b;
  o.h = 0.52 + cloud * 0.03 - vein * 0.035;
  o.rough = 0.13 + cloud2 * 0.11 + vein * 0.08 + Math.abs(cloud - 0.5) * 0.08;
}

function sampleCarpet(u: number, v: number, o: SampleSink): void {
  // Deep navy hotel carpet with a burgundy and antique-gold diamond motif.
  const cellX = u * 6;
  const cellY = v * 6;
  const fx = fract(cellX) - 0.5;
  const fy = fract(cellY) - 0.5;
  const ax = Math.abs(fx);
  const ay = Math.abs(fy);
  const diamond = ax + ay;
  const fibre = periodicNoise(u, v, 180, 180, 801) - 0.5;
  const tuft = periodicNoise(u, v, 64, 64, 809) - 0.5;
  const sheen = fbm(u, v, 4, 811, 3) - 0.5;

  const borderLine = smoothstep(0.03, 0.006, Math.abs(diamond - 0.42));
  const innerLine = smoothstep(0.026, 0.005, Math.abs(diamond - 0.28));
  const centre = smoothstep(0.11, 0.06, Math.sqrt(fx * fx + fy * fy));
  const corner = smoothstep(0.06, 0.015, Math.sqrt((ax - 0.5) ** 2 + (ay - 0.5) ** 2)) * 0.7;
  const motif = clamp01(borderLine + innerLine * 0.8 + centre * 0.75 + corner);

  const baseShade = 0.9 + fibre * 0.24 + tuft * 0.18 + sheen * 0.1;
  let r = 0.075 * baseShade;
  let g = 0.105 * baseShade;
  let b = 0.18 * baseShade;
  // Burgundy field inside the diamond; antique gold lines.
  const field = smoothstep(0.44, 0.38, diamond) * (1 - smoothstep(0.28, 0.22, diamond));
  r = mix(r, 0.3 * baseShade, field * 0.8);
  g = mix(g, 0.105 * baseShade, field * 0.8);
  b = mix(b, 0.135 * baseShade, field * 0.8);
  const gold = clamp01(borderLine + centre * 0.65 + innerLine * 0.5 + corner * 0.4);
  r = mix(r, 0.66 * baseShade, gold * 0.82);
  g = mix(g, 0.5 * baseShade, gold * 0.82);
  b = mix(b, 0.24 * baseShade, gold * 0.82);

  o.r = r;
  o.g = g;
  o.b = b;
  o.h = 0.42 + fibre * 0.22 + tuft * 0.22 + motif * 0.16;
  o.rough = 0.92 + Math.abs(fibre) * 0.1 + (1 - motif) * 0.03;
}

function sampleTile(u: number, v: number, o: SampleSink): void {
  // Glazed subway tile, running bond, 4 x 8 tiles per repeat.
  const cols = 4;
  const rows = 8;
  const row = Math.floor(v * rows);
  const bx = u * cols + (row % 2) * 0.5;
  const ix = Math.floor(bx);
  const fx = bx - ix;
  const fy = fract(v * rows);
  const rand = hash2(mod(ix, cols), mod(row, rows), 901);
  const crackle = periodicNoise(u, v, 90, 90, 907) - 0.5;
  const cloud = fbm(u, v, 5, 911, 3);

  const grout = fx < 0.035 || fy < 0.07;
  if (grout) {
    const g = 0.56 + crackle * 0.12;
    o.r = 0.42 * g;
    o.g = 0.43 * g;
    o.b = 0.41 * g;
    o.h = 0.2 + crackle * 0.04;
    o.rough = 0.88;
    return;
  }

  // Cushioned edge: tile height rises away from the grout line.
  const edgeX = smoothstep(0.035, 0.1, fx) * smoothstep(0.035, 0.1, 1 - fx);
  const edgeY = smoothstep(0.07, 0.14, fy) * smoothstep(0.07, 0.14, 1 - fy);
  const cushion = edgeX * edgeY;
  const shade = 0.88 + rand * 0.15 + (cloud - 0.5) * 0.1;
  // A few slightly blue-grey or cream replacement tiles.
  const tint = hash2(mod(ix, cols), mod(row, rows), 919);
  const r = (0.82 + (tint > 0.8 ? -0.06 : 0.03)) * shade + crackle * 0.05;
  const g = (0.83 + (tint > 0.8 ? -0.025 : 0.02)) * shade + crackle * 0.05;
  const b = (0.79 + (tint > 0.8 ? 0.03 : 0.0)) * shade + crackle * 0.05;

  o.r = r * (0.84 + 0.16 * cushion);
  o.g = g * (0.84 + 0.16 * cushion);
  o.b = b * (0.84 + 0.16 * cushion);
  o.h = 0.35 + cushion * 0.34 + crackle * 0.03;
  o.rough = 0.2 + rand * 0.1 + Math.abs(crackle) * 0.12 + (1 - cushion) * 0.2;
}

function sampleCeiling(u: number, v: number, o: SampleSink): void {
  // Pressed-tin ceiling tiles with embossed rosettes, borders and medallions.
  const tiles = 2;
  const bx = u * tiles;
  const by = v * tiles;
  const ix = Math.floor(bx);
  const iy = Math.floor(by);
  const fx = bx - ix - 0.5;
  const fy = by - iy - 0.5;
  const ax = Math.abs(fx);
  const ay = Math.abs(fy);
  const edge = Math.max(ax, ay);
  const radius = Math.sqrt(fx * fx + fy * fy);
  const angle = Math.atan2(fy, fx);
  const rand = hash2(mod(ix, tiles), mod(iy, tiles), 1001);
  const patina = fbm(u, v, 5, 1009, 3);
  const grain = periodicNoise(u, v, 120, 120, 1013) - 0.5;

  // Flat border, recessed channel, raised bead, central rosette.
  const frame = edge > 0.445 ? 1 : edge > 0.405 && edge <= 0.445 ? 0.25 : 0.6;
  const corner = Math.sqrt((ax - 0.39) ** 2 + (ay - 0.39) ** 2);
  const cornerMedallion = smoothstep(0.11, 0.055, corner) * 0.5;
  const petals = 0.5 + 0.5 * Math.cos(angle * 8);
  const rosetteRadius = 0.05 + petals * 0.115 + 0.025 * Math.cos(angle * 3 + 1.3);
  const rosette = smoothstep(rosetteRadius + 0.018, rosetteRadius - 0.018, radius);
  const innerRing = smoothstep(0.02, 0.008, Math.abs(radius - 0.2)) * 0.7;
  const centreStud = smoothstep(0.042, 0.02, radius) * 0.9;
  const relief = Math.max(frame, rosette, innerRing, centreStud, cornerMedallion);

  const shade = 0.86 + rand * 0.12 + (patina - 0.5) * 0.22 + grain * 0.08;
  let r = 0.7 * shade;
  let g = 0.66 * shade;
  let b = 0.55 * shade;
  // Slightly deeper antique bronze finish on raised lines.
  const raised = clamp01(rosette * 0.5 + innerRing * 0.7 + centreStud * 0.6 + frame * 0.25);
  r = mix(r, 0.46 * shade, raised * 0.45);
  g = mix(g, 0.43 * shade, raised * 0.45);
  b = mix(b, 0.35 * shade, raised * 0.45);

  o.r = r;
  o.g = g;
  o.b = b;
  o.h = 0.3 + relief * 0.38 + patina * 0.05 + grain * 0.03;
  o.rough = 0.58 + patina * 0.14 + (1 - relief) * 0.1 + Math.abs(grain) * 0.08;
}

// ---------------------------------------------------------------------------
// LED billboard fallback texture (Canvas 2D drawing, not pixel loops)
// ---------------------------------------------------------------------------

function createBillboardTexture(): THREE.Texture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context is not available.');

  const bg = ctx.createLinearGradient(0, 0, size, size);
  bg.addColorStop(0, '#12061f');
  bg.addColorStop(0.45, '#3b0b32');
  bg.addColorStop(1, '#082338');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Bold geometric sun / halo.
  const halo = ctx.createRadialGradient(365, 170, 20, 365, 170, 230);
  halo.addColorStop(0, 'rgba(255,236,170,0.98)');
  halo.addColorStop(0.28, 'rgba(255,140,74,0.9)');
  halo.addColorStop(0.62, 'rgba(255,61,104,0.35)');
  halo.addColorStop(1, 'rgba(255,61,104,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = '#ffd27d';
  ctx.beginPath();
  ctx.arc(365, 170, 72, 0, TAU);
  ctx.fill();

  // Cyan and coral light strips.
  const strips = [
    { x: 24, y: 26, w: 164, h: 16, c: '#63dcff' },
    { x: 24, y: 52, w: 92, h: 8, c: '#ff5566' },
    { x: 24, y: 428, w: 300, h: 10, c: '#63dcff' },
    { x: 344, y: 428, w: 144, h: 10, c: '#ff5566' },
    { x: 388, y: 24, w: 100, h: 12, c: '#ffb15a' },
  ];
  for (const s of strips) {
    ctx.fillStyle = s.c;
    ctx.fillRect(s.x, s.y, s.w, s.h);
  }

  // Diagonal neon band behind the type.
  ctx.save();
  ctx.translate(size / 2, size / 2);
  ctx.rotate(-0.5);
  ctx.fillStyle = 'rgba(99,220,255,0.22)';
  ctx.fillRect(-420, 70, 840, 42);
  ctx.fillStyle = 'rgba(255,85,102,0.28)';
  ctx.fillRect(-420, 124, 840, 14);
  ctx.restore();

  // Display type.
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#fff6e6';
  ctx.font = '900 100px Georgia, "Times New Roman", serif';
  ctx.fillText('NEW', 20, 246);
  ctx.fillText('YORK', 20, 338);
  ctx.fillStyle = '#63dcff';
  ctx.font = '800 28px Arial, Helvetica, sans-serif';
  ctx.fillText('MIDTOWN  ·  AFTER DARK', 26, 386);
  ctx.fillStyle = '#ffb15a';
  ctx.font = '700 18px Arial, Helvetica, sans-serif';
  ctx.fillText('42 ST  ·  40.7580° N  ·  73.9855° W', 26, 470);

  // LED pixel grid overlay: makes it read as an emissive screen.
  ctx.fillStyle = 'rgba(4,6,12,0.42)';
  for (let y = 0; y < size; y += 4) ctx.fillRect(0, y, size, 1);
  for (let x = 0; x < size; x += 4) ctx.fillRect(x, 0, 1, size);
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  for (let y = 1; y < size; y += 8) {
    for (let x = 1; x < size; x += 8) ctx.fillRect(x, y, 2, 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

// ---------------------------------------------------------------------------
// Public factory
// ---------------------------------------------------------------------------

/**
 * Build the complete procedural texture library. Keep one instance per
 * renderer and call dispose() when the scene is torn down.
 */
export function createTextureLibrary(): TextureLibrary {
  // Seeded RNG is kept for future handcrafted variations without changing the
  // deterministic output of the samplers below.
  void mulberry32(0x4e5943);

  const facades: Record<FacadeKind, PBRSet> = {
    glass: buildSet(512, sampleGlass, 1.45, 1.6),
    deco: buildSet(512, sampleDeco, 2.2, 2.1),
    brick: buildSet(512, sampleBrick, 3.0, 2.4),
    stone: buildSet(512, sampleStone, 2.0, 2.2),
    concrete: buildSet(512, sampleConcrete, 2.0, 2.2),
  };

  const asphalt = buildSet(256, sampleAsphalt, 2.3, 1.9);
  const paver = buildSet(256, samplePaver, 2.1, 2.0);
  const roof = buildSet(256, sampleRoof, 2.6, 2.1);
  const metal = buildSet(256, sampleMetal, 1.9, 1.5);
  const grass = buildSet(256, sampleGrass, 2.4, 2.0);
  const wood = buildSet(256, sampleWood, 1.9, 2.0);
  const marble = buildSet(256, sampleMarble, 1.2, 1.4);
  const carpet = buildSet(256, sampleCarpet, 2.5, 2.1);
  const tile = buildSet(256, sampleTile, 2.6, 2.2);
  const ceiling = buildSet(256, sampleCeiling, 3.2, 2.6);
  const billboard = createBillboardTexture();

  const allSets: PBRSet[] = [
    ...Object.values(facades),
    asphalt,
    paver,
    roof,
    metal,
    grass,
    wood,
    marble,
    carpet,
    tile,
    ceiling,
  ];

  let disposed = false;
  return {
    facades,
    asphalt,
    paver,
    roof,
    metal,
    grass,
    wood,
    marble,
    carpet,
    tile,
    ceiling,
    billboard,
    dispose(): void {
      if (disposed) return;
      disposed = true;
      for (const set of allSets) {
        set.map.dispose();
        set.normalMap.dispose();
        set.roughnessMap.dispose();
        set.aoMap.dispose();
      }
      billboard.dispose();
    },
  };
}
