import * as THREE from 'three';
import type { BuildingData, FacadeKind } from './types';
import { classifyBuilding } from './classify';
import type { PBRSet, TextureLibrary } from '../render/textures';

/**
 * Sequential, one-building-at-a-time city construction.
 *
 * Every real footprint is processed individually. Its massing tiers, walls,
 * roof, facade UVs, window seed and ray-pick record are committed to a bucket
 * for its facade material. Nothing is batched behind the caller's back: the
 * loading veil advances once per finished building.
 */

interface Tier {
  top: number;
  scale: number;
}

interface Bucket {
  pos: number[];
  normal: number[];
  uv: number[];
  facadeUv: number[];
  seed: number[];
  tint: number[];
  index: number[];
  faceBuildings: number[];
  vertexCount: number;
}

const FACADE_STYLE: Record<FacadeKind, number> = {
  glass: 0,
  deco: 1,
  brick: 2,
  stone: 3,
  concrete: 4,
};

const FACADE_TILE: Record<FacadeKind, number> = {
  glass: 7.5,
  deco: 8,
  brick: 5.5,
  stone: 7,
  concrete: 6,
};

export const MAX_DOOR_CUTS = 6;
/** Real window openings cut through the facade of the house the walker is next to. */
export const MAX_WINDOW_CUTS = 24;
/** Real shop-window openings cut through facades near the camera (streamed 3D shop interiors). */
export const MAX_SHOP_CUTS = 64;

const SHARED_UNIFORMS = {
  nightGlow: { value: 0.95 },
  time: { value: 0 },
  doorCutCount: { value: 0 },
  doorCuts: { value: Array.from({ length: MAX_DOOR_CUTS }, () => new THREE.Vector4(0, 0, 1, 0)) },
  doorDims: { value: Array.from({ length: MAX_DOOR_CUTS }, () => new THREE.Vector2(0, 0)) },
  winCutCount: { value: 0 },
  winCuts: { value: Array.from({ length: MAX_WINDOW_CUTS }, () => new THREE.Vector4(0, 0, 1, 0)) },
  winDims: { value: Array.from({ length: MAX_WINDOW_CUTS }, () => new THREE.Vector2(0, 0)) },
  winSpans: { value: Array.from({ length: MAX_WINDOW_CUTS }, () => new THREE.Vector2(0, 0)) },
  shopCutCount: { value: 0 },
  shopCuts: { value: Array.from({ length: MAX_SHOP_CUTS }, () => new THREE.Vector4(0, 0, 1, 0)) },
  shopDims: { value: Array.from({ length: MAX_SHOP_CUTS }, () => new THREE.Vector4(0, 0, 0, 0)) },
};

function hash01(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function signedArea(pts: number[]): number {
  let sum = 0;
  const n = pts.length / 2;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    sum += pts[i * 2] * pts[j * 2 + 1] - pts[j * 2] * pts[i * 2 + 1];
  }
  return sum * 0.5;
}

function scaledRing(pts: number[], cx: number, cz: number, scale: number): number[] {
  if (scale >= 0.999) return pts;
  const out = new Array<number>(pts.length);
  for (let i = 0; i < pts.length; i += 2) {
    out[i] = cx + (pts[i] - cx) * scale;
    out[i + 1] = cz + (pts[i + 1] - cz) * scale;
  }
  return out;
}

/** Realistic massing tiers: landmarks get bespoke setbacks, towers get tapered crowns. */
export function getMassingTiers(building: BuildingData): Tier[] {
  const h = building.height;
  const name = building.name ?? '';
  if (name === 'Empire State Building') {
    return [
      { top: 24, scale: 1 },
      { top: 86, scale: 0.9 },
      { top: 250, scale: 0.7 },
      { top: 335, scale: 0.52 },
      { top: h, scale: 0.42 },
    ];
  }
  if (name === 'Chrysler Building') {
    return [
      { top: 58, scale: 1 },
      { top: 155, scale: 0.86 },
      { top: 245, scale: 0.66 },
      { top: h, scale: 0.5 },
    ];
  }
  if (name === 'Grand Central Terminal' || name === 'New York Public Library') {
    return [{ top: h, scale: 1 }];
  }
  if (h >= 300) {
    return [
      { top: h * 0.26, scale: 1 },
      { top: h * 0.84, scale: 0.82 },
      { top: h * 0.94, scale: 0.64 },
      { top: h, scale: 0.48 },
    ];
  }
  if (h >= 180) {
    return [
      { top: h * 0.34, scale: 1 },
      { top: h * 0.86, scale: 0.82 },
      { top: h, scale: 0.64 },
    ];
  }
  if (h >= 80) {
    return [
      { top: h * 0.45, scale: 1 },
      { top: h * 0.88, scale: 0.84 },
      { top: h, scale: 0.73 },
    ];
  }
  if (h >= 30) {
    return [
      { top: h * 0.66, scale: 1 },
      { top: h, scale: 0.87 },
    ];
  }
  return [{ top: h, scale: 1 }];
}

function newBucket(): Bucket {
  return {
    pos: [],
    normal: [],
    uv: [],
    facadeUv: [],
    seed: [],
    tint: [],
    index: [],
    faceBuildings: [],
    vertexCount: 0,
  };
}

