/** Procedural PBR-ish texture library. Everything is generated once on canvas, no external images. */

import * as THREE from 'three';
import { clamp, mulberry32, smoothstep } from './rng';

export type TexKey =
  | 'concrete'
  | 'plaster'
  | 'floor'
  | 'metal'
  | 'rust'
  | 'wood'
  | 'fabric'
  | 'plastic'
  | 'foliage'
  | 'hazard'
  | 'paper';

export interface TextureSet {
  map: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
}

export type TextureLibrary = Record<TexKey, TextureSet>;

interface Sample {
  r: number;
  g: number;
  b: number;
  h: number;
}

function makeNoise(seed: number) {
  const rng = mulberry32(seed);
  const size = 64;
  const grid = new Float32Array(size * size);
  for (let i = 0; i < grid.length; i++) grid[i] = rng();
  const at = (x: number, y: number) => grid[((y & 63) * size) + (x & 63)];
  const noise = (x: number, y: number): number => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = x - xi;
    const yf = y - yi;
    const u = xf * xf * (3 - 2 * xf);
    const v = yf * yf * (3 - 2 * yf);
    const a = at(xi, yi);
    const b = at(xi + 1, yi);
    const c = at(xi, yi + 1);
    const d = at(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
  const fbm = (x: number, y: number, octaves = 4, gain = 0.5): number => {
    let amp = 0.5;
    let freq = 1;
    let sum = 0;
    let norm = 0;
    for (let o = 0; o < octaves; o++) {
      sum += noise(x * freq, y * freq) * amp;
      norm += amp;
      amp *= gain;
      freq *= 2.03;
    }
    return sum / norm;
  };
  return { noise, fbm };
}

type Painter = (u: number, v: number, px: number, py: number, n: ReturnType<typeof makeNoise>, rng: () => number, size: number) => Sample;

const painters: Record<TexKey, { size: number; seed: number; paint: Painter }> = {
  concrete: {
    size: 512,
    seed: 11,
    paint: (u, v, px, py, n) => {
      const macro = n.fbm(u * 4.2, v * 4.2, 4);
      const fine = n.fbm(u * 46 + 11, v * 46 + 7, 2);
      const grain = n.noise(px * 0.91 + 2, py * 0.93 + 5) - 0.5;
      // Water streaks: stretched vertical fbm near seams.
      const seam = Math.pow(Math.abs(n.fbm(u * 3.1 + 4.3, v * 0.7, 3) - 0.5) * 2, 8);
      const streak = n.fbm(u * 22 + 9, v * 1.4 + 2, 3);
      let val = 0.43 + macro * 0.19 + fine * 0.075 + grain * 0.055 - seam * 0.22;
      // Cracks: narrow zero crossings of low noise.
      const crack = Math.abs(n.fbm(u * 6.3 + 3, v * 6.3 + 8, 4) - 0.5);
      const crackLine = smoothstep(0.011, 0.0, crack) * (0.4 + 0.6 * n.fbm(u * 31, v * 31, 2));
      val -= crackLine * 0.15;
      // Dark damp bottom area.
      val -= smoothstep(0.68, 1.0, v) * 0.06 * (0.5 + macro);
      const s = clamp(val, 0, 1);
      const wet = smoothstep(0.62, 0.75, streak) * 0.05;
      return {
        r: s * 0.93,
        g: s * 0.985,
        b: s * 1.02 + wet * 0.5,
        h: clamp(s - crackLine * 0.24 + fine * 0.08, 0, 1),
      };
    },
  },
  plaster: {
    size: 512,
    seed: 23,
    paint: (u, v, px, py, n) => {
      const macro = n.fbm(u * 3.4 + 2, v * 3.4 + 9, 4);
      const fine = n.fbm(u * 34 + 5, v * 34 + 1, 2);
      const blotch = n.fbm(u * 5.5 + 8, v * 5.5 + 3, 4) * 0.55 + n.fbm(u * 15 + 2, v * 15 + 7, 3) * 0.45;
      let val = 0.5 + macro * 0.2 + fine * 0.06;
      // Damp rising from bottom.
      const damp = smoothstep(0.55, 1.0, v) * smoothstep(0.35, 0.72, n.fbm(u * 4.5 + 1, v * 4.5 + 3, 3));
      const peelMask = smoothstep(0.6, 0.69, blotch) * (0.4 + 0.6 * smoothstep(0.42, 0.65, macro));
      const crack = smoothstep(0.008, 0.0, Math.abs(n.fbm(u * 8.5 + 7, v * 8.5 + 2, 4) - 0.5));
      val -= peelMask * 0.11 + crack * 0.17;
      let r = val * 1.04;
      let g = val * 1.0;
      let b = val * 0.91;
      // Mould: green-black blooms.
      const mould = smoothstep(0.58, 0.75, n.fbm(u * 11 + 4, v * 11 + 4, 4) * 0.65 + blotch * 0.35) * (0.45 + damp * 0.55);
      r = r * (1 - mould * 0.72) + 0.05 * mould;
      g = g * (1 - mould * 0.58) + 0.085 * mould;
      b = b * (1 - mould * 0.68) + 0.06 * mould;
      const dampDark = damp * 0.22;
      r -= dampDark;
      g -= dampDark * 0.9;
      b -= dampDark * 0.95;
      return { r: clamp(r, 0, 1), g: clamp(g, 0, 1), b: clamp(b, 0, 1), h: clamp(val - peelMask * 0.3, 0, 1) };
    },
  },
  floor: {
    size: 512,
    seed: 37,
    paint: (u, v, px, py, n) => {
      const tiles = 4;
      const tx = u * tiles;
      const ty = v * tiles;
      const gx = tx - Math.floor(tx);
      const gy = ty - Math.floor(ty);
      const edge = Math.min(gx, 1 - gx, gy, 1 - gy);
      const grout = smoothstep(0.028, 0.006, edge);
      const tileId = Math.floor(tx) * 17 + Math.floor(ty) * 31;
      const tileTone = (n.noise(tileId * 0.77 + 3, tileId * 0.37 + 1) - 0.5) * 0.08;
      const macro = n.fbm(u * 3.8 + 5, v * 3.8 + 5, 4);
      const fine = n.fbm(u * 52, v * 52, 2);
      const puddle = smoothstep(0.54, 0.67, n.fbm(u * 4.7 + 1.5, v * 4.7 + 7.3, 3) * 0.68 + n.fbm(u * 12 + 4, v * 12 + 2, 2) * 0.32);
      const scuff = smoothstep(0.64, 0.8, n.fbm(u * 18 + 9, v * 18 + 3, 2)) * 0.06;
      let val = 0.37 + tileTone + macro * 0.15 + fine * 0.05 + puddle * 0.07 - scuff;
      val = val * (1 - grout * 0.62) + grout * 0.07;
      const crack = smoothstep(0.0065, 0.0, Math.abs(n.fbm(u * 7.3 + 2, v * 7.3 + 9, 4) - 0.5));
      val -= crack * 0.09;
      return {
        r: clamp(val * 0.95, 0, 1),
        g: clamp(val * 0.99, 0, 1),
        b: clamp(val * 1.02, 0, 1),
        h: clamp(val - grout * 0.5 - puddle * 0.05 + fine * 0.07, 0, 1),
      };
    },
  },
  metal: {
    size: 512,
    seed: 53,
    paint: (u, v, px, py, n) => {
      const brush = n.fbm(u * 3.2, v * 110, 2);
      const macro = n.fbm(u * 5 + 3, v * 5 + 3, 4);
      const scratch = smoothstep(0.72, 0.78, n.noise(px * 0.18 + py * 0.77, py * 0.04 + 8)) * 0.11;
      let val = 0.42 + brush * 0.1 + macro * 0.12 + scratch;
      const chip = smoothstep(0.68, 0.74, n.fbm(u * 16 + 4, v * 16 + 5, 3));
      val -= chip * 0.16;
      return { r: val * 0.93, g: val * 0.98, b: val * 0.98, h: clamp(val + brush * 0.05, 0, 1) };
    },
  },
  rust: {
    size: 512,
    seed: 67,
    paint: (u, v, px, py, n) => {
      const macro = n.fbm(u * 5.2 + 4, v * 5.2 + 2, 4);
      const fine = n.fbm(u * 42 + 7, v * 42 + 9, 3);
      const pit = smoothstep(0.67, 0.74, n.fbm(u * 19 + 3, v * 19 + 6, 3));
      const t = clamp(macro * 1.15 + fine * 0.25 - 0.1, 0, 1);
      const r = 0.24 + t * 0.42 + pit * 0.05;
      const g = 0.13 + t * 0.22 + pit * 0.02;
      const b = 0.075 + t * 0.1;
      return { r, g, b, h: clamp(0.4 + t * 0.35 + fine * 0.2, 0, 1) };
    },
  },
  wood: {
    size: 512,
    seed: 79,
    paint: (u, v, px, py, n) => {
      const plank = 6;
      const pxu = u * plank;
      const pi = Math.floor(pxu);
      const local = pxu - pi;
      const gap = smoothstep(0.045, 0.008, Math.min(local, 1 - local));
      const grain = n.fbm(u * 28 + pi * 7.1, v * 3.3 + pi * 2.2, 4);
      const rings = 0.5 + 0.5 * Math.sin((v * 7 + grain * 2.4 + pi) * Math.PI * 2);
      const macro = n.fbm(u * 3 + 4, v * 3 + 8, 3);
      let t = 0.33 + grain * 0.24 + rings * 0.075 + macro * 0.08;
      t = t * (1 - gap * 0.68);
      return { r: clamp(t * 1.22, 0, 1), g: clamp(t * 0.86, 0, 1), b: clamp(t * 0.57, 0, 1), h: clamp(t - gap * 0.4, 0, 1) };
    },
  },
  fabric: {
    size: 512,
    seed: 97,
    paint: (u, v, px, py, n) => {
      const weave = 0.5 + 0.25 * Math.sin(u * 190) + 0.25 * Math.sin(v * 190);
      const macro = n.fbm(u * 4 + 3, v * 4 + 5, 4);
      const fine = n.noise(px * 0.8, py * 0.8);
      const stain = smoothstep(0.64, 0.76, n.fbm(u * 6 + 1, v * 6 + 4, 3));
      const t = 0.34 + macro * 0.13 + weave * 0.05 + fine * 0.04 - stain * 0.12;
      return { r: t * 0.96, g: t * 0.98, b: t * 0.87, h: weave * 0.4 + fine * 0.2 };
    },
  },
  plastic: {
    size: 256,
    seed: 109,
    paint: (u, v, px, py, n) => {
      const macro = n.fbm(u * 4 + 2, v * 4 + 2, 3);
      const fine = n.noise(px * 0.6, py * 0.6);
      const s = 0.42 + macro * 0.14 + fine * 0.05;
      return { r: s * 0.92, g: s * 0.95, b: s * 0.95, h: s };
    },
  },
  foliage: {
    size: 256,
    seed: 127,
    paint: (u, v, px, py, n) => {
      const clump = n.fbm(u * 7 + 2, v * 7 + 6, 4);
      const vein = smoothstep(0.016, 0, Math.abs(n.fbm(u * 9 + 5, v * 9 + 1, 3) - 0.5));
      const leaf = smoothstep(0.52, 0.68, clump);
      const t = 0.16 + leaf * 0.23 + n.noise(px * 0.5, py * 0.5) * 0.07 - vein * 0.08;
      return { r: clamp(t * 0.68, 0, 1), g: clamp(t * 1.25, 0, 1), b: clamp(t * 0.55, 0, 1), h: 0.3 + leaf * 0.4 + vein * 0.2 };
    },
  },
  hazard: {
    size: 256,
    seed: 139,
    paint: (u, v, px, py, n) => {
      const stripe = (u * 6 + v * 6 + n.fbm(u * 3, v * 3, 2) * 0.25) % 1;
      const yellow = stripe < 0.5 ? 1 : 0;
      const wear = smoothstep(0.58, 0.74, n.fbm(u * 14 + 2, v * 14 + 6, 3));
      const grime = 0.7 + 0.3 * n.fbm(u * 28, v * 28, 2) - wear * 0.35;
      const r = (yellow ? 0.86 : 0.055) * grime;
      const g = (yellow ? 0.61 : 0.06) * grime;
      const b = (yellow ? 0.07 : 0.065) * grime;
      return { r, g, b, h: grime * 0.5 + yellow * 0.1 };
    },
  },
  paper: {
    size: 256,
    seed: 151,
    paint: (u, v, px, py, n) => {
      const fiber = n.fbm(u * 36 + 1, v * 36 + 9, 2);
      const stain = smoothstep(0.6, 0.8, n.fbm(u * 5 + 4, v * 5 + 2, 3));
      const edge = smoothstep(0.06, 0.0, Math.min(u, 1 - u, v, 1 - v));
      const t = 0.76 + fiber * 0.09 - stain * 0.12 - edge * 0.23;
      return { r: clamp(t * 1.02, 0, 1), g: clamp(t * 0.97, 0, 1), b: clamp(t * 0.84, 0, 1), h: 0.5 + fiber * 0.3 };
    },
  },
};

function makeCanvas(size: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  return c;
}

function buildOne(key: TexKey, maxAnisotropy: number): TextureSet {
  const def = painters[key];
  const size = def.size;
  const rng = mulberry32(def.seed * 7919 + 13);
  const noise = makeNoise(def.seed * 31 + 7);
  const colorCanvas = makeCanvas(size);
  const bumpCanvas = makeCanvas(size);
  const cctx = colorCanvas.getContext('2d')!;
  const bctx = bumpCanvas.getContext('2d')!;
  const cimg = cctx.createImageData(size, size);
  const bimg = bctx.createImageData(size, size);
  const cd = cimg.data;
  const bd = bimg.data;
  // Paint at 1:1 logical resolution; upsample look stays crisp enough for 3 m tiles.
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const s = def.paint(x / size, y / size, x, y, noise, rng, size);
      const i = (y * size + x) * 4;
      cd[i] = clamp(s.r, 0, 1) * 255;
      cd[i + 1] = clamp(s.g, 0, 1) * 255;
      cd[i + 2] = clamp(s.b, 0, 1) * 255;
      cd[i + 3] = 255;
      const hv = clamp(s.h, 0, 1) * 255;
      bd[i] = hv;
      bd[i + 1] = hv;
      bd[i + 2] = hv;
      bd[i + 3] = 255;
    }
  }
  cctx.putImageData(cimg, 0, 0);
  bctx.putImageData(bimg, 0, 0);
  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = Math.min(8, maxAnisotropy);
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.magFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  const bump = new THREE.CanvasTexture(bumpCanvas);
  bump.colorSpace = THREE.NoColorSpace;
  bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
  bump.anisotropy = Math.min(4, maxAnisotropy);
  bump.minFilter = THREE.LinearMipmapLinearFilter;
  bump.magFilter = THREE.LinearFilter;
  bump.needsUpdate = true;
  return { map, bump };
}

