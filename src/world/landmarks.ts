import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { TextureLibrary } from '../render/textures';
import type { BuildingData, MapDataset, StreetData } from './types';

/**
 * Named Midtown landmarks, Art Deco crowns and the Times Square LED canyon.
 * Everything is an interpretation built on top of the real footprints.
 */

export interface LandmarksBundle {
  group: THREE.Group;
  billboardCount: number;
  update(elapsed: number, nightGlow: number): void;
  dispose(): void;
}

interface AdTheme {
  bg: string;
  ink: string;
  accent: string;
  alt: string;
  serif?: boolean;
}

interface AdDesign {
  line1: string;
  line2: string;
  small: string;
  theme: AdTheme;
  variant: number;
}

interface ScreenPlacement {
  ad: AdDesign;
  width: number;
  height: number;
  yBottom: number;
}

const AD_DESIGNS = {
  neverSleeps: {
    line1: 'THE CITY',
    line2: 'NEVER SLEEPS',
    small: 'MIDTOWN · NEW YORK · 24 HOURS',
    theme: { bg: '#0b1a33', ink: '#ffb75d', accent: '#63dcff', alt: '#f4ead9' },
    variant: 2,
  },
  broadway: {
    line1: 'BROADWAY',
    line2: 'TONIGHT',
    small: 'LIVE ON STAGE · 42ND STREET',
    theme: { bg: '#100c0b', ink: '#ffd27c', accent: '#d43d3d', alt: '#f5e8cc', serif: true },
    variant: 3,
  },
  afterRain: {
    line1: 'NEW YORK',
    line2: 'AFTER RAIN',
    small: 'A MIDTOWN STORY · ISSUE 06',
    theme: { bg: '#f2e7d5', ink: '#111820', accent: '#ff5a4f', alt: '#1b5d73', serif: true },
    variant: 0,
  },
  midtown: {
    line1: 'MIDTOWN',
    line2: '40.757° N',
    small: 'THE GRID · THE LIGHT · THE NOISE',
    theme: { bg: '#0b2533', ink: '#e8fbff', accent: '#4ad6ff', alt: '#ffb65a' },
    variant: 2,
  },
  liveFrom: {
    line1: 'LIVE',
    line2: 'FROM NEW YORK',
    small: 'EVERY NIGHT · CHANNEL 6',
    theme: { bg: '#2b0f3b', ink: '#ffe5f1', accent: '#ff4f8b', alt: '#63dcff' },
    variant: 1,
  },
  yours: {
    line1: 'THE CITY',
    line2: 'IS YOURS',
    small: 'WALK IT · RIDE IT · REMEMBER IT',
    theme: { bg: '#c3222a', ink: '#fff3d7', accent: '#ffd04a', alt: '#1a1514' },
    variant: 1,
  },
  empire: {
    line1: 'EMPIRE',
    line2: 'STATE OF MIND',
    small: 'EIGHTH AVENUE / FIFTH AVENUE',
    theme: { bg: '#16120d', ink: '#ffd38a', accent: '#e1493c', alt: '#f4ead9', serif: true },
    variant: 0,
  },
  fifth: {
    line1: '5TH AVENUE',
    line2: 'NEW YORK',
    small: 'FIFTH AVENUE · EST. 1624',
    theme: { bg: '#efe6d4', ink: '#173c6b', accent: '#d84536', alt: '#173c6b', serif: true },
    variant: 0,
  },
  timesSquare: {
    line1: 'TIMES',
    line2: 'SQUARE',
    small: 'CROSSROADS OF THE WORLD',
    theme: { bg: '#08131f', ink: '#fff4df', accent: '#ffb15a', alt: '#ff5566' },
    variant: 2,
  },
  cityNever: {
    line1: 'THE CITY',
    line2: 'NEVER SLEEPS',
    small: 'NEW YORK · NEW YORK',
    theme: { bg: '#d7eef5', ink: '#09243b', accent: '#ff5c49', alt: '#09243b', serif: true },
    variant: 1,
  },
  liveTonight: {
    line1: 'LIVE',
    line2: 'TONIGHT',
    small: '42 STREET · TIMES SQUARE',
    theme: { bg: '#1a0b25', ink: '#ffdea0', accent: '#ff4b80', alt: '#ffffff', serif: true },
    variant: 3,
  },
  jazz: {
    line1: 'JAZZ',
    line2: 'AT NINE',
    small: 'CLUB ROW · MIDTOWN',
    theme: { bg: '#0c1930', ink: '#f7e9c8', accent: '#ff7a59', alt: '#63dcff', serif: true },
    variant: 1,
  },
  taxi: {
    line1: 'YELLOW',
    line2: 'CABS',
    small: 'CATCH ONE ANYWHERE',
    theme: { bg: '#f5c518', ink: '#0e1012', accent: '#1a1a1a', alt: '#ffffff' },
    variant: 2,
  },
} satisfies Record<string, AdDesign>;