const WINDOW_DIFFUSE = /* glsl */ `
#include <map_fragment>
float nycWindow = 0.0;
float nycLit = 0.0;
vec3 nycGlowColor = vec3(0.0);
// Painted panes step aside where the streamed house has a real glazed opening.
float nycRealMask = 0.0;
for (int i = 0; i < ${MAX_WINDOW_CUTS}; i++) {
  if (i >= uWinCutCount) break;
  vec4 cut = uWinCuts[i];
  vec2 rel = vFacadeWorld.xz - cut.xy;
  vec2 nrm = cut.zw;
  float along = abs(rel.x * -nrm.y + rel.y * nrm.x);
  float through = abs(rel.x * nrm.x + rel.y * nrm.y);
  vec2 dim = uWinDims[i];
  vec2 span = uWinSpans[i];
  if (through < 0.75 && along < dim.x + 0.55 && vFacadeWorld.y > span.x - 0.55 && vFacadeWorld.y < dim.y + 0.55) nycRealMask = 1.0;
}
if (vFacadeUv.x >= 0.0) {
  float storefront = 1.0 - step(4.35, vFacadeUv.y);
  float isGlass = step(uStyle, 0.5);
  float cellW = mix(2.15, 3.05, uCell) * mix(1.0, 0.86, isGlass);
  float floorH = mix(3.3, 4.0, uFloor);
  float colCoord = vFacadeUv.x / mix(cellW, cellW * 2.15, storefront);
  float rowCoord = mix((vFacadeUv.y - 4.35) / floorH, vFacadeUv.y / 4.35, storefront);
  vec2 cell = vec2(floor(colCoord), floor(rowCoord));
  vec2 f = fract(vec2(colCoord, rowCoord));
  float lx = mix(mix(0.25, 0.06, isGlass), 0.08, storefront);
  float rx = 1.0 - lx;
  float by = mix(mix(0.28, 0.085, isGlass), 0.12, storefront);
  float ty = 1.0 - mix(mix(0.26, 0.085, isGlass), 0.1, storefront);
  float wx = smoothstep(lx, lx + 0.035, f.x) * (1.0 - smoothstep(rx - 0.035, rx, f.x));
  float wy = smoothstep(by, by + 0.045, f.y) * (1.0 - smoothstep(ty - 0.045, ty, f.y));
  float masonry = step(0.5, uStyle) * (1.0 - storefront);
  float mullX = 1.0 - smoothstep(0.012, 0.032, abs(f.x - 0.5));
  float transom = 1.0 - smoothstep(0.014, 0.036, abs(f.y - 0.56));
  wx *= 1.0 - masonry * mullX * 0.78;
  nycWindow = wx * wy * (1.0 - nycRealMask);
  // Curtain-wall towers get slim mullions and a spandrel transom; masonry gets sash bars.
  nycWindow *= 1.0 - isGlass * (1.0 - storefront) * mullX * 0.86;
  nycWindow *= 1.0 - (1.0 - storefront) * transom * mix(0.92, 0.45, masonry);
  // Street-level shopfronts get dark mullions, a transom bar, a stall riser
  // and display silhouettes, so big glass bays never read as blank lightboxes.
  float sfBarX = max(
    1.0 - smoothstep(0.010, 0.028, abs(f.x - 0.34)),
    1.0 - smoothstep(0.010, 0.028, abs(f.x - 0.66))
  );
  float sfBarY = 1.0 - smoothstep(0.010, 0.030, abs(f.y - 0.74));
  nycWindow *= 1.0 - storefront * max(sfBarX, sfBarY) * 0.94;
  float bayX = fract(f.x * 3.0 + vSeed * 0.37);
  float display = smoothstep(0.12, 0.24, f.y) * (1.0 - smoothstep(0.4, 0.56, f.y))
    * smoothstep(0.16, 0.32, bayX) * (1.0 - smoothstep(0.68, 0.84, bayX));
  float riser = 1.0 - smoothstep(0.035, 0.075, f.y);
  float sill = (1.0 - smoothstep(0.0, 0.075, abs(f.y - (by - 0.035)))) * step(lx, f.x) * step(f.x, rx);
  float rnd = nycHash(cell + vec2(vSeed * 137.1, vSeed * 31.7));
  float litChance = mix(0.06, 0.28, uNightGlow) * mix(1.0, 1.15, storefront) * mix(1.0, 0.58, isGlass);
  float lit = step(1.0 - litChance, rnd);
  float floorRnd = nycHash(vec2(cell.y * 3.17 + 0.7, vSeed * 91.3));
  lit *= step(0.24, fract(floorRnd + uNightGlow * 0.33));
  float cool = step(0.76, nycHash(vec2(cell.y * 7.13, vSeed * 47.0)));
  vec3 warm = vec3(1.0, 0.56, 0.24);
  vec3 coolC = vec3(0.5, 0.72, 1.0);
  nycGlowColor = mix(warm, coolC, cool) * mix(0.42, 1.04, nycHash(cell * 1.31 + vec2(vSeed, 4.2)));
  nycLit = lit * nycWindow;
  // Ceiling fixtures and drawn roller shades break up each illuminated pane.
  nycGlowColor *= mix(0.68, 1.0, smoothstep(0.2, 0.9, f.y));
  float shade = step(0.62, nycHash(cell + vec2(19.7, 3.1)));
  nycLit *= 1.0 - shade * 0.7 * smoothstep(0.58, 0.66, f.y);
  nycGlowColor *= 1.0 - storefront * display * 0.42;
  nycLit *= 1.0 - storefront * (riser + display * 0.22 + 0.07);
  diffuseColor.rgb *= mix(0.86, 1.13, vTint);
  // Per-building material palette so a street of facades is never one flat colour.
  float palA = fract(vSeed * 7.77 + vTint * 3.13);
  float palB = fract(vSeed * 19.31 + 0.37);
  vec3 pal = vec3(1.0);
  if (uStyle < 0.5) {
    pal = mix(vec3(0.86, 0.95, 1.08), vec3(0.86, 0.98, 0.92), step(0.35, palA));
    pal = mix(pal, vec3(1.08, 0.98, 0.84), step(0.62, palA));
    pal = mix(pal, vec3(0.94, 0.9, 0.86), step(0.86, palA));
  } else if (uStyle < 1.5) {
    pal = mix(vec3(1.03, 0.98, 0.88), vec3(0.96, 0.96, 0.95), step(0.32, palA));
    pal = mix(pal, vec3(1.0, 0.92, 0.84), step(0.58, palA));
    pal = mix(pal, vec3(0.9, 0.86, 0.82), step(0.82, palA));
  } else if (uStyle < 2.5) {
    pal = mix(vec3(1.08, 0.8, 0.68), vec3(0.92, 0.78, 0.68), step(0.25, palA));
    pal = mix(pal, vec3(1.1, 1.0, 0.84), step(0.5, palA));
    pal = mix(pal, vec3(0.88, 0.86, 0.84), step(0.72, palA));
    pal = mix(pal, vec3(0.74, 0.68, 0.64), step(0.88, palA));
  } else if (uStyle < 3.5) {
    pal = mix(vec3(0.97, 0.97, 0.95), vec3(0.82, 0.84, 0.88), step(0.3, palA));
    pal = mix(pal, vec3(1.02, 0.94, 0.82), step(0.55, palA));
    pal = mix(pal, vec3(1.06, 1.05, 1.01), step(0.76, palA));
    pal = mix(pal, vec3(0.92, 0.86, 0.8), step(0.9, palA));
  } else {
    pal = mix(vec3(0.96, 0.95, 0.93), vec3(0.82, 0.85, 0.9), step(0.4, palA));
    pal = mix(pal, vec3(0.9, 0.86, 0.8), step(0.72, palA));
  }
  pal *= mix(0.9, 1.07, palB);
  diffuseColor.rgb *= pal;
  // Unlit panes keep a steel-blue base so the environment probe reflects in them.
  vec3 paneBase = mix(vec3(0.055, 0.072, 0.1), vec3(0.11, 0.145, 0.2), isGlass) * (0.6 + 0.4 * rnd);
  diffuseColor.rgb = mix(diffuseColor.rgb, paneBase, nycWindow * 0.94);
  diffuseColor.rgb *= 1.0 - sill * 0.12;
}
`;

