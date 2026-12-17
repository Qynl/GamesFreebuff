import * as THREE from 'three';
import { TAU, clamp, lerp, smoothstep, hash2, hash3, mulberry32, tileNoise, fbmTile, mod } from './utils.js';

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
  const [c, ctx] = makeCanvas(W);
  const img = ctx.createImageData(W, W);
  const [hc, hctx] = makeCanvas(W);
  const himg = hctx.createImageData(W, W);
  const [rc, rctx] = makeCanvas(W);
  const rimg = rctx.createImageData(W, W);
  for (let y = 0; y < W; y++) {
    for (let x = 0; x < W; x++) {
      const u = x / W;
      const v = y / W;
      const n1 = fbmTile(u, v, 3, 141, 3);
      const n2 = fbmTile(u, v, 12, 211, 3);
      const n3 = tileNoise(u, v, 46, 81);
      const grain = hash2(x, y, 33);
      const bruise = smoothstep(0.56, 0.72, fbmTile(u, v, 2, 77, 2));
      const raw = smoothstep(0.68, 0.8, fbmTile(u, v, 5, 72, 2) * 0.65 + n2 * 0.35);
      // Dark, dried-out grey-brown hide. It should read as a silhouette under the
      // Lobby lights, not a pale human.
      let base = [0.245, 0.222, 0.2];
      let lum = 1 + (n1 - 0.5) * 0.36 + (n2 - 0.5) * 0.22 + (grain - 0.5) * 0.09;
      let r = base[0] * lum;
      let g = base[1] * lum;
      let b = base[2] * lum;
      // bruised black-purple patches
      r = lerp(r, r * 0.45, bruise * 0.7);
      g = lerp(g, g * 0.4, bruise * 0.7);
      b = lerp(b, b * 0.48, bruise * 0.7);
      // raw dark red patches
      r = lerp(r, 0.3, raw * 0.5);
      g = lerp(g, 0.1, raw * 0.5);
      b = lerp(b, 0.085, raw * 0.5);
      // filthy lowlights
      const dirt = smoothstep(0.55, 0.2, n2) * 0.34;
      r *= 1 - dirt;
      g *= 1 - dirt * 1.05;
      b *= 1 - dirt * 1.15;
      const i = (y * W + x) * 4;
      img.data[i] = clamp(r) * 255;
      img.data[i + 1] = clamp(g) * 255;
      img.data[i + 2] = clamp(b) * 255;
      img.data[i + 3] = 255;

      const ridges = Math.abs(Math.sin((v * 34 + n2 * 5) * Math.PI + n1 * 3)) * 0.35;
      const h = clamp(0.5 + ridges + (n2 - 0.5) * 0.3 + (n3 - 0.5) * 0.2 + (grain - 0.5) * 0.1);
      himg.data[i] = himg.data[i + 1] = himg.data[i + 2] = h * 255;
      himg.data[i + 3] = 255;
      const rough = clamp(0.46 + (n2 - 0.5) * 0.34 - raw * 0.1 - bruise * 0.16 + (grain - 0.5) * 0.1, 0.18, 0.9);
      rimg.data[i] = rimg.data[i + 1] = rimg.data[i + 2] = rough * 255;
      rimg.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  hctx.putImageData(himg, 0, 0);
  rctx.putImageData(rimg, 0, 0);

  // Veins, drawn over the albedo.
  const rng = mulberry32(2012);
  ctx.lineCap = 'round';
  for (let k = 0; k < 46; k++) {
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
    ctx.strokeStyle = `rgba(42, 30, 46, ${0.16 + rng() * 0.2})`;
    ctx.lineWidth = 0.8 + rng() * 1.8;
    ctx.stroke();
  }

  // Hair card: a dense curtain of wet, matted black strands. Clumps stick
  // together in ropes, so long dark snakes alternate with thin stragglers and
  // a few greasy highlights that catch the ceiling light.
  const HW = 256;
  const HH = 512;
  const [hairC, hctx2] = makeCanvas(HW, HH);
  hctx2.lineCap = 'round';
  const rng2 = mulberry32(6661);
  // 1. Base shadow mass so no wallpaper shows through the curtains.
  for (let i = 0; i < 90; i++) {
    const rootX = 18 + rng2() * (HW - 36);
    const len = HH * (0.72 + rng2() * 0.28);
    const drift = (rng2() - 0.5) * 150;
    const sway = (rng2() - 0.5) * 40;
    hctx2.strokeStyle = `rgba(4,3,2,${0.7 + rng2() * 0.28})`;
    hctx2.lineWidth = 3.5 + rng2() * 4.5;
    hctx2.beginPath();
    hctx2.moveTo(rootX, -4);
    hctx2.bezierCurveTo(rootX + sway, len * 0.3, rootX + drift - sway, len * 0.7, rootX + drift, len);
    hctx2.stroke();
  }
  // 2. Mid-layer strands in every black/greasy tone.
  for (let i = 0; i < 300; i++) {
    const rootX = 10 + rng2() * (HW - 20);
    const len = HH * (0.38 + rng2() * 0.62);
    const drift = (rng2() - 0.5) * 170;
    const sway = (rng2() - 0.5) * 46;
    const shade = Math.floor(3 + rng2() * 34);
    const alpha = 0.6 + rng2() * 0.4;
    hctx2.strokeStyle = `rgba(${shade + 7},${shade + 4},${shade},${alpha})`;
    hctx2.lineWidth = 0.7 + rng2() * 2.2;
    hctx2.beginPath();
    hctx2.moveTo(rootX, -3);
    hctx2.bezierCurveTo(rootX + sway, len * 0.28, rootX + drift - sway, len * 0.66, rootX + drift, len);
    hctx2.stroke();
  }
  // 3. Thick matted ropes that clump and kink.
  for (let i = 0; i < 46; i++) {
    const rootX = 22 + rng2() * (HW - 44);
    const len = HH * (0.45 + rng2() * 0.5);
    const drift = (rng2() - 0.5) * 95;
    const kink = (rng2() - 0.5) * 28;
    hctx2.strokeStyle = `rgba(3,2,2,${0.82 + rng2() * 0.18})`;
    hctx2.lineWidth = 3 + rng2() * 4.5;
    hctx2.beginPath();
    hctx2.moveTo(rootX, -3);
    hctx2.bezierCurveTo(rootX + 14 + kink, len * 0.32, rootX + drift - 18 - kink, len * 0.68, rootX + drift, len);
    hctx2.stroke();
  }
  // 4. Wet greasy glints along a few outer strands.
  for (let i = 0; i < 70; i++) {
    const rootX = 16 + rng2() * (HW - 32);
    const len = HH * (0.3 + rng2() * 0.4);
    const drift = (rng2() - 0.5) * 90;
    hctx2.strokeStyle = `rgba(${78 + rng2() * 34},${72 + rng2() * 30},${62 + rng2() * 24},${0.2 + rng2() * 0.24})`;
    hctx2.lineWidth = 0.6 + rng2() * 0.8;
    hctx2.beginPath();
    hctx2.moveTo(rootX, 0);
    hctx2.quadraticCurveTo(rootX + drift * 0.4, len * 0.5, rootX + drift, len);
    hctx2.stroke();
  }
  return {
    skinAlbedo: canvasTexture(c, { srgb: true, aniso }),
    skinNormal: canvasTexture(heightToNormalFromCanvas(hc), { aniso }),
    skinRough: canvasTexture(rc, { aniso }),
    hairCard: canvasTexture(hairC, { srgb: true, repeat: false, aniso }),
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
  const glow = makeGlowTexture(aniso);
  const env = makeEnvironment(aniso);

  return {
    wall, manila, carpet, ceiling, decals, trim, diffuser, notes, almondLabel, hound, glow, env,
  };
}