function makeAdTexture(design: AdDesign): THREE.CanvasTexture {
  const w = 512;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D canvas is unavailable for billboard art.');
  const { bg, ink, accent, alt, serif } = design.theme;

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  if (design.variant === 0) {
    // Editorial poster: large circle, serif masthead, hairline rules.
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(430, 118, 108, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = alt;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 2;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.arc(430, 118, 34 + i * 22, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = ink;
    ctx.font = `900 ${design.line1.length > 9 ? 54 : 82}px "Bodoni Moda", Georgia, serif`;
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(design.line1, 30, 112);
    ctx.fillStyle = alt;
    ctx.font = `italic 600 ${design.line2.length > 10 ? 40 : 52}px "Bodoni Moda", Georgia, serif`;
    ctx.fillText(design.line2, 32, 174);
    ctx.fillStyle = accent;
    ctx.fillRect(32, 30, 64, 8);
    ctx.fillStyle = ink;
    ctx.globalAlpha = 0.85;
    ctx.font = '600 14px "Manrope", Arial, sans-serif';
    ctx.fillText(design.small, 32, 220);
    ctx.globalAlpha = 1;
  } else if (design.variant === 1) {
    // Diagonal color fields and huge condensed sans headline.
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.moveTo(300, 0);
    ctx.lineTo(w, 0);
    ctx.lineTo(w, h);
    ctx.lineTo(392, h);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = alt;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(430, 188, 56, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = ink;
    ctx.font = `800 ${design.line1.length > 8 ? 68 : 92}px "Manrope", Arial, sans-serif`;
    ctx.fillText(design.line1, 28, 122);
    ctx.fillStyle = ink;
    ctx.font = `800 ${design.line2.length > 10 ? 40 : 52}px "Manrope", Arial, sans-serif`;
    ctx.fillText(design.line2, 30, 184);
    ctx.fillStyle = alt;
    ctx.font = '700 13px "Manrope", Arial, sans-serif';
    ctx.fillText(design.small, 30, 228);
    ctx.fillStyle = accent;
    ctx.fillRect(28, 30, 74, 10);
  } else if (design.variant === 2) {
    // LED / broadcast board with grid, bars and glowing frame.
    ctx.strokeStyle = alt;
    ctx.globalAlpha = 0.16;
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = accent;
    ctx.fillRect(0, 0, 14, h);
    ctx.fillRect(w - 14, 0, 14, h);
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i % 2 ? accent : ink;
      ctx.globalAlpha = 0.35 + 0.65 * ((i * 7) % 3) / 2;
      ctx.fillRect(34 + i * 19, 26, 11, 30 + ((i * 13) % 34));
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = ink;
    ctx.font = `800 ${design.line1.length > 8 ? 68 : 90}px "Manrope", Arial, sans-serif`;
    ctx.fillText(design.line1, 32, 128);
    ctx.fillStyle = accent;
    ctx.font = `800 ${design.line2.length > 11 ? 42 : 56}px "Manrope", Arial, sans-serif`;
    ctx.fillText(design.line2, 34, 190);
    ctx.fillStyle = alt;
    ctx.font = '600 14px "Manrope", Arial, sans-serif';
    ctx.fillText(design.small, 34, 226);
  } else {
    // Theatre marquee: bulb border, sunburst and gold type.
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(410, 130, 135, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.arc(410, 130, 100, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 3;
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(410 + Math.cos(a) * 54, 130 + Math.sin(a) * 54);
      ctx.lineTo(410 + Math.cos(a) * 98, 130 + Math.sin(a) * 98);
      ctx.stroke();
    }
    ctx.fillStyle = ink;
    ctx.font = `900 ${design.line1.length > 8 ? 68 : 90}px "Bodoni Moda", Georgia, serif`;
    ctx.fillText(design.line1, 30, 122);
    ctx.fillStyle = '#ffffff';
    ctx.font = `900 ${design.line2.length > 10 ? 48 : 62}px "Bodoni Moda", Georgia, serif`;
    ctx.fillText(design.line2, 32, 190);
    ctx.fillStyle = ink;
    ctx.font = '700 13px "Manrope", Arial, sans-serif';
    ctx.fillText(design.small, 32, 228);
    ctx.fillStyle = '#ffe6a8';
    for (let x = 16; x < w; x += 26) {
      for (const y of [12, h - 12]) {
        ctx.beginPath();
        ctx.arc(x, y, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Fine LED pitch / scanline pattern baked into every board.
  ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = 'rgba(215,215,215,0.28)';
  for (let y = 0; y < h; y += 4) ctx.fillRect(0, y, w, 1);
  ctx.globalCompositeOperation = 'source-over';

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

function makeTickerTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D canvas is unavailable for ticker art.');
  ctx.fillStyle = '#050a12';
  ctx.fillRect(0, 0, 1024, 64);
  ctx.fillStyle = '#ffb65a';
  ctx.font = '800 34px "Manrope", Arial, sans-serif';
  ctx.textBaseline = 'middle';
  const text = 'TIMES SQUARE  ·  42 ST  ·  NEW YORK CITY  ·  LIVE  ·  ';
  ctx.fillText(text + text, 8, 34);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

const SCREEN_VERTEX = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const SCREEN_FRAGMENT = /* glsl */ `
precision highp float;
uniform sampler2D tMap;
uniform float uTime;
uniform float uIntensity;
uniform float uPhase;
uniform float uTicker;
varying vec2 vUv;

void main() {
  vec2 uv = vUv;
  if (uTicker > 0.5) {
    uv.x = fract(uv.x + uTime * 0.045) * 0.52;
  }
  vec3 c = texture2D(tMap, uv).rgb;
  float pulse = 0.93 + 0.07 * sin(uTime * 2.2 + uPhase);
  float wave = exp(-pow((vUv.y - fract(uTime * 0.11 + uPhase * 0.17)) * 5.0, 2.0));
  c *= uIntensity * pulse + wave * 0.2;
  float rows = 0.95 + 0.05 * sin(vUv.y * 340.0 + uPhase);
  c *= rows;
  // Keep the LED edges crisp and slightly hot.
  vec2 edge = min(vUv, 1.0 - vUv);
  float frame = 1.0 - smoothstep(0.0, 0.035, min(edge.x, edge.y));
  c += vec3(0.28, 0.34, 0.46) * frame * uIntensity * 0.4;
  gl_FragColor = vec4(c, 1.0);
}
`;

function makeScreenMaterial(tex: THREE.Texture, intensity: number, phase: number, ticker = false): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    name: ticker ? 'NYCTickerScreen' : 'NYCLedScreen',
    uniforms: {
      tMap: { value: tex },
      uTime: { value: 0 },
      uIntensity: { value: intensity },
      uPhase: { value: phase },
      uTicker: { value: ticker ? 1 : 0 },
    },
    vertexShader: SCREEN_VERTEX,
    fragmentShader: SCREEN_FRAGMENT,
    toneMapped: false,
    fog: false,
  });
}

function avenueXAt(streets: StreetData[], name: string, z: number): number | null {
  let best: number | null = null;
  for (const s of streets) {
    if (s.name !== name) continue;
    const pts = s.pts;
    for (let i = 0; i < pts.length - 2; i += 2) {
      const x0 = pts[i];
      const z0 = pts[i + 1];
      const x1 = pts[i + 2];
      const z1 = pts[i + 3];
      if (Math.abs(z1 - z0) < 1) continue;
      if (z >= Math.min(z0, z1) && z <= Math.max(z0, z1)) {
        const t = (z - z0) / (z1 - z0);
        const x = x0 + (x1 - x0) * t;
        if (best === null || Math.abs(x) < Math.abs(best)) best = x;
      }
    }
  }
  return best;
}

function box(
  parent: THREE.Object3D,
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  x: number,
  y: number,
  z: number,
  rotY = 0,
): THREE.Mesh {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.rotation.y = rotY;
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  parent.add(mesh);
  return mesh;
}

/* -------------------------------------------------------------------------- */
/* High-poly modelling helpers                                                */
/* -------------------------------------------------------------------------- */

/** Concatenate many small modelled parts into one draw call (indexed or not). */
function mergeParts(parts: THREE.BufferGeometry[], label: string): THREE.BufferGeometry {
  const flat = parts.map((p) => {
    const n = p.index ? p.toNonIndexed() : p.clone();
    p.dispose();
    return n;
  });
  const merged = mergeGeometries(flat, false);
  if (!merged) {
    for (const p of flat) p.dispose();
    throw new Error(`landmarks: failed to merge geometry for ${label}`);
  }
  for (const p of flat) p.dispose();
  merged.computeBoundingSphere();
  return merged;
}

/** Rounded/bevelled block: the base unit for high-poly slabs, ledges and trims. */
function rounded(w: number, h: number, d: number, radius = 0.2, seg = 3): THREE.BufferGeometry {
  const r = Math.max(0.01, Math.min(radius, Math.min(w, h, d) * 0.45));
  return new RoundedBoxGeometry(w, h, d, seg, r);
}

/** Bake a placement into a geometry so it can be merged with its siblings. */
function placed(
  geo: THREE.BufferGeometry,
  x: number,
  y: number,
  z: number,
  rx = 0,
  ry = 0,
  rz = 0,
  sx = 1,
  sy = 1,
  sz = 1,
): THREE.BufferGeometry {
  const m = new THREE.Matrix4().compose(
    new THREE.Vector3(x, y, z),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')),
    new THREE.Vector3(sx, sy, sz),
  );
  geo.applyMatrix4(m);
  return geo;
}

/** Surface of revolution from [radius, height] profile points. */
function lathe(profile: Array<[number, number]>, segments = 24): THREE.LatheGeometry {
  return new THREE.LatheGeometry(
    profile.map(([r, y]) => new THREE.Vector2(Math.max(0.0008, r), y)),
    segments,
  );
}

/** Torus ring (or arc) at a world position. */
function ring(
  r: number,
  tube: number,
  x: number,
  y: number,
  z: number,
  rx = 0,
  ry = 0,
  rz = 0,
  arc = Math.PI * 2,
  radialSeg = 8,
  tubularSeg = 32,
): THREE.TorusGeometry {
  return placed(new THREE.TorusGeometry(r, tube, radialSeg, tubularSeg, arc), x, y, z, rx, ry, rz) as THREE.TorusGeometry;
}

/** Thin round tube between two points (spire ribs, braces). */
function strut(ax: number, ay: number, az: number, bx: number, by: number, bz: number, r: number, seg = 8): THREE.BufferGeometry {
  const a = new THREE.Vector3(ax, ay, az);
  const b = new THREE.Vector3(bx, by, bz);
  const dir = b.clone().sub(a);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(r, r, len, seg, 1, true);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  geo.applyMatrix4(new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5), q, new THREE.Vector3(1, 1, 1)));
  return geo;
}

/** A bevelled slab centred at (x, y, z). */
function ledge(w: number, d: number, h: number, radius: number, x: number, y: number, z: number): THREE.BufferGeometry {
  return placed(rounded(w, h, d, radius, 3), x, y, z);
}

export function createLandmarks(dataset: MapDataset, textures: TextureLibrary): LandmarksBundle {
  const group = new THREE.Group();
  group.name = 'LandmarksAndBillboards';

  const ownedGeometries: THREE.BufferGeometry[] = [];
  const ownedMaterials: THREE.Material[] = [];
  const ownedTextures: THREE.Texture[] = [];
  const screenMaterials: THREE.ShaderMaterial[] = [];
  const glowMaterials: Array<{ material: THREE.MeshStandardMaterial; day: number; night: number }> = [];

  const ownGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    ownedGeometries.push(g);
    return g;
  };
  const ownMat = <T extends THREE.Material>(m: T): T => {
    ownedMaterials.push(m);
    return m;
  };

  const buildings = dataset.buildings;
  const findName = (name: string): BuildingData | undefined => buildings.find((b) => b.name === name);

  // Shared landmark materials.
  const frameMat = ownMat(new THREE.MeshStandardMaterial({
    name: 'BillboardFrame', color: '#0e1218', roughness: 0.42, metalness: 0.82,
  }));
  const towerMat = ownMat(new THREE.MeshStandardMaterial({
    name: 'OneTimesSquareBody', color: '#131a25', roughness: 0.36, metalness: 0.55, envMapIntensity: 1.1,
  }));
  const warmDeco = ownMat(new THREE.MeshStandardMaterial({
    name: 'EmpireCrownWarm', color: '#c7b08a', roughness: 0.52, metalness: 0.24,
    emissive: new THREE.Color('#ffad5c'), emissiveIntensity: 1.6,
  }));
  glowMaterials.push({ material: warmDeco, day: 0.35, night: 2.1 });
  const strongWarm = ownMat(new THREE.MeshStandardMaterial({
    name: 'LandmarkStripLight', color: '#ffe0ae', roughness: 0.35, metalness: 0.2,
    emissive: new THREE.Color('#ffb866'), emissiveIntensity: 3.2,
  }));
  glowMaterials.push({ material: strongWarm, day: 0.6, night: 4.4 });
  const steel = ownMat(new THREE.MeshStandardMaterial({
    name: 'ChryslerSteel', color: '#c9d0d7', roughness: 0.2, metalness: 0.96,
    envMapIntensity: 1.8, emissive: new THREE.Color('#a6c0df'), emissiveIntensity: 0.18,
  }));
  glowMaterials.push({ material: steel, day: 0.05, night: 0.36 });
  const spireGlass = ownMat(new THREE.MeshStandardMaterial({
    name: 'SpireGlassSteel', color: '#a9bfce', roughness: 0.16, metalness: 0.8,
    envMapIntensity: 1.5, emissive: new THREE.Color('#93c8ff'), emissiveIntensity: 0.2,
  }));
  glowMaterials.push({ material: spireGlass, day: 0.04, night: 0.42 });
  const beaconRed = ownMat(new THREE.MeshStandardMaterial({
    name: 'BeaconRed', color: '#ff5a4a', roughness: 0.3, metalness: 0.1,
    emissive: new THREE.Color('#ff3324'), emissiveIntensity: 3.0,
  }));
  glowMaterials.push({ material: beaconRed, day: 1.6, night: 4.2 });

  /* ----------------------------- Times Square LED canyon ----------------------------- */
  let billboardCount = 0;
  const tickerTex = makeTickerTexture();
  ownedTextures.push(tickerTex);
  const addScreen = (
    parent: THREE.Object3D,
    localX: number,
    localY: number,
    localZ: number,
    rotY: number,
    width: number,
    height: number,
    design: AdDesign,
    intensity = 1.45,
    ticker = false,
  ): void => {
    const tex = ticker ? tickerTex : makeAdTexture(design);
    ownedTextures.push(tex);
    const mat = makeScreenMaterial(tex, intensity, billboardCount * 1.371 + 0.4, ticker);
    screenMaterials.push(mat);
    const holder = new THREE.Group();
    holder.position.set(localX, localY, localZ);
    holder.rotation.y = rotY;

    // High-poly screen case: moulded casing, deep bezel, steel lip, corner
    // bolts, rain hood, catwalk rail and floodlights. Parts are baked and merged
    // per material, so one screen costs three draw calls.
    const frameParts: THREE.BufferGeometry[] = [];
    const trimParts: THREE.BufferGeometry[] = [];
    const lampParts: THREE.BufferGeometry[] = [];
    frameParts.push(placed(rounded(width + 1.9, height + 1.9, 0.62, 0.26, 2), 0, 0, -0.68));
    const bezelT = 0.46;
    const bezelD = 0.56;
    const outerW = width + 1.6;
    const outerH = height + 1.6;
    frameParts.push(placed(rounded(outerW, bezelT, bezelD, 0.11, 2), 0, (outerH - bezelT) / 2, -0.22));
    frameParts.push(placed(rounded(outerW, bezelT, bezelD, 0.11, 2), 0, -(outerH - bezelT) / 2, -0.22));
    frameParts.push(placed(rounded(bezelT, outerH - bezelT * 0.2, bezelD, 0.11, 2), (outerW - bezelT) / 2, 0, -0.22));
    frameParts.push(placed(rounded(bezelT, outerH - bezelT * 0.2, bezelD, 0.11, 2), -(outerW - bezelT) / 2, 0, -0.22));
    // Steel lip around the outside of the bezel.
    const lipT = 0.14;
    const lipW = outerW + 0.22;
    const lipH = outerH + 0.22;
    trimParts.push(placed(rounded(lipW, lipT, 0.66, 0.045, 1), 0, (lipH - lipT) / 2, -0.3));
    trimParts.push(placed(rounded(lipW, lipT, 0.66, 0.045, 1), 0, -(lipH - lipT) / 2, -0.3));
    trimParts.push(placed(rounded(lipT, lipH, 0.66, 0.045, 1), (lipW - lipT) / 2, 0, -0.3));
    trimParts.push(placed(rounded(lipT, lipH, 0.66, 0.045, 1), -(lipW - lipT) / 2, 0, -0.3));
    // Corner bolts on the face of the bezel.
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        trimParts.push(
          placed(new THREE.CylinderGeometry(0.11, 0.13, 0.14, 12), sx * (outerW / 2 - 0.23), sy * (outerH / 2 - 0.23), 0.02, Math.PI / 2, 0, 0),
        );
      }
    }
    // Projecting rain hood along the top.
    trimParts.push(placed(rounded(width + 2.0, 0.18, 0.8, 0.07, 2), 0, outerH / 2 + 0.16, -0.16, 0.14, 0, 0));
    if (height > 3.2) {
      // Bottom catwalk: grating slab, posts, handrails and a row of floodlights.
      const walkY = -outerH / 2 - 0.06;
      frameParts.push(placed(rounded(width + 1.8, 0.1, 0.86, 0.04, 1), 0, walkY, -0.08));
      trimParts.push(placed(rounded(width + 1.8, 0.075, 0.075, 0.03, 1), 0, walkY + 0.62, 0.3));
      trimParts.push(placed(rounded(width + 1.8, 0.055, 0.055, 0.02, 1), 0, walkY + 0.3, 0.3));
      const posts = Math.max(3, Math.round(width / 3.4));
      for (let i = 0; i <= posts; i++) {
        const px = -width / 2 - 0.75 + ((width + 1.5) * i) / posts;
        trimParts.push(placed(new THREE.CylinderGeometry(0.045, 0.055, 0.72, 8), px, walkY + 0.34, 0.3));
      }
      const lamps = Math.max(2, Math.min(7, Math.round(width / 4.2)));
      for (let i = 0; i < lamps; i++) {
        const lx = -width / 2 + 1.2 + ((width - 2.4) * i) / Math.max(1, lamps - 1);
        lampParts.push(placed(rounded(0.42, 0.22, 0.34, 0.08, 2), lx, walkY - 0.2, -0.06));
      }
    }
    holder.add(new THREE.Mesh(ownGeo(mergeParts(frameParts, 'screen frame')), frameMat));
    holder.add(new THREE.Mesh(ownGeo(mergeParts(trimParts, 'screen trim')), steel));
    if (lampParts.length > 0) holder.add(new THREE.Mesh(ownGeo(mergeParts(lampParts, 'screen lamps')), strongWarm));
    const plane = new THREE.Mesh(ownGeo(new THREE.PlaneGeometry(width, height)), mat);
    plane.position.z = 0.02;
    holder.add(plane);
    parent.add(holder);
    billboardCount += 1;
  };

  const westFlank: Array<{ z: number; ad: AdDesign; w: number; h: number; y: number }> = [
    { z: -74, ad: AD_DESIGNS.neverSleeps, w: 25, h: 31, y: 7 },
    { z: -14, ad: AD_DESIGNS.broadway, w: 27, h: 36, y: 8 },
    { z: 48, ad: AD_DESIGNS.afterRain, w: 24, h: 27, y: 8 },
    { z: 108, ad: AD_DESIGNS.midtown, w: 27, h: 36, y: 7 },
  ];
  for (const s of westFlank) {
    const x7 = avenueXAt(dataset.streets, '7th Avenue', s.z);
    if (x7 === null) continue;
    addScreen(group, x7 - 10.5, s.y + s.h / 2, s.z, Math.PI / 2, s.w, s.h, s.ad, 1.28);
  }
  const eastFlank: Array<{ z: number; ad: AdDesign; w: number; h: number; y: number }> = [
    { z: -42, ad: AD_DESIGNS.liveFrom, w: 26, h: 35, y: 8 },
    { z: 18, ad: AD_DESIGNS.yours, w: 24, h: 28, y: 9 },
    { z: 76, ad: AD_DESIGNS.empire, w: 27, h: 38, y: 7 },
    { z: 124, ad: AD_DESIGNS.fifth, w: 25, h: 31, y: 8 },
  ];
  for (const s of eastFlank) {
    const xb = avenueXAt(dataset.streets, 'Broadway', s.z);
    if (xb === null) continue;
    addScreen(group, xb + 10.5, s.y + s.h / 2, s.z, -Math.PI / 2, s.w, s.h, s.ad, 1.28);
  }

  // One Times Square: the wedge tower that closes the view south down the bowtie.
  const oneTimesX = -58;
  const oneTimesZ = 160;
  const tower = box(
    group,
    ownGeo(rounded(24, 74, 16, 0.7, 4)),
    towerMat,
    oneTimesX, 37, oneTimesZ,
  );
  tower.name = 'OneTimesSquareInterpretation';
  // Crown: stepped roof slabs, plant rooms, parapet rail and a beacon mast.
  {
    const capParts: THREE.BufferGeometry[] = [];
    capParts.push(ledge(25.4, 17.4, 0.95, 0.32, oneTimesX, 74.4, oneTimesZ));
    capParts.push(ledge(23.2, 15.2, 0.7, 0.26, oneTimesX, 75.18, oneTimesZ));
    capParts.push(placed(rounded(9.4, 3.8, 8.2, 0.42, 2), oneTimesX - 4.2, 77.3, oneTimesZ + 0.4));
    capParts.push(placed(rounded(4.6, 1.7, 4.6, 0.28, 2), oneTimesX + 5.6, 76.3, oneTimesZ - 1.6));
    capParts.push(placed(new THREE.CylinderGeometry(0.22, 0.45, 1.4, 10), oneTimesX + 5.6, 77.85, oneTimesZ - 1.6));
    for (const sz of [-1, 1]) {
      for (let i = -5; i <= 5; i++) capParts.push(placed(rounded(0.14, 1.2, 0.14, 0.04, 1), oneTimesX + i * 2.15, 75.86, oneTimesZ + sz * 6.55));
      capParts.push(placed(rounded(22.2, 0.12, 0.16, 0.04, 1), oneTimesX, 76.46, oneTimesZ + sz * 6.55));
      capParts.push(placed(rounded(22.2, 0.08, 0.1, 0.03, 1), oneTimesX, 76.04, oneTimesZ + sz * 6.55));
    }
    for (const sx of [-1, 1]) {
      for (let i = -2; i <= 2; i++) capParts.push(placed(rounded(0.14, 1.2, 0.14, 0.04, 1), oneTimesX + sx * 11.05, 75.86, oneTimesZ + i * 2.1));
      capParts.push(placed(rounded(0.16, 0.12, 10.5, 0.04, 1), oneTimesX + sx * 11.05, 76.46, oneTimesZ));
    }
    group.add(new THREE.Mesh(ownGeo(mergeParts(capParts, 'one times square crown')), towerMat));
    const mast = new THREE.Mesh(ownGeo(placed(new THREE.CylinderGeometry(0.08, 0.22, 9, 10), oneTimesX - 4.2, 84.2, oneTimesZ + 0.4)), steel);
    group.add(mast);
    const topBeacon = new THREE.Mesh(ownGeo(new THREE.SphereGeometry(0.42, 14, 10)), beaconRed);
    topBeacon.position.set(oneTimesX - 4.2, 88.9, oneTimesZ + 0.4);
    group.add(topBeacon);
  }
  // Fluted corner pilasters with vertical neon fins on the tower front.
  for (const sx of [-1, 1]) {
    const pilaster = new THREE.Mesh(ownGeo(rounded(1.5, 72.4, 0.95, 0.3, 3)), towerMat);
    pilaster.position.set(oneTimesX + sx * 11.25, 36.6, oneTimesZ - 8.02);
    group.add(pilaster);
    const fin = new THREE.Mesh(ownGeo(rounded(0.74, 68, 0.56, 0.2, 2)), strongWarm);
    fin.position.set(oneTimesX + sx * 11.4, 38, oneTimesZ - 8.62);
    group.add(fin);
    const side = new THREE.Mesh(ownGeo(rounded(0.9, 72.4, 1.5, 0.3, 3)), towerMat);
    side.position.set(oneTimesX + sx * 11.55, 36.6, oneTimesZ - 7.5);
    group.add(side);
  }
  const front = oneTimesZ - 8.15;
  addScreen(group, oneTimesX, 13.5, front, 0, 21.5, 12.5, AD_DESIGNS.timesSquare, 1.46);
  addScreen(group, oneTimesX, 28.5, front, 0, 21.5, 15.5, AD_DESIGNS.cityNever, 1.4);
  addScreen(group, oneTimesX, 45.0, front, 0, 21.5, 15.0, AD_DESIGNS.liveTonight, 1.46);
  addScreen(group, oneTimesX, 61.0, front, 0, 21.5, 13.0, AD_DESIGNS.jazz, 1.32);
  addScreen(group, oneTimesX, 4.8, front - 0.02, 0, 21.5, 2.4, AD_DESIGNS.timesSquare, 1.22, true);
  // Side returns so the tower reads from 7th Avenue and Broadway.
  addScreen(group, oneTimesX - 12.15, 34, oneTimesZ - 2, -Math.PI / 2, 15, 42, AD_DESIGNS.taxi, 1.25);
  addScreen(group, oneTimesX + 12.15, 34, oneTimesZ - 2, Math.PI / 2, 15, 42, AD_DESIGNS.neverSleeps, 1.25);

  // A second neon corner higher up the bowtie.
  const westZ = -112;
  const x7North = avenueXAt(dataset.streets, '7th Avenue', westZ) ?? 46;
  const cornerX = x7North - 17;
  box(group, ownGeo(rounded(9, 54, 22, 0.55, 3)), towerMat, cornerX, 27, westZ);
  {
    const capParts: THREE.BufferGeometry[] = [];
    capParts.push(ledge(9.9, 22.9, 0.8, 0.26, cornerX, 54.1, westZ));
    capParts.push(ledge(8.2, 20.6, 2.2, 0.3, cornerX, 55.4, westZ));
    capParts.push(placed(rounded(1.6, 1.0, 1.2, 0.15, 2), cornerX - 2.8, 54.5, westZ + 8.4));
    capParts.push(placed(rounded(1.3, 0.8, 1.1, 0.15, 2), cornerX + 2.9, 54.4, westZ + 7.8));
    capParts.push(placed(new THREE.CylinderGeometry(0.09, 0.3, 6, 10), cornerX + 1.8, 58.2, westZ - 6));
    group.add(new THREE.Mesh(ownGeo(mergeParts(capParts, 'neon corner tower crown')), towerMat));
  }
  addScreen(group, x7North - 12.3, 35, westZ, Math.PI / 2, 20, 30, AD_DESIGNS.broadway, 1.3);
  addScreen(group, x7North - 17, 6.5, westZ + 11.2, 0, 8, 4.5, AD_DESIGNS.afterRain, 1.18);

  /* ---------------------------------- Empire State ---------------------------------- */
  const empire = findName('Empire State Building');
  if (empire) {
    const ex = empire.cx;
    const ez = empire.cz;
    const h = empire.height;
    const warm: THREE.BufferGeometry[] = [];
    const bright: THREE.BufferGeometry[] = [];
    const steelParts: THREE.BufferGeometry[] = [];

    // Observation belt at the 86th floor: bevelled slab, parapet rails and posts.
    warm.push(placed(rounded(26.6, 0.95, 24.6, 0.3, 2), ex, 319.6, ez));
    for (const sx of [-1, 1]) {
      bright.push(placed(rounded(0.3, 0.3, 24.2, 0.08, 1), ex + sx * 12.75, 320.55, ez));
      bright.push(placed(rounded(0.22, 0.22, 24.2, 0.06, 1), ex + sx * 12.75, 320.05, ez));
      for (let k = -5; k <= 5; k++) bright.push(placed(new THREE.CylinderGeometry(0.07, 0.09, 0.9, 8), ex + sx * 12.75, 320.3, ez + k * 2.3));
    }
    for (const sz of [-1, 1]) {
      bright.push(placed(rounded(26.2, 0.3, 0.3, 0.08, 1), ex, 320.55, ez + sz * 11.55));
      bright.push(placed(rounded(26.2, 0.22, 0.22, 0.06, 1), ex, 320.05, ez + sz * 11.55));
      for (let k = -5; k <= 5; k++) bright.push(placed(new THREE.CylinderGeometry(0.07, 0.09, 0.9, 8), ex + k * 2.45, 320.3, ez + sz * 11.55));
    }

    // Stepped Art Deco crown: plinth, two fluted tiers with corner fins.
    warm.push(ledge(13.8, 13.8, 0.95, 0.32, ex, h + 0.25, ez));
    warm.push(placed(rounded(11.6, 7.5, 11.6, 0.5, 3), ex, h + 4.2, ez));
    for (const axis of [0, 1]) {
      for (const side of [-1, 1]) {
        for (const off of [-3.75, -1.25, 1.25, 3.75]) {
          const rot = axis === 0 ? 0 : Math.PI / 2;
          const px = axis === 0 ? ex + off : ex + side * 5.9;
          const pz = axis === 0 ? ez + side * 5.9 : ez + off;
          warm.push(placed(rounded(0.52, 6.6, 0.42, 0.12, 2), px, h + 4.3, pz, 0, rot, 0));
        }
      }
    }
    warm.push(ledge(10.0, 10.0, 0.65, 0.24, ex, h + 8.2, ez));
    warm.push(placed(rounded(8.3, 12.0, 8.3, 0.45, 3), ex, h + 14.2, ez));
    for (const axis of [0, 1]) {
      for (const side of [-1, 1]) {
        for (const off of [-2.35, 0, 2.35]) {
          const rot = axis === 0 ? 0 : Math.PI / 2;
          const px = axis === 0 ? ex + off : ex + side * 4.28;
          const pz = axis === 0 ? ez + side * 4.28 : ez + off;
          warm.push(placed(rounded(0.46, 10.8, 0.36, 0.1, 2), px, h + 14.2, pz, 0, rot, 0));
        }
      }
    }
    warm.push(ledge(9.6, 9.6, 0.6, 0.22, ex, h + 20.5, ez));
    // Bright corner fins on both tiers.
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        bright.push(placed(rounded(0.56, 10.2, 0.56, 0.14, 2), ex + sx * 4.2, h + 14.2, ez + sz * 4.2));
        bright.push(placed(rounded(0.5, 6.0, 0.5, 0.12, 2), ex + sx * 5.85, h + 4.3, ez + sz * 5.85));
      }
    }

    // Lathed mooring mast with rings and ribs, then the stepped antenna.
    steelParts.push(lathe([
      [4.25, h + 20.4], [4.0, h + 21.2], [3.72, h + 22.6], [3.2, h + 24.2],
      [2.6, h + 25.8], [2.1, h + 27.3], [1.82, h + 28.8], [1.62, h + 30.4],
      [1.58, h + 31.4], [2.1, h + 31.9], [2.18, h + 32.5], [1.95, h + 33.1],
      [1.5, h + 33.6], [1.18, h + 34.8], [0.95, h + 36.6], [0.78, h + 38.4],
      [0.62, h + 40.0],
    ], 28).translate(ex, 0, ez));
    steelParts.push(ring(3.25, 0.16, ex, h + 24.3, ez, Math.PI / 2, 0, 0, Math.PI * 2, 8, 36));
    steelParts.push(ring(2.16, 0.14, ex, h + 27.6, ez, Math.PI / 2, 0, 0, Math.PI * 2, 8, 32));
    steelParts.push(ring(2.34, 0.18, ex, h + 32.1, ez, Math.PI / 2, 0, 0, Math.PI * 2, 8, 32));
    steelParts.push(ring(1.34, 0.12, ex, h + 34.9, ez, Math.PI / 2, 0, 0, Math.PI * 2, 8, 28));
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      steelParts.push(strut(ex + ca * 3.95, h + 21.3, ez + sa * 3.95, ex + ca * 1.62, h + 30.4, ez + sa * 1.62, 0.11, 8));
      steelParts.push(strut(ex + ca * 1.9, h + 33.1, ez + sa * 1.9, ex + ca * 0.96, h + 36.8, ez + sa * 0.96, 0.08, 8));
    }
    // Stepped antenna: lathed taper with collars, crossbars and dipoles.
    bright.push(lathe([
      [0.82, h + 39.9], [0.78, h + 41.2], [0.66, h + 43.4], [0.56, h + 46.5],
      [0.46, h + 50.5], [0.36, h + 55.0], [0.3, h + 57.6], [0.22, h + 58.4],
      [0.2, h + 62.0], [0.16, h + 66.0], [0.11, h + 70.0], [0.06, h + 72.5],
    ], 16).translate(ex, 0, ez));
    for (const [ry, rr] of [[44.0, 0.72], [48.0, 0.62], [52.0, 0.52], [57.6, 0.42], [62.0, 0.34]] as const) {
      bright.push(ring(rr, 0.075, ex, h + ry, ez, Math.PI / 2, 0, 0, Math.PI * 2, 6, 24));
    }
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2 + 0.3;
      bright.push(placed(rounded(2.1 - k * 0.28, 0.09, 0.09, 0.03, 1), ex, h + 59.6 + k * 3.0, ez, 0, a, 0));
    }

    group.add(new THREE.Mesh(ownGeo(mergeParts(warm, 'empire crown')), warmDeco));
    group.add(new THREE.Mesh(ownGeo(mergeParts(bright, 'empire fins and antenna')), strongWarm));
    group.add(new THREE.Mesh(ownGeo(mergeParts(steelParts, 'empire mast')), steel));
    const crownBeacon = new THREE.Mesh(ownGeo(new THREE.SphereGeometry(0.85, 18, 12)), beaconRed);
    crownBeacon.position.set(ex, h + 73.1, ez);
    group.add(crownBeacon);
  }

  /* ------------------------------------ Chrysler ------------------------------------ */
  const chrysler = findName('Chrysler Building');
  if (chrysler) {
    const cx = chrysler.cx;
    const cz = chrysler.cz;
    const top = chrysler.height;
    // Lathed stainless tiers with curved (ogee) profiles replace straight cones.
    const tierProfiles: Array<{ profile: Array<[number, number]>; seg: number; glass?: boolean }> = [
      { profile: [[11.4, top], [11.05, top + 0.55], [10.3, top + 1.35], [9.25, top + 2.3], [8.0, top + 3.4], [7.2, top + 4.3], [6.6, top + 5.2]], seg: 32 },
      { profile: [[6.6, top + 5.2], [6.34, top + 5.8], [5.7, top + 6.8], [5.0, top + 8.3], [4.5, top + 9.5], [4.1, top + 10.4]], seg: 32 },
      { profile: [[4.1, top + 10.4], [3.94, top + 10.95], [3.55, top + 11.9], [3.08, top + 13.4], [2.7, top + 14.8], [2.4, top + 15.6]], seg: 28 },
      { profile: [[2.4, top + 15.6], [2.3, top + 16.1], [2.08, top + 17.2], [1.74, top + 18.8], [1.48, top + 20.0], [1.25, top + 20.8]], seg: 24 },
      { profile: [[1.25, top + 20.75], [1.1, top + 22.3], [0.92, top + 24.6], [0.72, top + 27.6], [0.54, top + 30.6], [0.36, top + 33.4], [0.19, top + 35.4], [0.06, top + 36.3]], seg: 24, glass: true },
    ];
    for (const tier of tierProfiles) {
      const geo = lathe(tier.profile, tier.seg);
      geo.rotateY(Math.PI / 16);
      geo.translate(cx, 0, cz);
      const mesh = new THREE.Mesh(ownGeo(geo), tier.glass ? spireGlass : steel);
      mesh.castShadow = false;
      group.add(mesh);
    }
    // Collar rings, sunburst arches and ribbed fins: merged into one steel mesh.
    const collarParts: THREE.BufferGeometry[] = [];
    collarParts.push(ring(6.62, 0.13, cx, top + 5.2, cz, Math.PI / 2, 0, 0, Math.PI * 2, 8, 40));
    collarParts.push(ring(4.12, 0.11, cx, top + 10.4, cz, Math.PI / 2, 0, 0, Math.PI * 2, 8, 36));
    collarParts.push(ring(2.42, 0.1, cx, top + 15.6, cz, Math.PI / 2, 0, 0, Math.PI * 2, 8, 32));
    collarParts.push(ring(1.27, 0.09, cx, top + 20.8, cz, Math.PI / 2, 0, 0, Math.PI * 2, 8, 28));
    collarParts.push(ring(0.56, 0.07, cx, top + 30.6, cz, Math.PI / 2, 0, 0, Math.PI * 2, 6, 24));
    for (let tier = 0; tier < 3; tier++) {
      const radius = [8.12, 5.02, 3.12][tier];
      const wy = [top + 3.4, top + 8.6, top + 13.8][tier];
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        for (let j = 0; j < 3; j++) {
          const archR = [0.92, 1.22, 1.52][j];
          const tube = [0.075, 0.065, 0.055][j];
          collarParts.push(placed(new THREE.TorusGeometry(archR, tube, 6, 18, Math.PI), cx + ca * radius, wy - 1.35, cz + sa * radius, 0, Math.PI / 2 - a, 0));
        }
      }
    }
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      collarParts.push(strut(cx + ca * 10.85, top + 0.5, cz + sa * 10.85, cx + ca * 6.68, top + 5.15, cz + sa * 6.68, 0.1, 8));
      collarParts.push(strut(cx + ca * 6.55, top + 5.25, cz + sa * 6.55, cx + ca * 4.15, top + 10.35, cz + sa * 4.15, 0.085, 8));
    }
    group.add(new THREE.Mesh(ownGeo(mergeParts(collarParts, 'chrysler crown ribs')), steel));

    // Glowing triangular crown windows, merged into one mesh.
    const lightParts: THREE.BufferGeometry[] = [];
    for (let tier = 0; tier < 3; tier++) {
      const radius = [8.1, 5.0, 3.1][tier];
      const y = [top + 3.4, top + 8.6, top + 13.8][tier];
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
        lightParts.push(placed(new THREE.ConeGeometry(0.62, 2.8, 3), cx + Math.cos(a) * radius, y, cz + Math.sin(a) * radius, 0, -a, 0));
      }
    }
    group.add(new THREE.Mesh(ownGeo(mergeParts(lightParts, 'chrysler crown windows')), strongWarm));

    const beacon = new THREE.Mesh(ownGeo(new THREE.SphereGeometry(0.55, 16, 12)), beaconRed);
    beacon.position.set(cx, top + 36.6, cz);
    group.add(beacon);
    const needleGeo = lathe([[0.1, top + 36.1], [0.06, top + 37.6], [0.012, top + 38.3]], 10);
    needleGeo.translate(cx, 0, cz);
    group.add(new THREE.Mesh(ownGeo(needleGeo), spireGlass));
  }

  /* ------------------------- Extra spires and skyline details ------------------------- */
  const bofa = findName('Bank of America Tower');
  if (bofa) {
    const bx = bofa.cx;
    const bz = bofa.cz;
    const bh = bofa.height;
    const spireGeo = lathe([
      [5.2, bh], [4.6, bh + 6], [3.9, bh + 16], [3.1, bh + 30], [2.3, bh + 46],
      [1.55, bh + 62], [0.9, bh + 78], [0.39, bh + 90], [0.1, bh + 95.6],
    ], 4);
    spireGeo.rotateY(Math.PI / 4);
    spireGeo.translate(bx, 0, bz);
    group.add(new THREE.Mesh(ownGeo(spireGeo), spireGlass));
    const ribParts: THREE.BufferGeometry[] = [];
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2 + Math.PI / 4;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      ribParts.push(strut(bx + ca * 5.15, bh + 0.2, bz + sa * 5.15, bx + ca * 0.5, bh + 92, bz + sa * 0.5, 0.16, 8));
      ribParts.push(placed(rounded(0.42, 2.4, 0.42, 0.1, 2), bx + ca * 1.92, bh + 54, bz + sa * 1.92));
    }
    ribParts.push(ring(5.3, 0.2, bx, bh + 0.4, bz, Math.PI / 2, 0, 0, Math.PI * 2, 8, 28));
    ribParts.push(ring(2.6, 0.14, bx, bh + 42, bz, Math.PI / 2, 0, 0, Math.PI * 2, 8, 24));
    group.add(new THREE.Mesh(ownGeo(mergeParts(ribParts, 'bofa spire ribs')), steel));
    const beacon = new THREE.Mesh(ownGeo(new THREE.SphereGeometry(0.62, 14, 10)), beaconRed);
    beacon.position.set(bx, bh + 96.5, bz);
    group.add(beacon);
  }
  const conde = findName('Conde-Nast');
  if (conde) {
    const mx = conde.cx;
    const mz = conde.cz;
    const mh = conde.height;
    const mastGeo = lathe([[1.6, mh], [1.45, mh + 3.5], [1.1, mh + 11], [0.86, mh + 22], [0.62, mh + 36], [0.4, mh + 49], [0.2, mh + 58], [0.05, mh + 62]], 20);
    mastGeo.translate(mx, 0, mz);
    group.add(new THREE.Mesh(ownGeo(mastGeo), spireGlass));
    const mastParts: THREE.BufferGeometry[] = [];
    mastParts.push(ring(1.32, 0.09, mx, mh + 8, mz, Math.PI / 2, 0, 0, Math.PI * 2, 8, 24));
    mastParts.push(ring(0.86, 0.07, mx, mh + 22, mz, Math.PI / 2, 0, 0, Math.PI * 2, 8, 20));
    mastParts.push(ring(0.5, 0.06, mx, mh + 42, mz, Math.PI / 2, 0, 0, Math.PI * 2, 6, 18));
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      mastParts.push(strut(mx + Math.cos(a) * 1.5, mh + 2, mz + Math.sin(a) * 1.5, mx + Math.cos(a) * 0.3, mh + 54, mz + Math.sin(a) * 0.3, 0.07, 6));
    }
    group.add(new THREE.Mesh(ownGeo(mergeParts(mastParts, 'conde mast ribs')), steel));
    const beacon = new THREE.Mesh(ownGeo(new THREE.SphereGeometry(0.38, 12, 8)), beaconRed);
    beacon.position.set(mx, mh + 62.4, mz);
    group.add(beacon);
  }
  const rca = findName('RCA Building');
  if (rca) {
    const rx = rca.cx;
    const rz = rca.cz;
    const rh = rca.height;
    const crownParts: THREE.BufferGeometry[] = [];
    crownParts.push(ledge(24, 16, 1.1, 0.34, rx, rh + 0.4, rz));
    crownParts.push(placed(rounded(21.4, 7.6, 13.4, 0.55, 3), rx, rh + 4.2, rz));
    for (let i = -3; i <= 3; i++) {
      crownParts.push(placed(rounded(0.5, 6.0, 0.36, 0.1, 2), rx + i * 2.9, rh + 4.3, rz + 6.7));
      crownParts.push(placed(rounded(0.5, 6.0, 0.36, 0.1, 2), rx + i * 2.9, rh + 4.3, rz - 6.7));
    }
    crownParts.push(ledge(13.2, 9.4, 0.6, 0.22, rx, rh + 8.3, rz));
    group.add(new THREE.Mesh(ownGeo(mergeParts(crownParts, 'rca crown')), warmDeco));
    const mastGeo = lathe([[1.15, rh + 7.9], [1.0, rh + 11], [0.72, rh + 17], [0.48, rh + 24], [0.26, rh + 29.5], [0.08, rh + 32]], 16);
    mastGeo.translate(rx, 0, rz);
    group.add(new THREE.Mesh(ownGeo(mastGeo), steel));
    const mastParts: THREE.BufferGeometry[] = [];
    mastParts.push(ring(0.84, 0.07, rx, rh + 15, rz, Math.PI / 2, 0, 0, Math.PI * 2, 6, 20));
    mastParts.push(ring(0.5, 0.06, rx, rh + 23.5, rz, Math.PI / 2, 0, 0, Math.PI * 2, 6, 16));
    mastParts.push(placed(rounded(1.8, 0.09, 0.09, 0.03, 1), rx, rh + 27.5, rz));
    group.add(new THREE.Mesh(ownGeo(mergeParts(mastParts, 'rca mast trim')), steel));
    const beacon = new THREE.Mesh(ownGeo(new THREE.SphereGeometry(0.4, 12, 8)), beaconRed);
    beacon.position.set(rx, rh + 32.3, rz);
    group.add(beacon);
  }

  // Red beacons on the tallest unnamed towers, so the skyline has depth at night.
  const tallUnnamed = buildings
    .filter((b) => !b.name && b.height > 175)
    .sort((a, b) => b.height - a.height)
    .slice(0, 16);
  {
    const beaconParts: THREE.BufferGeometry[] = [];
    const mastParts: THREE.BufferGeometry[] = [];
    const cageParts: THREE.BufferGeometry[] = [];
    for (const b of tallUnnamed) {
      const bx = b.cx;
      const bz = b.cz;
      const by = b.height;
      beaconParts.push(placed(new THREE.SphereGeometry(1.15, 16, 12), bx, by + 3.6, bz));
      cageParts.push(ring(1.55, 0.085, bx, by + 3.6, bz, Math.PI / 2, 0, 0, Math.PI * 2, 6, 22));
      cageParts.push(ring(1.55, 0.075, bx, by + 3.6, bz, 0, 1.05, 0, Math.PI * 2, 6, 22));
      const mastGeo = lathe([[0.55, by - 0.2], [0.44, by + 1.4], [0.3, by + 5.5], [0.2, by + 10.5], [0.11, by + 13.6], [0.05, by + 15.2]], 12);
      mastGeo.translate(bx, 0, bz);
      mastParts.push(mastGeo);
      mastParts.push(placed(rounded(1.7, 0.08, 0.08, 0.03, 1), bx, by + 11.6, bz));
      mastParts.push(placed(rounded(1.1, 0.07, 0.07, 0.03, 1), bx, by + 13.1, bz, 0, Math.PI / 2, 0));
      mastParts.push(placed(rounded(0.8, 0.06, 0.06, 0.025, 1), bx, by + 9.0, bz, 0, 0.8, 0));
    }
    if (beaconParts.length > 0) {
      group.add(new THREE.Mesh(ownGeo(mergeParts(beaconParts, 'skyline beacons')), beaconRed));
      group.add(new THREE.Mesh(ownGeo(mergeParts(mastParts, 'skyline masts')), steel));
      group.add(new THREE.Mesh(ownGeo(mergeParts(cageParts, 'skyline beacon cages')), steel));
    }
  }

  // One Vanderbilt: an eight-sided glass crown with ribs and a lit tip.
  const oneVanderbilt = buildings.find((b) => Math.hypot(b.cx - 628, b.cz - 448) < 80 && b.height > 380);
  if (oneVanderbilt) {
    const vx = oneVanderbilt.cx;
    const vz = oneVanderbilt.cz;
    const vh = oneVanderbilt.height;
    const crownGeo = lathe([[9.0, vh], [8.3, vh + 4.5], [7.1, vh + 10.5], [5.7, vh + 17], [4.1, vh + 24], [2.6, vh + 31], [1.3, vh + 37], [0.35, vh + 41], [0.05, vh + 42.2]], 8);
    crownGeo.rotateY(Math.PI / 8);
    crownGeo.translate(vx, 0, vz);
    group.add(new THREE.Mesh(ownGeo(crownGeo), spireGlass));
    const vParts: THREE.BufferGeometry[] = [];
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      vParts.push(strut(vx + ca * 8.95, vh + 0.3, vz + sa * 8.95, vx + ca * 1.3, vh + 37, vz + sa * 1.3, 0.14, 8));
      vParts.push(strut(vx + ca * 9.0, vh + 0.2, vz + sa * 9.0, vx + ca * 8.1, vh + 6.2, vz + sa * 8.1, 0.2, 8));
    }
    vParts.push(ring(8.9, 0.24, vx, vh + 0.4, vz, Math.PI / 2, 0, 0, Math.PI * 2, 8, 28));
    vParts.push(ring(5.75, 0.15, vx, vh + 17, vz, Math.PI / 2, 0, 0, Math.PI * 2, 8, 24));
    group.add(new THREE.Mesh(ownGeo(mergeParts(vParts, 'one vanderbilt ribs')), steel));
    const tip = new THREE.Mesh(ownGeo(new THREE.SphereGeometry(0.6, 14, 10)), beaconRed);
    tip.position.set(vx, vh + 42.8, vz);
    group.add(tip);
  }

  return {
    group,
    billboardCount,
    update(elapsed: number, nightGlow: number): void {
      for (const mat of screenMaterials) {
        mat.uniforms.uTime.value = elapsed + 12.0;
      }
      const g = Math.min(1, Math.max(0, nightGlow));
      for (const item of glowMaterials) {
        item.material.emissiveIntensity = item.day + (item.night - item.day) * g;
      }
    },
    dispose(): void {
      for (const geo of ownedGeometries) geo.dispose();
      for (const mat of ownedMaterials) mat.dispose();
      for (const mat of screenMaterials) mat.dispose();
      for (const tex of ownedTextures) tex.dispose();
    },
  };
}