const FACADE_VERTEX_HEAD = /* glsl */ `
#include <common>
attribute vec2 aFacadeUv;
attribute float aSeed;
attribute float aTint;
varying vec2 vFacadeUv;
varying float vSeed;
varying float vTint;
varying vec3 vFacadeWorld;
`;

const FACADE_FRAGMENT_HEAD = /* glsl */ `
#include <common>
varying vec2 vFacadeUv;
varying float vSeed;
varying float vTint;
varying vec3 vFacadeWorld;
uniform float uNightGlow;
uniform float uStyle;
uniform float uCell;
uniform float uFloor;
// Real doorway openings cut through nearby facades while their door is open.
uniform int uDoorCutCount;
uniform vec4 uDoorCuts[6];
uniform vec2 uDoorDims[6];
// Real window holes for the streamed house: centre + normal, half-width + head, sill + head.
uniform int uWinCutCount;
uniform vec4 uWinCuts[${MAX_WINDOW_CUTS}];
uniform vec2 uWinDims[${MAX_WINDOW_CUTS}];
uniform vec2 uWinSpans[${MAX_WINDOW_CUTS}];
// Real shop-window openings: centre + normal, half-width + bottom + top.
uniform int uShopCutCount;
uniform vec4 uShopCuts[${MAX_SHOP_CUTS}];
uniform vec4 uShopDims[${MAX_SHOP_CUTS}];
float nycHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
`;

