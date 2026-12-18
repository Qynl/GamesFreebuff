import * as THREE from 'three';
import { TAU, clamp, lerp, smoothstep, hash2, hash3, hashString, mulberry32, tileNoise, fbmTile, mod } from './utils.js';

// ---------------------------------------------------------------------------
// Procedural photo-leaning texture set. Everything is generated locally so the
// game has no external image dependencies and stays inside the QYNL static site.
// ---------------------------------------------------------------------------

function makeCanvas(w, h = w) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d', { willReadFrequently: true })];
}

function canvasTexture(canvas, { srgb = false, repeat = true, aniso = 8, clampT = false } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.wrapT = repeat && !clampT ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = aniso;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

function heightToNormal(height, w, h, strength = 2) {
  const [c, ctx] = makeCanvas(w, h);
  const img = ctx.createImageData(w, h);
  const d = img.data;
  const at = (x, y) => height[mod(y, h) * w + mod(x, w)];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = (at(x + 1, y - 1) + 2 * at(x + 1, y) + at(x + 1, y + 1) - at(x - 1, y - 1) - 2 * at(x - 1, y) - at(x - 1, y + 1)) / 8;
      const dy = (at(x - 1, y + 1) + 2 * at(x, y + 1) + at(x + 1, y + 1) - at(x - 1, y - 1) - 2 * at(x, y - 1) - at(x + 1, y - 1)) / 8;
      let nx = -dx * strength;
      let ny = dy * strength;
      let nz = 1;
      const len = Math.hypot(nx, ny, nz) || 1;
      nx /= len;
      ny /= len;
      nz /= len;
      const i = (y * w + x) * 4;
      d[i] = (nx * 0.5 + 0.5) * 255;
      d[i + 1] = (ny * 0.5 + 0.5) * 255;
      d[i + 2] = (nz * 0.5 + 0.5) * 255;
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

function grayCanvas(values, w, h) {
  const [c, ctx] = makeCanvas(w, h);
  const img = ctx.createImageData(w, h);
  for (let i = 0; i < w * h; i++) {
    const v = clamp(values[i]) * 255;
    img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v;
    img.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

// --- External painted texture maps (with procedural fallback) ----------------

function loadTexImage(file) {
  return new Promise((resolve) => {
    try {
      const base = new URL((import.meta.env.BASE_URL || './') + 'textures/', window.location.href).href;
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = base + file;
    } catch {
      resolve(null);
    }
  });
}

// --- Wallpaper ---------------------------------------------------------------

function wallpaperSample(u, v) {
  const nLow = fbmTile(u, v, 3, 91, 3);
  const nMid = fbmTile(u, v, 11, 17, 2);
  const grain = hash2(Math.floor(u * 1024), Math.floor(v * 1024), 55);
  const stripe = 0.5 + 0.5 * Math.sin(TAU * u * 8);
  const pinstripe = Math.sin(TAU * u * 16 + 0.7) * 0.5 + 0.5;

  // Half-drop leaf motif, four columns by four rows per 2 m tile.
  const colU = u * 4;
  const rowV = v * 4;
  const row = Math.floor(rowV);
  const lu = mod(colU + (row % 2) * 0.5, 1) - 0.5;
  const lv = mod(rowV, 1) - 0.5;
  const taper = Math.pow(Math.max(0, 1 - (2 * lv) * (2 * lv)), 0.62);
  const wLeaf = 0.155 * taper;
  const dl = Math.abs(lu) / (wLeaf + 0.0005);
  const leaf = smoothstep(1.06, 0.88, dl) * smoothstep(0.47, 0.42, Math.abs(lv));
  const ring = smoothstep(1.34, 1.1, dl) * smoothstep(0.49, 0.44, Math.abs(lv)) * (1 - leaf);
  const vein = Math.exp(-(lu * lu) / 0.00016) * smoothstep(0.43, 0.26, Math.abs(lv)) * leaf;
  // small dot between leaves
  const dx = mod(colU + 0.5 + (row % 2) * 0.5, 1) - 0.5;
  const dotD = Math.hypot(dx * 1.4, lv * 1.1);
  const dot = smoothstep(0.075, 0.03, dotD);

  // Vertical wallpaper panel seams every 0.5 m.
  const sx = u * 4;
  const seamDist = Math.abs(sx - Math.round(sx));
  const seam = 1 - smoothstep(0.0, 0.009, seamDist);
  const seamHi = (1 - smoothstep(0.009, 0.02, Math.abs(sx - Math.round(sx) - 0.02))) * (seamDist > 0.005 ? 1 : 0);

  let lum = 1 + (nLow - 0.5) * 0.15 + (nMid - 0.5) * 0.075 + (grain - 0.5) * 0.035;
  lum += 0.02 * stripe + 0.007 * pinstripe;
  lum *= 1 - 0.062 * leaf - 0.022 * ring + 0.02 * vein - 0.018 * dot - 0.055 * seam + 0.012 * seamHi;

  // Subtle yellow/ochre chroma drift.
  const drift = (nLow - 0.5) * 0.045;
  return {
    r: (0.795 + drift) * lum,
    g: (0.705 - drift * 0.3) * lum,
    b: (0.405 - drift * 0.5) * lum,
    h: 0.48 + 0.1 * stripe + 0.24 * leaf + 0.08 * ring + 0.1 * vein + 0.06 * dot - 0.42 * seam + 0.06 * (grain - 0.5) + 0.08 * (nMid - 0.5),
    rough: clamp(0.8 + (nLow - 0.5) * 0.22 + (grain - 0.5) * 0.08 - 0.08 * leaf, 0.55, 0.96),
  };
}

function makeWallpaperSet(aniso, srcImg = null) {
  const W = 1024;
  const [c, ctx] = makeCanvas(W);
  if (srcImg) {
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(srcImg, 0, 0, W, W);
  } else {
    const img = ctx.createImageData(W, W);
    for (let y = 0; y < W; y++) {
      for (let x = 0; x < W; x++) {
        const s = wallpaperSample(x / W, y / W);
        const i = (y * W + x) * 4;
        img.data[i] = clamp(s.r) * 255;
        img.data[i + 1] = clamp(s.g) * 255;
        img.data[i + 2] = clamp(s.b) * 255;
        img.data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }
  const srcData = ctx.getImageData(0, 0, W, W);

  // Variants, recolored from the same painted sheet.
  const makeVariant = (fn) => {
    const [vc, vctx] = makeCanvas(W);
    const vimg = vctx.createImageData(W, W);
    for (let p = 0; p < W * W; p++) {
      const i = p * 4;
      const r = srcData.data[i] / 255;
      const g = srcData.data[i + 1] / 255;
      const b = srcData.data[i + 2] / 255;
      const o = fn(r, g, b, (p % W) / W, Math.floor(p / W) / W);
      vimg.data[i] = clamp(o[0]) * 255;
      vimg.data[i + 1] = clamp(o[1]) * 255;
      vimg.data[i + 2] = clamp(o[2]) * 255;
      vimg.data[i + 3] = 255;
    }
    vctx.putImageData(vimg, 0, 0);
    const tex = canvasTexture(vc, { srgb: true, aniso });
    tex.wrapS = tex.wrapT = THREE.MirroredRepeatWrapping;
    return tex;
  };
  const baseTex = canvasTexture(c, { srgb: true, aniso });
  baseTex.wrapS = baseTex.wrapT = THREE.MirroredRepeatWrapping;
  const archTex = makeVariant((r, g, b) => {
    const lum = r * 0.34 + g * 0.52 + b * 0.14;
    // Pale, bleached plaster paper with the same ghosted pattern.
    return [lum * 1.075, lum * 1.035, lum * 0.9];
  });
  const redTex = makeVariant((r, g, b) => {
    const lum = r * 0.34 + g * 0.52 + b * 0.14;
    return [lum * 0.7 + (r - lum) * 0.3, lum * 0.16 + (g - lum) * 0.12, lum * 0.125 + (b - lum) * 0.12];
  });

  // Normal + roughness at half resolution.
  const H = 512;
  const hgt = new Float32Array(H * H);
  const rgh = new Float32Array(H * H);
  if (srcImg) {
    const [hc, hctx] = makeCanvas(H);
    hctx.drawImage(srcImg, 0, 0, H, H);
    const d = hctx.getImageData(0, 0, H, H).data;
    for (let i = 0; i < H * H; i++) {
      const lum = (d[i * 4] * 0.2126 + d[i * 4 + 1] * 0.7152 + d[i * 4 + 2] * 0.0722) / 255;
      hgt[i] = lum;
      rgh[i] = clamp(0.82 + (0.72 - lum) * 0.3, 0.62, 0.95);
    }
  } else {
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < H; x++) {
        const s = wallpaperSample(x / H, y / H);
        hgt[y * H + x] = s.h;
        rgh[y * H + x] = s.rough;
      }
    }
  }
  const normalTex = canvasTexture(heightToNormal(hgt, H, H, srcImg ? 1.5 : 3.2), { repeat: true, aniso });
  normalTex.wrapS = normalTex.wrapT = THREE.MirroredRepeatWrapping;
  const roughTex = canvasTexture(grayCanvas(rgh, H, H), { repeat: true, aniso });
  roughTex.wrapS = roughTex.wrapT = THREE.MirroredRepeatWrapping;

  return { base: baseTex, arch: archTex, red: redTex, normal: normalTex, rough: roughTex };
}

// --- Manila Room paper -------------------------------------------------------

function makeManilaTexture(aniso) {
  const W = 1024;
  const [c, ctx] = makeCanvas(W);
  const img = ctx.createImageData(W, W);
  for (let y = 0; y < W; y++) {
    for (let x = 0; x < W; x++) {
      const u = x / W;
      const v = y / W;
      const n1 = fbmTile(u, v, 4, 121, 3);
      const n2 = fbmTile(u, v, 24, 313, 2);
      const grain = hash2(x, y, 41);
      const laid = 0.5 + 0.5 * Math.sin(TAU * v * 86 + Math.sin(u * TAU * 2) * 0.4);
      const ruled = 1 - smoothstep(0.0, 0.006, Math.min(mod(v * 16, 1), 1 - mod(v * 16, 1)));
      let lum = 1 + (n1 - 0.5) * 0.16 + (n2 - 0.5) * 0.08 + (grain - 0.5) * 0.035;
      lum += 0.022 * laid;
      lum *= 1 - 0.1 * ruled * 0.35;
      const stain = Math.exp(-Math.pow((u - 0.33) / 0.12, 2) - Math.pow((v - 0.62) / 0.09, 2));
      const stainRing = Math.exp(-Math.pow(Math.hypot((u - 0.33) * 1.0, (v - 0.62) * 1.6) - 0.115, 2) / 0.00018);
      lum *= 1 - 0.14 * stain - 0.08 * stainRing;
      const i = (y * W + x) * 4;
      img.data[i] = clamp(0.79 * lum + 0.02 * n1) * 255;
      img.data[i + 1] = clamp(0.665 * lum) * 255;
      img.data[i + 2] = clamp(0.445 * lum) * 255;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  // Faded bureaucratic stamps and ruled ink lines.
  ctx.save();
  ctx.translate(W * 0.66, W * 0.3);
  ctx.rotate(-0.16);
  ctx.strokeStyle = 'rgba(44, 46, 70, 0.34)';
  ctx.lineWidth = 5;
  ctx.strokeRect(-190, -88, 380, 176);
  ctx.fillStyle = 'rgba(44, 46, 70, 0.36)';
  ctx.font = '900 62px "Arial Narrow", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('M.E.G.', 0, -12);
  ctx.font = '700 29px "Arial Narrow", Arial, sans-serif';
  ctx.fillText('FIELD COPY · LEVEL 0', 0, 30);
  ctx.font = '600 22px "Arial Narrow", Arial, sans-serif';
  ctx.fillText('DO NOT REMOVE', 0, 62);
  ctx.restore();
  ctx.save();
  ctx.translate(W * 0.15, W * 0.82);
  ctx.rotate(0.05);
  ctx.fillStyle = 'rgba(44, 46, 70, 0.25)';
  ctx.font = '700 34px "Arial Narrow", Arial, sans-serif';
  ctx.fillText('FORM 0-L // WANDERER INTAKE', 0, 0);
  ctx.fillRect(0, 18, 520, 3);
  ctx.restore();

  return canvasTexture(c, { srgb: true, aniso });
}

// --- Carpet ------------------------------------------------------------------

function carpetSample(u, v, px, py) {
  const NX = 106;
  const NY = 122;
  const gy = v * NY;
  const row = Math.floor(gy);
  const fx = u * NX + (row & 1 ? 0.5 : 0);
  const ix = Math.floor(fx);
  const lx = fx - ix;
  const ly = gy - row;
  const jx = 0.5 + (hash2(ix, row, 11) - 0.5) * 0.28;
  const jy = 0.5 + (hash2(ix, row, 29) - 0.5) * 0.28;
  const dx = (lx - jx) * 1.08;
  const dy = ly - jy;
  const dist = Math.hypot(dx, dy * 0.94);
  const loop = clamp(1 - dist / 0.62);
  const bulge = Math.pow(loop, 0.58);
  const loopId = hash2(ix, row, 73);
  const yarn = 0.9 + 0.22 * hash2(ix, row + 300, 7);
  const nLow = fbmTile(u, v, 3, 5, 3);
  const nMid = fbmTile(u, v, 13, 51, 2);
  const grain = hash3(px, py, 3, 23);
  const wet = smoothstep(0.46, 0.7, nLow * 0.72 + nMid * 0.28);
  const fleck = hash3(ix, row, 4, 97);

  // Berber yarn: beige-brown with darker gaps, occasional lighter flecks.
  let lum = 0.56 + bulge * 0.56 + (loopId - 0.5) * 0.16 + (grain - 0.5) * 0.1;
  lum *= yarn;
  lum *= 1 + (nLow - 0.5) * 0.28 + (nMid - 0.5) * 0.1;
  lum *= 1 - wet * 0.3;
  const warm = (loopId - 0.5) * 0.07 + (nLow - 0.5) * 0.06;
  let r = (0.55 + warm) * lum;
  let g = (0.475 + warm * 0.4) * lum;
  let b = (0.295 - warm * 0.2) * lum;
  if (fleck > 0.965) {
    r *= 1.28;
    g *= 1.22;
    b *= 1.1;
  } else if (fleck < 0.045) {
    r *= 0.6;
    g *= 0.62;
    b *= 0.68;
  }
  const h = 0.2 + bulge * 0.64 + (grain - 0.5) * 0.12 + (nMid - 0.5) * 0.2;
  const rough = clamp(0.76 - wet * 0.3 + (1 - bulge) * 0.13 + (grain - 0.5) * 0.1, 0.3, 0.97);
  return { r, g, b, h, rough, wet };
}

function makeCarpetSet(aniso, srcImg = null) {
  const W = 1024;
  if (srcImg) {
    const [c, ctx] = makeCanvas(W);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(srcImg, 0, 0, W, W);
    const albedo = canvasTexture(c, { srgb: true, aniso });
    albedo.wrapS = albedo.wrapT = THREE.MirroredRepeatWrapping;
    const H = 512;
    const [hc, hctx] = makeCanvas(H);
    hctx.drawImage(srcImg, 0, 0, H, H);
    const d = hctx.getImageData(0, 0, H, H).data;
    const hgt = new Float32Array(H * H);
    const rgh = new Float32Array(H * H);
    for (let i = 0; i < H * H; i++) {
      const lum = (d[i * 4] * 0.2126 + d[i * 4 + 1] * 0.7152 + d[i * 4 + 2] * 0.0722) / 255;
      hgt[i] = clamp((lum - 0.32) * 1.25, 0, 1);
      rgh[i] = clamp(0.88 - (0.52 - lum) * 0.42, 0.56, 0.97);
    }
    const normal = canvasTexture(heightToNormal(hgt, H, H, 2.4), { repeat: true, aniso });
    normal.wrapS = normal.wrapT = THREE.MirroredRepeatWrapping;
    const rough = canvasTexture(grayCanvas(rgh, H, H), { repeat: true, aniso });
    rough.wrapS = rough.wrapT = THREE.MirroredRepeatWrapping;
    return { albedo, normal, rough };
  }
  const [c, ctx] = makeCanvas(W);
  const img = ctx.createImageData(W, W);
  for (let y = 0; y < W; y++) {
    for (let x = 0; x < W; x++) {
      const s = carpetSample(x / W, y / W, x, y);
      const i = (y * W + x) * 4;
      img.data[i] = clamp(s.r) * 255;
      img.data[i + 1] = clamp(s.g) * 255;
      img.data[i + 2] = clamp(s.b) * 255;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const H = 512;
  const hgt = new Float32Array(H * H);
  const rgh = new Float32Array(H * H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < H; x++) {
      const s = carpetSample(x / H, y / H, x * 2, y * 2);
      hgt[y * H + x] = s.h;
      rgh[y * H + x] = s.rough;
    }
  }
  return {
    albedo: canvasTexture(c, { srgb: true, aniso }),
    normal: canvasTexture(heightToNormal(hgt, H, H, 4.2), { repeat: true, aniso }),
    rough: canvasTexture(grayCanvas(rgh, H, H), { repeat: true, aniso }),
  };
}

// --- Ceiling acoustic tiles (2x2 atlas) --------------------------------------

function makeCeilingSet(aniso, srcImg = null) {
  const W = 1024;
  const Q = 512;
  if (srcImg) {
    // Four crops of the painted acoustic swatch form the 2x2 tile atlas.
    const [c, ctx] = makeCanvas(W);
    const crops = [
      [0, 0, 512, 512, 1.0, 1.0, 1.0],
      [512, 0, 512, 512, 1.0, 0.97, 0.91],
      [0, 512, 512, 512, 0.92, 0.9, 0.82],
      [512, 512, 512, 512, 0.96, 0.93, 0.86],
    ];
    crops.forEach(([sx, sy, sw, sh, tr, tg, tb], q) => {
      const qx = (q % 2) * Q;
      const qy = Math.floor(q / 2) * Q;
      ctx.save();
      ctx.beginPath();
      ctx.rect(qx, qy, Q, Q);
      ctx.clip();
      ctx.translate(qx, qy);
      ctx.drawImage(srcImg, sx, sy, sw, sh, 0, 0, Q, Q);
      ctx.globalCompositeOperation = 'multiply';
      ctx.fillStyle = `rgb(${Math.round(tr * 255)},${Math.round(tg * 255)},${Math.round(tb * 255)})`;
      ctx.fillRect(0, 0, Q, Q);
      ctx.restore();
    });
    const map = canvasTexture(c, { srgb: true, aniso, repeat: false });
    const H = 512;
    const [hc, hctx] = makeCanvas(H);
    hctx.drawImage(c, 0, 0, H, H);
    const d = hctx.getImageData(0, 0, H, H).data;
    const hgt = new Float32Array(H * H);
    const rgh = new Float32Array(H * H);
    for (let i = 0; i < H * H; i++) {
      const lum = (d[i * 4] * 0.2126 + d[i * 4 + 1] * 0.7152 + d[i * 4 + 2] * 0.0722) / 255;
      hgt[i] = clamp((lum - 0.38) * 1.5, 0, 1);
      rgh[i] = clamp(0.88 + (0.68 - lum) * 0.2, 0.7, 0.98);
    }
    return {
      map,
      normal: canvasTexture(heightToNormal(hgt, H, H, 1.8), { repeat: false, aniso }),
      rough: canvasTexture(grayCanvas(rgh, H, H), { repeat: false, aniso }),
    };
  }
  const [c, ctx] = makeCanvas(W);
  const img = ctx.createImageData(W, W);
  const [hc, hctx] = makeCanvas(W);
  const himg = hctx.createImageData(W, W);
  const [rc, rctx] = makeCanvas(W);
  const rimg = rctx.createImageData(W, W);
  const rng = mulberry32(7331);

  // Cracks for each quadrant.
  const cracks = [];
  for (let q = 0; q < 4; q++) {
    const list = [];
    const count = q === 0 ? 2 : 3;
    for (let k = 0; k < count; k++) {
      let x = 80 + rng() * 350;
      let y = 80 + rng() * 350;
      let a = rng() * TAU;
      const pts = [[x, y]];
      const len = 5 + Math.floor(rng() * 5);
      for (let s = 0; s < len; s++) {
        a += (rng() - 0.5) * 1.2;
        x += Math.cos(a) * (18 + rng() * 26);
        y += Math.sin(a) * (18 + rng() * 26);
        pts.push([x, y]);
      }
      list.push(pts);
    }
    cracks.push(list);
  }

  for (let y = 0; y < W; y++) {
    const qy = y < Q ? 0 : 1;
    const py = y % Q;
    for (let x = 0; x < W; x++) {
      const qx = x < Q ? 0 : 1;
      const px = x % Q;
      const q = qx + qy * 2;
      const u = px / Q;
      const v = py / Q;
      const n1 = fbmTile(u, v, 3, 31 + q * 17, 3);
      const n2 = tileNoise(u, v, 38, 71 + q * 3);
      // Staggered pinhole perforations.
      const row = Math.floor(py / 7);
      const ox = (row & 1) * 3.5;
      const dx = mod(px + ox, 7) - 3.5;
      const dy = mod(py, 7) - 3.5;
      const holeR = Math.hypot(dx, dy);
      let hole = holeR < 1.8 ? 1 : 0;
      if (hash2(Math.round((px + ox) / 7), row, 100 + q) < 0.12) hole *= 0.35;
      const edge = Math.min(px, py, Q - 1 - px, Q - 1 - py) / 34;
      const edgeShade = 1 - 0.09 * (1 - clamp(edge));
      const base = [0.795, 0.75, 0.625];
      const t = q === 0 ? [0.99, 0.98, 0.95] : q === 1 ? [1.02, 0.97, 0.88] : q === 2 ? [0.94, 0.91, 0.82] : [0.89, 0.86, 0.77];
      let lum = base[0] * t[0] * (1 + (n1 - 0.5) * 0.18 + (n2 - 0.5) * 0.07) * edgeShade;
      lum *= 1 - hole * 0.5;
      let r = lum;
      let g = lum * (base[1] / base[0]) * t[1];
      let b = lum * (base[2] / base[0]) * t[2];
      if (q === 2) {
        // Yellow-brown water ring across one tile.
        const rr = Math.hypot((u - 0.52) * 1.1, (v - 0.47) * 1.25);
        const ring = Math.exp(-Math.pow(rr - 0.27, 2) / 0.00055) + 0.45 * Math.exp(-Math.pow(rr - 0.2, 2) / 0.0012);
        r *= 1 - ring * 0.2;
        g *= 1 - ring * 0.27;
        b *= 1 - ring * 0.4;
      }
      if (q === 3) {
        const stain = Math.exp(-Math.pow((u - 0.3) / 0.3, 2) - Math.pow((v - 0.25) / 0.3, 2));
        r *= 1 - stain * 0.1;
        g *= 1 - stain * 0.15;
        b *= 1 - stain * 0.24;
      }
      const i = (y * W + x) * 4;
      img.data[i] = clamp(r) * 255;
      img.data[i + 1] = clamp(g) * 255;
      img.data[i + 2] = clamp(b) * 255;
      img.data[i + 3] = 255;

      const hv = clamp(0.55 - hole * 0.42 + (n2 - 0.5) * 0.15 + (hash2(px, py, 9) - 0.5) * 0.12);
      himg.data[i] = himg.data[i + 1] = himg.data[i + 2] = hv * 255;
      himg.data[i + 3] = 255;
      const rv = clamp(0.86 + (n1 - 0.5) * 0.14 - hole * 0.05);
      rimg.data[i] = rimg.data[i + 1] = rimg.data[i + 2] = rv * 255;
      rimg.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  hctx.putImageData(himg, 0, 0);
  rctx.putImageData(rimg, 0, 0);

  // Hairline fissures over the tiles.
  ctx.lineCap = 'round';
  for (let q = 0; q < 4; q++) {
    const ox = (q % 2) * Q;
    const oy = Math.floor(q / 2) * Q;
    for (const pts of cracks[q]) {
      ctx.beginPath();
      ctx.moveTo(ox + pts[0][0], oy + pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(ox + pts[i][0], oy + pts[i][1]);
      ctx.strokeStyle = 'rgba(40, 34, 22, 0.42)';
      ctx.lineWidth = 2.1;
      ctx.stroke();
      ctx.strokeStyle = 'rgba(238, 230, 202, 0.25)';
      ctx.lineWidth = 1;
      ctx.translate(1, 1);
      ctx.stroke();
      ctx.translate(-1, -1);
    }
  }

  return {
    map: canvasTexture(c, { srgb: true, aniso, repeat: false }),
    normal: canvasTexture(hc, { repeat: false, aniso }),
    rough: canvasTexture(rc, { repeat: false, aniso }),
  };
}

// --- Decal atlas (4 x 4) ------------------------------------------------------

function drawDecals(aniso) {
  const S = 1024;
  const C = 256;
  const [c, ctx] = makeCanvas(S);
  const rng = mulberry32(99881);

  const at = (idx) => ({ ox: (idx % 4) * C, oy: Math.floor(idx / 4) * C });
  const blob = (ctx, x, y, r, color, alpha = 1) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color.replace('A', String(alpha)));
    g.addColorStop(0.55, color.replace('A', String(alpha * 0.65)));
    g.addColorStop(1, color.replace('A', '0'));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
  };

  // 0..3 mold
  for (let k = 0; k < 4; k++) {
    const { ox, oy } = at(k);
    ctx.save();
    ctx.beginPath();
    ctx.rect(ox + 6, oy + 6, C - 12, C - 12);
    ctx.clip();
    const cx = ox + 128;
    const cy = oy + 128;
    const spread = 42 + k * 8;
    const pal = [
      ['rgba(24,28,14,A)', 'rgba(52,56,26,A)'],
      ['rgba(18,22,12,A)', 'rgba(40,48,24,A)'],
      ['rgba(30,30,16,A)', 'rgba(60,54,30,A)'],
      ['rgba(20,24,15,A)', 'rgba(46,52,34,A)'],
    ][k];
    for (let i = 0; i < 26; i++) {
      const a = rng() * TAU;
      const d = Math.pow(rng(), 0.7) * spread;
      const x = cx + Math.cos(a) * d;
      const y = cy + Math.sin(a) * d * (0.7 + rng() * 0.5);
      const r = 16 + rng() * 42;
      blob(ctx, x, y, r, i % 3 === 0 ? pal[1] : pal[0], 0.24 + rng() * 0.32);
    }
    for (let i = 0; i < 420; i++) {
      const a = rng() * TAU;
      const d = Math.abs((rng() + rng() + rng() - 1.5) / 1.5) * 96;
      const x = cx + Math.cos(a) * d;
      const y = cy + Math.sin(a) * d;
      ctx.fillStyle = i % 4 === 0 ? 'rgba(12,14,8,0.55)' : 'rgba(36,42,20,0.42)';
      ctx.beginPath();
      ctx.arc(x, y, 0.8 + rng() * 2.6, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  // 4..6 water stains
  for (let k = 0; k < 3; k++) {
    const { ox, oy } = at(4 + k);
    const cx = ox + 128;
    const cy = oy + 128;
    if (k < 2) {
      blob(ctx, cx, cy, 100, 'rgba(82,60,32,A)', 0.3);
      for (let r = 0; r < 4; r++) {
        const rr = 34 + r * 20 + k * 7;
        ctx.strokeStyle = `rgba(58,40,20,${0.26 - r * 0.04})`;
        ctx.lineWidth = 2.5 + rng() * 2;
        ctx.beginPath();
        ctx.ellipse(cx + (rng() - 0.5) * 10, cy + (rng() - 0.5) * 10, rr * 1.05, rr * 0.86, rng() * 0.6, 0, TAU);
        ctx.stroke();
      }
      for (let i = 0; i < 7; i++) {
        const x = cx + (rng() - 0.5) * 90;
        const y0 = cy - 20 + rng() * 30;
        const len = 40 + rng() * 70;
        const g = ctx.createLinearGradient(x, y0, x, y0 + len);
        g.addColorStop(0, 'rgba(62,44,24,0.3)');
        g.addColorStop(1, 'rgba(62,44,24,0)');
        ctx.fillStyle = g;
        ctx.fillRect(x - 3 - rng() * 4, y0, 6 + rng() * 8, len);
      }
    } else {
      // Long vertical drip
      for (let i = 0; i < 8; i++) {
        const x = ox + 70 + rng() * 116;
        const y0 = oy + 20 + rng() * 40;
        const len = 120 + rng() * 90;
        const g = ctx.createLinearGradient(x, y0, x, y0 + len);
        g.addColorStop(0, 'rgba(70,50,26,0.44)');
        g.addColorStop(0.7, 'rgba(76,56,30,0.2)');
        g.addColorStop(1, 'rgba(76,56,30,0)');
        ctx.fillStyle = g;
        ctx.fillRect(x - 2 - rng() * 5, y0, 4 + rng() * 10, len);
      }
    }
  }

  // 7..9 damp / grime patches
  for (let k = 0; k < 3; k++) {
    const { ox, oy } = at(7 + k);
    const cx = ox + 128;
    const cy = oy + 128;
    for (let i = 0; i < 16; i++) {
      const a = rng() * TAU;
      const d = rng() * 56;
      blob(ctx, cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.8, 34 + rng() * 40, k === 2 ? 'rgba(36,29,16,A)' : 'rgba(42,34,20,A)', 0.2 + rng() * 0.2);
    }
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = 'rgba(28,22,12,0.25)';
      ctx.beginPath();
      ctx.arc(cx + (rng() - 0.5) * 170, cy + (rng() - 0.5) * 140, 0.7 + rng() * 2, 0, TAU);
      ctx.fill();
    }
  }

  // 10..11 peeling wallpaper
  for (let k = 0; k < 2; k++) {
    const { ox, oy } = at(10 + k);
    ctx.save();
    ctx.translate(ox + 128, oy + 128);
    ctx.rotate(k === 0 ? -0.12 : 0.16);
    const pts = [];
    const n = 14;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU;
      const r = 70 + rng() * 38;
      pts.push([Math.cos(a) * r * 1.0, Math.sin(a) * r * 0.82]);
    }
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.fillStyle = k === 0 ? 'rgba(40,31,18,0.55)' : 'rgba(32,25,14,0.5)';
    ctx.fill();
    ctx.translate(-5, -6);
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x * 0.93, y * 0.9) : ctx.moveTo(x * 0.93, y * 0.9)));
    ctx.closePath();
    const g = ctx.createLinearGradient(-60, -60, 60, 60);
    g.addColorStop(0, 'rgba(205,187,122,0.95)');
    g.addColorStop(0.6, 'rgba(170,148,86,0.92)');
    g.addColorStop(1, 'rgba(112,94,52,0.9)');
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = 'rgba(238,225,170,0.6)';
    ctx.lineWidth = 2.4;
    ctx.stroke();
    for (let i = 0; i < 6; i++) {
      ctx.strokeStyle = 'rgba(70,55,28,0.35)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-40 + rng() * 80, -36 + rng() * 60);
      ctx.lineTo(-50 + rng() * 100, -10 + rng() * 70);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 12 rust / 13 scuffs / 14 dirt smear / 15 leak ring
  {
    const { ox, oy } = at(12);
    for (let i = 0; i < 12; i++) {
      blob(ctx, ox + 70 + rng() * 116, oy + 70 + rng() * 116, 28 + rng() * 38, rng() > 0.5 ? 'rgba(94,52,24,A)' : 'rgba(52,34,18,A)', 0.25 + rng() * 0.25);
    }
  }
  {
    const { ox, oy } = at(13);
    for (let i = 0; i < 5; i++) {
      const y = oy + 70 + i * 26 + rng() * 10;
      ctx.strokeStyle = `rgba(22,18,12,${0.3 + rng() * 0.25})`;
      ctx.lineWidth = 5 + rng() * 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(ox + 50 + rng() * 30, y);
      ctx.quadraticCurveTo(ox + 130, y - 12 + rng() * 22, ox + 196 + rng() * 20, y + (rng() - 0.5) * 16);
      ctx.stroke();
    }
  }
  {
    const { ox, oy } = at(14);
    for (let i = 0; i < 18; i++) {
      blob(ctx, ox + 70 + rng() * 116, oy + 80 + rng() * 100, 24 + rng() * 36, 'rgba(34,27,15,A)', 0.2 + rng() * 0.2);
    }
  }
  {
    const { ox, oy } = at(15);
    const cx = ox + 128;
    const cy = oy + 128;
    blob(ctx, cx, cy, 88, 'rgba(96,72,38,A)', 0.2);
    for (let r = 0; r < 4; r++) {
      ctx.strokeStyle = `rgba(66,46,22,${0.3 - r * 0.06})`;
      ctx.lineWidth = 5 - r;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 30 + r * 17, 25 + r * 15, 0.3, 0, TAU);
      ctx.stroke();
    }
  }

  return canvasTexture(c, { srgb: true, repeat: false, aniso });
}

// --- Misc small textures -----------------------------------------------------

function makeTrimTexture(aniso) {
  const W = 256;
  const [c, ctx] = makeCanvas(W);
  const img = ctx.createImageData(W, W);
  for (let y = 0; y < W; y++) {
    for (let x = 0; x < W; x++) {
      const u = x / W;
      const v = y / W;
      const grain = tileNoise(u, v, 3, 77) * 0.5 + tileNoise(u * 6, v * 20, 4, 55) * 0.25 + tileNoise(u * 20, v * 4, 8, 3) * 0.25;
      const lum = 0.78 + (grain - 0.5) * 0.35 + (hash2(x, y, 5) - 0.5) * 0.06;
      const i = (y * W + x) * 4;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = clamp(lum) * 255;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvasTexture(c, { srgb: true, aniso });
}

function makeDiffuserTexture(aniso) {
  const W = 256;
  const [c, ctx] = makeCanvas(W);
  const img = ctx.createImageData(W, W);
  for (let y = 0; y < W; y++) {
    for (let x = 0; x < W; x++) {
      const u = x / W;
      const v = y / W;
      // Prismatic troffer pattern: small diamond cells plus ribbed edges.
      const d1 = Math.abs(mod(u * 16 + v * 10, 1) - 0.5);
      const d2 = Math.abs(mod(u * 16 - v * 10, 1) - 0.5);
      const rib = 0.5 + 0.5 * Math.sin(TAU * v * 60);
      const cellLine = 1 - smoothstep(0.0, 0.055, Math.min(d1, d2));
      const edgeV = Math.min(v, 1 - v);
      const edge = smoothstep(0.0, 0.12, edgeV);
      const lum = clamp(0.74 + 0.2 * edge - 0.2 * cellLine + 0.035 * rib + (hash2(x, y, 9) - 0.5) * 0.04);
      const i = (y * W + x) * 4;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = lum * 255;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvasTexture(c, { srgb: true, repeat: true, aniso });
}

function makeNotePaper(aniso) {
  const rng = mulberry32(4242);
  return [0, 1, 2].map((variant) => {
    const W = 256;
    const H = 340;
    const [c, ctx] = makeCanvas(W, H);
    // Torn paper outline.
    ctx.save();
    ctx.beginPath();
    const jitter = () => (rng() - 0.5) * 9;
    const x0 = 18 + rng() * 8;
    const y0 = 16 + rng() * 8;
    const x1 = W - 18 - rng() * 8;
    const y1 = H - 16 - rng() * 8;
    ctx.moveTo(x0, y0);
    for (let i = 1; i <= 8; i++) ctx.lineTo(lerp(x0, x1, i / 8), y0 + jitter());
    for (let i = 1; i <= 9; i++) ctx.lineTo(x1 + jitter(), lerp(y0, y1, i / 9));
    for (let i = 1; i <= 8; i++) ctx.lineTo(lerp(x1, x0, i / 8), y1 + jitter());
    for (let i = 1; i <= 8; i++) ctx.lineTo(x0 + jitter(), lerp(y1, y0, i / 8));
    ctx.closePath();
    const base = ctx.createLinearGradient(0, 0, W, H);
    if (variant === 1) {
      base.addColorStop(0, '#d7cba5');
      base.addColorStop(1, '#ab9a6e');
    } else {
      base.addColorStop(0, '#e6dcc0');
      base.addColorStop(0.6, '#cfc099');
      base.addColorStop(1, '#a8966c');
    }
    ctx.fillStyle = base;
    ctx.fill();
    ctx.clip();
    for (let i = 0; i < 700; i++) {
      ctx.fillStyle = rng() > 0.5 ? 'rgba(70,54,30,0.07)' : 'rgba(255,248,224,0.07)';
      ctx.fillRect(rng() * W, rng() * H, 1 + rng() * 3, 1 + rng() * 3);
    }
    // Water stain.
    const g = ctx.createRadialGradient(200, 60, 0, 200, 60, 70);
    g.addColorStop(0, 'rgba(92,66,34,0.28)');
    g.addColorStop(0.7, 'rgba(92,66,34,0.12)');
    g.addColorStop(1, 'rgba(92,66,34,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    // Handwritten "text" strokes.
    ctx.strokeStyle = 'rgba(36, 30, 24, 0.68)';
    ctx.lineWidth = 2.1;
    ctx.lineCap = 'round';
    const lines = 11;
    for (let l = 0; l < lines; l++) {
      const y = 66 + l * 22 + rng() * 2;
      let x = 34;
      const end = 34 + 150 + rng() * 42;
      ctx.beginPath();
      ctx.moveTo(x, y);
      while (x < end) {
        const w = 4 + rng() * 10;
        ctx.quadraticCurveTo(x + w * 0.5, y - 3 - rng() * 5, x + w, y + (rng() - 0.5) * 2.5);
        x += w + 2 + rng() * 4;
      }
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(110, 28, 20, 0.75)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(44, 292);
    ctx.lineTo(150 + rng() * 50, 286 + rng() * 10);
    ctx.stroke();
    ctx.restore();
    return canvasTexture(c, { srgb: true, repeat: false, aniso });
  });
}

function makeAlmondLabel(aniso) {
  const W = 1024;
  const H = 256;
  const [c, ctx] = makeCanvas(W, H);
  ctx.fillStyle = '#ddd0a8';
  ctx.fillRect(0, 0, W, H);
  // paper grain
  const rng = mulberry32(919);
  for (let i = 0; i < 2200; i++) {
    ctx.fillStyle = rng() > 0.5 ? 'rgba(90,70,36,0.06)' : 'rgba(255,250,230,0.08)';
    ctx.fillRect(rng() * W, rng() * H, 1 + rng() * 4, 1 + rng() * 2);
  }
  for (let p = 0; p < 2; p++) {
    const ox = p * 512;
    ctx.strokeStyle = '#2d3a2a';
    ctx.lineWidth = 5;
    ctx.strokeRect(ox + 22, 18, 468, 220);
    ctx.strokeStyle = 'rgba(45,58,42,0.55)';
    ctx.lineWidth = 2;
    ctx.strokeRect(ox + 32, 28, 448, 200);
    ctx.fillStyle = '#243524';
    ctx.textAlign = 'center';
    ctx.font = '900 72px "Arial Narrow", Impact, sans-serif';
    ctx.fillText('ALMOND', ox + 256, 100);
    ctx.fillText('WATER', ox + 256, 168);
    ctx.font = '700 21px Arial, sans-serif';
    ctx.fillStyle = 'rgba(36,53,36,0.9)';
    ctx.fillText('M.E.G. FIELD RATION  ·  500 mL', ox + 256, 204);
    // almond mark
    ctx.save();
    ctx.translate(ox + 410, 64);
    ctx.rotate(0.55);
    ctx.fillStyle = '#7a5a2c';
    ctx.beginPath();
    ctx.ellipse(0, 0, 30, 13, 0, 0, TAU);
    ctx.fill();
    ctx.fillStyle = 'rgba(226,208,168,0.5)';
    ctx.beginPath();
    ctx.ellipse(-4, -2, 17, 5, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
  // top and bottom bands
  ctx.fillStyle = 'rgba(75,58,30,0.22)';
  ctx.fillRect(0, 0, W, 9);
  ctx.fillRect(0, H - 9, W, 9);
  return canvasTexture(c, { srgb: true, repeat: false, aniso });
}

function makeHoundTextures(aniso) {
  const W = 512;
  const [c, ctx] = makeCanvas(W, W);
  const img = ctx.createImageData(W, W);
  const hgt = new Float32Array(W * W);
  const [rc, rctx] = makeCanvas(W, W);
  const rimg = rctx.createImageData(W, W);
  for (let y = 0; y < W; y++) {
    for (let x = 0; x < W; x++) {
      const u = x / W;
      const v = y / W;
      const n1 = fbmTile(u, v, 3, 141, 3);
      const n2 = fbmTile(u, v, 9, 211, 3);
      const n3 = fbmTile(u, v, 22, 57, 2);
      const pore = tileNoise(u, v, 90, 33);
      const grain = hash2(x, y, 33);
      const bruise = smoothstep(0.56, 0.72, fbmTile(u, v, 2, 77, 2));
      const raw = smoothstep(0.68, 0.8, fbmTile(u, v, 5, 72, 2) * 0.62 + n2 * 0.38);
      const scar = smoothstep(0.7, 0.82, Math.abs(fbmTile(u, v, 4, 131, 2) - 0.5) * 4.0) * smoothstep(0.45, 0.7, n1);
      // Pale, hairless, mottled grey-taupe hide. Light enough to read under the
      // yellow Lobby lights, with dark bruised saddles and raw red abrasions.
      let r = 0.36, g = 0.315, b = 0.275;
      const lum = 1 + (n1 - 0.5) * 0.55 + (n2 - 0.5) * 0.34 + (n3 - 0.5) * 0.22 + (grain - 0.5) * 0.07;
      r *= lum; g *= lum; b *= lum;
      r = lerp(r, r * 0.42 + 0.012, bruise * 0.72);
      g = lerp(g, g * 0.38 + 0.010, bruise * 0.72);
      b = lerp(b, b * 0.44 + 0.014, bruise * 0.72);
      r = lerp(r, 0.36, raw * 0.55);
      g = lerp(g, 0.115, raw * 0.58);
      b = lerp(b, 0.09, raw * 0.58);
      r = lerp(r, 0.5, scar * 0.35);
      g = lerp(g, 0.47, scar * 0.35);
      b = lerp(b, 0.44, scar * 0.35);
      const dirt = smoothstep(0.55, 0.2, n2) * 0.38;
      r *= 1 - dirt; g *= 1 - dirt * 1.05; b *= 1 - dirt * 1.12;
      const i = (y * W + x) * 4;
      img.data[i] = clamp(r) * 255;
      img.data[i + 1] = clamp(g) * 255;
      img.data[i + 2] = clamp(b) * 255;
      img.data[i + 3] = 255;
      // Height: sagging skin folds, puckered pores and fine grain.
      const folds = Math.sin(v * 26 * Math.PI + n2 * 6.5 + n1 * 3.2) * 0.16 + Math.sin(u * 14 * Math.PI + n1 * 5.0) * 0.08;
      const poreDip = smoothstep(0.72, 0.9, pore) * 0.22;
      hgt[y * W + x] = clamp(0.5 + folds + (n2 - 0.5) * 0.42 + (n3 - 0.5) * 0.34 - poreDip + (grain - 0.5) * 0.12);
      const rough = clamp(0.52 + (n2 - 0.5) * 0.36 - raw * 0.28 - bruise * 0.10 + poreDip * 0.5 + (grain - 0.5) * 0.08, 0.2, 0.94);
      rimg.data[i] = rimg.data[i + 1] = rimg.data[i + 2] = rough * 255;
      rimg.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  rctx.putImageData(rimg, 0, 0);

  // Veins and burst capillaries drawn over the albedo.
  const rng = mulberry32(2012);
  ctx.lineCap = 'round';
  for (let k = 0; k < 54; k++) {
    let x = rng() * W;
    let y = rng() * W;
    let a = rng() * TAU;
    ctx.beginPath();
    ctx.moveTo(x, y);
    const segs = 4 + Math.floor(rng() * 5);
    for (let s = 0; s < segs; s++) {
      a += (rng() - 0.5) * 1.1;
      x += Math.cos(a) * (10 + rng() * 26);
      y += Math.sin(a) * (10 + rng() * 26);
      ctx.lineTo(x, y);
    }
    ctx.strokeStyle = `rgba(48, 28, 44, ${0.16 + rng() * 0.22})`;
    ctx.lineWidth = 0.8 + rng() * 1.8;
    ctx.stroke();
  }
  // Dark moles and speckled dirt.
  for (let k = 0; k < 260; k++) {
    const x = rng() * W, y = rng() * W, r = 0.6 + rng() * 2.2;
    ctx.fillStyle = `rgba(22, 16, 13, ${0.18 + rng() * 0.32})`;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * (0.6 + rng() * 0.7), rng() * TAU, 0, TAU);
    ctx.fill();
  }

  return {
    skinAlbedo: canvasTexture(c, { srgb: true, aniso }),
    skinNormal: canvasTexture(heightToNormalFromCanvas(grayCanvas(hgt, W, W)), { aniso }),
    skinRough: canvasTexture(rc, { aniso }),
  };
}

function heightToNormalFromCanvas(canvas) {
  const w = canvas.width;
  const h = canvas.height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const data = ctx.getImageData(0, 0, w, h).data;
  const hgt = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) hgt[i] = data[i * 4] / 255;
  return heightToNormal(hgt, w, h, 3.0);
}

function makeGlowTexture(aniso) {
  const [c, ctx] = makeCanvas(128);
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.25, 'rgba(255,255,255,0.55)');
  g.addColorStop(0.6, 'rgba(255,255,255,0.15)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return canvasTexture(c, { srgb: true, repeat: false, aniso });
}

function makeEnvironment(aniso) {
  const [c, ctx] = makeCanvas(512, 256);
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#f7f4da');
  g.addColorStop(0.3, '#cfcca0');
  g.addColorStop(0.52, '#8f8b5c');
  g.addColorStop(0.7, '#4f4a2c');
  g.addColorStop(1, '#19160c');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 256);
  // A soft row of hot spots so wet reflections find a ceiling light.
  for (let i = 0; i < 8; i++) {
    const x = 32 + i * 64;
    const rg = ctx.createRadialGradient(x, 96, 0, x, 96, 42);
    rg.addColorStop(0, 'rgba(255,246,210,0.5)');
    rg.addColorStop(1, 'rgba(255,246,210,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(x - 50, 50, 100, 100);
  }
  const tex = canvasTexture(c, { srgb: true, repeat: false, aniso });
  tex.mapping = THREE.EquirectangularReflectionMapping;
  return tex;
}

// --- Level 1: the Habitable Zone ---------------------------------------------
// Poured concrete, damp slabs, stencilled walls, supply crates and green EXIT
// signs. All generated locally like the rest of the Level 0 set.

function makeLevel1Textures(aniso) {
  // ---- concrete (floor / wall / ceiling) ----------------------------------
  const makeConcrete = (kind, W = 512) => {
    const [c, ctx] = makeCanvas(W, W);
    const img = ctx.createImageData(W, W);
    const d = img.data;
    const hgt = new Float32Array(W * W);
    const rgh = new Float32Array(W * W);
    const seedBase = kind === 'floor' ? 3100 : kind === 'wall' ? 4100 : 5100;
    for (let y = 0; y < W; y++) {
      const v = y / W;
      for (let x = 0; x < W; x++) {
        const u = x / W;
        const n1 = fbmTile(u, v, 3, seedBase + 1, 3);
        const n2 = fbmTile(u, v, 9, seedBase + 2, 2);
        const n3 = fbmTile(u, v, 5, seedBase + 3, 2);
        const n4 = fbmTile(u, v, 2, seedBase + 4, 3);
        const grain = hash2(x, y, seedBase + 5);
        const fleck = hash2(x >> 1, y >> 1, seedBase + 6);
        let lum, r, g, b, h, ro;
        if (kind === 'floor') {
          // 4 m slab: saw-cut control joints on the tile border, stains, tyre
          // scuffs, hairline cracks and exposed aggregate flecks.
          const e = Math.min(u, 1 - u, v, 1 - v);
          const joint = 1 - smoothstep(0.004, 0.012, e);
          const jointLip = (1 - smoothstep(0.012, 0.032, e)) * (1 - joint);
          const ridge = 1 - Math.abs(2 * fbmTile(u, v, 4, seedBase + 7, 3) - 1);
          const crack = smoothstep(0.955, 0.992, ridge) * smoothstep(0.48, 0.66, n4);
          const stain = smoothstep(0.58, 0.78, n4 * 0.7 + n3 * 0.3);
          const wear = smoothstep(0.55, 0.8, n3);
          const scuff = smoothstep(0.62, 0.9, fbmTile(u, v, 11, seedBase + 8, 2)) * wear;
          lum = 0.5 + (n1 - 0.5) * 0.15 + (n2 - 0.5) * 0.075 + (grain - 0.5) * 0.06;
          lum += (fleck > 0.93 ? 0.05 : 0) - (fleck < 0.065 ? 0.06 : 0);
          lum -= stain * 0.085 + joint * 0.15 + crack * 0.2 + scuff * 0.05;
          lum += jointLip * 0.022 + wear * 0.025;
          const cool = (n1 - 0.5) * 0.03;
          r = lum * 0.962 - cool - stain * 0.02;
          g = lum * 0.998 + stain * 0.004;
          b = lum * 0.972 + cool * 0.5 - stain * 0.014;
          h = 0.52 + (n2 - 0.5) * 0.14 + (grain - 0.5) * 0.1 - joint * 0.42 - crack * 0.3 + wear * 0.025;
          ro = clamp(0.87 - stain * 0.3 - wear * 0.06 - joint * 0.08 + (n2 - 0.5) * 0.12, 0.45, 0.97);
        } else if (kind === 'wall') {
          // Board-formed concrete: 4 form panels across, 3 lifts up, tie holes
          // with rust runs, damp blooms, cracks and patches of exposed aggregate.
          const fu = (u * 4) % 1;
          const fv = (v * 3) % 1;
          const seamU = 1 - smoothstep(0.006, 0.02, Math.min(fu, 1 - fu));
          const seamV = 1 - smoothstep(0.004, 0.016, Math.min(fv, 1 - fv));
          const hx = (fu - 0.5) / 4;
          const hy = (fv - 0.5) / 3;
          const hole = 1 - smoothstep(0.011, 0.02, Math.hypot(hx, hy * 0.8));
          const below = Math.max(0, hy);
          const streak = Math.max(0, 1 - Math.abs(hx) / 0.035) * smoothstep(0.0, 0.05, below) * (1 - smoothstep(0.08, 0.34, below)) * (0.45 + 0.55 * n3);
          const ridge = 1 - Math.abs(2 * fbmTile(u, v, 3, seedBase + 7, 3) - 1);
          const crack = smoothstep(0.962, 0.994, ridge) * smoothstep(0.5, 0.68, n4);
          const damp = smoothstep(0.56, 0.78, n4 * 0.65 + n3 * 0.35);
          const agg = smoothstep(0.63, 0.75, fbmTile(u, v, 8, seedBase + 2, 2)) * smoothstep(0.52, 0.68, n4);
          lum = 0.56 + (n1 - 0.5) * 0.13 + (n2 - 0.5) * 0.07 + (grain - 0.5) * 0.045;
          lum -= seamU * 0.085 + seamV * 0.065 + hole * 0.34 + crack * 0.22 + damp * 0.07 + agg * 0.05;
          r = lum * 0.962 - damp * 0.022 + streak * 0.075;
          g = lum * 0.998 - damp * 0.004 + streak * 0.028;
          b = lum * 0.978 + streak * 0.004 - damp * 0.012;
          h = 0.5 + (n2 - 0.5) * 0.16 + (grain - 0.5) * 0.12 - seamU * 0.35 - seamV * 0.25 - hole * 0.6 - crack * 0.28 - agg * 0.06;
          ro = clamp(0.88 - damp * 0.18 - streak * 0.22 + (n2 - 0.5) * 0.1, 0.5, 0.97);
        } else {
          // Ceiling slab: darker, sootier, with form seams and old water marks.
          const fu = (u * 2) % 1;
          const fv = (v * 2) % 1;
          const seam = Math.max(1 - smoothstep(0.008, 0.03, Math.min(fu, 1 - fu)), 1 - smoothstep(0.006, 0.024, Math.min(fv, 1 - fv)));
          const bloom = smoothstep(0.6, 0.8, n4 * 0.6 + n1 * 0.4);
          const ridge = 1 - Math.abs(2 * fbmTile(u, v, 4, seedBase + 7, 3) - 1);
          const crack = smoothstep(0.968, 0.995, ridge) * smoothstep(0.55, 0.7, n4);
          lum = 0.355 + (n1 - 0.5) * 0.12 + (n2 - 0.5) * 0.06 + (grain - 0.5) * 0.04;
          lum -= seam * 0.09 + bloom * 0.05 + crack * 0.12;
          r = lum * 0.96; g = lum * 0.995; b = lum * 0.98;
          h = 0.5 + (n2 - 0.5) * 0.14 - seam * 0.3 - crack * 0.22;
          ro = clamp(0.92 - bloom * 0.2 + (n2 - 0.5) * 0.08, 0.6, 0.98);
        }
        const i = (y * W + x) * 4;
        d[i] = clamp(r) * 255;
        d[i + 1] = clamp(g) * 255;
        d[i + 2] = clamp(b) * 255;
        d[i + 3] = 255;
        hgt[y * W + x] = clamp(h);
        rgh[y * W + x] = ro;
      }
    }
    ctx.putImageData(img, 0, 0);
    return {
      map: canvasTexture(c, { srgb: true, aniso }),
      normalMap: canvasTexture(heightToNormal(hgt, W, W, kind === 'wall' ? 2.6 : 2.2), { aniso }),
      roughnessMap: canvasTexture(grayCanvas(rgh, W, W), { aniso }),
    };
  };

  const floor = makeConcrete('floor', 512);
  const wall = makeConcrete('wall', 512);
  const ceiling = makeConcrete('ceiling', 256);

  // ---- brick (the brick room) ---------------------------------------------
  const brick = (() => {
    const W = 256;
    const [c, ctx] = makeCanvas(W, W);
    const img = ctx.createImageData(W, W);
    const hgt = new Float32Array(W * W);
    const rows = 8, cols = 4;
    for (let y = 0; y < W; y++) {
      for (let x = 0; x < W; x++) {
        const u = x / W, v = y / W;
        const row = Math.floor(v * rows);
        const off = row & 1 ? 0.5 : 0;
        const bx = (u * cols + off) % 1;
        const by = (v * rows) % 1;
        const mortar = bx < 0.045 || bx > 0.955 || by < 0.085 || by > 0.915;
        const id = Math.floor(u * cols + off) + row * 7;
        const tint = hash2(id, row, 33);
        const grain = hash2(x, y, 41);
        let r, g, b, h;
        if (mortar) {
          const m = 0.44 + grain * 0.1;
          r = m; g = m * 0.98; b = m * 0.93; h = 0.3 + grain * 0.08;
        } else {
          const l = 0.86 + (tint - 0.5) * 0.34 + (grain - 0.5) * 0.12;
          r = 0.46 * l; g = 0.245 * l; b = 0.175 * l; h = 0.62 + (grain - 0.5) * 0.18;
        }
        const i = (y * W + x) * 4;
        img.data[i] = clamp(r) * 255; img.data[i + 1] = clamp(g) * 255; img.data[i + 2] = clamp(b) * 255; img.data[i + 3] = 255;
        hgt[y * W + x] = h;
      }
    }
    ctx.putImageData(img, 0, 0);
    return {
      map: canvasTexture(c, { srgb: true, aniso }),
      normalMap: canvasTexture(heightToNormal(hgt, W, W, 2.4), { aniso }),
    };
  })();

  // ---- supply crate face ----------------------------------------------------
  const crate = (() => {
    const W = 256;
    const [c, ctx] = makeCanvas(W, W);
    const rng = mulberry32(7711);
    ctx.fillStyle = '#8d7045';
    ctx.fillRect(0, 0, W, W);
    // Planks.
    for (let p = 0; p < 4; p++) {
      const y0 = 26 + p * 51;
      const l = 0.9 + rng() * 0.22;
      ctx.fillStyle = `rgb(${Math.round(141 * l)},${Math.round(112 * l)},${Math.round(69 * l)})`;
      ctx.fillRect(0, y0, W, 51);
      ctx.fillStyle = 'rgba(40,26,12,0.55)';
      ctx.fillRect(0, y0 + 49, W, 2);
      ctx.strokeStyle = 'rgba(52,34,16,0.28)';
      ctx.lineWidth = 1;
      for (let k = 0; k < 7; k++) {
        const gy = y0 + 5 + rng() * 42;
        ctx.beginPath();
        ctx.moveTo(0, gy);
        for (let x = 0; x <= W; x += 32) ctx.lineTo(x, gy + Math.sin(x * 0.05 + k) * 2.2 + (rng() - 0.5) * 2);
        ctx.stroke();
      }
    }
    // Frame battens and diagonal brace.
    const batten = (x0, y0, w, h, rot = 0) => {
      ctx.save();
      ctx.translate(x0 + w / 2, y0 + h / 2);
      ctx.rotate(rot);
      ctx.fillStyle = '#6d5431';
      ctx.fillRect(-w / 2, -h / 2, w, h);
      ctx.fillStyle = 'rgba(255,230,180,0.1)';
      ctx.fillRect(-w / 2, -h / 2, w, 3);
      ctx.fillStyle = 'rgba(20,12,5,0.45)';
      ctx.fillRect(-w / 2, h / 2 - 3, w, 3);
      ctx.restore();
    };
    batten(0, 0, W, 26);
    batten(0, W - 26, W, 26);
    batten(0, 26, 24, W - 52);
    batten(W - 24, 26, 24, W - 52);
    ctx.save();
    ctx.translate(W / 2, W / 2);
    ctx.rotate(-Math.atan2(W - 52, W - 52));
    batten(-W * 0.6, -11, W * 1.2, 22);
    ctx.restore();
    // Nails.
    ctx.fillStyle = '#2f2a25';
    for (const nx of [12, W - 12]) for (const ny of [13, W - 13]) {
      ctx.beginPath(); ctx.arc(nx, ny, 3.2, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.beginPath(); ctx.arc(nx - 1, ny - 1, 1, 0, TAU); ctx.fill(); ctx.fillStyle = '#2f2a25';
    }
    // Stencilled M.E.G. mark and dirt.
    ctx.save();
    ctx.translate(W / 2, W / 2 + 2);
    ctx.rotate(-Math.PI / 4);
    ctx.fillStyle = 'rgba(24,22,18,0.62)';
    ctx.font = '700 30px "IBM Plex Mono", ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('M.E.G.', 0, 0);
    ctx.restore();
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = `rgba(30,22,12,${0.04 + rng() * 0.07})`;
      ctx.beginPath();
      ctx.ellipse(rng() * W, rng() * W, 4 + rng() * 22, 2 + rng() * 9, rng() * 3, 0, TAU);
      ctx.fill();
    }
    ctx.strokeStyle = 'rgba(0,0,0,0.3)';
    ctx.lineWidth = 5;
    ctx.strokeRect(2.5, 2.5, W - 5, W - 5);
    return canvasTexture(c, { srgb: true, repeat: false, aniso });
  })();

  // ---- green exit sign (emissive) -----------------------------------------
  const exitSign = (() => {
    const [c, ctx] = makeCanvas(256, 128);
    ctx.fillStyle = '#0c1710';
    ctx.fillRect(0, 0, 256, 128);
    ctx.strokeStyle = '#1c3325';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, 248, 120);
    ctx.save();
    ctx.shadowColor = '#58ff8e';
    ctx.shadowBlur = 16;
    ctx.fillStyle = '#a2ffbf';
    ctx.font = '700 74px "Barlow Condensed", "Arial Narrow", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('EXIT', 104, 68);
    // Arrow.
    ctx.beginPath();
    ctx.moveTo(184, 46); ctx.lineTo(212, 64); ctx.lineTo(184, 82); ctx.lineTo(184, 72); ctx.lineTo(166, 72); ctx.lineTo(166, 56); ctx.lineTo(184, 56); ctx.closePath();
    ctx.fill();
    ctx.restore();
    return canvasTexture(c, { srgb: true, repeat: false, aniso });
  })();

  // ---- decal / stencil / painting atlas (4 x 4) ----------------------------
  const signs = (() => {
    const S = 512, C = 128;
    const [c, ctx] = makeCanvas(S, S);
    ctx.clearRect(0, 0, S, S);
    const at = (i, fn, bg = null) => {
      const cx = (i % 4) * C, cy = Math.floor(i / 4) * C;
      ctx.save();
      ctx.beginPath(); ctx.rect(cx, cy, C, C); ctx.clip();
      ctx.translate(cx, cy);
      if (bg) { ctx.fillStyle = bg; ctx.fillRect(0, 0, C, C); }
      fn(ctx);
      ctx.restore();
    };
    const stencil = (text, color = 'rgba(232,236,228,0.9)', size = 46, weight = 700, family = '"Barlow Condensed", "Arial Narrow", Arial, sans-serif') => (g) => {
      g.fillStyle = color;
      g.font = `${weight} ${size}px ${family}`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(text, C / 2, C / 2 + 2);
      // worn paint gaps
      g.globalCompositeOperation = 'destination-out';
      const rr = mulberry32(text.length * 97 + size);
      for (let k = 0; k < 46; k++) {
        g.fillStyle = `rgba(0,0,0,${0.25 + rr() * 0.5})`;
        g.fillRect(rr() * C, rr() * C, 1 + rr() * 7, 1 + rr() * 2);
      }
    };
    at(0, stencil('LEVEL 1', 'rgba(235,238,228,0.92)', 40));
    at(1, (g) => { g.fillStyle = 'rgba(150,255,182,0.95)'; g.font = '700 40px "Barlow Condensed", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('EXIT', 50, 66); g.fillRect(86, 58, 30, 16); g.beginPath(); g.moveTo(116, 46); g.lineTo(124, 66); g.lineTo(116, 86); g.fill(); });
    at(2, (g) => { stencil('AQUILA', 'rgba(235,238,228,0.88)', 44, 700)(g); g.fillStyle = 'rgba(235,238,228,0.8)'; g.font = '600 18px "IBM Plex Mono", monospace'; g.textAlign = 'center'; g.fillText('SECTOR', C / 2, 26); });
    at(3, (g) => { stencil('M.E.G.', 'rgba(235,238,228,0.88)', 48)(g); g.fillStyle = 'rgba(235,238,228,0.7)'; g.font = '600 16px "IBM Plex Mono", monospace'; g.textAlign = 'center'; g.fillText('SUPPLY', C / 2, 100); });
    at(4, (g) => { g.fillStyle = '#d7b32c'; g.fillRect(0, 0, C, C); g.fillStyle = '#191817'; for (let k = -C; k < C * 2; k += 40) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k + 20, 0); g.lineTo(k - C + 20, C); g.lineTo(k - C, C); g.closePath(); g.fill(); } });
    at(5, (g) => { g.fillStyle = 'rgba(235,238,228,0.9)'; g.fillRect(26, 54, 56, 20); g.beginPath(); g.moveTo(80, 34); g.lineTo(112, 64); g.lineTo(80, 94); g.fill(); });
    at(6, (g) => { g.fillStyle = '#d7b32c'; g.fillRect(4, 30, 120, 68); g.fillStyle = '#161513'; g.font = '700 26px "Barlow Condensed", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('KEEP', C / 2, 48); g.fillText('CLEAR', C / 2, 76); });
    at(7, stencil('SECTOR A', 'rgba(235,238,228,0.88)', 38));
    // 8: crack.
    at(8, (g) => {
      const rr = mulberry32(812);
      g.strokeStyle = 'rgba(14,15,14,0.9)'; g.lineCap = 'round';
      for (let b = 0; b < 3; b++) {
        let x = 14 + rr() * 30, y = rr() * 20 + 4;
        g.lineWidth = 3.2 - b * 0.6;
        g.beginPath(); g.moveTo(x, y);
        for (let k = 0; k < 12; k++) { x += 5 + rr() * 7; y += 4 + rr() * 7; g.lineTo(x, Math.min(124, y)); if (rr() < 0.3) { g.moveTo(x, y); x += rr() * 14 - 7; g.lineTo(x, y + 6 + rr() * 8); g.moveTo(x, y); } }
        g.stroke();
      }
    });
    // 9: water stain.
    at(9, (g) => {
      const rr = mulberry32(99);
      for (let k = 0; k < 26; k++) {
        g.fillStyle = `rgba(46,44,32,${0.06 + rr() * 0.07})`;
        g.beginPath(); g.ellipse(64 + (rr() - 0.5) * 50, 64 + (rr() - 0.5) * 50, 18 + rr() * 34, 14 + rr() * 30, rr() * 3, 0, TAU); g.fill();
      }
    });
    // 10: oil stain.
    at(10, (g) => {
      const rr = mulberry32(101);
      for (let k = 0; k < 18; k++) {
        g.fillStyle = `rgba(8,9,9,${0.2 + rr() * 0.2})`;
        g.beginPath(); g.ellipse(64 + (rr() - 0.5) * 44, 64 + (rr() - 0.5) * 44, 20 + rr() * 30, 16 + rr() * 26, rr() * 3, 0, TAU); g.fill();
      }
    });
    // 11: grime.
    at(11, (g) => {
      const rr = mulberry32(111);
      for (let k = 0; k < 30; k++) {
        g.fillStyle = `rgba(22,30,22,${0.05 + rr() * 0.08})`;
        g.beginPath(); g.ellipse(64 + (rr() - 0.5) * 90, 64 + (rr() - 0.5) * 90, 12 + rr() * 26, 8 + rr() * 18, rr() * 3, 0, TAU); g.fill();
      }
    });
    // 12: painting - yellow room with a figure.
    at(12, (g) => {
      g.fillStyle = '#c9b458'; g.fillRect(0, 0, C, C);
      g.fillStyle = '#8c6a2b'; g.fillRect(78, 40, 34, 70);
      g.fillStyle = '#3a2c12'; g.fillRect(0, 106, C, 22);
      g.strokeStyle = '#15130f'; g.lineWidth = 5; g.beginPath(); g.arc(44, 52, 10, 0, TAU); g.moveTo(44, 62); g.lineTo(44, 92); g.moveTo(44, 70); g.lineTo(28, 84); g.moveTo(44, 70); g.lineTo(60, 84); g.moveTo(44, 92); g.lineTo(32, 110); g.moveTo(44, 92); g.lineTo(58, 110); g.stroke();
      g.fillStyle = 'rgba(20,16,8,0.2)'; g.fillRect(0, 0, C, 8); g.fillRect(0, 0, 8, C);
    }, '#c9b458');
    // 13: painting - spiral and eyes.
    at(13, (g) => {
      g.fillStyle = '#131c2c'; g.fillRect(0, 0, C, C);
      g.strokeStyle = '#e8e4d2'; g.lineWidth = 4; g.beginPath();
      for (let a = 0; a < 20; a += 0.25) { const rr = 3 + a * 2.4; g.lineTo(64 + Math.cos(a) * rr, 64 + Math.sin(a) * rr); }
      g.stroke();
      g.fillStyle = '#e8e4d2'; g.beginPath(); g.ellipse(36, 94, 12, 6, 0, 0, TAU); g.ellipse(92, 94, 12, 6, 0, 0, TAU); g.fill();
      g.fillStyle = '#131c2c'; g.beginPath(); g.arc(36, 94, 4, 0, TAU); g.arc(92, 94, 4, 0, TAU); g.fill();
    }, '#131c2c');
    // 14: painting - child's house.
    at(14, (g) => {
      g.fillStyle = '#8fb7d9'; g.fillRect(0, 0, C, 72);
      g.fillStyle = '#5f8f4c'; g.fillRect(0, 72, C, 56);
      g.fillStyle = '#d8b13a'; g.beginPath(); g.arc(100, 26, 13, 0, TAU); g.fill();
      g.fillStyle = '#b3482f'; g.fillRect(30, 58, 48, 38);
      g.beginPath(); g.moveTo(22, 58); g.lineTo(54, 34); g.lineTo(86, 58); g.fill();
      g.fillStyle = '#3d2a1a'; g.fillRect(48, 74, 14, 22);
      g.fillStyle = '#e8e4d2'; g.fillRect(36, 64, 10, 10); g.fillRect(64, 64, 10, 10);
    }, '#8fb7d9');
    // 15: painting - red portrait.
    at(15, (g) => {
      g.fillStyle = '#5b1512'; g.fillRect(0, 0, C, C);
      g.fillStyle = '#d9b596'; g.beginPath(); g.ellipse(64, 58, 26, 34, 0, 0, TAU); g.fill();
      g.fillStyle = '#17130f'; g.beginPath(); g.ellipse(53, 54, 5, 8, 0, 0, TAU); g.ellipse(76, 54, 5, 8, 0, 0, TAU); g.fill();
      g.beginPath(); g.ellipse(64, 82, 9, 14, 0, 0, TAU); g.fill();
      g.fillStyle = '#2a0c0b'; g.beginPath(); g.moveTo(22, 128); g.quadraticCurveTo(64, 84, 106, 128); g.fill();
    }, '#5b1512');
    return canvasTexture(c, { srgb: true, repeat: false, aniso });
  })();

  // ---- M.E.G. Base Alpha banner -------------------------------------------
  const flag = (() => {
    const [c, ctx] = makeCanvas(320, 200);
    const rr = mulberry32(3131);
    const grd = ctx.createLinearGradient(0, 0, 320, 200);
    grd.addColorStop(0, '#d7e246');
    grd.addColorStop(0.5, '#c3d136');
    grd.addColorStop(1, '#a9bb2c');
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, 320, 200);
    // Cloth folds.
    for (let k = 0; k < 9; k++) {
      ctx.fillStyle = `rgba(40,46,8,${0.04 + rr() * 0.08})`;
      ctx.fillRect(0, k * 23 + rr() * 8, 320, 5 + rr() * 8);
      ctx.fillStyle = `rgba(255,255,220,${0.03 + rr() * 0.05})`;
      ctx.fillRect(0, k * 23 + 10 + rr() * 6, 320, 3 + rr() * 5);
    }
    // Emblem: stylised spread-wing eagle over a shield in dark olive.
    ctx.fillStyle = '#232a12';
    ctx.beginPath();
    ctx.moveTo(86, 82); ctx.quadraticCurveTo(140, 44, 160, 64); ctx.quadraticCurveTo(180, 44, 234, 82);
    ctx.quadraticCurveTo(200, 78, 184, 92); ctx.lineTo(188, 124); ctx.lineTo(160, 142); ctx.lineTo(132, 124); ctx.lineTo(136, 92);
    ctx.quadraticCurveTo(120, 78, 86, 82); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.arc(160, 52, 13, 0, TAU); ctx.fill();
    ctx.fillStyle = '#c3d136';
    ctx.beginPath(); ctx.moveTo(160, 96); ctx.lineTo(172, 108); ctx.lineTo(160, 128); ctx.lineTo(148, 108); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#232a12';
    ctx.font = '700 40px "Barlow Condensed", "Arial Narrow", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('M.E.G.', 160, 176);
    ctx.font = '600 15px "IBM Plex Mono", ui-monospace, monospace';
    ctx.fillText('BASE ALPHA · AQUILA', 160, 194);
    // Wear.
    for (let k = 0; k < 40; k++) {
      ctx.fillStyle = `rgba(30,34,10,${0.04 + rr() * 0.08})`;
      ctx.fillRect(rr() * 320, rr() * 200, 6 + rr() * 30, 2 + rr() * 6);
    }
    return canvasTexture(c, { srgb: true, repeat: false, aniso });
  })();

  // ---- low mist card -------------------------------------------------------
  const mist = (() => {
    const W = 256;
    const [c, ctx] = makeCanvas(W, W);
    const img = ctx.createImageData(W, W);
    for (let y = 0; y < W; y++) {
      for (let x = 0; x < W; x++) {
        const u = x / W, v = y / W;
        const nx = u - 0.5, ny = v - 0.5;
        const r = Math.hypot(nx * 1.08, ny * 1.55);
        const fall = Math.pow(clamp(1 - r * 2.05), 1.6);
        const n = fbmTile(u, v, 4, 9091, 3) * 0.72 + fbmTile(u, v, 9, 9093, 2) * 0.28;
        const a = clamp(fall * smoothstep(0.3, 0.78, n));
        const i = (y * W + x) * 4;
        img.data[i] = 255; img.data[i + 1] = 255; img.data[i + 2] = 255;
        img.data[i + 3] = Math.round(a * 255);
      }
    }
    ctx.putImageData(img, 0, 0);
    return canvasTexture(c, { srgb: true, repeat: false, aniso: 2 });
  })();

  return { floor, wall, ceiling, brick, crate, exitSign, signs, flag, mist };
}

// --- Level 2: the Abandoned Utility Halls ("Pipe Dreams") -------------------
// Dark damp concrete, chalky plaster flaking off a grey undercoat, muddy brown
// brick, peeling red-brown ceiling paint, a B.N.T.G. freight crate, the red
// LEVEL 3 fire exit sign, its own 4x4 stencil atlas and the camp noticeboard.

function makeLevel2Textures(aniso) {
  // ---- floor: dark damp concrete slab --------------------------------------
  const floor = (() => {
    const W = 512;
    const [c, ctx] = makeCanvas(W, W);
    const img = ctx.createImageData(W, W);
    const d = img.data;
    const hgt = new Float32Array(W * W);
    const rgh = new Float32Array(W * W);
    const S = 7200;
    for (let y = 0; y < W; y++) {
      const v = y / W;
      for (let x = 0; x < W; x++) {
        const u = x / W;
        const n1 = fbmTile(u, v, 3, S + 1, 3);
        const n2 = fbmTile(u, v, 9, S + 2, 2);
        const n3 = fbmTile(u, v, 5, S + 3, 2);
        const n4 = fbmTile(u, v, 2, S + 4, 3);
        const grain = hash2(x, y, S + 5);
        const fleck = hash2(x >> 1, y >> 1, S + 6);
        const e = Math.min(u, 1 - u, v, 1 - v);
        const joint = 1 - smoothstep(0.006, 0.02, e);
        const jointLip = (1 - smoothstep(0.02, 0.05, e)) * (1 - joint);
        const ridge = 1 - Math.abs(2 * fbmTile(u, v, 4, S + 7, 3) - 1);
        const crack = smoothstep(0.958, 0.992, ridge) * smoothstep(0.46, 0.64, n4);
        // Low areas hold water and oil: darker and glossier.
        const wet = smoothstep(0.52, 0.7, n4 * 0.6 + n3 * 0.4);
        const oil = smoothstep(0.62, 0.78, fbmTile(u, v, 3, S + 8, 2) * 0.7 + n1 * 0.3) * smoothstep(0.4, 0.6, n3);
        const grit = smoothstep(0.55, 0.85, n2) * (1 - wet);
        let lum = 0.33 + (n1 - 0.5) * 0.12 + (n2 - 0.5) * 0.075 + (grain - 0.5) * 0.06;
        lum += (fleck > 0.94 ? 0.07 : 0) - (fleck < 0.06 ? 0.07 : 0);
        lum -= joint * 0.14 + crack * 0.13 + wet * 0.065 + oil * 0.075 - jointLip * 0.025 - grit * 0.02;
        let r = lum, g = lum * 0.955, b = lum * 0.865;
        r += oil * 0.035; g += oil * 0.012; b -= oil * 0.03;
        r -= wet * 0.012; b += wet * 0.022;
        hgt[y * W + x] = clamp(0.5 + (n2 - 0.5) * 0.16 + (grain - 0.5) * 0.1 - joint * 0.4 - crack * 0.3 - wet * 0.04);
        rgh[y * W + x] = clamp(0.84 - wet * 0.42 - oil * 0.2 + (n2 - 0.5) * 0.12 + grit * 0.08, 0.22, 0.96);
        const i = (y * W + x) * 4;
        d[i] = clamp(r) * 255; d[i + 1] = clamp(g) * 255; d[i + 2] = clamp(b) * 255; d[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return {
      map: canvasTexture(c, { srgb: true, aniso }),
      normalMap: canvasTexture(heightToNormal(hgt, W, W, 2.3), { aniso }),
      roughnessMap: canvasTexture(grayCanvas(rgh, W, W), { aniso }),
    };
  })();

  // ---- wall: chalky plaster over a grey undercoat --------------------------
  const wall = (() => {
    const W = 512;
    const [c, ctx] = makeCanvas(W, W);
    const img = ctx.createImageData(W, W);
    const d = img.data;
    const hgt = new Float32Array(W * W);
    const rgh = new Float32Array(W * W);
    const S = 7600;
    for (let y = 0; y < W; y++) {
      const v = y / W;
      for (let x = 0; x < W; x++) {
        const u = x / W;
        const n1 = fbmTile(u, v, 3, S + 1, 3);
        const n2 = fbmTile(u, v, 9, S + 2, 2);
        const n3 = fbmTile(u, v, 2, S + 3, 3);
        const n4 = fbmTile(u, v, 5, S + 4, 2);
        const grain = hash2(x, y, S + 5);
        // Vertically smoothed fine noise becomes drip streaks that tile in u and v.
        const st = (tileNoise(u, v, 22, S + 6) + tileNoise(u, v + 0.06, 22, S + 6) + tileNoise(u, v + 0.12, 22, S + 6)) / 3;
        const streak = smoothstep(0.55, 0.74, st) * smoothstep(0.35, 0.62, n1);
        const rustSt = (tileNoise(u, v, 26, S + 8) + tileNoise(u, v + 0.07, 26, S + 8)) / 2;
        const rust = smoothstep(0.66, 0.82, rustSt) * smoothstep(0.3, 0.55, n3) * 0.7;
        const chalk = smoothstep(0.44, 0.68, n3 * 0.55 + n1 * 0.45);
        const flakeEdge = n4 * 0.5 + fbmTile(u, v, 4, S + 9, 3) * 0.5;
        const flake = smoothstep(0.57, 0.635, flakeEdge);
        const flakeRim = smoothstep(0.545, 0.585, flakeEdge) * (1 - flake);
        const ridge = 1 - Math.abs(2 * fbmTile(u, v, 4, S + 11, 3) - 1);
        const crack = smoothstep(0.955, 0.992, ridge) * smoothstep(0.5, 0.66, n4);
        // Chalky plaster.
        const lum = 0.56 + (n1 - 0.5) * 0.1 + (n2 - 0.5) * 0.05 + (grain - 0.5) * 0.05 + chalk * 0.07;
        let r = lum, g = lum * 0.975, b = lum * 0.925;
        // Exposed grey undercoat where the plaster has fallen away.
        const ul = 0.36 + (n2 - 0.5) * 0.12 + (grain - 0.5) * 0.07 + smoothstep(0.5, 0.9, tileNoise(u, v, 10, S + 10)) * 0.04;
        r = lerp(r, ul * 0.96, flake); g = lerp(g, ul * 0.955, flake); b = lerp(b, ul * 0.93, flake);
        r += flakeRim * 0.06; g += flakeRim * 0.055; b += flakeRim * 0.045;
        const dirt = 1 - 0.22 * streak - 0.18 * crack;
        r = r * dirt + rust * 0.085 - streak * 0.012;
        g = g * dirt + rust * 0.032 - streak * 0.006;
        b = b * dirt - rust * 0.016 - streak * 0.002;
        hgt[y * W + x] = clamp(0.5 + (n2 - 0.5) * 0.16 + (grain - 0.5) * 0.1 - flake * 0.22 + flakeRim * 0.06 - crack * 0.3 + chalk * 0.03);
        rgh[y * W + x] = clamp(0.9 - streak * 0.2 - rust * 0.15 + (n2 - 0.5) * 0.08, 0.5, 0.97);
        const i = (y * W + x) * 4;
        d[i] = clamp(r) * 255; d[i + 1] = clamp(g) * 255; d[i + 2] = clamp(b) * 255; d[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return {
      map: canvasTexture(c, { srgb: true, aniso }),
      normalMap: canvasTexture(heightToNormal(hgt, W, W, 2.5), { aniso }),
      roughnessMap: canvasTexture(grayCanvas(rgh, W, W), { aniso }),
    };
  })();

  // ---- muddy brown brick ----------------------------------------------------
  const brick = (() => {
    const W = 512;
    const [c, ctx] = makeCanvas(W, W);
    const img = ctx.createImageData(W, W);
    const d = img.data;
    const hgt = new Float32Array(W * W);
    const rgh = new Float32Array(W * W);
    const rows = 12, cols = 6;
    const S = 8100;
    for (let y = 0; y < W; y++) {
      const v = y / W;
      for (let x = 0; x < W; x++) {
        const u = x / W;
        const row = Math.floor(v * rows);
        const off = row & 1 ? 0.5 : 0;
        const bx = (u * cols + off) % 1;
        const by = (v * rows) % 1;
        const mortar = bx < 0.04 || bx > 0.96 || by < 0.08 || by > 0.92;
        const id = Math.floor(u * cols + off) + row * 11;
        const tint = hash2(id, row, 83);
        const t2 = hash2(id + 7, row, 91);
        const grain = hash2(x, y, 87);
        const n1 = fbmTile(u, v, 3, S + 1, 3);
        const n2 = fbmTile(u, v, 7, S + 2, 2);
        let r, g, b, h, ro;
        if (mortar) {
          const m = 0.2 + grain * 0.07 + (n2 - 0.5) * 0.05;
          r = m; g = m * 0.97; b = m * 0.9; h = 0.28 + grain * 0.07; ro = 0.95;
        } else {
          const l = 0.82 + (tint - 0.5) * 0.42 + (grain - 0.5) * 0.14;
          r = 0.37 * l; g = 0.225 * l; b = 0.155 * l;
          if (t2 < 0.28) { const k = 0.62 + t2; r *= k; g *= k; b *= k; }
          const moss = smoothstep(0.7, 0.86, t2 * 0.5 + n2 * 0.5);
          r = lerp(r, 0.2 + (grain - 0.5) * 0.06, moss * 0.35);
          g = lerp(g, 0.26 + (grain - 0.5) * 0.06, moss * 0.4);
          b = lerp(b, 0.16 + (grain - 0.5) * 0.05, moss * 0.3);
          const chip = hash2(Math.floor(bx * 9), Math.floor(by * 5) + row * 13, 93);
          h = 0.62 + (grain - 0.5) * 0.2 + (tint - 0.5) * 0.08;
          if (chip > 0.9) { r *= 0.8; g *= 0.8; b *= 0.8; h -= 0.12; }
          ro = 0.9 - moss * 0.1 + (grain - 0.5) * 0.1;
        }
        const gr = 0.86 + (n1 - 0.5) * 0.26 + (n2 - 0.5) * 0.12;
        r *= gr; g *= gr; b *= gr;
        hgt[y * W + x] = clamp(h);
        rgh[y * W + x] = clamp(ro, 0.55, 0.98);
        const i = (y * W + x) * 4;
        d[i] = clamp(r) * 255; d[i + 1] = clamp(g) * 255; d[i + 2] = clamp(b) * 255; d[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return {
      map: canvasTexture(c, { srgb: true, aniso }),
      normalMap: canvasTexture(heightToNormal(hgt, W, W, 2.6), { aniso }),
      roughnessMap: canvasTexture(grayCanvas(rgh, W, W), { aniso }),
    };
  })();

  // ---- ceiling: peeling red-brown paint over a grey slab --------------------
  const ceiling = (() => {
    const W = 256;
    const [c, ctx] = makeCanvas(W, W);
    const img = ctx.createImageData(W, W);
    const d = img.data;
    const hgt = new Float32Array(W * W);
    const rgh = new Float32Array(W * W);
    const S = 8400;
    for (let y = 0; y < W; y++) {
      const v = y / W;
      for (let x = 0; x < W; x++) {
        const u = x / W;
        const n1 = fbmTile(u, v, 3, S + 1, 3);
        const n2 = fbmTile(u, v, 8, S + 2, 2);
        const n3 = fbmTile(u, v, 2, S + 3, 3);
        const n4 = fbmTile(u, v, 5, S + 4, 2);
        const grain = hash2(x, y, S + 5);
        const peelField = n3 * 0.45 + n4 * 0.3 + n2 * 0.25;
        const peel = smoothstep(0.56, 0.62, peelField);
        const peelRim = smoothstep(0.535, 0.575, peelField) * (1 - peel);
        const curl = 1 - smoothstep(0.0, 0.07, Math.abs(peelField - 0.585));
        const l = 0.92 + (n1 - 0.5) * 0.3 + (grain - 0.5) * 0.1;
        let r = 0.36 * l + (n2 - 0.5) * 0.05;
        let g = 0.19 * l + (n2 - 0.5) * 0.025;
        let b = 0.122 * l + (n2 - 0.5) * 0.02;
        const el = 0.44 + (n2 - 0.5) * 0.16 + (grain - 0.5) * 0.07;
        const fu = (u * 2) % 1, fv = (v * 2) % 1;
        const seam = Math.max(1 - smoothstep(0.01, 0.03, Math.min(fu, 1 - fu)), 1 - smoothstep(0.008, 0.028, Math.min(fv, 1 - fv)));
        const er = el * 0.99 - seam * 0.07, eg = el * 0.975 - seam * 0.07, eb = el * 0.94 - seam * 0.06;
        r = lerp(r, er, peel); g = lerp(g, eg, peel); b = lerp(b, eb, peel);
        r += peelRim * 0.08; g += peelRim * 0.07; b += peelRim * 0.06;
        const soot = smoothstep(0.6, 0.8, n1 * 0.5 + n4 * 0.5);
        const shade = (1 - curl * 0.1) * (1 - soot * 0.25);
        r *= shade; g *= shade; b *= shade * 1.01;
        hgt[y * W + x] = clamp(0.5 + (n2 - 0.5) * 0.14 - peel * 0.1 + peelRim * 0.08 + (grain - 0.5) * 0.05);
        rgh[y * W + x] = clamp(0.86 - peel * 0.12 + soot * 0.06, 0.5, 0.97);
        const i = (y * W + x) * 4;
        d[i] = clamp(r) * 255; d[i + 1] = clamp(g) * 255; d[i + 2] = clamp(b) * 255; d[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return {
      map: canvasTexture(c, { srgb: true, aniso }),
      normalMap: canvasTexture(heightToNormal(hgt, W, W, 2.2), { aniso }),
      roughnessMap: canvasTexture(grayCanvas(rgh, W, W), { aniso }),
    };
  })();

  // ---- B.N.T.G. supply crate face -------------------------------------------
  const crate = (() => {
    const W = 512;
    const [c, ctx] = makeCanvas(W, W);
    const rng = mulberry32(7712);
    ctx.fillStyle = '#4b5446';
    ctx.fillRect(0, 0, W, W);
    // Painted boards with seams.
    for (let p = 0; p < 6; p++) {
      const y0 = p * (W / 6);
      const l = 0.88 + rng() * 0.24;
      ctx.fillStyle = `rgb(${Math.round(75 * l)},${Math.round(86 * l)},${Math.round(70 * l)})`;
      ctx.fillRect(0, y0, W, W / 6);
      ctx.fillStyle = 'rgba(18,24,18,0.55)';
      ctx.fillRect(0, y0, W, 3);
      ctx.fillStyle = 'rgba(255,255,240,0.05)';
      ctx.fillRect(0, y0 + 4, W, 3);
    }
    // Dark steel band frame and corner plates.
    const plate = (x, y, w, h, col) => { ctx.fillStyle = col; ctx.fillRect(x, y, w, h); };
    plate(0, 0, W, 38, '#2c322c'); plate(0, W - 38, W, 38, '#2c322c');
    plate(0, 0, 38, W, '#2c322c'); plate(W - 38, 0, 38, W, '#2c322c');
    for (const [x, y] of [[0, 0], [W - 78, 0], [0, W - 78], [W - 78, W - 78]]) plate(x, y, 78, 78, '#353c35');
    // Vertical straps.
    plate(96, 38, 34, W - 76, '#39423a'); plate(W - 130, 38, 34, W - 76, '#39423a');
    // Rivets.
    for (let k = 0; k < 9; k++) {
      for (const rx of [18, 58, W - 58, W - 18, 113, W - 113]) {
        const ry = 18 + k * ((W - 36) / 8);
        if (rx > 40 && rx < W - 40 && k > 0 && k < 8 && rx !== 113 && rx !== W - 113) continue;
        ctx.fillStyle = '#1a1e1a'; ctx.beginPath(); ctx.arc(rx, ry, 6, 0, TAU); ctx.fill();
        ctx.fillStyle = 'rgba(230,230,215,0.25)'; ctx.beginPath(); ctx.arc(rx - 2, ry - 2, 2, 0, TAU); ctx.fill();
      }
    }
    // Stencilled B.N.T.G. freight mark.
    ctx.save();
    ctx.translate(W / 2, W / 2 - 16);
    ctx.fillStyle = 'rgba(226,214,176,0.86)';
    ctx.font = '700 96px "Barlow Condensed", "Arial Narrow", Arial, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('B.N.T.G.', 0, 0);
    ctx.font = '600 34px "IBM Plex Mono", ui-monospace, monospace';
    ctx.fillText('SUPPLY · L2', 0, 66);
    ctx.strokeStyle = 'rgba(226,214,176,0.7)'; ctx.lineWidth = 8;
    ctx.strokeRect(-176, -74, 352, 172);
    ctx.restore();
    // Arrow stamp.
    ctx.fillStyle = 'rgba(214,196,150,0.7)';
    ctx.beginPath(); ctx.moveTo(W / 2, 74); ctx.lineTo(W / 2 + 34, 112); ctx.lineTo(W / 2 + 12, 112); ctx.lineTo(W / 2 + 12, 138); ctx.lineTo(W / 2 - 12, 138); ctx.lineTo(W / 2 - 12, 112); ctx.lineTo(W / 2 - 34, 112); ctx.closePath(); ctx.fill();
    // Scratches, grime and rust runs.
    for (let i = 0; i < 120; i++) {
      ctx.strokeStyle = `rgba(200,200,180,${0.04 + rng() * 0.1})`;
      ctx.lineWidth = 1 + rng() * 2;
      const x = rng() * W, y = rng() * W;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (rng() - 0.5) * 90, y + (rng() - 0.5) * 20); ctx.stroke();
    }
    for (let i = 0; i < 46; i++) {
      const x = rng() * W, y = rng() * W;
      const g = ctx.createLinearGradient(x, y, x + (rng() - 0.5) * 20, y + 40 + rng() * 80);
      g.addColorStop(0, 'rgba(120,62,26,0.42)'); g.addColorStop(1, 'rgba(120,62,26,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - 6, y, 12 + rng() * 10, 60 + rng() * 90);
    }
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = `rgba(22,22,16,${0.04 + rng() * 0.08})`;
      ctx.beginPath(); ctx.ellipse(rng() * W, rng() * W, 6 + rng() * 26, 3 + rng() * 11, rng() * 3, 0, TAU); ctx.fill();
    }
    ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 8; ctx.strokeRect(4, 4, W - 8, W - 8);
    return canvasTexture(c, { srgb: true, repeat: false, aniso });
  })();

  // ---- red-orange fire exit sign: EXIT to LEVEL 3 ---------------------------
  const exitSign = (() => {
    const [c, ctx] = makeCanvas(512, 192);
    ctx.fillStyle = '#1b0804';
    ctx.fillRect(0, 0, 512, 192);
    ctx.strokeStyle = '#5c1f0d';
    ctx.lineWidth = 10;
    ctx.strokeRect(6, 6, 500, 180);
    ctx.save();
    ctx.shadowColor = '#ff7a2c';
    ctx.shadowBlur = 22;
    ctx.fillStyle = '#ffd0a0';
    ctx.font = '700 108px "Barlow Condensed", "Arial Narrow", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('EXIT', 176, 82);
    // Arrow block.
    ctx.beginPath();
    ctx.moveTo(356, 62); ctx.lineTo(392, 62); ctx.lineTo(392, 40); ctx.lineTo(470, 82); ctx.lineTo(392, 124); ctx.lineTo(392, 102); ctx.lineTo(356, 102); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffb070';
    ctx.font = '600 34px "IBM Plex Mono", ui-monospace, monospace';
    ctx.fillText('LEVEL 3', 256, 160);
    ctx.restore();
    // Slight grime so it does not look like a clean UI plate.
    const rng = mulberry32(7713);
    for (let i = 0; i < 26; i++) {
      ctx.fillStyle = `rgba(20,8,4,${0.08 + rng() * 0.14})`;
      ctx.fillRect(rng() * 512, rng() * 192, 10 + rng() * 40, 2 + rng() * 6);
    }
    return canvasTexture(c, { srgb: true, repeat: false, aniso });
  })();

  // ---- Level 2 decal / stencil atlas (4 x 4) --------------------------------
  const signs = (() => {
    const S = 1024, C = 256;
    const [c, ctx] = makeCanvas(S, S);
    ctx.clearRect(0, 0, S, S);
    const at = (i, fn, bg = null) => {
      const x0 = (i % 4) * C, y0 = Math.floor(i / 4) * C;
      ctx.save();
      ctx.beginPath(); ctx.rect(x0, y0, C, C); ctx.clip();
      ctx.translate(x0, y0);
      if (bg) { ctx.fillStyle = bg; ctx.fillRect(0, 0, C, C); }
      fn(ctx);
      ctx.restore();
    };
    const erode = (g, seed, n = 60) => {
      const rr = mulberry32(seed);
      g.save();
      g.globalCompositeOperation = 'destination-out';
      for (let k = 0; k < n; k++) {
        g.fillStyle = `rgba(0,0,0,${0.22 + rr() * 0.5})`;
        g.fillRect(rr() * C, rr() * C, 2 + rr() * 12, 1.5 + rr() * 4);
      }
      g.restore();
    };
    const text = (g, str, x, y, size, color, seed, opt = {}) => {
      const { weight = 700, align = 'center', family = '"Barlow Condensed", "Arial Narrow", Arial, sans-serif', spacing = 0 } = opt;
      g.save();
      g.fillStyle = color;
      g.font = `${weight} ${size}px ${family}`;
      g.textAlign = align;
      g.textBaseline = 'middle';
      try { g.letterSpacing = `${spacing}px`; } catch (e) { /* older canvas */ }
      g.fillText(str, x, y);
      g.restore();
      erode(g, seed, Math.max(20, Math.round(size * 0.75)));
    };
    const plate = (g, l1, l2, col, seed) => {
      g.strokeStyle = col; g.lineWidth = 8; g.strokeRect(12, 48, 232, 160);
      text(g, l1, 128, 112, 46, col, seed);
      text(g, l2, 128, 166, 24, col, seed + 1, { weight: 600, spacing: 1 });
      erode(g, seed + 2, 70);
    };
    const cream = 'rgba(232,228,214,0.92)';
    // 0: LEVEL 2 stencil.
    at(0, (g) => {
      text(g, 'LEVEL 2', 128, 100, 96, cream, 2001);
      g.fillStyle = 'rgba(220,214,198,0.6)'; g.fillRect(44, 144, 168, 4);
      text(g, 'ABANDONED UTILITY HALLS', 128, 178, 25, 'rgba(220,214,198,0.86)', 2002, { weight: 600, spacing: 1 });
    });
    // 1: LEVEL 3 stencil (amber-red).
    at(1, (g) => {
      text(g, 'LEVEL 3', 128, 100, 96, 'rgba(255,152,90,0.95)', 2003);
      g.fillStyle = 'rgba(255,152,90,0.6)'; g.fillRect(44, 144, 168, 4);
      text(g, 'ELECTRICAL STATION', 128, 178, 28, 'rgba(255,170,116,0.9)', 2004, { weight: 600, spacing: 1 });
    });
    // 2: HOT PIPES warning.
    at(2, (g) => {
      const yellow = 'rgba(240,196,64,0.95)';
      g.strokeStyle = yellow; g.lineWidth = 12; g.lineJoin = 'round';
      g.beginPath(); g.moveTo(128, 26); g.lineTo(216, 150); g.lineTo(40, 150); g.closePath(); g.stroke();
      g.lineWidth = 9; g.lineCap = 'round';
      for (const ox of [100, 128, 156]) {
        g.beginPath();
        g.moveTo(ox, 132); g.bezierCurveTo(ox - 12, 116, ox + 12, 106, ox, 90); g.bezierCurveTo(ox - 10, 78, ox + 8, 68, ox, 56);
        g.stroke();
      }
      text(g, 'HOT PIPES', 128, 204, 52, yellow, 2005);
      erode(g, 2006, 110);
    });
    // 3: M.E.G. survey stamp.
    at(3, (g) => {
      const col = 'rgba(196,214,218,0.85)';
      g.strokeStyle = col; g.lineWidth = 8; g.beginPath(); g.arc(128, 128, 94, 0, TAU); g.stroke();
      g.lineWidth = 2; g.beginPath(); g.arc(128, 128, 80, 0, TAU); g.stroke();
      text(g, 'M.E.G.', 128, 114, 68, col, 2007);
      text(g, 'SURVEY · L2', 128, 162, 26, col, 2008, { weight: 600, spacing: 2 });
      erode(g, 2009, 90);
    });
    // 4: worn hazard stripes (any aspect ratio).
    at(4, (g) => {
      g.save(); g.translate(128, 128); g.rotate(-Math.PI / 4);
      for (let k = -9; k < 9; k++) {
        g.fillStyle = k & 1 ? 'rgba(24,23,18,0.93)' : 'rgba(214,170,42,0.95)';
        g.fillRect(-250, k * 36, 500, 36);
      }
      g.restore();
      erode(g, 2010, 210);
      const rr = mulberry32(2011);
      for (let k = 0; k < 26; k++) {
        g.fillStyle = `rgba(40,36,28,${0.1 + rr() * 0.22})`;
        g.beginPath(); g.ellipse(rr() * C, rr() * C, 4 + rr() * 22, 2 + rr() * 8, rr() * 3, 0, TAU); g.fill();
      }
    });
    // 5: direction arrow (points up the cell; rotated by yaw where placed).
    at(5, (g) => {
      g.fillStyle = 'rgba(226,222,204,0.9)';
      g.beginPath();
      g.moveTo(128, 28); g.lineTo(222, 128); g.lineTo(164, 128); g.lineTo(164, 228); g.lineTo(92, 228); g.lineTo(92, 128); g.lineTo(34, 128); g.closePath();
      g.fill();
      erode(g, 2012, 110);
    });
    // 6: high voltage triangle.
    at(6, (g) => {
      g.fillStyle = 'rgba(232,188,44,0.95)';
      g.beginPath(); g.moveTo(128, 20); g.lineTo(236, 210); g.lineTo(20, 210); g.closePath(); g.fill();
      g.fillStyle = 'rgba(22,20,16,0.95)';
      g.beginPath(); g.moveTo(128, 52); g.lineTo(208, 194); g.lineTo(48, 194); g.closePath(); g.fill();
      g.fillStyle = 'rgba(240,198,52,0.97)';
      g.beginPath(); g.moveTo(140, 72); g.lineTo(104, 140); g.lineTo(130, 140); g.lineTo(114, 188); g.lineTo(160, 120); g.lineTo(134, 120); g.lineTo(152, 72); g.closePath(); g.fill();
      erode(g, 2013, 90);
    });
    // 7: PIPE DREAMS graffiti stencil.
    at(7, (g) => {
      text(g, 'PIPE', 128, 84, 94, 'rgba(222,218,204,0.88)', 2014);
      text(g, 'DREAMS', 128, 166, 94, 'rgba(222,218,204,0.88)', 2015);
      erode(g, 2016, 150);
    });
    // 8: level tag for crates and back rooms.
    at(8, (g) => {
      const col = 'rgba(214,208,190,0.86)';
      g.strokeStyle = col; g.lineWidth = 5; g.setLineDash([14, 9]); g.strokeRect(30, 26, 196, 204); g.setLineDash([]);
      text(g, 'L2', 128, 112, 108, col, 2017);
      text(g, 'M.E.G. SURVEY', 128, 194, 26, col, 2018, { weight: 600, spacing: 1 });
      erode(g, 2019, 80);
    });
    // 9-11: stain patches drawn per pixel.
    const blobCell = (idx, seed, rgb, alphaMax, mode) => {
      const x0 = (idx % 4) * C, y0 = Math.floor(idx / 4) * C;
      const img = ctx.createImageData(C, C);
      const d = img.data;
      for (let y = 0; y < C; y++) {
        const v = y / C;
        for (let x = 0; x < C; x++) {
          const u = x / C;
          const n = fbmTile(u, v, 3, seed, 3);
          const n2 = fbmTile(u, v, 8, seed + 5, 2);
          let a = 0;
          if (mode === 'streak') {
            const st = (tileNoise(u, v, 14, seed + 2) + tileNoise(u, v + 0.08, 14, seed + 2) + tileNoise(u, v + 0.16, 14, seed + 2)) / 3;
            const fall = smoothstep(0.02, 0.12, v) * (1 - smoothstep(0.3, 0.98, v));
            a = smoothstep(0.55, 0.8, st) * fall * (0.6 + 0.4 * n2);
          } else {
            const dx = (u - 0.5) * 2, dy = (v - 0.5) * 2;
            const rad = Math.hypot(dx, dy * (mode === 'oil' ? 0.86 : 1));
            const edge = 0.66 + (n - 0.5) * 0.42 + (n2 - 0.5) * 0.18;
            a = (1 - smoothstep(edge * 0.55, edge, rad)) * (0.55 + 0.45 * n2);
            if (mode === 'oil') a *= 0.9;
          }
          a = clamp(a * alphaMax);
          const i = (y * C + x) * 4;
          d[i] = rgb[0] * 255; d[i + 1] = rgb[1] * 255; d[i + 2] = rgb[2] * 255; d[i + 3] = a * 255;
        }
      }
      ctx.putImageData(img, x0, y0);
    };
    blobCell(9, 9101, [0.23, 0.2, 0.145], 0.62, 'blob');    // damp grime
    blobCell(10, 9203, [0.045, 0.04, 0.035], 0.82, 'oil');   // oil stain
    blobCell(11, 9307, [0.42, 0.21, 0.085], 0.55, 'streak'); // rust run
    at(12, (g) => plate(g, 'PUMP ROOM', 'NO FLOW', 'rgba(238,212,128,0.92)', 2020));
    at(13, (g) => {
      text(g, 'B.N.T.G.', 128, 100, 68, 'rgba(238,212,128,0.94)', 2021);
      g.fillStyle = 'rgba(238,212,128,0.6)'; g.fillRect(34, 142, 188, 4);
      text(g, 'TRAM TERMINUS', 128, 176, 30, 'rgba(232,206,126,0.9)', 2022, { weight: 600, spacing: 1 });
    });
    at(14, (g) => plate(g, 'STORAGE BAY', 'BAY 2 · SUPPLIES', 'rgba(230,220,190,0.92)', 2023));
    at(15, (g) => plate(g, 'CONTROL ROOM', 'M.E.G. SIGNALS', 'rgba(200,220,224,0.9)', 2024));
    return canvasTexture(c, { srgb: true, repeat: false, aniso });
  })();

  // ---- Aiding Stragglers noticeboard face (UV 0..1, not tiled) -------------
  const board = (() => {
    const W = 512, H = 256;
    const [c, ctx] = makeCanvas(W, H);
    const rng = mulberry32(9401);
    ctx.fillStyle = '#6a5033';
    ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 5200; i++) {
      const x = rng() * W, y = rng() * H;
      const l = rng();
      ctx.fillStyle = l < 0.5 ? `rgba(30,20,10,${0.1 + rng() * 0.25})` : `rgba(170,130,80,${0.06 + rng() * 0.16})`;
      ctx.fillRect(x, y, 1 + rng() * 3, 1 + rng() * 2);
    }
    const g = ctx.createRadialGradient(W / 2, H / 2, 60, W / 2, H / 2, 330);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(20,12,6,0.42)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // Title banner.
    ctx.save(); ctx.translate(W / 2, 32); ctx.rotate(-0.015);
    ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.fillRect(-148, -16, 302, 44);
    ctx.fillStyle = '#e2d8bc'; ctx.fillRect(-150, -20, 300, 42);
    ctx.fillStyle = '#243026';
    ctx.font = '700 26px "Barlow Condensed", "Arial Narrow", Arial, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('AIDING STRAGGLERS', 0, 1);
    ctx.restore();
    const notes = [[86, 124, 70, 86, -0.06, '#d9cfb2'], [196, 140, 62, 78, 0.05, '#cfc4a4'], [318, 130, 74, 88, -0.03, '#ddd3b8'], [432, 138, 64, 80, 0.07, '#d2c8aa'], [130, 208, 78, 34, 0.03, '#c9bd9c'], [372, 208, 82, 36, -0.04, '#d6ccae']];
    for (const [x, y, w, h, rot, col] of notes) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
      ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.fillRect(-w / 2 + 3, -h / 2 + 4, w, h);
      ctx.fillStyle = col; ctx.fillRect(-w / 2, -h / 2, w, h);
      ctx.fillStyle = 'rgba(46,40,30,0.5)';
      for (let k = 0; k < Math.floor((h - 18) / 11); k++) {
        ctx.fillRect(-w / 2 + 8, -h / 2 + 12 + k * 11, w * (0.5 + rng() * 0.32), 2.5);
      }
      ctx.fillStyle = '#8c2a1c'; ctx.beginPath(); ctx.arc(0, -h / 2 + 7, 3.2, 0, TAU); ctx.fill();
      ctx.restore();
    }
    ctx.save(); ctx.translate(262, 56); ctx.rotate(0.04);
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(-39, -17, 84, 40);
    ctx.fillStyle = '#d8d0b6'; ctx.fillRect(-42, -20, 84, 40);
    ctx.strokeStyle = '#5a3a2a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-32, 6); ctx.lineTo(-8, 6); ctx.lineTo(-8, -8); ctx.lineTo(14, -8); ctx.lineTo(14, 10); ctx.lineTo(32, 10); ctx.stroke();
    ctx.restore();
    for (const [x, y, r] of [[68, 54, -0.5], [448, 60, 0.45], [128, 224, 0.2], [392, 222, -0.3]]) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(r);
      ctx.fillStyle = 'rgba(222,208,170,0.55)'; ctx.fillRect(-16, -6, 32, 12);
      ctx.restore();
    }
    return canvasTexture(c, { srgb: true, repeat: false, aniso });
  })();

  return { floor, wall, ceiling, brick, crate, exitSign, signs, board };
}

export async function createTextureLibrary(aniso = 8, onProgress = () => {}) {
  const steps = [];
  const step = async (label, fn) => {
    onProgress(label);
    await new Promise((r) => setTimeout(r, 0));
    return fn();
  };

  const [wallImg, carpetImg, ceilImg] = await Promise.all([
    loadTexImage('wallpaper.jpg'), loadTexImage('carpet.jpg'), loadTexImage('ceiling.jpg'),
  ]);
  const wall = await step('Unrolling the sprig wallpaper', () => makeWallpaperSet(aniso, wallImg));
  const manila = await step('Filing manila folders', () => makeManilaTexture(aniso));
  const carpet = await step('Laying the golden loop carpet', () => makeCarpetSet(aniso, carpetImg));
  const ceiling = await step('Fitting acoustic ceiling tiles', () => makeCeilingSet(aniso, ceilImg));
  const decals = await step('Growing mold and water stains', () => drawDecals(aniso));
  const trim = await step('Aging skirting boards', () => makeTrimTexture(aniso));
  const diffuser = await step('Installing fluorescent troffers', () => makeDiffuserTexture(aniso));
  const notes = await step('Leaving notes behind', () => makeNotePaper(aniso));
  const almondLabel = await step('Labeling Almond Water', () => makeAlmondLabel(aniso));
  const hound = await step('Waking Entity 8', () => makeHoundTextures(aniso));
  const level1 = await step('Pouring Level 1\u2019s concrete', () => makeLevel1Textures(aniso));
  const level2 = await step('Rusting Level 2\u2019s pipes', () => makeLevel2Textures(aniso));
  const glow = makeGlowTexture(aniso);
  const env = makeEnvironment(aniso);

  return {
    wall, manila, carpet, ceiling, decals, trim, diffuser, notes, almondLabel, hound, level1, level2, glow, env,
  };
}