let cached: TextureLibrary | null = null;

export function buildTextureLibrary(maxAnisotropy = 4): TextureLibrary {
  if (cached) return cached;
  const out = {} as TextureLibrary;
  (Object.keys(painters) as TexKey[]).forEach((key) => {
    out[key] = buildOne(key, maxAnisotropy);
  });
  cached = out;
  return out;
}

export function disposeTextureLibrary(): void {
  if (!cached) return;
  for (const key of Object.keys(cached) as TexKey[]) {
    cached[key].map.dispose();
    cached[key].bump.dispose();
  }
  cached = null;
}

/** Small generated sign / stencil canvas (used for wall labels, monitors and notices). */
export function makeLabelTexture(
  lines: string[],
  opts: { width?: number; height?: number; bg?: string; fg?: string; accent?: string; font?: string; border?: boolean; sub?: string } = {},
): THREE.CanvasTexture {
  const w = opts.width ?? 512;
  const h = opts.height ?? 256;
  const c = makeCanvas(1);
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = opts.bg ?? '#101714';
  ctx.fillRect(0, 0, w, h);
  // grime gradient + speckle
  const grd = ctx.createLinearGradient(0, 0, 0, h);
  grd.addColorStop(0, 'rgba(255,255,255,0.06)');
  grd.addColorStop(1, 'rgba(0,0,0,0.45)');
  ctx.fillStyle = grd;
  ctx.fillRect(0, 0, w, h);
  const rng = mulberry32(lines.join('|').length * 91 + 7);
  for (let i = 0; i < 70; i++) {
    ctx.fillStyle = `rgba(0,0,0,${0.04 + rng() * 0.08})`;
    ctx.fillRect(rng() * w, rng() * h, 1 + rng() * 30, 1 + rng() * 3);
  }
  if (opts.border !== false) {
    ctx.strokeStyle = opts.accent ?? '#ffa34d';
    ctx.lineWidth = Math.max(4, w * 0.012);
    ctx.strokeRect(lineWidth(w), lineWidth(w), w - lineWidth(w) * 2, h - lineWidth(w) * 2);
  }
  const fg = opts.fg ?? '#ece6d6';
  const accent = opts.accent ?? '#ffa34d';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = accent;
  const topLineH = Math.max(16, h * 0.13);
  ctx.font = `700 ${topLineH}px "IBM Plex Mono", monospace`;
  ctx.fillText(lines[0] ?? '', w * 0.07, h * 0.2);
  ctx.fillStyle = fg;
  const big = lines.slice(1).join(' ');
  let size = h * 0.34;
  ctx.font = `800 ${size}px "Big Shoulders Display", "Arial Narrow", sans-serif`;
  while (ctx.measureText(big).width > w * 0.86 && size > 20) {
    size -= 4;
    ctx.font = `800 ${size}px "Big Shoulders Display", "Arial Narrow", sans-serif`;
  }
  ctx.fillText(big, w * 0.07, h * 0.54);
  if (opts.sub) {
    ctx.fillStyle = 'rgba(236,230,214,0.62)';
    ctx.font = `500 ${Math.max(12, h * 0.075)}px "IBM Plex Mono", monospace`;
    ctx.fillText(opts.sub, w * 0.07, h * 0.82);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function lineWidth(w: number): number {
  return Math.max(4, w * 0.012) / 2;
}