function makeFacadeMaterial(kind: FacadeKind, set: PBRSet): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    name: `NYCFacade_${kind}`,
    map: set.map,
    normalMap: set.normalMap,
    roughnessMap: set.roughnessMap,
    aoMap: set.aoMap,
    aoMapIntensity: 0.75,
    normalScale: new THREE.Vector2(kind === 'glass' ? 0.4 : 0.8, kind === 'glass' ? 0.4 : 0.8),
    roughness: 1.0,
    metalness: kind === 'glass' ? 0.28 : 0.04,
    envMapIntensity: kind === 'glass' ? 1.15 : 0.75,
  });

  material.onBeforeCompile = (shader) => {
    shader.uniforms.uNightGlow = SHARED_UNIFORMS.nightGlow;
    shader.uniforms.uTime = SHARED_UNIFORMS.time;
    shader.uniforms.uDoorCutCount = SHARED_UNIFORMS.doorCutCount;
    shader.uniforms.uDoorCuts = SHARED_UNIFORMS.doorCuts;
    shader.uniforms.uDoorDims = SHARED_UNIFORMS.doorDims;
    shader.uniforms.uWinCutCount = SHARED_UNIFORMS.winCutCount;
    shader.uniforms.uWinCuts = SHARED_UNIFORMS.winCuts;
    shader.uniforms.uWinDims = SHARED_UNIFORMS.winDims;
    shader.uniforms.uWinSpans = SHARED_UNIFORMS.winSpans;
    shader.uniforms.uShopCutCount = SHARED_UNIFORMS.shopCutCount;
    shader.uniforms.uShopCuts = SHARED_UNIFORMS.shopCuts;
    shader.uniforms.uShopDims = SHARED_UNIFORMS.shopDims;
    shader.uniforms.uStyle = { value: FACADE_STYLE[kind] };
    const cell = hash01(FACADE_STYLE[kind] * 3.7 + 1.1);
    const floor = hash01(FACADE_STYLE[kind] * 9.1 + 2.3);
    shader.uniforms.uCell = { value: cell };
    shader.uniforms.uFloor = { value: floor };

    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', FACADE_VERTEX_HEAD)
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         vFacadeUv = aFacadeUv;
         vSeed = aSeed;
         vTint = aTint;
         vFacadeWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`,
      );

    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', FACADE_FRAGMENT_HEAD)
      .replace(
        '#include <clipping_planes_fragment>',
        `#include <clipping_planes_fragment>
         for (int i = 0; i < ${MAX_DOOR_CUTS}; i++) {
           if (i >= uDoorCutCount) break;
           vec4 cut = uDoorCuts[i];
           vec2 rel = vFacadeWorld.xz - cut.xy;
           vec2 nrm = cut.zw;
           float along = abs(rel.x * -nrm.y + rel.y * nrm.x);
           float through = abs(rel.x * nrm.x + rel.y * nrm.y);
           vec2 dim = uDoorDims[i];
           if (along < dim.x && through < 0.5 && vFacadeWorld.y < dim.y) discard;
         }
         for (int i = 0; i < ${MAX_WINDOW_CUTS}; i++) {
           if (i >= uWinCutCount) break;
           vec4 cut = uWinCuts[i];
           vec2 rel = vFacadeWorld.xz - cut.xy;
           vec2 nrm = cut.zw;
           float along = abs(rel.x * -nrm.y + rel.y * nrm.x);
           float through = abs(rel.x * nrm.x + rel.y * nrm.y);
           vec2 dim = uWinDims[i];
           vec2 span = uWinSpans[i];
           if (along < dim.x && through < 0.5 && vFacadeWorld.y > span.x && vFacadeWorld.y < dim.y) discard;
         }
         for (int i = 0; i < ${MAX_SHOP_CUTS}; i++) {
           if (i >= uShopCutCount) break;
           vec4 cut = uShopCuts[i];
           vec2 rel = vFacadeWorld.xz - cut.xy;
           vec2 nrm = cut.zw;
           float along = abs(rel.x * -nrm.y + rel.y * nrm.x);
           float through = abs(rel.x * nrm.x + rel.y * nrm.y);
           vec4 dim = uShopDims[i];
           if (along < dim.x && through < 0.6 && vFacadeWorld.y > dim.y && vFacadeWorld.y < dim.z) discard;
         }`,
      )
      .replace('#include <map_fragment>', WINDOW_DIFFUSE)
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
         roughnessFactor = mix(roughnessFactor, 0.09, nycWindow);`,
      )
      .replace(
        '#include <metalnessmap_fragment>',
        `#include <metalnessmap_fragment>
         metalnessFactor = mix(metalnessFactor, 0.66, nycWindow);`,
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
         totalEmissiveRadiance += nycLit * nycGlowColor * (0.06 + 1.4 * uNightGlow);`,
      );
  };
  material.customProgramCacheKey = () => `nyc-facade-window-v11-${kind}`;
  return material;
}

function appendBuilding(
  building: BuildingData,
  index: number,
  bucket: Bucket,
  tile: number,
): void {
  const classification = classifyBuilding(building, index);
  const seed = classification.seed;
  const tint = 0.5 + 0.5 * hash01(Number(building.id) * 0.0001 + index * 0.31);
  const tiers = getMassingTiers(building);
  const cx = building.cx;
  const cz = building.cz;

  for (let t = 0; t < tiers.length; t++) {
    const tier = tiers[t];
    const yBottom = t === 0 ? 0 : tiers[t - 1].top;
    const yTop = Math.max(yBottom + 0.2, tier.top);
    const ring = scaledRing(building.pts, cx, cz, tier.scale);
    const areaSign = signedArea(ring);
    const ccw = areaSign > 0;
    const n = ring.length / 2;

    // Walls, one quad per footprint edge.
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const x0 = ring[i * 2];
      const z0 = ring[i * 2 + 1];
      const x1 = ring[j * 2];
      const z1 = ring[j * 2 + 1];
      const dx = x1 - x0;
      const dz = z1 - z0;
      const len = Math.hypot(dx, dz);
      if (len < 0.05) continue;
      const nx = ccw ? dz / len : -dz / len;
      const nz = ccw ? -dx / len : dx / len;
      const base = bucket.vertexCount;

      const verts: Array<[number, number, number, number, number]> = [
        [x0, yBottom, z0, 0, yBottom],
        [x1, yBottom, z1, len, yBottom],
        [x1, yTop, z1, len, yTop],
        [x0, yTop, z0, 0, yTop],
      ];
      for (const [vx, vy, vz, u, fv] of verts) {
        bucket.pos.push(vx, vy, vz);
        bucket.normal.push(nx, 0, nz);
        bucket.uv.push(u / tile, fv / tile);
        bucket.facadeUv.push(u, fv);
        bucket.seed.push(seed);
        bucket.tint.push(tint);
      }
      bucket.vertexCount += 4;
      if (ccw) {
        bucket.index.push(base, base + 2, base + 1, base, base + 3, base + 2);
      } else {
        bucket.index.push(base, base + 1, base + 2, base, base + 2, base + 3);
      }
      bucket.faceBuildings.push(index, index);
    }

    // Roof or setback terrace.
    const contour: THREE.Vector2[] = [];
    for (let i = 0; i < n; i++) contour.push(new THREE.Vector2(ring[i * 2], ring[i * 2 + 1]));
    let faces: number[][] = [];
    try {
      faces = THREE.ShapeUtils.triangulateShape(contour, []);
    } catch {
      faces = [];
    }
    if (faces.length === 0 && n >= 3) {
      for (let i = 1; i < n - 1; i++) faces.push([0, i, i + 1]);
    }
    for (const tri of faces) {
      let [a, b, c] = tri;
      if (a === undefined || b === undefined || c === undefined) continue;
      const ax = ring[a * 2];
      const az = ring[a * 2 + 1];
      const bx = ring[b * 2];
      const bz = ring[b * 2 + 1];
      const cxr = ring[c * 2];
      const czr = ring[c * 2 + 1];
      // Need an upward-facing triangle (positive Y from XZ winding).
      const crossY = (bz - az) * (cxr - ax) - (bx - ax) * (czr - az);
      if (crossY < 0) {
        const swap = b;
        b = c;
        c = swap;
      }
      const base = bucket.vertexCount;
      for (const k of [a, b, c]) {
        const px = ring[k * 2];
        const pz = ring[k * 2 + 1];
        bucket.pos.push(px, yTop, pz);
        bucket.normal.push(0, 1, 0);
        bucket.uv.push(px / tile, pz / tile);
        bucket.facadeUv.push(-1, -1);
        bucket.seed.push(seed);
        bucket.tint.push(tint);
      }
      bucket.vertexCount += 3;
      bucket.index.push(base, base + 1, base + 2);
      bucket.faceBuildings.push(index);
    }
  }
}

function buildBucketGeometry(bucket: Bucket): THREE.BufferGeometry {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(bucket.pos), 3));
  geometry.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(bucket.normal), 3));
  const uv = new Float32Array(bucket.uv);
  geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geometry.setAttribute('uv1', new THREE.BufferAttribute(uv.slice(), 2));
  geometry.setAttribute('aFacadeUv', new THREE.BufferAttribute(new Float32Array(bucket.facadeUv), 2));
  geometry.setAttribute('aSeed', new THREE.BufferAttribute(new Float32Array(bucket.seed), 1));
  geometry.setAttribute('aTint', new THREE.BufferAttribute(new Float32Array(bucket.tint), 1));
  const IndexArray = bucket.vertexCount > 65535 ? Uint32Array : Uint16Array;
  geometry.setIndex(new THREE.BufferAttribute(new IndexArray(bucket.index), 1));
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  return geometry;
}

/* -------------------------------------------------------------------------- */
/* High-poly architectural trim                                               */
/* -------------------------------------------------------------------------- */

type Vec3 = readonly [number, number, number];

/**
 * Growable typed buffer for real 3D trim geometry: roof parapets, moulded
 * cornices, terrace ledges, string courses and corner pilasters / fins.
 * Trim is kept out of the shader-driven facade buckets because it has its own
 * material, flat normals and per-building vertex colours.
 */
class TrimBuffer {
  private vCap = 1024;
  private iCap = 1536;
  private fCap = 512;
  private pos = new Float32Array(1024 * 3);
  private nrm = new Float32Array(1024 * 3);
  private col = new Float32Array(1024 * 3);
  private idx = new Uint32Array(1536);
  private faces = new Uint32Array(512);
  vCount = 0;
  iCount = 0;
  tris = 0;

  private grow3(src: Float32Array, cap: number): Float32Array<ArrayBuffer> {
    const next = new Float32Array(cap * 3);
    next.set(src.subarray(0, this.vCount * 3));
    return next;
  }

  private reserveVerts(add: number): void {
    if (this.vCount + add <= this.vCap) return;
    let cap = this.vCap;
    while (cap < this.vCount + add) cap *= 2;
    this.pos = this.grow3(this.pos, cap);
    this.nrm = this.grow3(this.nrm, cap);
    this.col = this.grow3(this.col, cap);
    this.vCap = cap;
  }

  private reserveIndex(add: number): void {
    if (this.iCount + add <= this.iCap) return;
    let cap = this.iCap;
    while (cap < this.iCount + add) cap *= 2;
    const next = new Uint32Array(cap);
    next.set(this.idx.subarray(0, this.iCount));
    this.idx = next;
    this.iCap = cap;
  }

  private reserveFaces(add: number): void {
    if (this.tris + add <= this.fCap) return;
    let cap = this.fCap;
    while (cap < this.tris + add) cap *= 2;
    const next = new Uint32Array(cap);
    next.set(this.faces.subarray(0, this.tris));
    this.faces = next;
    this.fCap = cap;
  }

  private writeVertex(at: number, p: Vec3, nx: number, ny: number, nz: number, color: THREE.Color): void {
    const o = at * 3;
    this.pos[o] = p[0];
    this.pos[o + 1] = p[1];
    this.pos[o + 2] = p[2];
    this.nrm[o] = nx;
    this.nrm[o + 1] = ny;
    this.nrm[o + 2] = nz;
    this.col[o] = color.r;
    this.col[o + 1] = color.g;
    this.col[o + 2] = color.b;
  }

  /** One triangle, auto-wound so its normal agrees with `hint`. */
  tri(color: THREE.Color, a: Vec3, b: Vec3, c: Vec3, hint: Vec3, building: number): void {
    const ux = b[0] - a[0];
    const uy = b[1] - a[1];
    const uz = b[2] - a[2];
    const vx = c[0] - a[0];
    const vy = c[1] - a[1];
    const vz = c[2] - a[2];
    let nx = uy * vz - uz * vy;
    let ny = uz * vx - ux * vz;
    let nz = ux * vy - uy * vx;
    const len = Math.hypot(nx, ny, nz);
    if (len < 1e-6) return;
    nx /= len;
    ny /= len;
    nz /= len;
    let p1 = b;
    let p2 = c;
    if (nx * hint[0] + ny * hint[1] + nz * hint[2] < 0) {
      p1 = c;
      p2 = b;
      nx = -nx;
      ny = -ny;
      nz = -nz;
    }
    this.reserveVerts(3);
    this.reserveIndex(3);
    this.reserveFaces(1);
    const vb = this.vCount;
    this.writeVertex(vb, a, nx, ny, nz, color);
    this.writeVertex(vb + 1, p1, nx, ny, nz, color);
    this.writeVertex(vb + 2, p2, nx, ny, nz, color);
    const ib = this.iCount;
    this.idx[ib] = vb;
    this.idx[ib + 1] = vb + 1;
    this.idx[ib + 2] = vb + 2;
    this.faces[this.tris] = building;
    this.vCount += 3;
    this.iCount += 3;
    this.tris += 1;
  }

  /** One quad (two triangles), auto-wound so its normal agrees with `hint`. */
  quad(color: THREE.Color, a: Vec3, b: Vec3, c: Vec3, d: Vec3, hint: Vec3, building: number): void {
    const ux = b[0] - a[0];
    const uy = b[1] - a[1];
    const uz = b[2] - a[2];
    const vx = c[0] - a[0];
    const vy = c[1] - a[1];
    const vz = c[2] - a[2];
    let nx = uy * vz - uz * vy;
    let ny = uz * vx - ux * vz;
    let nz = ux * vy - uy * vx;
    const len = Math.hypot(nx, ny, nz);
    if (len < 1e-6) return;
    nx /= len;
    ny /= len;
    nz /= len;
    let q1 = b;
    let q3 = d;
    if (nx * hint[0] + ny * hint[1] + nz * hint[2] < 0) {
      q1 = d;
      q3 = b;
      nx = -nx;
      ny = -ny;
      nz = -nz;
    }
    this.reserveVerts(4);
    this.reserveIndex(6);
    this.reserveFaces(2);
    const vb = this.vCount;
    this.writeVertex(vb, a, nx, ny, nz, color);
    this.writeVertex(vb + 1, q1, nx, ny, nz, color);
    this.writeVertex(vb + 2, c, nx, ny, nz, color);
    this.writeVertex(vb + 3, q3, nx, ny, nz, color);
    const ib = this.iCount;
    this.idx[ib] = vb;
    this.idx[ib + 1] = vb + 1;
    this.idx[ib + 2] = vb + 2;
    this.idx[ib + 3] = vb;
    this.idx[ib + 4] = vb + 2;
    this.idx[ib + 5] = vb + 3;
    this.faces[this.tris] = building;
    this.faces[this.tris + 1] = building;
    this.vCount += 4;
    this.iCount += 6;
    this.tris += 2;
  }

  toGeometry(): THREE.BufferGeometry | null {
    if (this.iCount === 0) return null;
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(this.pos.slice(0, this.vCount * 3), 3));
    geometry.setAttribute('normal', new THREE.BufferAttribute(this.nrm.slice(0, this.vCount * 3), 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(this.col.slice(0, this.vCount * 3), 3));
    geometry.setIndex(new THREE.BufferAttribute(this.idx.slice(0, this.iCount), 1));
    geometry.computeBoundingBox();
    geometry.computeBoundingSphere();
    return geometry;
  }

  faceArray(): Uint32Array {
    return this.faces.slice(0, this.tris);
  }
}

interface RingShape {
  ring: number[];
  n: number;
  ccw: boolean;
  nx: Float64Array;
  nz: Float64Array;
  avgEdge: number;
}

function analyseRing(ring: number[]): RingShape | null {
  const n = ring.length >> 1;
  if (n < 3) return null;
  for (let i = 0; i < ring.length; i++) if (!Number.isFinite(ring[i])) return null;
  const ccw = signedArea(ring) > 0;
  const nx = new Float64Array(n);
  const nz = new Float64Array(n);
  let perim = 0;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    const dx = ring[j * 2] - ring[i * 2];
    const dz = ring[j * 2 + 1] - ring[i * 2 + 1];
    const len = Math.hypot(dx, dz);
    if (len < 0.05) continue;
    nx[i] = ccw ? dz / len : -dz / len;
    nz[i] = ccw ? -dx / len : dx / len;
    perim += len;
  }
  return { ring, n, ccw, nx, nz, avgEdge: perim / n };
}

/** Mitred polygon offset: positive grows outward, negative shrinks inward. */
function offsetRing(shape: RingShape, out: number): number[] {
  const { ring, n, nx, nz } = shape;
  const res = new Array<number>(n * 2);
  for (let i = 0; i < n; i++) {
    const p = (i - 1 + n) % n;
    let ax = nx[p];
    let az = nz[p];
    let bx = nx[i];
    let bz = nz[i];
    if (ax === 0 && az === 0) {
      ax = bx;
      az = bz;
    }
    if (bx === 0 && bz === 0) {
      bx = ax;
      bz = az;
    }
    let mx = ax + bx;
    let mz = az + bz;
    const ml = Math.hypot(mx, mz);
    if (ml < 1e-6) {
      mx = bx;
      mz = bz;
    } else {
      mx /= ml;
      mz /= ml;
    }
    const cosHalf = mx * ax + mz * az;
    const k = out / Math.max(0.36, Math.abs(cosHalf) < 1e-6 ? 1 : cosHalf);
    res[i * 2] = ring[i * 2] + mx * k;
    res[i * 2 + 1] = ring[i * 2 + 1] + mz * k;
  }
  return res;
}

type RingHint = 'out' | 'in' | 'up' | 'down';

/** Emits the strip between ring `a` at height `ay` and ring `b` at height `by`. */
function emitRing(
  trim: TrimBuffer,
  color: THREE.Color,
  shape: RingShape,
  a: number[],
  ay: number,
  b: number[],
  by: number,
  mode: RingHint,
  building: number,
): void {
  const { ring, n, nx, nz } = shape;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    const dx = ring[j * 2] - ring[i * 2];
    const dz = ring[j * 2 + 1] - ring[i * 2 + 1];
    if (Math.hypot(dx, dz) < 0.08) continue;
    let hx = 0;
    let hy = 0;
    let hz = 0;
    if (mode === 'out') {
      hx = nx[i];
      hz = nz[i];
    } else if (mode === 'in') {
      hx = -nx[i];
      hz = -nz[i];
    } else if (mode === 'up') {
      hy = 1;
    } else {
      hy = -1;
    }
    trim.quad(
      color,
      [a[i * 2], ay, a[i * 2 + 1]],
      [a[j * 2], ay, a[j * 2 + 1]],
      [b[j * 2], by, b[j * 2 + 1]],
      [b[i * 2], by, b[i * 2 + 1]],
      [hx, hy, hz],
      building,
    );
  }
}

/**
 * Moulded crown around a tier top: flared cove, fascia, chamfered lip and a
 * flat cap that becomes the raised parapet above the roof.
 */
function addCrownTrim(
  trim: TrimBuffer,
  color: THREE.Color,
  shape: RingShape,
  yTop: number,
  building: number,
  rise: number,
  band: number,
  proud: number,
  rich: boolean,
): void {
  const rWall = offsetRing(shape, 0.04);
  const rP = offsetRing(shape, proud);
  const rCove = offsetRing(shape, proud * 0.48);
  const rMid = offsetRing(shape, proud * 0.8);
  const rLip = offsetRing(shape, proud * 0.58);
  const inset = Math.min(0.32, shape.avgEdge * 0.22);
  const rIn = offsetRing(shape, -inset);
  const yFoot = yTop - band;
  const yCove = yFoot + band * 0.3;
  const yCap = yTop + rise;
  const lipH = Math.min(0.24, Math.max(0.08, band * 0.24));
  const yFascia = yCap - lipH;
  if (rich) {
    emitRing(trim, color, shape, rWall, yFoot, rCove, yFoot + band * 0.1, 'out', building);
    emitRing(trim, color, shape, rCove, yFoot + band * 0.1, rP, yCove, 'out', building);
  } else {
    emitRing(trim, color, shape, rWall, yFoot, rP, yCove, 'out', building);
  }
  emitRing(trim, color, shape, rP, yCove, rP, yFascia, 'out', building);
  if (rich) {
    const yMid = yFascia + lipH * 0.5;
    emitRing(trim, color, shape, rP, yFascia, rMid, yMid, 'out', building);
    emitRing(trim, color, shape, rMid, yMid, rLip, yCap, 'out', building);
  } else {
    emitRing(trim, color, shape, rP, yFascia, rLip, yCap, 'out', building);
  }
  emitRing(trim, color, shape, rLip, yCap, rIn, yCap, 'up', building);
}

/** Projecting string course with a sloped wash on top. */
function addBeltTrim(
  trim: TrimBuffer,
  color: THREE.Color,
  shape: RingShape,
  y: number,
  building: number,
  band: number,
  proud: number,
): void {
  const rWall = offsetRing(shape, 0.04);
  const rP = offsetRing(shape, proud);
  emitRing(trim, color, shape, rWall, y - band * 0.5, rP, y, 'out', building);
  emitRing(trim, color, shape, rP, y, rP, y + band * 0.55, 'out', building);
  emitRing(trim, color, shape, rP, y + band * 0.55, rWall, y + band, 'out', building);
}

/**
 * Vertical corner pilasters (masonry) or slender corner fins (glass towers).
 * Each rib wraps the convex corner with two face panels, a chamfered corner
 * face, two return faces and flat top / underside caps.
 */
function addCornerRibs(
  trim: TrimBuffer,
  color: THREE.Color,
  shape: RingShape,
  yBase: number,
  yTop: number,
  building: number,
  w: number,
  d: number,
): void {
  const { ring, n, nx, nz, ccw } = shape;
  if (w <= 0.02 || d <= 0.02) return;
  for (let i = 0; i < n; i++) {
    const p = (i - 1 + n) % n;
    const q = (i + 1) % n;
    const vx = ring[i * 2];
    const vz = ring[i * 2 + 1];
    const inX = vx - ring[p * 2];
    const inZ = vz - ring[p * 2 + 1];
    const lenIn = Math.hypot(inX, inZ);
    const outX = ring[q * 2] - vx;
    const outZ = ring[q * 2 + 1] - vz;
    const lenOut = Math.hypot(outX, outZ);
    if (lenIn < 0.6 || lenOut < 0.6) continue;
    const cross = (inX / lenIn) * (outZ / lenOut) - (inZ / lenIn) * (outX / lenOut);
    if (!(ccw ? cross > 0.05 : cross < -0.05)) continue;
    const n1x = nx[p];
    const n1z = nz[p];
    const n2x = nx[i];
    const n2z = nz[i];
    if (1 - (n1x * n2x + n1z * n2z) < 0.04) continue;
    const ww = Math.min(w, lenIn * 0.3, lenOut * 0.3);
    const e1x = -inX / lenIn;
    const e1z = -inZ / lenIn;
    const e2x = outX / lenOut;
    const e2z = outZ / lenOut;
    // Front corners P and Q at depth d from each wall; A and B return along the walls.
    const px = vx + n1x * d;
    const pz = vz + n1z * d;
    const qx = vx + n2x * d;
    const qz = vz + n2z * d;
    const a1x = px + e1x * ww;
    const a1z = pz + e1z * ww;
    const a0x = vx + e1x * ww;
    const a0z = vz + e1z * ww;
    const b1x = qx + e2x * ww;
    const b1z = qz + e2z * ww;
    const b0x = vx + e2x * ww;
    const b0z = vz + e2z * ww;
    const yb = yBase;
    const yt = yTop;
    const P = (x: number, y: number, z: number): Vec3 => [x, y, z];
    const hint1: Vec3 = [n1x, 0, n1z];
    const hint2: Vec3 = [n2x, 0, n2z];
    const hintC: Vec3 = [n1x + n2x, 0, n1z + n2z];
    const hintR1: Vec3 = [-e1x, 0, -e1z];
    const hintR2: Vec3 = [e2x, 0, e2z];
    // Two face panels and the chamfered corner.
    trim.quad(color, P(px, yb, pz), P(a1x, yb, a1z), P(a1x, yt, a1z), P(px, yt, pz), hint1, building);
    trim.quad(color, P(qx, yb, qz), P(b1x, yb, b1z), P(b1x, yt, b1z), P(qx, yt, qz), hint2, building);
    trim.quad(color, P(px, yb, pz), P(qx, yb, qz), P(qx, yt, qz), P(px, yt, pz), hintC, building);
    // Return faces back to the wall at both ends.
    trim.quad(color, P(a1x, yb, a1z), P(a0x, yb, a0z), P(a0x, yt, a0z), P(a1x, yt, a1z), hintR1, building);
    trim.quad(color, P(b1x, yb, b1z), P(b0x, yb, b0z), P(b0x, yt, b0z), P(b1x, yt, b1z), hintR2, building);
    // Top and underside caps (L-shaped footprint, fan from the wall corner).
    for (let pass = 0; pass < 2; pass++) {
      const y = pass === 0 ? yt : yb;
      const hint: Vec3 = pass === 0 ? [0, 1, 0] : [0, -1, 0];
      trim.quad(color, P(px, y, pz), P(a1x, y, a1z), P(a0x, y, a0z), P(vx, y, vz), hint, building);
      trim.quad(color, P(vx, y, vz), P(b0x, y, b0z), P(b1x, y, b1z), P(qx, y, qz), hint, building);
      trim.tri(color, P(vx, y, vz), P(qx, y, qz), P(px, y, pz), hint, building);
    }
  }
}

const TRIM_PALETTE: Record<FacadeKind, readonly [string, string]> = {
  glass: ['#9fa9b3', '#7d8893'],
  deco: ['#d7c7a5', '#c3af89'],
  brick: ['#9a7862', '#7e5f4d'],
  stone: ['#cec9bd', '#b8b2a5'],
  concrete: ['#adaeab', '#939694'],
};

const trimColorA = new THREE.Color();
const trimColorB = new THREE.Color();

function appendBuildingTrim(
  building: BuildingData,
  index: number,
  kind: FacadeKind,
  stone: TrimBuffer,
  metal: TrimBuffer,
): void {
  const h = building.height;
  if (!(h > 3) || !building.pts || building.pts.length < 6) return;
  const baseShape = analyseRing(building.pts);
  if (!baseShape) return;
  const tiers = getMassingTiers(building);
  const footprint = Math.max(2, Math.min(building.w || 0, building.d || 0) || baseShape.avgEdge);
  const sizeScale = Math.min(1.25, Math.max(0.55, footprint / 14));
  const isGlass = kind === 'glass';
  const trim = isGlass ? metal : stone;
  const pal = TRIM_PALETTE[kind];
  const rich = !!building.name || h >= 170;
  const topTier = tiers.length - 1;
  const ribFirstTier = Math.max(0, tiers.length - 2);

  for (let t = 0; t < tiers.length; t++) {
    const tier = tiers[t];
    const ring = scaledRing(building.pts, building.cx, building.cz, tier.scale);
    const shape = analyseRing(ring);
    if (!shape || shape.avgEdge < 0.7) continue;
    const yTop = tier.top;
    const yBase = t === 0 ? 0 : tiers[t - 1].top;
    const tierH = yTop - yBase;
    if (tierH < 0.6) continue;
    const isTop = t === topTier;

    let rise = isTop ? Math.min(0.9, Math.max(0.28, h * 0.011)) : Math.min(0.42, Math.max(0.14, h * 0.005));
    let band = (isTop ? Math.min(1.8, Math.max(0.5, h * 0.028)) : Math.min(1.2, Math.max(0.34, h * 0.019))) * sizeScale;
    let proud = (isTop ? Math.min(0.78, Math.max(0.26, h * 0.0085 + 0.16)) : Math.min(0.52, Math.max(0.18, h * 0.006 + 0.1))) * sizeScale;
    band = Math.min(band, tierH * 0.3);
    if (t === 0) {
      // Keep street-tier trim clear of door portals (top ~3.7 m) and shopfront glazing.
      band = Math.min(band, yTop - 3.86);
      if (band < 0.22) continue;
    }
    proud = Math.min(proud, shape.avgEdge * 0.28);
    rise = Math.min(rise, Math.max(0.12, tierH * 0.06));

    const variation = hash01(index * 0.713 + 0.11 + t * 0.19 + h * 0.007);
    trimColorA.set(pal[0]).lerp(trimColorB.set(pal[1]), variation);
    trimColorA.multiplyScalar(0.9 + 0.16 * hash01(index * 1.37 + t * 0.41 + 0.3));

    addCrownTrim(trim, trimColorA, shape, yTop, index, rise, band, proud, rich && t >= topTier - 1);

    // Corner pilasters on masonry, slender corner fins on glass towers.
    if (t >= ribFirstTier && shape.n <= 18 && h >= 8 && footprint >= 5 && tierH >= 6) {
      const yRibBase = t === 0 ? Math.max(yBase + 0.05, 4.98) : yBase + 0.06;
      const yRibTop = yTop - band - 0.04;
      if (yRibTop - yRibBase > 1.2) {
        const w = Math.min((isGlass ? 0.18 : 0.34) * sizeScale, shape.avgEdge * 0.15);
        const d = Math.min((isGlass ? 0.36 : 0.2) * sizeScale + 0.02, shape.avgEdge * 0.12);
        addCornerRibs(trim, trimColorA, shape, yRibBase, yRibTop, index, w, d);
      }
    }

    // String course between the shopfront zone and the first real window sills.
    if (t === 0 && !isGlass && yTop > 8.5) {
      const bandY = 4.5;
      if (bandY + 0.6 < yTop - band) {
        const beltBand = 0.42 * sizeScale;
        const beltProud = Math.min(0.16 * sizeScale, shape.avgEdge * 0.12);
        addBeltTrim(trim, trimColorA, shape, bandY, index, beltBand, beltProud);
      }
    }
  }
}

export interface CityBuildResult {
  group: THREE.Group;
  meshes: THREE.Mesh[];
  faceToBuilding: Map<THREE.Mesh, Uint32Array>;
  materials: Record<FacadeKind, THREE.MeshStandardMaterial>;
  triangles: number;
  vertices: number;
  buildings: number;
}

export class SequentialCityBuilder {
  readonly total: number;
  private builtCount = 0;
  private readonly buckets: Record<FacadeKind, Bucket> = {
    glass: newBucket(),
    deco: newBucket(),
    brick: newBucket(),
    stone: newBucket(),
    concrete: newBucket(),
  };
  private readonly materials: Record<FacadeKind, THREE.MeshStandardMaterial>;
  private readonly trimStone = new TrimBuffer();
  private readonly trimMetal = new TrimBuffer();
  private readonly trimMaterials: { stone: THREE.MeshStandardMaterial; metal: THREE.MeshStandardMaterial };
  private result: CityBuildResult | null = null;

  constructor(
    private readonly buildings: BuildingData[],
    private readonly textures: TextureLibrary,
  ) {
    this.total = buildings.length;
    this.materials = {
      glass: makeFacadeMaterial('glass', textures.facades.glass),
      deco: makeFacadeMaterial('deco', textures.facades.deco),
      brick: makeFacadeMaterial('brick', textures.facades.brick),
      stone: makeFacadeMaterial('stone', textures.facades.stone),
      concrete: makeFacadeMaterial('concrete', textures.facades.concrete),
    };
    this.trimMaterials = {
      stone: new THREE.MeshStandardMaterial({
        name: 'NYCBuildingTrimStone',
        color: '#ffffff',
        vertexColors: true,
        roughness: 0.82,
        metalness: 0.04,
        envMapIntensity: 0.55,
      }),
      metal: new THREE.MeshStandardMaterial({
        name: 'NYCBuildingTrimMetal',
        color: '#ffffff',
        vertexColors: true,
        roughness: 0.32,
        metalness: 0.72,
        envMapIntensity: 1.05,
      }),
    };
  }

  get built(): number {
    return this.builtCount;
  }

  get isComplete(): boolean {
    return this.builtCount >= this.total;
  }

  /** Build the next `count` buildings, one footprint at a time. */
  buildNext(count: number): number {
    if (this.result) return this.builtCount;
    const end = Math.min(this.total, this.builtCount + Math.max(0, Math.floor(count)));
    while (this.builtCount < end) {
      const index = this.builtCount;
      const b = this.buildings[index];
      const cls = classifyBuilding(b, index);
      appendBuilding(b, index, this.buckets[cls.kind], FACADE_TILE[cls.kind]);
      appendBuildingTrim(b, index, cls.kind, this.trimStone, this.trimMetal);
      this.builtCount += 1;
    }
    return this.builtCount;
  }

  /** Turn the sequentially filled buckets into the five merged city meshes. */
  finalize(): CityBuildResult {
    if (this.result) return this.result;
    const group = new THREE.Group();
    group.name = 'CityBuildings';
    const meshes: THREE.Mesh[] = [];
    const faceToBuilding = new Map<THREE.Mesh, Uint32Array>();
    const kinds: FacadeKind[] = ['glass', 'deco', 'brick', 'stone', 'concrete'];
    let triangles = 0;
    let vertices = 0;

    for (const kind of kinds) {
      const bucket = this.buckets[kind];
      if (bucket.vertexCount === 0) continue;
      const geometry = buildBucketGeometry(bucket);
      const mesh = new THREE.Mesh(geometry, this.materials[kind]);
      mesh.name = `NYC_Buildings_${kind}`;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.matrixAutoUpdate = false;
      mesh.updateMatrix();
      mesh.userData.kind = kind;
      group.add(mesh);
      meshes.push(mesh);
      faceToBuilding.set(mesh, Uint32Array.from(bucket.faceBuildings));
      triangles += bucket.index.length / 3;
      vertices += bucket.vertexCount;
    }

    // Real 3D architectural trim: a stone mesh for masonry and a metal mesh for glass towers.
    const trimSpecs: Array<{ buffer: TrimBuffer; material: THREE.MeshStandardMaterial; name: string }> = [
      { buffer: this.trimStone, material: this.trimMaterials.stone, name: 'NYC_BuildingTrim_Stone' },
      { buffer: this.trimMetal, material: this.trimMaterials.metal, name: 'NYC_BuildingTrim_Metal' },
    ];
    for (const spec of trimSpecs) {
      const geometry = spec.buffer.toGeometry();
      if (!geometry) continue;
      const mesh = new THREE.Mesh(geometry, spec.material);
      mesh.name = spec.name;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.matrixAutoUpdate = false;
      mesh.updateMatrix();
      mesh.userData.trim = true;
      group.add(mesh);
      meshes.push(mesh);
      faceToBuilding.set(mesh, spec.buffer.faceArray());
      triangles += spec.buffer.tris;
      vertices += spec.buffer.vCount;
    }

    this.result = {
      group,
      meshes,
      faceToBuilding,
      materials: this.materials,
      triangles,
      vertices,
      buildings: this.builtCount,
    };
    return this.result;
  }

  update(nightGlow: number, elapsed: number): void {
    SHARED_UNIFORMS.nightGlow.value = nightGlow;
    SHARED_UNIFORMS.time.value = elapsed;
  }

  /** Cut real doorway openings through facades for open street doors. */
  setDoorCuts(cuts: Array<{ x: number; z: number; nx: number; nz: number; halfWidth: number; height: number }>): void {
    const n = Math.min(MAX_DOOR_CUTS, cuts.length);
    for (let i = 0; i < n; i++) {
      const c = cuts[i];
      SHARED_UNIFORMS.doorCuts.value[i].set(c.x, c.z, c.nx, c.nz);
      SHARED_UNIFORMS.doorDims.value[i].set(c.halfWidth, c.height);
    }
    SHARED_UNIFORMS.doorCutCount.value = n;
  }

  /**
   * Cut real glazed window holes through the facade of the house whose interior
   * is streamed in. Painted panes nearby step aside so the two never overlap.
   */
  setWindowCuts(cuts: Array<{ x: number; z: number; nx: number; nz: number; halfWidth: number; bottom: number; top: number }>): void {
    const n = Math.min(MAX_WINDOW_CUTS, cuts.length);
    for (let i = 0; i < n; i++) {
      const c = cuts[i];
      SHARED_UNIFORMS.winCuts.value[i].set(c.x, c.z, c.nx, c.nz);
      SHARED_UNIFORMS.winDims.value[i].set(c.halfWidth, c.top);
      SHARED_UNIFORMS.winSpans.value[i].set(c.bottom, c.top);
    }
    SHARED_UNIFORMS.winCutCount.value = n;
  }

  /** Open real shop-window holes through facades near the camera. */
  setShopCuts(cuts: Array<{ x: number; z: number; nx: number; nz: number; halfWidth: number; bottom: number; top: number }>): void {
    const n = Math.min(MAX_SHOP_CUTS, cuts.length);
    for (let i = 0; i < n; i++) {
      const c = cuts[i];
      SHARED_UNIFORMS.shopCuts.value[i].set(c.x, c.z, c.nx, c.nz);
      SHARED_UNIFORMS.shopDims.value[i].set(c.halfWidth, c.bottom, c.top, 0);
    }
    SHARED_UNIFORMS.shopCutCount.value = n;
  }

  dispose(): void {
    if (this.result) {
      for (const mesh of this.result.meshes) mesh.geometry.dispose();
    }
    for (const material of Object.values(this.materials)) material.dispose();
    this.trimMaterials.stone.dispose();
    this.trimMaterials.metal.dispose();
  }
}
