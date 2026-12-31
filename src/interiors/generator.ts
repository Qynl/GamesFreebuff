import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { PBRSet, TextureLibrary } from '../render/textures';
import type { GroundFinish, GroundPlan, InteriorRoomPlan, InteriorSpec, StoreyPlan } from './spec';
import { GROUND_FINISH } from './spec';
import { stairShaftFor, storeyCeilY, storeyConfig, storeyFloorY } from './layout';

export interface InteriorCollider {
  /** Local-space centre and half extents of a piece of furniture that blocks walking. */
  x: number;
  z: number;
  hw: number;
  hd: number;
}

/**
 * Procedural interiors.
 *
 * Generic buildings share a furniture/layout kit but vary by archetype, seed,
 * palette and footprint. Three civic landmarks are built out by hand below.
 * Enclosed rooms hide the city; the Empire observatory stays in the world.
 */

export interface InteriorRoomZone {
  /** Local rectangle of an enclosed room on a storey (front-left corner rooms). */
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  /** Doorway centre in the partition wall. */
  doorX: number;
  doorZ: number;
}

export interface InteriorLevel {
  /** Local floor elevation above the room origin. */
  y: number;
  /** Clear ceiling height above this floor. */
  ceiling: number;
  /** Short human label, e.g. "Floor 2 · Apartment 2A". */
  label: string;
  /** Furniture blockers (ignored by auto-walk). */
  colliders: InteriorCollider[];
  /** Walls and railings: never ignored while walking. */
  blockers: InteriorCollider[];
  /** Enclosed room zones on this floor, used to route out through a doorway. */
  rooms: InteriorRoomZone[];
}

export interface InteriorStair {
  xTop: number;
  xBottom: number;
  zBack: number;
  zFront: number;
  /** Local floor elevations of the lower and upper storeys. */
  yLow: number;
  yHigh: number;
}

/** A real street-wall window opening, in room-local coordinates. */
export interface InteriorFrontWindow {
  /** Storey index, 0 = ground floor. */
  storey: number;
  /** Local X of the opening centre on the street wall. */
  x: number;
  /** Half-width of the clear opening. */
  halfWidth: number;
  /** Absolute local Y of the opening's sill and head. */
  bottom: number;
  top: number;
}

export interface InteriorRuntime {
  group: THREE.Group;
  spec: InteriorSpec;
  enclosed: boolean;
  homePosition: THREE.Vector3;
  homeYaw: number;
  homePitch: number;
  fov: number;
  /** Local X of the street doorway on the front wall. */
  entranceX: number;
  /** Local Z of the inner face of the street wall. */
  frontZ: number;
  /** Half-width of the walkable gap through the doorway. */
  doorHalfWidth: number;
  /** Local-space walk limits (inside faces of the room). */
  bounds: { minX: number; maxX: number; minZ: number; maxZ: number };
  /** Thickness of the street wall in metres (front wall spans frontZ .. frontZ + wallThickness). */
  wallThickness: number;
  /** Furniture the walker cannot pass through (ground storey shortcut). */
  colliders: InteriorCollider[];
  /** Every walkable storey, ground floor first. */
  floors: InteriorLevel[];
  /** Stair flights between consecutive storeys (empty for one-storey rooms). */
  stairs: InteriorStair[];
  /** Real glazed openings in the street wall; the city facade is cut to match. */
  frontWindows?: InteriorFrontWindow[];
  /** Lights per storey; only the storey the walker stands on burns. */
  levelLights?: THREE.Light[][];
  update(elapsed: number, dt: number): void;
  dispose(): void;
}

const PI = Math.PI;

/* -------------------------------------------------------------------------- */
/* Small deterministic utilities                                              */
/* -------------------------------------------------------------------------- */

function mulberry32(seed: number): () => number {
  let a = (Math.floor(seed * 1_000_000) ^ 0x9e3779b9) >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, v));
}

/** Pick one entry from a list with a 0..1 roll. */
function pick<T>(list: readonly T[], v: number): T {
  return list[Math.min(list.length - 1, Math.max(0, Math.floor(v * list.length)))];
}

const ART_COLORS = ['#ff6a58', '#ffbf5a', '#56c7d8', '#d96f93', '#7ecb8f', '#b58cff'];
const FABRICS = ['#7a3d34', '#36556b', '#4c6244', '#7b5b33', '#5a4a6b', '#8a5a3a'];

/* -------------------------------------------------------------------------- */
/* Cached canvas art                                                          */
/* -------------------------------------------------------------------------- */

/** Bounded cache: every house has its own art, so old canvases are evicted and freed. */
const ART_CACHE_LIMIT = 160;
const artCache = new Map<string, THREE.CanvasTexture>();

function canvasTexture(key: string, w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void): THREE.CanvasTexture {
  const hit = artCache.get(key);
  if (hit) return hit;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D canvas unavailable in interior generator.');
  draw(ctx);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  artCache.set(key, tex);
  if (artCache.size > ART_CACHE_LIMIT) {
    const oldest = artCache.keys().next().value;
    if (oldest !== undefined) {
      artCache.get(oldest)?.dispose();
      artCache.delete(oldest);
    }
  }
  return tex;
}

function archWindowTexture(theme: 'grand' | 'library' | 'night'): THREE.CanvasTexture {
  return canvasTexture(`arch-${theme}`, 512, 768, (ctx) => {
    const rng = mulberry32(theme === 'grand' ? 91 : theme === 'library' ? 41 : 73);
    const frame = theme === 'grand' ? '#665542' : theme === 'library' ? '#4d3524' : '#4c4540';
    ctx.fillStyle = frame;
    ctx.fillRect(0, 0, 512, 768);
    // Stone border highlight.
    ctx.strokeStyle = 'rgba(255,235,200,0.22)';
    ctx.lineWidth = 10;
    ctx.strokeRect(16, 16, 480, 736);

    const drawArchPath = (inset: number) => {
      const r = 200 - inset;
      ctx.beginPath();
      ctx.moveTo(256 - r, 690);
      ctx.lineTo(256 - r, 260);
      ctx.arc(256, 260, r, PI, 0, false);
      ctx.lineTo(256 + r, 690);
      ctx.closePath();
    };

    ctx.save();
    drawArchPath(38);
    ctx.clip();
    const grad = ctx.createLinearGradient(0, 40, 0, 700);
    if (theme === 'grand') {
      grad.addColorStop(0, '#3c5f9b');
      grad.addColorStop(0.42, '#e6906d');
      grad.addColorStop(0.7, '#ffd196');
      grad.addColorStop(1, '#8b5d55');
    } else if (theme === 'library') {
      grad.addColorStop(0, '#3d6a58');
      grad.addColorStop(0.45, '#d9a76c');
      grad.addColorStop(0.76, '#ffe2a8');
      grad.addColorStop(1, '#6f7a4c');
    } else {
      grad.addColorStop(0, '#0c1a3e');
      grad.addColorStop(0.55, '#2e467e');
      grad.addColorStop(1, '#d67c63');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 768);
    // Sun / glow.
    const gx = theme === 'library' ? 210 : 300;
    const gy = theme === 'library' ? 440 : 540;
    const sun = ctx.createRadialGradient(gx, gy, 6, gx, gy, 220);
    sun.addColorStop(0, 'rgba(255,244,212,0.98)');
    sun.addColorStop(0.22, 'rgba(255,201,128,0.7)');
    sun.addColorStop(1, 'rgba(255,180,110,0)');
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, 512, 768);
    // City silhouette outside.
    ctx.fillStyle = theme === 'library' ? 'rgba(34,58,44,0.86)' : 'rgba(28,35,64,0.9)';
    let x = -10;
    while (x < 520) {
      const w = 22 + rng() * 42;
      const h = theme === 'library' ? 36 + rng() * 74 : 56 + rng() * 160;
      const base = 700;
      ctx.fillRect(x, base - h, w, h);
      if (theme !== 'library' && rng() > 0.5) ctx.fillRect(x + w * 0.5, base - h - 24, 3, 24);
      for (let k = 0; k < 14; k++) {
        if (rng() > 0.5) {
          ctx.fillStyle = rng() > 0.4 ? 'rgba(255,205,120,0.85)' : 'rgba(160,220,255,0.8)';
          ctx.fillRect(x + 3 + rng() * (w - 7), base - h + 6 + rng() * (h - 14), 3, 4);
        }
      }
      ctx.fillStyle = theme === 'library' ? 'rgba(34,58,44,0.86)' : 'rgba(28,35,64,0.9)';
      x += w + 2;
    }
    if (theme === 'library') {
      // Trees in Bryant Park.
      for (let i = 0; i < 24; i++) {
        ctx.fillStyle = `rgba(${24 + rng() * 24},${62 + rng() * 38},${36 + rng() * 20},0.92)`;
        ctx.beginPath();
        ctx.arc(rng() * 512, 560 + rng() * 150, 26 + rng() * 38, 0, PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    // Frame strokes and mullions.
    drawArchPath(34);
    ctx.strokeStyle = 'rgba(20,16,14,0.72)';
    ctx.lineWidth = 12;
    ctx.stroke();
    drawArchPath(46);
    ctx.strokeStyle = 'rgba(255,226,184,0.35)';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.strokeStyle = 'rgba(30,26,24,0.78)';
    ctx.lineWidth = 7;
    for (const dx of [-66, 66]) {
      ctx.beginPath();
      ctx.moveTo(256 + dx, 260);
      ctx.lineTo(256 + dx, 690);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(256, 260, 134, PI, 0);
    ctx.stroke();
    for (const y of [360, 470, 580]) {
      ctx.beginPath();
      ctx.moveTo(54, y);
      ctx.lineTo(458, y);
      ctx.stroke();
    }
    // Keystone.
    ctx.fillStyle = frame;
    ctx.beginPath();
    ctx.moveTo(236, 32);
    ctx.lineTo(276, 32);
    ctx.lineTo(266, 72);
    ctx.lineTo(246, 72);
    ctx.closePath();
    ctx.fill();
  });
}

function celestialTexture(): THREE.CanvasTexture {
  return canvasTexture('grand-celestial', 1024, 512, (ctx) => {
    const rng = mulberry32(1930);
    const g = ctx.createLinearGradient(0, 0, 1024, 512);
    g.addColorStop(0, '#173f45');
    g.addColorStop(0.5, '#245b60');
    g.addColorStop(1, '#12383f');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1024, 512);
    const glow = ctx.createRadialGradient(512, 260, 10, 512, 260, 480);
    glow.addColorStop(0, 'rgba(120,190,170,0.3)');
    glow.addColorStop(1, 'rgba(0,0,0,0.25)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 1024, 512);
    // Faint gold grid lines (the ceiling was restored with constellation lines).
    ctx.strokeStyle = 'rgba(228,196,116,0.25)';
    ctx.lineWidth = 2;
    for (let i = 0; i <= 10; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 102.4, 0);
      ctx.lineTo(i * 102.4, 512);
      ctx.stroke();
    }
    for (let j = 0; j <= 5; j++) {
      ctx.beginPath();
      ctx.moveTo(0, j * 102.4);
      ctx.lineTo(1024, j * 102.4);
      ctx.stroke();
    }
    // Constellations.
    for (let c = 0; c < 28; c++) {
      const cx = 40 + rng() * 940;
      const cy = 30 + rng() * 450;
      const n = 4 + Math.floor(rng() * 5);
      const pts: Array<[number, number]> = [];
      for (let i = 0; i < n; i++) pts.push([cx + (rng() - 0.5) * 95, cy + (rng() - 0.5) * 70]);
      ctx.strokeStyle = 'rgba(236,200,112,0.58)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.stroke();
      for (const [px, py] of pts) {
        ctx.fillStyle = '#ffe7a6';
        ctx.beginPath();
        ctx.arc(px, py, 3 + rng() * 3, 0, PI * 2);
        ctx.fill();
        const halo = ctx.createRadialGradient(px, py, 1, px, py, 15);
        halo.addColorStop(0, 'rgba(255,220,140,0.55)');
        halo.addColorStop(1, 'rgba(255,220,140,0)');
        ctx.fillStyle = halo;
        ctx.fillRect(px - 15, py - 15, 30, 30);
      }
    }
    // Gold stars.
    for (let i = 0; i < 260; i++) {
      const x = rng() * 1024;
      const y = rng() * 512;
      const r = 1 + rng() * 2.8;
      ctx.fillStyle = rng() > 0.2 ? 'rgba(255,222,150,0.92)' : 'rgba(190,240,255,0.9)';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, PI * 2);
      ctx.fill();
    }
    // Zodiac medallions (simplified as luminous discs with arcs).
    for (let i = 0; i < 10; i++) {
      const cx = 80 + (i % 5) * 215 + (i > 4 ? 90 : 0);
      const cy = 130 + (i > 4 ? 250 : 0);
      ctx.strokeStyle = 'rgba(246,212,130,0.55)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy, 38, 0, PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, 22, 0.3 + i, 2.2 + i);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - 26, cy + 12);
      ctx.lineTo(cx + 26, cy - 12);
      ctx.stroke();
    }
  });
}

function libraryMuralTexture(): THREE.CanvasTexture {
  return canvasTexture('nypl-mural', 1024, 512, (ctx) => {
    const rng = mulberry32(1911);
    const g = ctx.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0, '#c5d8e2');
    g.addColorStop(0.55, '#e8d7b5');
    g.addColorStop(1, '#d2ac7c');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1024, 512);
    // Clouds.
    for (let i = 0; i < 28; i++) {
      const cx = rng() * 1024;
      const cy = 50 + rng() * 300;
      const r = 35 + rng() * 80;
      const cg = ctx.createRadialGradient(cx, cy, 4, cx, cy, r);
      cg.addColorStop(0, 'rgba(255,244,224,0.55)');
      cg.addColorStop(1, 'rgba(255,244,224,0)');
      ctx.fillStyle = cg;
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    }
    // Painted sky panels with gilded borders.
    for (let i = 0; i < 6; i++) {
      const x = i * 171;
      ctx.strokeStyle = 'rgba(163,120,58,0.7)';
      ctx.lineWidth = 9;
      ctx.strokeRect(x + 6, 10, 159, 492);
      ctx.strokeStyle = 'rgba(255,234,184,0.45)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 15, 19, 141, 474);
    }
    // Soft blue wafts.
    for (let i = 0; i < 8; i++) {
      ctx.strokeStyle = `rgba(126,167,190,${0.18 + rng() * 0.2})`;
      ctx.lineWidth = 14 + rng() * 20;
      ctx.beginPath();
      const y = 110 + rng() * 300;
      ctx.moveTo(rng() * 300, y);
      ctx.bezierCurveTo(350, y - 50, 520, y + 60, 1024, y - 30 + rng() * 60);
      ctx.stroke();
    }
  });
}

function bookshelfTexture(): THREE.CanvasTexture {
  return canvasTexture('nypl-books', 512, 512, (ctx) => {
    const rng = mulberry32(1901);
    const palette = ['#6d2b25', '#28455f', '#355c44', '#76582f', '#4c3159', '#8e3d2c', '#1f5a62', '#8b723d', '#a04c3f', '#3f3a63', '#c2a35e', '#2d4a3b'];
    ctx.fillStyle = '#3c2616';
    ctx.fillRect(0, 0, 512, 512);
    const rows = 5;
    const rowH = 512 / rows;
    for (let r = 0; r < rows; r++) {
      const baseY = r * rowH + rowH - 12;
      let x = 8;
      while (x < 502) {
        const w = 9 + rng() * 13;
        const h = 56 + rng() * 30;
        const color = palette[Math.floor(rng() * palette.length)];
        ctx.fillStyle = color;
        ctx.fillRect(x, baseY - h, w, h);
        ctx.fillStyle = 'rgba(255,236,192,0.3)';
        ctx.fillRect(x + 1.5, baseY - h + 8, 1.5, h - 20);
        if (rng() > 0.55) {
          ctx.fillStyle = 'rgba(232,201,126,0.65)';
          ctx.fillRect(x + 1, baseY - h + 16, w - 2, 3);
          ctx.fillRect(x + 1, baseY - h + 27, w - 2, 2);
        }
        x += w + 1.2 + (rng() > 0.86 ? 7 : 0);
      }
      ctx.fillStyle = '#5d3c22';
      ctx.fillRect(0, r * rowH + rowH - 14, 512, 14);
      ctx.fillStyle = 'rgba(0,0,0,0.25)';
      ctx.fillRect(0, r * rowH + rowH - 3, 512, 4);
    }
  });
}

function clockFaceTexture(): THREE.CanvasTexture {
  return canvasTexture('grand-clock', 512, 512, (ctx) => {
    ctx.fillStyle = '#b98d43';
    ctx.beginPath();
    ctx.arc(256, 256, 250, 0, PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f1e5c6';
    ctx.beginPath();
    ctx.arc(256, 256, 220, 0, PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#2b2118';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(256, 256, 196, 0, PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#2b2118';
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * PI * 2;
      const long = i % 5 === 0;
      ctx.save();
      ctx.translate(256 + Math.cos(a) * (long ? 164 : 176), 256 + Math.sin(a) * (long ? 164 : 176));
      ctx.rotate(a + PI / 2);
      ctx.fillRect(-(long ? 6 : 2.5), -(long ? 32 : 14), long ? 12 : 5, long ? 32 : 14);
      ctx.restore();
    }
    ctx.font = '700 64px "Bodoni Moda", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('XII', 256, 88);
    ctx.fillText('III', 428, 258);
    ctx.fillText('VI', 256, 430);
    ctx.fillText('IX', 86, 258);
    // 10:10.
    ctx.strokeStyle = '#1f1710';
    ctx.lineCap = 'round';
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.moveTo(256, 256);
    ctx.lineTo(256 - 88, 256 - 96);
    ctx.stroke();
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.moveTo(256, 256);
    ctx.lineTo(256 + 128, 256 - 76);
    ctx.stroke();
    ctx.fillStyle = '#b98d43';
    ctx.beginPath();
    ctx.arc(256, 256, 20, 0, PI * 2);
    ctx.fill();
  });
}

function signTexture(text: string, sub = '', ink = '#ffcf85', bg = 'rgba(8,12,18,0.72)', serif = true): THREE.CanvasTexture {
  return canvasTexture(`sign-${text}-${sub}-${ink}-${bg}-${serif}`, 1024, 192, (ctx) => {
    ctx.clearRect(0, 0, 1024, 192);
    if (bg !== 'transparent') {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 1024, 192);
      ctx.strokeStyle = 'rgba(255,205,130,0.55)';
      ctx.lineWidth = 4;
      ctx.strokeRect(10, 10, 1004, 172);
    }
    ctx.fillStyle = ink;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = serif ? '700 68px "Bodoni Moda", Georgia, serif' : '800 56px "Manrope", Arial, sans-serif';
    ctx.fillText(text.toUpperCase(), 512, sub ? 82 : 96, 950);
    if (sub) {
      ctx.font = '600 22px "Manrope", Arial, sans-serif';
      ctx.fillStyle = 'rgba(255,236,206,0.8)';
      ctx.fillText(sub.toUpperCase(), 512, 146, 950);
    }
  });
}

function compassTexture(): THREE.CanvasTexture {
  return canvasTexture('observatory-floor', 512, 512, (ctx) => {
    ctx.clearRect(0, 0, 512, 512);
    ctx.strokeStyle = 'rgba(226,186,104,0.75)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(256, 256, 198, 0, PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(256, 256, 158, 0, PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(232,196,120,0.92)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 138px "Bodoni Moda", Georgia, serif';
    ctx.fillText('86', 256, 248);
    ctx.font = '700 26px "Manrope", Arial, sans-serif';
    ctx.fillText('EMPIRE STATE', 256, 336);
    ctx.font = '600 19px "Manrope", Arial, sans-serif';
    ctx.fillStyle = 'rgba(240,216,166,0.8)';
    ctx.fillText('OBSERVATORY · 320 M', 256, 372);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * PI * 2;
      ctx.save();
      ctx.translate(256 + Math.cos(a) * 202, 256 + Math.sin(a) * 202);
      ctx.rotate(a + PI / 2);
      ctx.fillStyle = 'rgba(232,196,120,0.8)';
      ctx.beginPath();
      ctx.moveTo(0, -18);
      ctx.lineTo(9, 10);
      ctx.lineTo(-9, 10);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  });
}

/* -------------------------------------------------------------------------- */
/* Construction kit                                                            */
/* -------------------------------------------------------------------------- */

interface PbrOptions {
  metalness?: number;
  roughness?: number;
  emissive?: THREE.ColorRepresentation;
  emissiveIntensity?: number;
  normalScale?: number;
}

class Kit {
  readonly group = new THREE.Group();
  private geometries: THREE.BufferGeometry[] = [];
  private materials: THREE.Material[] = [];
  private textures: THREE.Texture[] = [];
  private pbrCache = new Map<string, THREE.MeshStandardMaterial>();
  private plainCache = new Map<string, THREE.MeshStandardMaterial>();
  private glassMat: THREE.MeshPhysicalMaterial | null = null;

  add<T extends THREE.Object3D>(obj: T): T {
    this.group.add(obj);
    return obj;
  }

  pbr(
    key: string,
    set: PBRSet,
    repeatX: number,
    repeatY: number,
    color: THREE.ColorRepresentation = 0xffffff,
    opts: PbrOptions = {},
  ): THREE.MeshStandardMaterial {
    const cacheKey = `${key}|${repeatX.toFixed(2)}|${repeatY.toFixed(2)}|${String(color)}|${JSON.stringify(opts)}`;
    const hit = this.pbrCache.get(cacheKey);
    if (hit) return hit;
    const map = set.map.clone();
    const normalMap = set.normalMap.clone();
    const roughnessMap = set.roughnessMap.clone();
    for (const tex of [map, normalMap, roughnessMap]) {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeatX, repeatY);
      tex.anisotropy = 8;
      tex.needsUpdate = true;
    }
    this.textures.push(map, normalMap, roughnessMap);
    const ns = opts.normalScale ?? 0.65;
    const mat = new THREE.MeshStandardMaterial({
      name: `Interior_${key}`,
      map,
      normalMap,
      roughnessMap,
      roughness: opts.roughness ?? 1.0,
      metalness: opts.metalness ?? 0.03,
      color,
      normalScale: new THREE.Vector2(ns, ns),
      envMapIntensity: 0.75,
    });
    if (opts.emissive !== undefined) {
      mat.emissive = new THREE.Color(opts.emissive);
      mat.emissiveIntensity = opts.emissiveIntensity ?? 1.0;
    }
    this.materials.push(mat);
    this.pbrCache.set(cacheKey, mat);
    return mat;
  }

  plain(color: THREE.ColorRepresentation, opts: PbrOptions = {}): THREE.MeshStandardMaterial {
    const key = `plain|${String(color)}|${JSON.stringify(opts)}`;
    const hit = this.plainCache.get(key);
    if (hit) return hit;
    const mat = new THREE.MeshStandardMaterial({
      color,
      roughness: opts.roughness ?? 0.72,
      metalness: opts.metalness ?? 0.04,
      envMapIntensity: 0.7,
    });
    if (opts.emissive !== undefined) {
      mat.emissive = new THREE.Color(opts.emissive);
      mat.emissiveIntensity = opts.emissiveIntensity ?? 1.0;
    }
    this.materials.push(mat);
    this.plainCache.set(key, mat);
    return mat;
  }

  glowing(color: THREE.ColorRepresentation, intensity: number, base = '#151515'): THREE.MeshStandardMaterial {
    return this.plain(base, {
      roughness: 0.45,
      metalness: 0.1,
      emissive: color,
      emissiveIntensity: intensity,
    });
  }

  /** Clear window glass shared by every pane in this interior. */
  glass(): THREE.MeshPhysicalMaterial {
    if (this.glassMat) return this.glassMat;
    const mat = new THREE.MeshPhysicalMaterial({
      name: 'InteriorWindowGlass',
      color: '#c4dcec',
      roughness: 0.04,
      metalness: 0.08,
      transparent: true,
      opacity: 0.18,
      envMapIntensity: 1.7,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.glassMat = mat;
    this.materials.push(mat);
    return mat;
  }

  glowOrAccent(palette: InteriorSpec['palette']): THREE.Material {
    return this.plain(palette.accent, {
      roughness: 0.55,
      metalness: 0.25,
      emissive: palette.accent,
      emissiveIntensity: 0.12,
    });
  }

  basic(
    map: THREE.Texture,
    brightness = 1.0,
    opts: { transparent?: boolean; alphaTest?: number; side?: THREE.Side; additive?: boolean } = {},
  ): THREE.MeshBasicMaterial {
    const mat = new THREE.MeshBasicMaterial({
      map,
      color: new THREE.Color(brightness, brightness, brightness),
      transparent: opts.transparent ?? false,
      alphaTest: opts.alphaTest ?? 0,
      side: opts.side ?? THREE.FrontSide,
      depthWrite: !(opts.transparent ?? false),
      blending: opts.additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      toneMapped: false,
      fog: false,
    });
    this.materials.push(mat);
    return mat;
  }

  /** Lit material with a repeating canvas map (floor patterns: planks, checker tiles, pavers). */
  textured(
    map: THREE.Texture,
    repeatX: number,
    repeatY: number,
    opts: PbrOptions = {},
  ): THREE.MeshStandardMaterial {
    const key = `tex|${map.uuid}|${repeatX.toFixed(2)}|${repeatY.toFixed(2)}|${JSON.stringify(opts)}`;
    const hit = this.pbrCache.get(key);
    if (hit) return hit;
    map.wrapS = THREE.RepeatWrapping;
    map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(repeatX, repeatY);
    map.anisotropy = 8;
    map.needsUpdate = true;
    const mat = new THREE.MeshStandardMaterial({
      name: 'Interior_pattern',
      map,
      roughness: opts.roughness ?? 0.82,
      metalness: opts.metalness ?? 0.03,
      envMapIntensity: 0.55,
    });
    this.materials.push(mat);
    this.pbrCache.set(key, mat);
    return mat;
  }

  box(
    w: number, h: number, d: number,
    material: THREE.Material,
    x: number, y: number, z: number,
    ry = 0, rx = 0, rz = 0,
  ): THREE.Mesh {
    const geo = new THREE.BoxGeometry(w, h, d);
    this.geometries.push(geo);
    const mesh = new THREE.Mesh(geo, material);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx, ry, rz);
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    this.group.add(mesh);
    return mesh;
  }

  plane(
    w: number, h: number,
    material: THREE.Material,
    x: number, y: number, z: number,
    rx = 0, ry = 0, rz = 0,
  ): THREE.Mesh {
    const geo = new THREE.PlaneGeometry(w, h);
    this.geometries.push(geo);
    const mesh = new THREE.Mesh(geo, material);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx, ry, rz);
    this.group.add(mesh);
    return mesh;
  }

  cyl(
    rTop: number, rBottom: number, h: number, seg: number,
    material: THREE.Material,
    x: number, y: number, z: number,
    rx = 0, ry = 0, rz = 0,
    open = false,
  ): THREE.Mesh {
    const geo = new THREE.CylinderGeometry(rTop, rBottom, h, seg, 1, open);
    this.geometries.push(geo);
    const mesh = new THREE.Mesh(geo, material);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx, ry, rz);
    this.group.add(mesh);
    return mesh;
  }

  sphere(
    r: number,
    material: THREE.Material,
    x: number, y: number, z: number,
    sx = 1, sy = 1, sz = 1,
  ): THREE.Mesh {
    const geo = new THREE.SphereGeometry(r, 14, 10);
    this.geometries.push(geo);
    const mesh = new THREE.Mesh(geo, material);
    mesh.position.set(x, y, z);
    mesh.scale.set(sx, sy, sz);
    this.group.add(mesh);
    return mesh;
  }

  torus(
    r: number, tube: number,
    material: THREE.Material,
    x: number, y: number, z: number,
    rx = 0, ry = 0, rz = 0,
    arc = PI * 2,
    radialSegments = 8,
    tubularSegments = 28,
  ): THREE.Mesh {
    const geo = new THREE.TorusGeometry(r, tube, radialSegments, tubularSegments, arc);
    this.geometries.push(geo);
    const mesh = new THREE.Mesh(geo, material);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx, ry, rz);
    this.group.add(mesh);
    return mesh;
  }

  /** Bevelled box with rounded edges; UVs stay box-mapped so textured materials still work. */
  bevelBox(
    w: number, h: number, d: number, radius: number,
    material: THREE.Material,
    x: number, y: number, z: number,
    ry = 0, rx = 0, rz = 0,
  ): THREE.Mesh {
    const r = Math.max(0.001, Math.min(radius, w * 0.48, h * 0.48, d * 0.48));
    const seg = Math.max(1, Math.min(3, Math.ceil(r / 0.045) + 1));
    const geo = new RoundedBoxGeometry(w, h, d, seg, r);
    this.geometries.push(geo);
    const mesh = new THREE.Mesh(geo, material);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx, ry, rz);
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    this.group.add(mesh);
    return mesh;
  }

  /** Lathe a (radius, height) profile around the Y axis; list the profile from bottom to top. */
  lathe(
    profile: ReadonlyArray<readonly [number, number]>, segments: number,
    material: THREE.Material,
    x: number, y: number, z: number,
    sx = 1, sy = 1, sz = 1,
    ry = 0, rx = 0, rz = 0,
  ): THREE.Mesh {
    const pts = profile.map(([r, py]) => new THREE.Vector2(Math.max(0.0008, r), py));
    const geo = new THREE.LatheGeometry(pts, segments);
    geo.computeVertexNormals();
    this.geometries.push(geo);
    const mesh = new THREE.Mesh(geo, material);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx, ry, rz);
    mesh.scale.set(sx, sy, sz);
    this.group.add(mesh);
    return mesh;
  }

  /** Smooth tube along a 3D path given in local coordinates. */
  tube(
    points: ReadonlyArray<readonly [number, number, number]>, radius: number,
    material: THREE.Material,
    x = 0, y = 0, z = 0,
    tubularSegments = 14, radialSegments = 6, closed = false,
  ): THREE.Mesh {
    const curve = new THREE.CatmullRomCurve3(points.map(([px, py, pz]) => new THREE.Vector3(px, py, pz)));
    curve.curveType = 'centripetal';
    const geo = new THREE.TubeGeometry(curve, tubularSegments, radius, radialSegments, closed);
    this.geometries.push(geo);
    const mesh = new THREE.Mesh(geo, material);
    mesh.position.set(x, y, z);
    this.group.add(mesh);
    return mesh;
  }

  /** Extrude a shape drawn in XY to a solid of `depth` along Z, centred on Z. */
  extrude(
    shape: THREE.Shape, depth: number, material: THREE.Material,
    x: number, y: number, z: number,
    ry = 0, rx = 0, rz = 0,
    bevel = 0, curveSegments = 8,
  ): THREE.Mesh {
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: Math.max(0.001, depth - bevel * 2),
      bevelEnabled: bevel > 0,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelSegments: 2,
      curveSegments,
      steps: 1,
    });
    geo.translate(0, 0, -(depth - bevel * 2) / 2);
    geo.computeVertexNormals();
    this.geometries.push(geo);
    const mesh = new THREE.Mesh(geo, material);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx, ry, rz);
    this.group.add(mesh);
    return mesh;
  }

  /** Add an already built geometry as a static mesh owned by the kit. */
  mesh(geo: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number, ry = 0, rx = 0, rz = 0): THREE.Mesh {
    this.geometries.push(geo);
    const mesh = new THREE.Mesh(geo, material);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx, ry, rz);
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    this.group.add(mesh);
    return mesh;
  }

  instanced(geo: THREE.BufferGeometry, material: THREE.Material, matrices: THREE.Matrix4[], colors?: THREE.Color[]): THREE.InstancedMesh {
    this.geometries.push(geo);
    const mesh = new THREE.InstancedMesh(geo, material, matrices.length);
    for (let i = 0; i < matrices.length; i++) {
      mesh.setMatrixAt(i, matrices[i]);
      if (colors) mesh.setColorAt(i, colors[i]);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    this.group.add(mesh);
    return mesh;
  }

  light(kind: 'point' | 'hemi' | 'dir', color: THREE.ColorRepresentation, intensity: number, distance: number, x: number, y: number, z: number, groundColor?: THREE.ColorRepresentation, targetY = 1): THREE.Light {
    let light: THREE.Light;
    if (kind === 'hemi') {
      light = new THREE.HemisphereLight(color, groundColor ?? 0x2b2320, intensity);
    } else if (kind === 'dir') {
      light = new THREE.DirectionalLight(color, intensity);
      (light as THREE.DirectionalLight).target.position.set(0, targetY, -1);
    } else {
      light = new THREE.PointLight(color, intensity, distance, 1.8);
    }
    light.position.set(x, y, z);
    this.group.add(light);
    return light;
  }

  /** Merge static meshes that share a material and attribute layout to cut draw calls. */
  mergeStatic(): void {
    interface MergeBucket {
      material: THREE.Material;
      meshes: THREE.Mesh[];
    }
    const buckets = new Map<string, MergeBucket>();
    for (const child of [...this.group.children]) {
      const mesh = child as THREE.Mesh;
      if (!mesh.isMesh || (child as THREE.InstancedMesh).isInstancedMesh) continue;
      const geo = mesh.geometry;
      const layout = `${Object.keys(geo.attributes).sort().map((k) => `${k}:${geo.attributes[k].itemSize}`).join(',')}|${geo.index ? 'i' : 'n'}`;
      const material = (Array.isArray(mesh.material) ? mesh.material[0] : mesh.material) as THREE.Material;
      const key = `${material.uuid}|${layout}`;
      const bucket = buckets.get(key);
      if (bucket) bucket.meshes.push(mesh);
      else buckets.set(key, { material, meshes: [mesh] });
    }
    for (const { material, meshes } of buckets.values()) {
      if (meshes.length < 2) continue;
      const parts: THREE.BufferGeometry[] = [];
      let ok = true;
      for (const mesh of meshes) {
        mesh.updateMatrix();
        const src = mesh.geometry;
        const part = src.index ? src.toNonIndexed() : src.clone();
        if (!part) {
          ok = false;
          break;
        }
        part.applyMatrix4(mesh.matrix);
        parts.push(part);
      }
      const merged = ok ? mergeGeometries(parts, false) : null;
      for (const part of parts) part.dispose();
      if (!merged) continue;
      for (const mesh of meshes) this.group.remove(mesh);
      const mergedMesh = new THREE.Mesh(merged, material);
      mergedMesh.name = 'InteriorMerged';
      mergedMesh.frustumCulled = true;
      this.group.add(mergedMesh);
      this.geometries.push(merged);
    }
  }

  addMatrix(target: THREE.Matrix4, x: number, y: number, z: number, ry = 0, sx = 1, sy = 1, sz = 1): void {
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0));
    target.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(sx, sy, sz));
  }

  dispose(): void {
    for (const geo of this.geometries) geo.dispose();
    for (const mat of this.materials) mat.dispose();
    for (const tex of this.textures) tex.dispose();
    this.group.traverse((obj) => {
      const light = obj as THREE.Light;
      if (light.isLight) light.dispose();
    });
    this.group.clear();
  }
}

function wallSet(spec: InteriorSpec, lib: TextureLibrary): PBRSet {
  switch (spec.wallMaterial) {
    case 'brick': return lib.facades.brick;
    case 'stone': return lib.facades.stone;
    case 'wood': return lib.wood;
    case 'marble': return lib.marble;
    case 'tile': return lib.tile;
    default: return lib.paver;
  }
}

function floorSet(spec: InteriorSpec, lib: TextureLibrary): PBRSet {
  switch (spec.floorMaterial) {
    case 'wood': return lib.wood;
    case 'marble': return lib.marble;
    case 'tile': return lib.tile;
    default: return lib.carpet;
  }
}

/* -------------------------------------------------------------------------- */
/* High-poly shaping helpers                                                   */
/* -------------------------------------------------------------------------- */

/** Rounded-rectangle path drawn in the XY plane, centred on the origin. */
function roundedRectShape(w: number, h: number, r: number): THREE.Shape {
  const rr = Math.max(0.002, Math.min(r, w * 0.48, h * 0.48));
  const x = -w / 2;
  const y = -h / 2;
  const s = new THREE.Shape();
  s.moveTo(x + rr, y);
  s.lineTo(x + w - rr, y);
  s.quadraticCurveTo(x + w, y, x + w, y + rr);
  s.lineTo(x + w, y + h - rr);
  s.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  s.lineTo(x + rr, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - rr);
  s.lineTo(x, y + rr);
  s.quadraticCurveTo(x, y, x + rr, y);
  return s;
}

/** Pointed leaf silhouette: base at (0,0), tip at (0,len). */
function leafShape(len: number, wid: number): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.bezierCurveTo(wid * 0.95, len * 0.16, wid * 0.86, len * 0.66, 0, len);
  s.bezierCurveTo(-wid * 0.86, len * 0.66, -wid * 0.95, len * 0.16, 0, 0);
  return s;
}

/** One curved leaf blade standing on its base point, leaning towards its yaw direction. */
function addLeaf(
  kit: Kit,
  material: THREE.Material,
  x: number, y: number, z: number,
  len: number, wid: number,
  yaw: number, lean: number, roll = 0,
): void {
  const geo = new THREE.ExtrudeGeometry(leafShape(len, wid), {
    depth: 0.007, bevelEnabled: false, curveSegments: 5, steps: 1,
  });
  geo.translate(0, 0, -0.0035);
  const mesh = kit.mesh(geo, material, x, y, z);
  mesh.rotation.order = 'YXZ';
  mesh.rotation.set(lean, yaw, roll);
}

/** Upholstered bistro chair: padded seat and back shell on turned legs. Faces local +Z. */
function hiPolyChair(kit: Kit, x: number, y: number, z: number, yaw: number, seatMat: THREE.Material, legMat: THREE.Material): void {
  const c = Math.cos(yaw);
  const s = Math.sin(yaw);
  // local (lx, lz) -> world, rotation around +Y
  const wx = (lx: number, lz: number): number => x + lx * c + lz * s;
  const wz = (lx: number, lz: number): number => z - lx * s + lz * c;
  kit.bevelBox(0.42, 0.095, 0.42, 0.045, seatMat, x, y + 0.47, z, yaw);
  kit.bevelBox(0.39, 0.04, 0.39, 0.016, legMat, x, y + 0.4, z, yaw);
  // Padded back, tilted back a little, with a small top rail.
  kit.bevelBox(0.4, 0.34, 0.065, 0.03, seatMat, wx(0, -0.2), y + 0.78, wz(0, -0.2), yaw, -0.14, 0);
  kit.bevelBox(0.3, 0.045, 0.085, 0.018, legMat, wx(0, -0.172), y + 0.955, wz(0, -0.172), yaw, -0.14, 0);
  const legProfile: Array<[number, number]> = [
    [0.012, 0], [0.017, 0.02], [0.024, 0.11], [0.018, 0.19], [0.027, 0.27], [0.022, 0.34], [0.03, 0.41],
  ];
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      kit.lathe(legProfile, 10, legMat, wx(sx * 0.17, sz * 0.17), y, wz(sx * 0.17, sz * 0.17));
    }
    // Back posts linking the rear legs to the back shell.
    kit.tube([
      [wx(sx * 0.17, -0.18), y + 0.44, wz(sx * 0.17, -0.18)],
      [wx(sx * 0.185, -0.215), y + 0.76, wz(sx * 0.185, -0.215)],
      [wx(sx * 0.17, -0.185), y + 0.94, wz(sx * 0.17, -0.185)],
    ], 0.016, legMat, 0, 0, 0, 8, 7);
  }
}

/** Round or rectangular table with a bevelled top on a turned pedestal or turned legs. Top surface at `topY`. */
function hiPolyTable(kit: Kit, x: number, z: number, w: number, d: number, topY: number, topMat: THREE.Material, legMat: THREE.Material): void {
  const t = 0.055;
  const round = Math.abs(w - d) < 0.13 && Math.max(w, d) <= 0.82;
  if (round) {
    const r = Math.min(w, d) / 2;
    // Bull-nosed top lathed from a domed edge profile.
    kit.lathe([
      [0.0, 0.014], [r - 0.035, 0.014], [r - 0.008, 0.02], [r, 0.032], [r, 0.042], [r - 0.012, 0.052], [0.0, t],
    ], 28, topMat, x, topY - t, z);
    // Turned cast pedestal, collar and spreading foot.
    kit.lathe([
      [0.0, 0.0], [0.23, 0.0], [0.245, 0.012], [0.225, 0.034], [0.1, 0.07], [0.05, 0.12], [0.036, topY * 0.42],
      [0.058, topY * 0.46], [0.036, topY * 0.5], [0.034, topY - t - 0.12], [0.062, topY - t - 0.09], [0.08, topY - t - 0.02],
    ], 20, legMat, x, 0, z);
    return;
  }
  kit.bevelBox(w, t, d, 0.024, topMat, x, topY - t / 2, z);
  // Modesty apron under the top.
  kit.bevelBox(w - 0.16, 0.06, d - 0.16, 0.015, legMat, x, topY - t - 0.03, z);
  const legProfile: Array<[number, number]> = [
    [0.018, 0], [0.027, 0.02], [0.038, 0.16], [0.024, 0.26], [0.032, 0.36], [0.026, topY - t - 0.1], [0.038, topY - t],
  ];
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) kit.lathe(legProfile, 10, legMat, x + sx * (w / 2 - 0.085), 0, z + sz * (d / 2 - 0.085));
  }
}

/** Padded round stool on a turned column with a foot ring. Seat top at `seatTop`. */
function hiPolyStool(kit: Kit, x: number, z: number, seatTop: number, seatMat: THREE.Material, postMat: THREE.Material, ringMat: THREE.Material = postMat): void {
  const th = 0.095;
  kit.lathe([
    [0.0, 0.0], [0.15, 0.0], [0.188, 0.012], [0.205, 0.04], [0.2, 0.068], [0.15, 0.088], [0.07, 0.095], [0.0, 0.095],
  ], 24, seatMat, x, seatTop - th, z);
  kit.bevelBox(0.32, 0.03, 0.32, 0.012, postMat, x, seatTop - th - 0.015, z);
  const colTop = seatTop - th - 0.03;
  kit.lathe([
    [0.0, 0.0], [0.21, 0.0], [0.228, 0.014], [0.2, 0.036], [0.085, 0.068], [0.038, 0.095], [0.03, colTop * 0.34],
    [0.052, colTop * 0.4], [0.032, colTop * 0.46], [0.03, colTop * 0.8], [0.055, colTop * 0.87], [0.065, colTop],
  ], 18, postMat, x, 0, z);
  kit.torus(0.15, 0.013, ringMat, x, colTop * 0.36 + 0.12, z, PI / 2, 0, 0, PI * 2, 7, 24);
}

/** Wavy hanging fabric strip for curtains: double-wound grid so one cloth material shows both sides. */
function pleatedCurtainGeometry(w: number, h: number, folds: number, amp: number): THREE.BufferGeometry {
  const nx = Math.max(8, folds * 6);
  const ny = 4;
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  for (let j = 0; j <= ny; j++) {
    const v = j / ny;
    for (let i = 0; i <= nx; i++) {
      const u = i / nx;
      const wave = Math.sin(u * folds * Math.PI * 2);
      pos.push((u - 0.5) * w, -v * h, amp * wave * (0.35 + 0.65 * v));
      uv.push(u, 1 - v);
    }
  }
  for (let j = 0; j < ny; j++) {
    for (let i = 0; i < nx; i++) {
      const a = j * (nx + 1) + i;
      const b = a + 1;
      const c = a + nx + 1;
      const d = c + 1;
      idx.push(a, c, b, b, c, d, a, b, c, b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function addPlant(kit: Kit, x: number, z: number, scale = 1, floorY = 0): void {
  const potMat = kit.plain('#b9aa96', { roughness: 0.52 });
  const potDark = kit.plain('#4b3d32', { roughness: 0.8 });
  const soil = kit.plain('#2c2119', { roughness: 0.96 });
  const leafA = kit.plain('#2f6b44', { roughness: 0.84 });
  const leafB = kit.plain('#3f8450', { roughness: 0.82 });
  const leafC = kit.plain('#4f9a5a', { roughness: 0.8 });
  const s = scale;
  // Turned ceramic planter: foot, belly, shoulder and rolled rim as one lathed profile.
  kit.lathe([
    [0.0, 0.0], [0.2, 0.0], [0.225, 0.02], [0.24, 0.09], [0.3, 0.22], [0.338, 0.4], [0.345, 0.5],
    [0.37, 0.53], [0.372, 0.57], [0.34, 0.6], [0.312, 0.585], [0.3, 0.54],
  ], 22, potMat, x, floorY, z, s, s, s);
  kit.cyl(0.3 * s, 0.3 * s, 0.02 * s, 20, soil, x, floorY + 0.552 * s, z);
  // A twisted central trunk and two side shoots.
  kit.tube([
    [x, floorY + 0.55 * s, z], [x + 0.035 * s, floorY + 0.86 * s, z - 0.02 * s],
    [x - 0.03 * s, floorY + 1.12 * s, z + 0.025 * s], [x, floorY + 1.36 * s, z],
  ], 0.032 * s, potDark, 0, 0, 0, 12, 7);
  // Overlapping broad leaves fanning out of the crown in three tiers.
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * PI * 2 + 0.3;
    const dx = Math.sin(a);
    const dz = Math.cos(a);
    const tier = i % 3;
    const reach = (0.1 + tier * 0.045) * s;
    const by = floorY + (1.22 - tier * 0.07) * s;
    const bx = x + dx * reach;
    const bz = z + dz * reach;
    const len = (0.6 - tier * 0.08) * s;
    const wid = (0.21 - tier * 0.025) * s;
    // Petiole curving out to the blade base.
    kit.tube([
      [x, by - 0.1 * s, z],
      [x + dx * (reach + 0.11 * s), by + 0.02 * s, z + dz * (reach + 0.11 * s)],
      [x + dx * (reach + 0.2 * s), by + 0.07 * s, z + dz * (reach + 0.2 * s)],
    ], 0.011 * s, potDark, 0, 0, 0, 7, 5);
    addLeaf(kit, tier === 0 ? leafC : tier === 1 ? leafB : leafA, x + dx * (reach + 0.18 * s), by + 0.05 * s, z + dz * (reach + 0.18 * s), len, wid, a, 0.52 + tier * 0.12, (i % 2 ? 0.2 : -0.2));
  }
  // Full inner crown so the middle never looks hollow.
  kit.sphere(0.22 * s, leafA, x, floorY + 1.36 * s, z, 1.0, 0.9, 1.0);
  kit.sphere(0.17 * s, leafB, x + 0.12 * s, floorY + 1.46 * s, z + 0.08 * s, 1.0, 1.05, 1.0);
  kit.sphere(0.15 * s, leafC, x - 0.1 * s, floorY + 1.48 * s, z - 0.07 * s, 1.0, 1.0, 1.0);
}

function addCeilingPanel(kit: Kit, w: number, d: number, x: number, z: number, y: number, color: THREE.ColorRepresentation, intensity: number): void {
  const mat = kit.glowing(color, intensity, '#1a1a1a');
  kit.box(w, 0.06, d, mat, x, y - 0.04, z);
  kit.box(w + 0.16, 0.04, d + 0.16, kit.plain('#2a2c2f', { metalness: 0.6, roughness: 0.4 }), x, y, z);
}

function addPendant(kit: Kit, x: number, z: number, ceilingY: number, drop: number, color: THREE.ColorRepresentation, intensity: number, scale = 1): void {
  const wire = kit.plain('#1f1b18', { metalness: 0.7, roughness: 0.4 });
  const brass = kit.plain('#b48d50', { metalness: 0.85, roughness: 0.22 });
  const glow = kit.glowing(color, intensity, '#221b12');
  const s = scale;
  // Ceiling rose, two chain links and a slim rod down to the shade.
  kit.lathe([[0.09 * s, 0], [0.085 * s, -0.018 * s], [0.05 * s, -0.05 * s], [0.02 * s, -0.075 * s]], 16, brass, x, ceilingY, z);
  for (let i = 0; i < 2; i++) {
    kit.torus(0.026 * s, 0.008 * s, wire, x, ceilingY - 0.095 * s - i * 0.05 * s, z, i % 2 ? PI / 2 : 0, 0, PI / 2, PI * 2, 6, 12);
  }
  const yNeck = ceilingY - drop;
  kit.cyl(0.012 * s, 0.012 * s, Math.max(0.04, drop - 0.17 * s), 7, wire, x, (yNeck + ceilingY - 0.16 * s) / 2, z);
  // Bell-shaped brass shade lathed from rim to neck.
  const yRim = yNeck - 0.42 * s;
  kit.lathe([
    [0.47 * s, 0], [0.455 * s, 0.035 * s], [0.36 * s, 0.11 * s], [0.24 * s, 0.22 * s], [0.13 * s, 0.32 * s], [0.07 * s, 0.38 * s], [0.05 * s, 0.4 * s],
  ], 26, brass, x, yRim, z);
  // Rolled rim, warm bulb and inner reflector ring.
  kit.torus(0.47 * s, 0.016 * s, brass, x, yRim, z, PI / 2, 0, 0, PI * 2, 8, 28);
  kit.sphere(0.17 * s, glow, x, yRim + 0.075 * s, z, 1, 1.12, 1);
  kit.lathe([[0.06 * s, 0], [0.2 * s, -0.01 * s], [0.27 * s, 0.04 * s]], 18, brass, x, yRim + 0.17 * s, z);
  kit.lathe([[0.05 * s, 0], [0.055 * s, 0.05 * s], [0.035 * s, 0.085 * s], [0.015 * s, 0.1 * s]], 12, brass, x, yNeck - 0.004 * s, z);
}

/** One real window opening cut through the street wall, in storey-local coordinates. */
interface FrontWindowSpec {
  x: number;
  w: number;
  /** Sill and head elevations above the storey floor. */
  bottom: number;
  top: number;
}

interface WallOpening {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
}

/** Solid wall slab with true rectangular holes cut for doors and windows. */
function addWallWithOpenings(
  kit: Kit,
  opts: {
    x0: number;
    x1: number;
    height: number;
    thickness: number;
    z: number;
    offsetY?: number;
    /** Wall material for a piece of the given size, so texture scale stays true. */
    wallFor: (w: number, h: number) => THREE.Material;
    openings: WallOpening[];
  },
): void {
  const { x0, x1, height, thickness, z } = opts;
  const base = opts.offsetY ?? 0;
  const ops = opts.openings
    .map((o) => ({
      x0: Math.max(x0, o.x0),
      x1: Math.min(x1, o.x1),
      y0: Math.max(base, o.y0),
      y1: Math.min(base + height, o.y1),
    }))
    .filter((o) => o.x1 - o.x0 > 0.02 && o.y1 - o.y0 > 0.02);
  const xs = [x0, x1];
  for (const o of ops) xs.push(o.x0, o.x1);
  xs.sort((a, b) => a - b);
  for (let i = 0; i + 1 < xs.length; i++) {
    const ax = xs[i];
    const bx = xs[i + 1];
    if (bx - ax < 0.01) continue;
    const mid = (ax + bx) / 2;
    const holes = ops.filter((o) => o.x0 <= mid && o.x1 >= mid).sort((a, b) => a.y0 - b.y0);
    let y = base;
    for (const o of holes) {
      if (o.y0 > y + 0.01) {
        const h = o.y0 - y;
        kit.box(bx - ax, h, thickness, opts.wallFor(bx - ax, h), (ax + bx) / 2, (y + o.y0) / 2, z);
      }
      y = Math.max(y, o.y1);
    }
    if (base + height > y + 0.01) {
      const h = base + height - y;
      kit.box(bx - ax, h, thickness, opts.wallFor(bx - ax, h), (ax + bx) / 2, (y + base + height) / 2, z);
    }
  }
}

/** Real glazed window: clear pane in the wall hole, casing, sash bars and sill. */
function addGlassWindow(
  kit: Kit,
  w: FrontWindowSpec,
  absBottom: number,
  absTop: number,
  z: number,
  thickness: number,
  frame: THREE.Material,
  sill: THREE.Material,
): void {
  const h = absTop - absBottom;
  const y = (absBottom + absTop) / 2;
  const depth = thickness + 0.08;
  const f = 0.085;
  kit.plane(w.w, h, kit.glass(), w.x, y, z, 0, 0, 0);
  for (const sx of [-1, 1]) kit.box(f, h + 2 * f, depth, frame, w.x + sx * (w.w / 2 + f / 2 - 0.005), y, z);
  for (const sy of [-1, 1]) kit.box(w.w + 2 * f, f, depth, frame, w.x, y + sy * (h / 2 + f / 2 - 0.005), z);
  kit.box(0.055, h, depth - 0.03, frame, w.x, y, z);
  kit.box(w.w, 0.05, depth - 0.03, frame, w.x, absTop - Math.min(0.42, h * 0.3), z);
  kit.box(w.w + 0.34, 0.075, thickness + 0.26, sill, w.x, absBottom - f + 0.02, z + 0.05);
  kit.box(w.w + 0.24, 0.06, thickness + 0.14, sill, w.x, absTop + f, z + 0.02);
}

/** Street-wall window openings for one storey: shared by the detailed room and the hollow shell. */
function frontWindowSpecsFor(k: number, W: number, D: number, ch: number, room: InteriorRoomPlan | null): FrontWindowSpec[] {
  const out: FrontWindowSpec[] = [];
  const add = (x: number, w: number): void => {
    const bottom = Number(clamp(ch * 0.34, 0.72, 1.02).toFixed(3));
    const top = Number(Math.min(ch - 0.26, bottom + clamp(ch * 0.42, 0.95, 1.7)).toFixed(3));
    if (w >= 0.45 && top - bottom >= 0.8) out.push({ x, w, bottom, top });
  };
  if (k === 0) {
    const casing = clamp(W - 1.1, 1.0, 1.72) / 2 + 0.3;
    const side = W / 2 - casing - 0.1;
    if (side >= 0.62) {
      const ww = clamp(side - 0.14, 0.45, 2.6);
      for (const sx of [-1, 1]) add(sx * (casing + 0.12 + ww / 2), ww);
    }
    return out;
  }
  const count = W >= 15 ? 3 : W >= 9.5 ? 2 : 1;
  const slot = (W - 1.0) / count;
  const ww = clamp(slot - 0.9, 0.95, 2.3);
  const roomW = room ? clamp(Math.min(room.width, W * 0.42), 3.2, 4.4) : 0;
  const roomMaxX = -W / 2 + roomW;
  for (let i = 0; i < count; i++) {
    const x = (i - (count - 1) / 2) * slot;
    // Never let a window run through the partition wall of the corner room.
    if (room && x + ww / 2 > -W / 2 - 0.2 && x - ww / 2 < roomMaxX + 0.15) continue;
    add(x, ww);
  }
  if (room) add(-W / 2 + roomW / 2, clamp(roomW - 1.5, 1.0, 2.2));
  return out;
}

/** Every real window opening of a house, in room-local coordinates (bottom/top include the storey floor). */
export function frontWindowLayout(spec: InteriorSpec): InteriorFrontWindow[] {
  const { storeys, upperHeight } = storeyConfig(spec.storeys, spec.upperHeight, spec.width, spec.depth);
  const out: InteriorFrontWindow[] = [];
  for (let k = 0; k < storeys; k++) {
    const fy = storeyFloorY(k, spec.height, upperHeight);
    const ch = storeyCeilY(k, spec.height, upperHeight) - fy;
    for (const w of frontWindowSpecsFor(k, spec.width, spec.depth, ch, spec.plans[k]?.room ?? null)) {
      out.push({ storey: k, x: w.x, halfWidth: w.w / 2, bottom: fy + w.bottom, top: fy + w.top });
    }
  }
  return out;
}

/**
 * Build the street-facing wall with real doorway and window holes cut through
 * it. Openings are lined with heavy casing and thresholds so they read as
 * joinery, not holes in a box.
 */
function addStreetWallWithDoorway(
  kit: Kit,
  opts: {
    outerW: number;
    height: number;
    thickness: number;
    z: number;
    wall: THREE.Material;
    /** Optional size-aware wall material (generic houses); landmarks keep `wall`. */
    wallFor?: (w: number, h: number) => THREE.Material;
    trim: THREE.Material;
    doorX: number;
    doorW: number;
    doorH: number;
    windows?: FrontWindowSpec[];
    /** Extra openings: shop bay openings (room-local x, y from the ground floor). */
    bays?: Array<{ x0: number; x1: number; y0: number; y1: number }>;
  },
): void {
  const { outerW, height, thickness, z, wall, trim, doorX, doorW, doorH } = opts;
  const left = -outerW / 2;
  const right = outerW / 2;
  const openL = doorX - doorW / 2;
  const openR = doorX + doorW / 2;
  const openings: WallOpening[] = [{ x0: openL, x1: openR, y0: 0, y1: doorH }];
  for (const w of opts.windows ?? []) {
    openings.push({ x0: w.x - w.w / 2, x1: w.x + w.w / 2, y0: w.bottom, y1: w.top });
  }
  // Shop bays: the street wall opens behind every shop window so the real hall shows through.
  for (const b of opts.bays ?? []) {
    const bx0 = Math.max(left + 0.03, b.x0);
    const bx1 = Math.min(right - 0.03, b.x1);
    const by0 = Math.max(0.1, b.y0);
    const by1 = Math.min(height - 0.08, b.y1);
    if (bx1 - bx0 > 0.08 && by1 - by0 > 0.1) openings.push({ x0: bx0, x1: bx1, y0: by0, y1: by1 });
  }
  addWallWithOpenings(kit, { x0: left, x1: right, height, thickness, z, wallFor: opts.wallFor ?? (() => wall), openings });
  // Casing: two jambs, a head and a raised outer architrave.
  const jambW = 0.16;
  const depth = thickness + 0.1;
  for (const sx of [-1, 1]) {
    kit.box(jambW, doorH + 0.16, depth, trim, doorX + sx * (doorW / 2 + jambW / 2), (doorH + 0.16) / 2, z);
    kit.box(jambW * 0.45, doorH + 0.1, depth + 0.08, trim, doorX + sx * (doorW / 2 + jambW * 1.35), (doorH + 0.1) / 2, z);
  }
  kit.box(doorW + jambW * 3.0, 0.17, depth + 0.06, trim, doorX, doorH + 0.085, z);
  kit.box(doorW + jambW * 4.2, 0.09, depth + 0.16, trim, doorX, doorH + 0.22, z);
  // Worn brass threshold plate catches the room light.
  kit.box(doorW, 0.025, depth + 0.34, kit.plain('#9a7a45', { metalness: 0.78, roughness: 0.34 }), doorX, 0.013, z);
}

/* -------------------------------------------------------------------------- */
/* Multi-storey layout helpers                                                */
/* -------------------------------------------------------------------------- */

interface Rect {
  x0: number;
  x1: number;
  z0: number;
  z1: number;
}

/** Occupancy planner: keeps furniture inside the room and off circulation zones. */
class FloorPlan {
  taken: Rect[] = [];

  constructor(private readonly area: Rect, reserved: Rect[] = []) {
    this.taken.push(...reserved);
  }

  free(x0: number, x1: number, z0: number, z1: number, pad = 0.4): boolean {
    // The item itself must fit inside the usable floor; the padding is only
    // clearance against other items and reserved walking zones, so furniture
    // may stand flush against a wall.
    if (x0 < this.area.x0 - 0.02 || x1 > this.area.x1 + 0.02 || z0 < this.area.z0 - 0.02 || z1 > this.area.z1 + 0.02) return false;
    const r = { x0: x0 - pad, x1: x1 + pad, z0: z0 - pad, z1: z1 + pad };
    for (const t of this.taken) {
      if (r.x0 < t.x1 && r.x1 > t.x0 && r.z0 < t.z1 && r.z1 > t.z0) return false;
    }
    return true;
  }

  take(x0: number, x1: number, z0: number, z1: number, pad = 0.4): boolean {
    if (!this.free(x0, x1, z0, z1, pad)) return false;
    this.taken.push({ x0: x0 - pad, x1: x1 + pad, z0: z0 - pad, z1: z1 + pad });
    return true;
  }
}

function rectCollider(r: Rect): InteriorCollider {
  return { x: (r.x0 + r.x1) / 2, z: (r.z0 + r.z1) / 2, hw: (r.x1 - r.x0) / 2, hd: (r.z1 - r.z0) / 2 };
}

function artTexture(tag: string, bg: string, accent: string, dark: string, ink: string): THREE.CanvasTexture {
  return canvasTexture(`art2-${tag}`, 256, 192, (ctx) => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 256, 192);
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(174 + (tag.length % 3) * 6, 88, 52, 0, PI * 2);
    ctx.fill();
    ctx.fillStyle = ink;
    ctx.fillRect(28, 118, 118, 15);
    ctx.fillRect(28, 144, 82, 9);
    ctx.fillStyle = dark;
    ctx.fillRect(28, 40, 90, 11);
    ctx.fillRect(28, 60, 60, 7);
  });
}

/** Sofa whose back sits against a side wall; `dir` is +1 for the left wall, -1 for the right. */
function addSofaZ(
  kit: Kit,
  wallX: number,
  dir: 1 | -1,
  y: number,
  zc: number,
  len: number,
  fabric: THREE.Material,
  cushion: THREE.Material,
  legMat: THREE.Material,
): void {
  const x = wallX + dir * 0.67;
  // Plinth, rounded back shell and rolled arms.
  kit.bevelBox(0.82, 0.3, len, 0.055, fabric, x, y + 0.31, zc);
  kit.bevelBox(0.22, 0.7, len, 0.065, fabric, wallX + dir * 0.2, y + 0.6, zc);
  for (const sz of [-1, 1]) kit.bevelBox(0.84, 0.3, 0.17, 0.07, fabric, x, y + 0.6, zc + sz * (len / 2 - 0.085));
  const cw = len - 0.36;
  for (const sz of [-1, 1]) {
    // Seat cushions with a soft bevel and back cushions leaning on the shell.
    kit.bevelBox(0.64, 0.17, cw / 2 - 0.04, 0.065, cushion, x + dir * 0.05, y + 0.565, zc + sz * (cw / 4 + 0.02));
    kit.bevelBox(0.17, 0.46, cw / 2 - 0.06, 0.06, cushion, wallX + dir * 0.385, y + 0.825, zc + sz * (cw / 4 + 0.02), 0, 0, dir * 0.15);
  }
  // Accent pillows tucked against the arms.
  const pillowMat = kit.plain('#c9a45c', { roughness: 0.92 });
  for (const sz of [-1, 1]) {
    kit.bevelBox(0.3, 0.32, 0.14, 0.06, pillowMat, wallX + dir * 0.52, y + 0.71, zc + sz * (len / 2 - 0.36), 0, sz * 0.42, 0);
  }
  // Tapered legs.
  for (const dz of [-len / 2 + 0.16, len / 2 - 0.16]) {
    for (const dx of [0.3, -0.28]) kit.cyl(0.038, 0.022, 0.16, 10, legMat, x + dir * dx, y + 0.08, zc + dz);
  }
}

function addCoffeeTable(kit: Kit, x: number, y: number, z: number, w: number, d: number, top: THREE.Material, leg: THREE.Material): void {
  kit.bevelBox(w, 0.05, d, 0.024, top, x, y + 0.425, z);
  kit.bevelBox(w * 0.74, 0.035, d * 0.62, 0.016, top, x, y + 0.2, z);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      kit.lathe([[0.016, 0], [0.024, 0.02], [0.03, 0.1], [0.022, 0.18], [0.032, 0.26], [0.024, 0.34], [0.03, 0.4]], 10, leg, x + sx * (w / 2 - 0.08), y, z + sz * (d / 2 - 0.08));
    }
  }
  // A small stack of books and a glazed bowl on top.
  const bookA = kit.plain('#7a3a32', { roughness: 0.82 });
  const bookB = kit.plain('#d9cdb0', { roughness: 0.86 });
  kit.bevelBox(0.26, 0.032, 0.19, 0.01, bookA, x - w * 0.2, y + 0.466, z + d * 0.08, 0.24);
  kit.bevelBox(0.22, 0.028, 0.16, 0.01, bookB, x - w * 0.2, y + 0.497, z + d * 0.08, 0.05);
  kit.lathe([[0.0, 0], [0.06, 0], [0.11, 0.025], [0.13, 0.06], [0.122, 0.065], [0.1, 0.03], [0.05, 0.012], [0.0, 0.012]], 20, kit.plain('#e4ddd0', { roughness: 0.35 }), x + w * 0.18, y + 0.45, z - d * 0.06);
}

/** Bed with the headboard against the left wall, mattress extending towards +X. */
function addBedLeft(
  kit: Kit,
  wallX: number,
  y: number,
  zc: number,
  width: number,
  wood: THREE.Material,
  sheet: THREE.Material,
  blanket: THREE.Material,
  pillow: THREE.Material,
): void {
  kit.bevelBox(2.06, 0.26, width, 0.035, wood, wallX + 1.04, y + 0.25, zc);
  for (const sx of [0.14, 1.94]) for (const sz of [-1, 1]) kit.cyl(0.04, 0.026, 0.14, 10, wood, wallX + sx, y + 0.07, zc + sz * (width / 2 - 0.1));
  kit.bevelBox(1.96, 0.24, width - 0.08, 0.085, sheet, wallX + 1.1, y + 0.48, zc);
  kit.bevelBox(1.36, 0.13, width - 0.01, 0.06, blanket, wallX + 1.42, y + 0.615, zc);
  kit.bevelBox(0.28, 0.055, width - 0.02, 0.024, sheet, wallX + 1.86, y + 0.7, zc);
  // Panelled headboard with an upholstered inset and a moulded cap.
  kit.bevelBox(0.11, 1.02, width + 0.12, 0.035, wood, wallX + 0.05, y + 0.5, zc);
  kit.bevelBox(0.05, 0.72, width - 0.18, 0.022, pillow, wallX + 0.12, y + 0.56, zc);
  kit.bevelBox(0.16, 0.07, width + 0.2, 0.03, wood, wallX + 0.06, y + 1.035, zc);
  for (const sz of [-1, 1]) {
    kit.bevelBox(0.42, 0.16, width * 0.42, 0.07, pillow, wallX + 0.45, y + 0.675, zc + sz * width * 0.23, 0, 0, 0.3);
    kit.bevelBox(0.18, 0.28, 0.3, 0.06, blanket, wallX + 0.63, y + 0.78, zc + sz * width * 0.12, 0.3 * sz, 0, 0.24);
  }
}

/** Bed with the headboard against the back partition, mattress extending towards +Z. */
function addBedBack(
  kit: Kit,
  xc: number,
  zWall: number,
  y: number,
  width: number,
  len: number,
  wood: THREE.Material,
  sheet: THREE.Material,
  blanket: THREE.Material,
  pillow: THREE.Material,
): void {
  kit.bevelBox(width, 0.26, len, 0.035, wood, xc, y + 0.25, zWall + len / 2);
  for (const sx of [-1, 1]) for (const sz of [0.14, len - 0.1]) kit.cyl(0.04, 0.026, 0.14, 10, wood, xc + sx * (width / 2 - 0.1), y + 0.07, zWall + sz);
  kit.bevelBox(width - 0.08, 0.24, len - 0.06, 0.085, sheet, xc, y + 0.48, zWall + len / 2 + 0.03);
  kit.bevelBox(width - 0.01, 0.13, len * 0.6, 0.06, blanket, xc, y + 0.615, zWall + len * 0.7);
  kit.bevelBox(width - 0.02, 0.055, 0.28, 0.024, sheet, xc, y + 0.7, zWall + len - 0.14);
  kit.bevelBox(width + 0.12, 1.02, 0.11, 0.035, wood, xc, y + 0.5, zWall + 0.04);
  kit.bevelBox(width - 0.18, 0.72, 0.05, 0.022, pillow, xc, y + 0.56, zWall + 0.115);
  kit.bevelBox(width + 0.2, 0.07, 0.16, 0.03, wood, xc, y + 1.035, zWall + 0.05);
  for (const sx of [-1, 1]) {
    kit.bevelBox(width * 0.42, 0.16, 0.42, 0.07, pillow, xc + sx * width * 0.23, y + 0.675, zWall + 0.36, 0, -0.3, 0);
    kit.bevelBox(0.3, 0.28, 0.18, 0.06, blanket, xc + sx * width * 0.12, y + 0.78, zWall + 0.56, 0.3 * sx, -0.24, 0);
  }
}

/** Kitchenette run against a side wall (dir +1 = left wall, -1 = right wall). */
function addKitchenetteZ(
  kit: Kit,
  wallX: number,
  dir: 1 | -1,
  y: number,
  z0: number,
  z1: number,
  base: THREE.Material,
  top: THREE.Material,
  steel: THREE.Material,
  black: THREE.Material,
  wood: THREE.Material,
  withFridge: boolean,
): void {
  const len = z1 - z0;
  const zc = (z0 + z1) / 2;
  const cx = wallX + dir * 0.56;
  // Toe kick, cabinet carcass with panelled doors and bar handles, bull-nosed worktop.
  kit.box(0.52, 0.1, len, black, cx - dir * 0.03, y + 0.05, zc);
  kit.bevelBox(0.6, 0.84, len, 0.022, base, cx, y + 0.46, zc);
  kit.bevelBox(0.7, 0.055, len + 0.08, 0.024, top, cx + dir * 0.01, y + 0.91, zc);
  const nDoor = Math.max(1, Math.round(len / 0.56));
  for (let i = 0; i < nDoor; i++) {
    const dzc = z0 + (len * (i + 0.5)) / nDoor;
    kit.bevelBox(0.03, 0.64, len / nDoor - 0.06, 0.014, base, cx + dir * 0.31, y + 0.52, dzc);
    kit.cyl(0.012, 0.012, 0.14, 8, steel, cx + dir * 0.345, y + 0.72, dzc + (i % 2 ? -1 : 1) * (len / nDoor * 0.28));
  }
  // Upper cabinets with bevel doors and knobs, and a slim upstand.
  kit.box(0.04, 0.1, len, top, wallX + dir * 0.24, y + 1.0, zc);
  kit.bevelBox(0.34, 0.7, len, 0.022, wood, wallX + dir * 0.2, y + 1.95, zc);
  kit.bevelBox(0.36, 0.04, len + 0.04, 0.016, top, wallX + dir * 0.2, y + 1.6, zc);
  for (let i = 0; i < nDoor; i++) {
    const dzc = z0 + (len * (i + 0.5)) / nDoor;
    kit.bevelBox(0.028, 0.58, len / nDoor - 0.06, 0.012, wood, wallX + dir * 0.375, y + 1.95, dzc);
    kit.sphere(0.02, steel, wallX + dir * 0.4, y + 1.74, dzc + (i % 2 ? -1 : 1) * (len / nDoor * 0.3));
  }
  // Sink: steel basin with a dark well and a curved mixer tap.
  const sz = z0 + Math.min(0.55, len * 0.3);
  kit.bevelBox(0.36, 0.03, 0.44, 0.07, steel, cx + dir * 0.04, y + 0.95, sz);
  kit.box(0.26, 0.012, 0.33, black, cx + dir * 0.04, y + 0.969, sz);
  kit.tube([
    [wallX + dir * 0.2, y + 0.94, sz],
    [wallX + dir * 0.2, y + 1.13, sz],
    [wallX + dir * 0.16, y + 1.24, sz],
    [cx - dir * 0.04, y + 1.24, sz],
    [cx - dir * 0.08, y + 1.16, sz],
    [cx - dir * 0.08, y + 1.1, sz],
  ], 0.016, steel, 0, 0, 0, 16, 7);
  for (const s of [-1, 1]) kit.cyl(0.02, 0.024, 0.05, 10, steel, wallX + dir * 0.2 + s * 0.11, y + 0.99, sz);
  // Hob with ring burners and a whistling kettle.
  const hz = z1 - Math.min(0.55, len * 0.3);
  kit.bevelBox(0.44, 0.024, 0.52, 0.014, black, cx + dir * 0.02, y + 0.95, hz);
  for (const sx of [-1, 1]) {
    for (const s2 of [-1, 1]) {
      kit.torus(0.06, 0.011, steel, cx + dir * 0.02 + sx * 0.1, y + 0.968, hz + s2 * 0.13, PI / 2, 0, 0, PI * 2, 6, 20);
      kit.cyl(0.022, 0.022, 0.012, 10, steel, cx + dir * 0.02 + sx * 0.1, y + 0.968, hz + s2 * 0.13);
    }
  }
  const kx = cx + dir * 0.02;
  const kz = z0 + Math.min(0.95, len * 0.52);
  kit.lathe([[0.0, 0], [0.08, 0], [0.1, 0.02], [0.105, 0.1], [0.085, 0.19], [0.06, 0.23], [0.062, 0.245], [0.02, 0.26], [0.012, 0.28], [0.0, 0.28]], 18, black, kx, y + 0.965, kz);
  kit.tube([[kx + 0.085, y + 1.04, kz], [kx + 0.15, y + 1.07, kz], [kx + 0.18, y + 1.12, kz]], 0.014, black, 0, 0, 0, 8, 6);
  kit.torus(0.065, 0.011, black, kx, y + 1.255, kz, 0, PI / 2, 0, PI, 6, 14);
  if (withFridge) {
    const fz = z1 + 0.42;
    kit.bevelBox(0.72, 1.84, 0.74, 0.04, steel, wallX + dir * 0.6, y + 0.94, fz);
    kit.box(0.16, 0.03, 0.66, black, wallX + dir * 0.6, y + 1.24, fz + 0.01);
    for (const s of [-1, 1]) kit.box(0.03, 0.42, 0.035, black, wallX + dir * 0.97, y + 1.24 + s * 0.26, fz - 0.26);
  }
}

/** Desk pod: top, monitor, keyboard and chair. `face` = +1 puts the chair on the +Z side. */
function addDeskPod(
  kit: Kit,
  xc: number,
  y: number,
  zc: number,
  face: 1 | -1,
  top: THREE.Material,
  leg: THREE.Material,
  dark: THREE.Material,
  glow: THREE.Material,
  fabric: THREE.Material,
): void {
  const d = 0.7;
  // Rounded desktop, slim panels, drawer pedestal and modesty panel.
  kit.bevelBox(1.5, 0.055, d, 0.022, top, xc, y + 0.74, zc);
  for (const sx of [-1, 1]) kit.bevelBox(0.05, 0.7, d - 0.08, 0.016, leg, xc + sx * 0.7, y + 0.36, zc);
  kit.bevelBox(1.36, 0.46, 0.035, 0.012, leg, xc, y + 0.46, zc - face * 0.29);
  kit.bevelBox(0.42, 0.6, d - 0.12, 0.02, leg, xc + 0.44, y + 0.41, zc);
  for (let i = 0; i < 3; i++) {
    const dy = y + 0.6 - i * 0.18;
    kit.bevelBox(0.36, 0.145, 0.022, 0.008, dark, xc + 0.44, dy, zc + face * (d / 2 - 0.045));
    kit.cyl(0.011, 0.011, 0.13, 8, top, xc + 0.44, dy + 0.025, zc + face * (d / 2 - 0.025), 0, 0, PI / 2);
  }
  // Monitor with thin bezel, stem and weighted foot.
  const mz = zc - face * 0.16;
  kit.lathe([[0.11, 0], [0.115, 0.012], [0.03, 0.025], [0.022, 0.1]], 18, dark, xc, y + 0.768, mz);
  kit.bevelBox(0.64, 0.4, 0.035, 0.016, dark, xc, y + 1.07, mz);
  kit.plane(0.58, 0.34, glow, xc, y + 1.075, mz + face * 0.022, 0, face > 0 ? 0 : PI, 0);
  // Keyboard with key rows, mouse, phone and cable.
  kit.bevelBox(0.44, 0.024, 0.15, 0.01, dark, xc, y + 0.782, zc + face * 0.1);
  for (let r = 0; r < 3; r++) kit.box(0.36, 0.008, 0.026, top, xc, y + 0.797, zc + face * (0.1 + (r - 1) * 0.042));
  kit.sphere(0.035, dark, xc + 0.31, y + 0.79, zc + face * 0.12, 0.8, 0.55, 1.15);
  const phX = xc + 0.54;
  kit.bevelBox(0.2, 0.045, 0.2, 0.016, dark, phX, y + 0.79, mz + face * 0.06);
  kit.bevelBox(0.17, 0.035, 0.055, 0.014, dark, phX, y + 0.83, mz + face * 0.01);
  kit.tube([[phX + 0.08, y + 0.79, mz - face * 0.04], [phX + 0.17, y + 0.775, mz - face * 0.08], [phX + 0.2, y + 0.78, zc - face * 0.2]], 0.007, dark, 0, 0, 0, 8, 5);
  // Desk lamp with a bent arm and glowing shade, plus a pencil cup.
  kit.lathe([[0.075, 0], [0.08, 0.014], [0.022, 0.028], [0.018, 0.02]], 14, dark, xc - 0.55, y + 0.768, zc + face * 0.06);
  kit.tube([[xc - 0.55, y + 0.79, zc + face * 0.06], [xc - 0.58, y + 1.06, zc + face * 0.02], [xc - 0.5, y + 1.2, zc + face * 0.08], [xc - 0.38, y + 1.12, zc + face * 0.12]], 0.012, dark, 0, 0, 0, 12, 6);
  kit.lathe([[0.085, 0], [0.07, 0.03], [0.03, 0.075]], 16, dark, xc - 0.36, y + 1.06, zc + face * 0.12);
  kit.sphere(0.045, glow, xc - 0.36, y + 1.075, zc + face * 0.12);
  kit.lathe([[0.0, 0], [0.05, 0], [0.058, 0.02], [0.055, 0.11], [0.048, 0.115], [0.046, 0.02], [0.0, 0.012]], 16, top, xc - 0.58, y + 0.768, zc - face * 0.12);
  // High-poly swivel chair: five-star base with casters, shaped seat and back, armrests.
  const cz = zc + face * 0.62;
  const yaw = face > 0 ? PI : 0;
  const c = Math.cos(yaw);
  const s = Math.sin(yaw);
  const wx = (lx: number, lz: number): number => xc + lx * c + lz * s;
  const wz = (lx: number, lz: number): number => cz - lx * s + lz * c;
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * PI * 2 + 0.3;
    const dx = Math.sin(a);
    const dz = Math.cos(a);
    kit.tube([[xc, y + 0.11, cz], [xc + dx * 0.14, y + 0.085, cz + dz * 0.14], [xc + dx * 0.27, y + 0.06, cz + dz * 0.27]], 0.024, dark, 0, 0, 0, 6, 6);
    kit.sphere(0.042, dark, xc + dx * 0.28, y + 0.042, cz + dz * 0.28);
  }
  kit.cyl(0.036, 0.045, 0.36, 12, dark, xc, y + 0.27, cz);
  kit.cyl(0.055, 0.05, 0.05, 14, top, xc, y + 0.43, cz);
  kit.bevelBox(0.5, 0.095, 0.48, 0.04, fabric, xc, y + 0.49, cz, yaw);
  kit.bevelBox(0.44, 0.54, 0.07, 0.03, fabric, wx(0, -0.24), y + 0.82, wz(0, -0.24), yaw, -0.12, 0);
  kit.bevelBox(0.3, 0.05, 0.08, 0.02, dark, wx(0, -0.21), y + 1.06, wz(0, -0.21), yaw, -0.12, 0);
  for (const sx of [-1, 1]) {
    kit.tube([[wx(sx * 0.25, -0.05), y + 0.5, wz(sx * 0.25, -0.05)], [wx(sx * 0.28, -0.05), y + 0.67, wz(sx * 0.28, -0.05)], [wx(sx * 0.28, 0.1), y + 0.67, wz(sx * 0.28, 0.1)]], 0.022, dark, 0, 0, 0, 8, 6);
    kit.bevelBox(0.06, 0.035, 0.3, 0.016, dark, wx(sx * 0.28, 0.06), y + 0.68, wz(sx * 0.28, 0.06), yaw);
  }
}

/** Conference table with chairs on the open side. */
function addConferenceTable(
  kit: Kit,
  xc: number,
  y: number,
  zc: number,
  w: number,
  len: number,
  top: THREE.Material,
  leg: THREE.Material,
  chair: THREE.Material,
): void {
  // Rounded boat-shaped top, twin pedestal bases and cable grommets.
  const topShape = roundedRectShape(w, len, Math.min(0.16, w * 0.24));
  kit.extrude(topShape, 0.07, top, xc, y + 0.75, zc, 0, -PI / 2, 0, 0.006, 10);
  const baseZ = len * 0.27;
  for (const sz of [-1, 1]) {
    kit.bevelBox(w * 0.5, 0.06, 0.52, 0.02, leg, xc, y + 0.04, zc + sz * baseZ);
    kit.bevelBox(0.3, 0.64, 0.22, 0.025, leg, xc, y + 0.37, zc + sz * baseZ);
    kit.bevelBox(w * 0.7, 0.05, 0.3, 0.02, leg, xc, y + 0.69, zc + sz * baseZ);
    kit.cyl(0.045, 0.045, 0.014, 16, leg, xc, y + 0.795, zc + sz * len * 0.12);
  }
  const n = Math.max(2, Math.floor(len / 0.72));
  for (let i = 0; i < n; i++) {
    const cz = zc - len / 2 + (len * (i + 0.5)) / n;
    hiPolyChair(kit, xc - w / 2 - 0.34, y, cz, PI / 2, chair, leg);
  }
  for (const sz of [-1, 1]) {
    hiPolyChair(kit, xc, y, zc + sz * (len / 2 + 0.34), sz > 0 ? PI : 0, chair, leg);
  }
  // Laptop, phone, glasses and a jug on the table.
  const mz = zc - len * 0.2;
  kit.bevelBox(0.34, 0.018, 0.24, 0.008, leg, xc + 0.1, y + 0.795, mz);
  kit.bevelBox(0.34, 0.24, 0.018, 0.008, leg, xc + 0.1, y + 0.918, mz - 0.14, 0, -0.28, 0);
  kit.bevelBox(0.18, 0.03, 0.1, 0.012, leg, xc - 0.14, y + 0.8, zc + len * 0.14);
  const glassMat = kit.plain('#dddfe2', { roughness: 0.15, metalness: 0.1 });
  for (let i = 0; i < 3; i++) kit.cyl(0.032, 0.026, 0.11, 12, glassMat, xc - 0.12 + i * 0.12, y + 0.84, zc + len * 0.26, 0, 0, 0, true);
  kit.lathe([[0.0, 0], [0.06, 0], [0.1, 0.05], [0.11, 0.12], [0.06, 0.2], [0.045, 0.24], [0.055, 0.26], [0.05, 0.265]], 18, top, xc - 0.05, y + 0.79, zc + len * 0.2);
}

/** Small dining table with chairs. */
function addDiningSet(
  kit: Kit,
  xc: number,
  y: number,
  zc: number,
  w: number,
  d: number,
  top: THREE.Material,
  leg: THREE.Material,
  chair: THREE.Material,
): void {
  hiPolyTable(kit, xc, zc, w, d, y + 0.79, top, leg);
  for (const sx of [-1, 1]) {
    hiPolyChair(kit, xc + sx * (w / 2 + 0.3), y, zc, -sx * PI / 2, chair, leg);
  }
  // Two plated place settings, glasses and a small vase of flowers.
  const plateMat = kit.plain('#ece6da', { roughness: 0.45 });
  const glassMat = kit.plain('#dfe8ea', { roughness: 0.12, metalness: 0.1 });
  for (const sz of [-1, 1]) {
    kit.lathe([[0.07, 0.0], [0.118, 0.0], [0.126, 0.008], [0.126, 0.016], [0.105, 0.02], [0.07, 0.012], [0.0, 0.012]], 22, plateMat, xc, y + 0.79, zc + sz * d * 0.22);
    kit.cyl(0.03, 0.024, 0.11, 14, glassMat, xc + 0.16, y + 0.85, zc + sz * d * 0.24, 0, 0, 0, true);
  }
  kit.lathe([[0.0, 0], [0.045, 0], [0.065, 0.04], [0.035, 0.11], [0.028, 0.16], [0.04, 0.19], [0.03, 0.2]], 16, leg, xc - 0.04, y + 0.79, zc);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * PI * 2 + 0.4;
    kit.sphere(0.045, kit.plain(['#d9534a', '#e8b84a', '#e8879a'][i], { roughness: 0.8 }), xc - 0.04 + Math.sin(a) * 0.05, y + 1.04 + (i % 2) * 0.03, zc + Math.cos(a) * 0.05);
  }
}

/* -------------------------------------------------------------------------- */
/* Generic building interior (ground floor + stacked upper storeys)           */
/* -------------------------------------------------------------------------- */

function buildGeneric(spec: InteriorSpec, lib: TextureLibrary): InteriorRuntime {
  const kit = new Kit();
  const rng = mulberry32(spec.seed + 0.137);
  const W = spec.width;
  const D = spec.depth;
  const H = spec.height;
  const p = spec.palette;
  const arch = spec.archetype;
  const isOfficeArch = arch === 'glass-tower' || arch === 'deco-tower' || arch === 'concrete-office' || arch === 'stone-office' || arch === 'loft';
  const { storeys: storeyCount, upperHeight: upperH } = storeyConfig(spec.storeys, spec.upperHeight, W, D);
  const shaft = stairShaftFor(W, D, upperH || 3.25);
  const groundPlan = spec.ground;
  /** Unique tag so two houses never share the same generated canvas art. */
  const code = `${spec.index.toString(36)}${Math.round(spec.seed * 4096).toString(36)}`;
  const compact = H < 2.8;
  const doorWidth = (): number => clamp(W - 1.1, 1.0, 1.72);
  const doorHeight = (): number => Math.min(2.74, H - 0.24);
  const planAt = (k: number): StoreyPlan | undefined => spec.plans[k];
  const zMid = (shaft.zBack + shaft.zFront) / 2;
  const stairW = shaft.zFront - shaft.zBack;
  const run = shaft.xBottom - shaft.xTop;
  const floorY = (k: number): number => storeyFloorY(k, H, upperH);
  const ceilY = (k: number): number => storeyCeilY(k, H, upperH);
  const innerZ = D / 2 - 0.34;
  const bounds = { minX: -W / 2 + 0.42, maxX: W / 2 - 0.42, minZ: -D / 2 + 0.42, maxZ: D / 2 + 0.05 };
  const floors: InteriorLevel[] = [];
  const stairs: InteriorStair[] = [];
  const frontWindows: InteriorFrontWindow[] = [];
  const levelLights: THREE.Light[][] = [];

  /* ------------------------------ Shared kit ------------------------------ */

  const wallLongSet = wallSet(spec, lib);
  // A mall concourse has smooth painted walls, not stone blocks or brick.
  const smoothMallWall = groundPlan.style === 'mall' ? kit.plain('#ece3d2', { roughness: 0.86 }) : null;
  const wallMatLongFor = (h: number): THREE.Material =>
    smoothMallWall ??
    (wallLongSet === lib.paver
      ? kit.pbr('plaster-long', lib.paver, W / 2.4, h / 2.4, p.wall, { roughness: 0.92, normalScale: 0.25 })
      : kit.pbr('wall-long', wallLongSet, W / 2.4, h / 2.4, p.wall));
  /** Same wall finish, sized to one wall piece so bricks keep their real size around openings. */
  const wallMatLongForW = (w: number, h: number): THREE.Material =>
    smoothMallWall ??
    (wallLongSet === lib.paver
      ? kit.pbr('plaster-long', lib.paver, Math.max(0.3, w) / 2.4, Math.max(0.3, h) / 2.4, p.wall, { roughness: 0.92, normalScale: 0.25 })
      : kit.pbr('wall-long', wallLongSet, Math.max(0.3, w) / 2.4, Math.max(0.3, h) / 2.4, p.wall));
  const wallMatShortFor = (h: number): THREE.Material =>
    smoothMallWall ??
    (wallLongSet === lib.paver
      ? kit.pbr('plaster-short', lib.paver, D / 2.4, h / 2.4, p.wall, { roughness: 0.92, normalScale: 0.25 })
      : kit.pbr('wall-short', wallLongSet, D / 2.4, h / 2.4, p.wall));
  const floorGroundSet = floorSet(spec, lib);
  const floorMatGround = kit.pbr('floor', floorGroundSet, W / 2.7, D / 2.7, p.floor, { metalness: 0.04 });
  const upperFloorSet: PBRSet = isOfficeArch ? lib.carpet : lib.wood;
  const upperFloorColor = isOfficeArch ? '#8b8578' : p.wood;
  const ceilingMat = kit.pbr('ceiling', lib.ceiling, W / 2.3, D / 2.3, p.ceiling, { roughness: 0.95 });
  const darkTrim = kit.plain(p.wallDark, { roughness: 0.62 });
  const woodTrim = kit.plain(p.wood, { roughness: 0.55, metalness: 0.05 });
  const brass = kit.plain(p.metal, { roughness: 0.24, metalness: 0.86 });
  const steel = kit.plain('#9aa3ab', { roughness: 0.3, metalness: 0.85 });
  const black = kit.plain('#1c1e22', { roughness: 0.5, metalness: 0.35 });
  const stairMat = kit.pbr('stair', lib.wood, 1.2, 1.2, p.wood, { roughness: 0.62 });
  const riserMat = kit.pbr('stair-riser', lib.wood, 0.4, 0.4, p.wallDark, { roughness: 0.7 });
  const chairFabric = kit.plain(pick(['#2f3b46', '#5a3a30', '#3d4a3a', '#4b3f5a', '#6a4b2a'], groundPlan.variant), { roughness: 0.9 });
  const sofaFabric = kit.plain(pick([p.accent, '#38506a', '#55613f', '#7b4b63', '#6a4a38'], groundPlan.variant), { roughness: 0.92 });
  const sofaCushion = kit.plain('#d9cdb8', { roughness: 0.94 });
  const sheetMat = kit.plain('#e9e2d4', { roughness: 0.92 });
  const pillowMat = kit.plain('#f3ede2', { roughness: 0.95 });
  const rugMat = kit.pbr('rug-upper', lib.carpet, 1.4, 1.8, p.accent, { roughness: 0.97 });

  /** Corner room on storey k, sized and furnished from this house's own plan. */
  function roomZoneFor(k: number): { roomW: number; roomD: number; hasRoom: boolean; room: InteriorRoomPlan | null } {
    const room = planAt(k)?.room ?? null;
    if (!room) return { roomW: 0, roomD: 0, hasRoom: false, room: null };
    return {
      roomW: clamp(Math.min(room.width, W * 0.42), 3.2, 4.4),
      roomD: Math.min(clamp(room.depth, 2.45, 3.8), D - 3.9),
      hasRoom: true,
      room,
    };
  }

  /* --------------------------- Surface helpers ---------------------------- */

  function addHoledPlane(kind: 'floor' | 'ceil', y: number, set: PBRSet, color: string, keyBase: string, tile: number, opts: PbrOptions = {}): void {
    const pieces: Rect[] = [
      { x0: -W / 2, x1: W / 2, z0: shaft.zFront, z1: D / 2 },
      { x0: -W / 2, x1: shaft.xTop, z0: -D / 2, z1: shaft.zFront },
      { x0: shaft.xBottom, x1: W / 2, z0: -D / 2, z1: shaft.zFront },
      { x0: shaft.xTop, x1: shaft.xBottom, z0: -D / 2, z1: shaft.zBack },
    ];
    const rx = kind === 'floor' ? -PI / 2 : PI / 2;
    for (const r of pieces) {
      const w = r.x1 - r.x0;
      const d = r.z1 - r.z0;
      if (w < 0.02 || d < 0.02) continue;
      const mat = kit.pbr(keyBase, set, w / tile, d / tile, color, opts);
      kit.plane(w, d, mat, (r.x0 + r.x1) / 2, y, (r.z0 + r.z1) / 2, rx);
    }
  }

  function addHoleTrim(y: number): void {
    const t = 0.07;
    const h = 0.05;
    kit.box(run + 2 * t, h, t, darkTrim, (shaft.xTop + shaft.xBottom) / 2, y, shaft.zFront);
    kit.box(run + 2 * t, h, t, darkTrim, (shaft.xTop + shaft.xBottom) / 2, y, shaft.zBack);
    kit.box(t, h, stairW, darkTrim, shaft.xTop, y, zMid);
    kit.box(t, h, stairW, darkTrim, shaft.xBottom, y, zMid);
  }

  /** Real window openings for one storey on the street wall (door side stays clear). */
  function frontWindowSpecs(k: number): FrontWindowSpec[] {
    // Shop bays replace the ground-floor windows: the real shop front carries them.
    if (k === 0 && spec.bays && spec.bays.length > 0) return [];
    return frontWindowSpecsFor(k, W, D, ceilY(k) - floorY(k), planAt(k)?.room ?? null);
  }

  /** Glazing, sash bars and sill for the real openings, plus the facade cut records. */
  function glazeFront(k: number, wins: FrontWindowSpec[], fy: number): void {
    const sillMat = kit.plain(p.wallDark, { roughness: 0.5 });
    for (const w of wins) {
      addGlassWindow(kit, w, fy + w.bottom, fy + w.top, D / 2 + 0.125, 0.25, darkTrim, sillMat);
      frontWindows.push({ storey: k, x: w.x, halfWidth: w.w / 2, bottom: fy + w.bottom, top: fy + w.top });
    }
  }

  /** Side drapes and a brass rod on each real window, so the glazing reads as a dressed room. */
  function addCurtains(k: number, wins: FrontWindowSpec[], fy: number): void {
    if (wins.length === 0) return;
    const v = planAt(k)?.variant ?? 0.5;
    const fab = kit.plain(pick([p.accent, '#8a4a3e', '#4a5f78', '#b99a6a', '#5d6b4a', '#7b5b7b', '#a8654a'], v * 0.8 + (k % 3) * 0.07), { roughness: 0.94 });
    const sheer = kit.plain('#ece2d0', { roughness: 0.96 });
    const rodMat = kit.plain(p.metal, { roughness: 0.3, metalness: 0.82 });
    for (const w of wins) {
      const zC = D / 2 - 0.14;
      const yTop = fy + w.top + 0.15;
      const yBot = fy + Math.max(0.04, w.bottom - 0.07);
      const h = yTop - yBot;
      const half = w.w / 2;
      // Hang the rod and folds on the room side of the sill edge so the hem never cuts into the sill.
      const zR = zC - 0.03;
      kit.cyl(0.022, 0.022, w.w + 0.62, 12, rodMat, w.x, yTop, zR, 0, 0, PI / 2);
      for (const sx of [-1, 1]) {
        kit.sphere(0.05, rodMat, w.x + sx * (half + 0.33), yTop, zR);
        kit.lathe([[0.045, 0], [0.06, 0.02], [0.04, 0.07], [0.0, 0.085]], 14, rodMat, w.x + sx * (half + 0.36), yTop + 0.04, zR);
        // Gathered pleated drape with a slim sheer at the window edge and a tie-back band.
        const cx = w.x + sx * (half + 0.12);
        kit.mesh(pleatedCurtainGeometry(0.36, h, 3, 0.055), fab, cx, yTop, zR - 0.02);
        kit.mesh(pleatedCurtainGeometry(0.12, h - 0.04, 1.5, 0.035), sheer, cx - sx * 0.16, yTop - 0.02, zR + 0.045);
        kit.bevelBox(0.38, 0.06, 0.15, 0.024, rodMat, cx, yBot + h * 0.46, zR);
      }
    }
  }

  function addStoreyShell(k: number, wins: FrontWindowSpec[]): void {
    const fy = floorY(k);
    const cy = ceilY(k);
    const ch = cy - fy;
    const wallLong = wallMatLongFor(ch);
    const wallShort = wallMatShortFor(ch);
    if (k === 0) {
      kit.plane(W, D, floorMatGround, 0, 0, 0, -PI / 2);
      if (storeyCount > 1) addHoledPlane('ceil', cy, lib.ceiling, p.ceiling, 'ceil-piece', 2.3, { roughness: 0.95 });
      else kit.plane(W, D, ceilingMat, 0, cy, 0, PI / 2);
      kit.box(W + 0.6, ch, 0.25, wallLong, 0, ch / 2, -D / 2 - 0.125);
      kit.box(0.25, ch, D + 0.6, wallShort, -W / 2 - 0.125, ch / 2, 0);
      kit.box(0.25, ch, D + 0.6, wallShort, W / 2 + 0.125, ch / 2, 0);
      addStreetWallWithDoorway(kit, {
        outerW: W + 0.6, height: ch, thickness: 0.25, z: D / 2 + 0.125, wall: wallLong, wallFor: wallMatLongForW, trim: darkTrim,
        doorX: 0, doorW: doorWidth(), doorH: doorHeight(), windows: wins, bays: spec.bays,
      });
      kit.box(W, 0.16, 0.06, darkTrim, 0, 0.08, -D / 2 + 0.03);
      kit.box(0.06, 0.16, D, darkTrim, -W / 2 + 0.03, 0.08, 0);
      kit.box(0.06, 0.16, D, darkTrim, W / 2 - 0.03, 0.08, 0);
      kit.box(W, 0.18, 0.1, woodTrim, 0, ch - 0.16, -D / 2 + 0.05);
      kit.box(0.1, 0.18, D, woodTrim, -W / 2 + 0.05, ch - 0.16, 0);
      kit.box(0.1, 0.18, D, woodTrim, W / 2 - 0.05, ch - 0.16, 0);
      kit.plane(clamp(W * 0.28, 1.8, 2.8), 0.95, rugMat, 0, 0.014, D / 2 - 0.6, -PI / 2);
      for (const sx of [-1, 1]) {
        kit.box(0.12, 0.34, 0.08, kit.glowing('#ffcf8a', 2.4, '#2a2118'), sx * 1.18, 2.02, D / 2 - 0.04);
      }
      glazeFront(0, wins, 0);
      addCurtains(0, wins, 0);
      return;
    }
    addHoledPlane('floor', fy + 0.008, upperFloorSet, upperFloorColor, 'floor-piece', 2.7, { metalness: 0.03 });
    if (k < storeyCount - 1) addHoledPlane('ceil', cy, lib.ceiling, p.ceiling, 'ceil-piece', 2.3, { roughness: 0.95 });
    else kit.plane(W, D, ceilingMat, 0, cy, 0, PI / 2);
    kit.box(W + 0.6, ch, 0.25, wallLong, 0, fy + ch / 2, -D / 2 - 0.125);
    kit.box(0.25, ch, D + 0.6, wallShort, -W / 2 - 0.125, fy + ch / 2, 0);
    kit.box(0.25, ch, D + 0.6, wallShort, W / 2 + 0.125, fy + ch / 2, 0);
    addWallWithOpenings(kit, {
      x0: -W / 2 - 0.3, x1: W / 2 + 0.3, height: ch, thickness: 0.25, z: D / 2 + 0.125, offsetY: fy, wallFor: wallMatLongForW,
      openings: wins.map((w) => ({ x0: w.x - w.w / 2, x1: w.x + w.w / 2, y0: fy + w.bottom, y1: fy + w.top })),
    });
    kit.box(W, 0.14, 0.05, darkTrim, 0, fy + 0.07, -D / 2 + 0.03);
    kit.box(0.05, 0.14, D, darkTrim, -W / 2 + 0.03, fy + 0.07, 0);
    kit.box(0.05, 0.14, D, darkTrim, W / 2 - 0.03, fy + 0.07, 0);
    kit.box(W, 0.14, 0.07, woodTrim, 0, cy - 0.09, -D / 2 + 0.04);
    kit.box(0.07, 0.14, D, woodTrim, -W / 2 + 0.04, cy - 0.09, 0);
    kit.box(0.07, 0.14, D, woodTrim, W / 2 - 0.04, cy - 0.09, 0);
    glazeFront(k, wins, fy);
    addCurtains(k, wins, fy);
  }

  function addFlight(k: number): void {
    const yLow = floorY(k);
    const yHigh = floorY(k + 1);
    const rise = yHigh - yLow;
    const steps = Math.max(8, Math.round(rise / 0.18));
    const stepRise = rise / steps;
    const tread = run / steps;
    const angle = Math.atan2(rise, run);
    const railLen = Math.hypot(run, rise);
    const midX = (shaft.xTop + shaft.xBottom) / 2;
    const midY = (yLow + yHigh) / 2;
    for (let s = 0; s < steps; s++) {
      const cx = shaft.xBottom - (s + 0.5) * tread;
      const topY = yLow + (s + 1) * stepRise;
      kit.box(tread + 0.05, 0.055, stairW, stairMat, cx, topY - 0.0275, zMid);
      kit.box(0.035, stepRise + 0.015, stairW, riserMat, shaft.xBottom - (s + 1) * tread + 0.018, topY - stepRise / 2 - 0.022, zMid);
    }
    for (const z of [shaft.zBack + 0.045, shaft.zFront - 0.035]) {
      kit.box(railLen, 0.26, 0.07, darkTrim, midX, midY - 0.03, z, 0, 0, -angle);
    }
    const railZ = shaft.zFront - 0.06;
    kit.box(railLen + 0.1, 0.06, 0.07, brass, midX, midY + 0.98, railZ, 0, 0, -angle);
    kit.box(0.09, 1.04, 0.09, darkTrim, shaft.xBottom - 0.02, yLow + 0.52, railZ);
    kit.box(0.09, 1.04, 0.09, darkTrim, shaft.xTop + 0.02, yHigh + 0.52, railZ);
    for (let s = 1; s < steps; s += 2) {
      const cx = shaft.xBottom - (s - 0.5) * tread;
      kit.box(0.032, 0.9, 0.032, darkTrim, cx, yLow + s * stepRise + 0.46, railZ);
    }
  }

  function addGuard(k: number): void {
    const fy = floorY(k);
    const railZ = shaft.zFront - 0.05;
    kit.box(run, 0.055, 0.06, brass, (shaft.xTop + shaft.xBottom) / 2, fy + 0.98, railZ);
    kit.box(0.075, 1.0, 0.075, darkTrim, shaft.xTop + 0.06, fy + 0.5, railZ);
    kit.box(0.075, 1.0, 0.075, darkTrim, shaft.xBottom - 0.06, fy + 0.5, railZ);
    const n = Math.max(3, Math.round(run / 0.3));
    for (let i = 1; i < n; i++) {
      kit.box(0.028, 0.95, 0.028, darkTrim, shaft.xTop + (run * i) / n, fy + 0.48, railZ);
    }
  }

  /** Guard rail along the open right-hand edge of the stair well on the top storey. */
  function addSideGuard(k: number): void {
    const fy = floorY(k);
    const gx = shaft.xBottom + 0.05;
    kit.box(0.06, 0.055, stairW, brass, gx, fy + 0.98, zMid);
    kit.box(0.075, 1.0, 0.075, darkTrim, gx, fy + 0.5, shaft.zBack + 0.07);
    kit.box(0.075, 1.0, 0.075, darkTrim, gx, fy + 0.5, shaft.zFront - 0.07);
    const n = Math.max(3, Math.round(stairW / 0.28));
    for (let i = 1; i < n; i++) {
      kit.box(0.028, 0.95, 0.028, darkTrim, gx, fy + 0.48, shaft.zBack + (stairW * i) / n);
    }
  }

  function addLevelLights(k: number): THREE.Light[] {
    const fy = floorY(k);
    const cy = ceilY(k);
    const ch = cy - fy;
    const lights: THREE.Light[] = [];
    lights.push(kit.light('hemi', '#ffe9d2', 0.82, 0, 0, fy + ch, 0, '#3a2c26'));
    lights.push(kit.light('point', '#ffdcb0', clamp(W * D * 0.32, 30, 54), Math.max(W, D) * 1.5, 0, cy - 0.7, 0.15 * D));
    lights.push(kit.light('point', '#ffd39c', 20, Math.max(W, D) * 1.15, -W * 0.2, cy - 0.75, -D * 0.15));
    const sun = new THREE.DirectionalLight('#c9ddff', 0.44);
    sun.position.set(W * 0.16, fy + ch - 0.35, D / 2 - 0.35);
    sun.target.position.set(-W * 0.12, fy + 0.7, -D * 0.28);
    kit.add(sun);
    kit.add(sun.target);
    lights.push(sun);
    return lights;
  }

  function addBackOrFrontSign(text: string, sub: string, ink: string, bg: string, serif: boolean, freeLeftSpan: number): void {
    const signW = clamp(W * 0.32, 2.2, 4.2);
    const signH = signW * 0.1875;
    const tex = signTexture(text, sub, ink, bg, serif);
    if (freeLeftSpan >= signW + 0.5) {
      const cx = (-W / 2 + 0.3 + shaft.xTop - 0.2) / 2;
      kit.plane(signW, signH, kit.basic(tex, 1.3), cx, Math.min(H - 0.75, 3.4), -D / 2 + 0.07);
    } else if (H >= 3.7) {
      kit.plane(Math.min(signW, W - 2.2), signH, kit.basic(tex, 1.3), 0, Math.min(H - 0.5, H - 0.34 - signH / 2), D / 2 - 0.075, 0, PI, 0);
    } else {
      const sw = Math.min(signW, D * 0.55);
      kit.plane(sw, sw * 0.1875, kit.basic(tex, 1.3), -W / 2 + 0.085, Math.min(H - 0.5, H - 0.36 - (sw * 0.1875) / 2), D * 0.1, 0, PI / 2, 0);
    }
  }

  function addPlantIfFree(plan: FloorPlan, x: number, z: number, scale: number, fy: number): void {
    if (!plan.free(x - 0.3, x + 0.3, z - 0.3, z + 0.3, 0.25)) return;
    plan.take(x - 0.3, x + 0.3, z - 0.3, z + 0.3, 0.25);
    addPlant(kit, x, z, scale, fy);
  }

  /** Furnish the enclosed corner room from this house's own room plan. */
  function furnishRoom(
    rp: InteriorRoomPlan,
    floorTag: string,
    fy: number,
    roomMaxX: number,
    roomMinZ: number,
    ch: number,
    colliders: InteriorCollider[],
  ): void {
    const rMinX = -W / 2;
    const rx0 = rMinX + 1.7;
    const rx1 = roomMaxX - 0.1;
    const cx = (rx0 + rx1) / 2;
    const uw = Math.max(0.9, rx1 - rx0);
    const rz0 = roomMinZ + 0.14;
    const rz1 = D / 2 - 0.16;
    const ud = Math.max(1.2, rz1 - rz0);
    const v = rp.variant;
    const blanketMat = kit.plain(pick(FABRICS, v), { roughness: 0.94 });
    const roomWood = kit.pbr('room-wood', lib.wood, 1.2, 0.8, p.wood, { roughness: 0.55 });
    const roomTop = kit.pbr('room-top', lib.wood, 1.4, 0.8, '#c9b594', { roughness: 0.46 });
    const art = artTexture(`room-${floorTag}`, p.ceiling, pick(ART_COLORS, v), p.wallDark, p.accent);
    const artY = fy + clamp(ch * 0.62, 1.56, 2.02);
    /** Framed canvas on the entry wall, clear of the doorway. */
    const hangArt = (x: number, w: number, h: number): void => {
      kit.box(w + 0.12, h + 0.12, 0.045, darkTrim, x, artY, roomMinZ + 0.075);
      kit.plane(w, h, kit.basic(art, 0.92), x, artY, roomMinZ + 0.105);
    };

    switch (rp.use) {
      case 'meeting': {
        const tw = clamp(uw - 0.45, 0.95, 1.25);
        const tl = clamp(ud - 0.95, 1.4, 2.2);
        const tx = roomMaxX - 0.16 - tw / 2;
        const tz = roomMinZ + 0.22 + tl / 2;
        addConferenceTable(kit, tx, fy, tz, tw, tl, kit.pbr('meet-top', lib.wood, 1.6, 1.0, p.wood, { roughness: 0.45 }), darkTrim, chairFabric);
        colliders.push(rectCollider({ x0: tx - tw / 2 - 0.16, x1: tx + tw / 2 + 0.05, z0: tz - tl / 2 - 0.05, z1: tz + tl / 2 + 0.16 }));
        const sw = Math.min(1.5, tl * 0.8);
        kit.box(0.05, Math.min(0.92, sw * 0.62), sw, black, roomMaxX - 0.075, fy + 1.6, tz);
        kit.plane(sw, sw * 0.5, kit.basic(signTexture(spec.title, 'QUARTERLY REVIEW', '#bfe6ff', '#10202e', false), 1.0), roomMaxX - 0.105, fy + 1.6, tz, 0, -PI / 2, 0);
        kit.plane(tw + 0.7, tl + 0.45, rugMat, tx, fy + 0.012, tz, -PI / 2);
        break;
      }
      case 'executive': {
        const face: 1 | -1 = v > 0.5 ? 1 : -1;
        const dz = face > 0 ? rz0 + Math.min(0.85, ud * 0.38) : rz1 - Math.min(0.85, ud * 0.38);
        const dxc = rx0 + Math.min(0.72, Math.max(0.1, uw - 0.95));
        addDeskPod(kit, dxc, fy, dz, face, roomTop, kit.plain('#d8d5cf', { roughness: 0.45, metalness: 0.3 }), black, kit.glowing(pick(['#9ee9ff', '#ffd08a', '#8fe5d6'], v), 1.1, '#0d1c2b'), chairFabric);
        const z0 = face > 0 ? dz - 0.42 : dz - 1.4;
        const z1 = face > 0 ? dz + 1.4 : dz + 0.42;
        colliders.push(rectCollider({ x0: Math.max(rx0 - 0.08, dxc - 0.78), x1: Math.min(roomMaxX - 0.04, dxc + 0.78), z0: Math.max(roomMinZ + 0.08, z0), z1: Math.min(D / 2 - 0.06, z1) }));
        if (uw >= 1.85) {
          const bw = Math.min(1.1, Math.max(0.7, ud * 0.4));
          kit.box(0.34, 1.9, bw, roomWood, roomMaxX - 0.3, fy + 0.95, rz0 + bw / 2);
          kit.plane(bw - 0.1, 1.64, kit.basic(bookshelfTexture(), 0.9), roomMaxX - 0.48, fy + 1.02, rz0 + bw / 2, 0, -PI / 2, 0);
          colliders.push(rectCollider({ x0: roomMaxX - 0.48, x1: roomMaxX - 0.12, z0: rz0, z1: rz0 + bw }));
        } else {
          addPlant(kit, rx1 - 0.08, rz1 - 0.15, 0.72, fy);
        }
        hangArt(cx, 0.9, 0.66);
        break;
      }
      case 'studio': {
        const tw = clamp(uw - 0.2, 0.95, 1.5);
        const tz = rz0 + ud * 0.46;
        kit.box(tw, 0.06, 0.86, roomTop, cx, fy + 0.84, tz);
        for (const sx of [-1, 1]) {
          for (const sz of [-1, 1]) kit.box(0.06, 0.84, 0.07, darkTrim, cx + sx * (tw / 2 - 0.08), fy + 0.42, tz + sz * 0.32);
          kit.box(tw * 0.8, 0.05, 0.62, roomTop, cx, fy + 0.22, tz);
        }
        kit.plane(tw * 0.5, 0.5, kit.basic(artTexture(`plan-${floorTag}`, '#f0e6d2', pick(ART_COLORS, v + 0.17), p.wallDark, p.accent), 0.95), cx, fy + 0.875, tz, -PI / 2);
        colliders.push(rectCollider({ x0: cx - tw / 2, x1: cx + tw / 2, z0: tz - 0.45, z1: tz + 0.45 }));
        for (const dx of [-0.32, 0.32]) kit.cyl(0.17, 0.19, 0.48, 10, darkTrim, cx + dx, fy + 0.24, tz + 0.72);
        const cw = Math.min(1.4, uw);
        kit.box(cw, 0.62, 0.46, roomWood, cx, fy + 0.31, roomMinZ + 0.36);
        colliders.push(rectCollider({ x0: cx - cw / 2, x1: cx + cw / 2, z0: roomMinZ + 0.13, z1: roomMinZ + 0.59 }));
        hangArt(cx, 0.86, 0.62);
        break;
      }
      case 'lounge': {
        const len = clamp(ud * 0.55, 1.1, 2.0);
        const sz = rz0 + len / 2 + 0.15;
        const wallX = roomMaxX - 0.06;
        addSofaZ(kit, wallX, -1, fy, sz, len, kit.plain(pick([p.accent, '#38506a', '#55613f', '#7b4b63', '#6a4a38'], v), { roughness: 0.92 }), sofaCushion, darkTrim);
        colliders.push(rectCollider({ x0: wallX - 1.1, x1: roomMaxX - 0.04, z0: sz - len / 2, z1: sz + len / 2 }));
        if (roomMaxX - rMinX >= 3.65) {
          const tx = roomMaxX - 1.6;
          addCoffeeTable(kit, tx, fy, sz, 0.55, Math.min(1.0, len - 0.2), roomTop, darkTrim);
          colliders.push(rectCollider({ x0: tx - 0.3, x1: tx + 0.3, z0: sz - 0.52, z1: sz + 0.52 }));
        }
        const tvW = Math.min(1.1, uw);
        kit.box(tvW, 0.48, 0.34, roomWood, cx, fy + 0.24, roomMinZ + 0.32);
        kit.box(tvW * 0.86, 0.6, 0.05, black, cx, fy + 1.36, roomMinZ + 0.15);
        kit.plane(tvW * 0.78, 0.5, kit.basic(signTexture('NEW YORK', 'EVENING NEWS', '#ffe1b0', '#16222e', false), 1.05), cx, fy + 1.36, roomMinZ + 0.18);
        colliders.push(rectCollider({ x0: cx - tvW / 2, x1: cx + tvW / 2, z0: roomMinZ + 0.1, z1: roomMinZ + 0.52 }));
        break;
      }
      case 'archive': {
        const shelfLen = clamp(ud - 0.1, 1.0, 2.8);
        const depth = Math.min(0.36, uw * 0.32);
        kit.box(depth, 2.0, shelfLen, roomWood, roomMaxX - 0.1 - depth / 2, fy + 1.0, rz0 + shelfLen / 2);
        const count = Math.max(1, Math.round(shelfLen / 0.95));
        for (let i = 0; i < count; i++) {
          const pz = rz0 + (shelfLen * (i + 0.5)) / count;
          kit.plane(Math.min(0.9, shelfLen / count - 0.06), 1.84, kit.basic(bookshelfTexture(), 0.86), roomMaxX - 0.1 - depth - 0.015, fy + 1.02, pz, 0, -PI / 2, 0);
        }
        colliders.push(rectCollider({ x0: roomMaxX - 0.1 - depth, x1: roomMaxX - 0.06, z0: rz0, z1: rz0 + shelfLen }));
        if (uw >= 1.85) {
          const tx = rx0 + 0.4;
          const tz = rz0 + Math.min(ud * 0.45, 1.3);
          kit.box(0.62, 0.06, 0.9, roomTop, tx, fy + 0.74, tz);
          for (const sx of [-1, 1]) for (const sz of [-1, 1]) kit.box(0.05, 0.72, 0.05, darkTrim, tx + sx * 0.25, fy + 0.36, tz + sz * 0.37);
          kit.sphere(0.09, kit.glowing('#ffd08a', 2.0, '#2b2118'), tx + 0.12, fy + 0.92, tz - 0.25);
          colliders.push(rectCollider({ x0: tx - 0.33, x1: tx + 0.33, z0: tz - 0.47, z1: tz + 0.47 }));
        }
        hangArt(cx, 0.86, 0.6);
        break;
      }
      case 'bedroom': {
        const bedW = clamp(Math.min(roomMaxX - rMinX - 1.85, uw - 0.15), 1.1, 1.4);
        const bedXc = roomMaxX - 0.16 - bedW / 2;
        const bedLen = clamp(ud - 0.12, 1.75, 2.0);
        const bedWood = kit.pbr('bed-wood', lib.wood, 1.2, 0.8, p.wood, { roughness: 0.55 });
        addBedBack(kit, bedXc, roomMinZ + 0.07, fy, bedW, bedLen, bedWood, sheetMat, blanketMat, pillowMat);
        colliders.push(rectCollider({ x0: bedXc - bedW / 2 - 0.04, x1: bedXc + bedW / 2 + 0.04, z0: roomMinZ + 0.06, z1: roomMinZ + 0.1 + bedLen }));
        kit.plane(bedW + 0.4, Math.min(ud, bedLen + 0.2), rugMat, bedXc, fy + 0.012, roomMinZ + 0.12 + Math.min(ud, bedLen + 0.2) / 2, -PI / 2);
        hangArt(bedXc, bedW * 0.9, 0.5);
        kit.box(0.36, 0.46, 0.36, bedWood, roomMaxX - 0.3, fy + 0.23, roomMinZ + 0.38);
        kit.sphere(0.1, kit.glowing('#ffd08a', 2.2, '#2b2118'), roomMaxX - 0.3, fy + 0.58, roomMinZ + 0.38);
        break;
      }
      case 'study': {
        const dLen = clamp(ud * 0.62, 1.0, 1.5);
        const dx = roomMaxX - 0.48;
        const dz = rz0 + 0.5 + dLen / 2;
        kit.bevelBox(0.66, 0.055, dLen, 0.022, roomTop, dx, fy + 0.74, dz);
        kit.bevelBox(0.5, 0.05, dLen - 0.2, 0.014, darkTrim, dx, fy + 0.69, dz);
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) kit.lathe([[0.018, 0], [0.028, 0.03], [0.034, 0.2], [0.022, 0.34], [0.03, 0.5], [0.026, 0.72]], 10, darkTrim, dx + sx * 0.27, fy, dz + sz * (dLen / 2 - 0.08));
        kit.box(0.05, 0.36, 0.5, black, dx + 0.12, fy + 1.0, dz);
        kit.cyl(0.02, 0.02, 0.3, 6, darkTrim, dx - 0.1, fy + 0.92, dz + dLen * 0.3);
        kit.sphere(0.075, kit.glowing('#ffd08a', 2.2, '#2b2118'), dx - 0.1, fy + 1.12, dz + dLen * 0.3);
        colliders.push(rectCollider({ x0: dx - 0.36, x1: roomMaxX - 0.06, z0: dz - dLen / 2, z1: dz + dLen / 2 }));
        const chX = dx - 0.62;
        hiPolyChair(kit, chX, fy, dz, PI / 2, chairFabric, darkTrim);
        const bw = Math.min(1.0, uw * 0.6);
        kit.box(bw, 1.8, 0.3, roomWood, cx, fy + 0.9, roomMinZ + 0.29);
        kit.plane(bw - 0.1, 1.56, kit.basic(bookshelfTexture(), 0.9), cx, fy + 0.98, roomMinZ + 0.45);
        colliders.push(rectCollider({ x0: cx - bw / 2, x1: cx + bw / 2, z0: roomMinZ + 0.1, z1: roomMinZ + 0.45 }));
        break;
      }
      case 'dining': {
        const tw = clamp(uw, 0.9, 1.25);
        const td = 0.8;
        const tz = rz0 + ud * 0.52;
        hiPolyTable(kit, cx, tz, tw, td, fy + 0.79, roomTop, darkTrim);
        for (const sz of [-1, 1]) {
          const cz = tz + sz * (td / 2 + 0.36);
          hiPolyChair(kit, cx, fy, cz, sz > 0 ? PI : 0, chairFabric, darkTrim);
        }
        kit.cyl(0.08, 0.1, 0.16, 10, brass, cx + tw * 0.22, fy + 0.85, tz);
        colliders.push(rectCollider({ x0: cx - tw / 2 - 0.05, x1: cx + tw / 2 + 0.05, z0: tz - td / 2 - 0.6, z1: tz + td / 2 + 0.6 }));
        if (rx1 - (cx + tw / 2) >= 0.65) {
          const sw = Math.min(1.5, ud * 0.55);
          kit.box(0.4, 0.86, sw, roomWood, roomMaxX - 0.26, fy + 0.43, rz0 + sw / 2);
          kit.box(0.44, 0.05, sw + 0.04, roomTop, roomMaxX - 0.26, fy + 0.88, rz0 + sw / 2);
          kit.box(0.42, 0.5, sw * 0.5, kit.pbr('dine-accent', lib.wood, 0.8, 0.5, p.accent, { roughness: 0.55 }), roomMaxX - 0.28, fy + 1.25, rz0 + sw / 2);
          colliders.push(rectCollider({ x0: roomMaxX - 0.48, x1: roomMaxX - 0.04, z0: rz0, z1: rz0 + sw }));
        }
        hangArt(cx, 0.9, 0.62);
        break;
      }
      case 'nursery': {
        const bedW = clamp(uw * 0.62, 0.8, 1.0);
        const bedXc = cx + 0.1;
        const bedLen = 1.55;
        addBedBack(kit, bedXc, roomMinZ + 0.09, fy, bedW, bedLen, roomWood, sheetMat, blanketMat, pillowMat);
        colliders.push(rectCollider({ x0: bedXc - bedW / 2 - 0.04, x1: bedXc + bedW / 2 + 0.04, z0: roomMinZ + 0.08, z1: roomMinZ + 0.12 + bedLen }));
        const rugD = Math.min(ud, 2.3);
        kit.plane(Math.min(uw + 0.5, roomMaxX - rMinX - 1.0), rugD, rugMat, cx, fy + 0.012, rz0 + rugD / 2, -PI / 2);
        const chestW = Math.min(0.8, uw * 0.6);
        kit.box(chestW, 0.42, 0.42, kit.plain(p.accent, { roughness: 0.8 }), bedXc, fy + 0.21, roomMinZ + 0.12 + bedLen + 0.36);
        colliders.push(rectCollider({ x0: bedXc - chestW / 2, x1: bedXc + chestW / 2, z0: roomMinZ + bedLen + 0.14, z1: roomMinZ + bedLen + 0.58 }));
        hangArt(bedXc, 0.8, 0.58);
        kit.box(0.4, 0.44, 0.4, roomWood, rx0 + 0.22, fy + 0.22, rz0 + 0.26);
        kit.sphere(0.1, kit.glowing(pick(['#ffd08a', '#bfe6ff', '#ffc7dd'], v), 2.0, '#2b2118'), rx0 + 0.22, fy + 0.58, rz0 + 0.26);
        colliders.push(rectCollider({ x0: rx0, x1: rx0 + 0.42, z0: rz0 + 0.06, z1: rz0 + 0.48 }));
        break;
      }
      case 'atelier': {
        const ex = rx0 + 0.45;
        const ez = rz1 - 0.55;
        for (const [dx, dz] of [[-0.35, 0.2], [0.35, 0.2], [0, -0.32]] as Array<[number, number]>) {
          kit.box(0.05, 1.75, 0.05, roomWood, ex + dx, fy + 0.875, ez + dz, 0, dx * -0.26, dz * 0.22);
        }
        kit.box(0.86, 1.04, 0.05, kit.pbr('canvas', lib.paver, 0.6, 0.7, '#efe6d4', { roughness: 0.9 }), ex, fy + 1.18, ez + 0.02, 0, 0, -0.06);
        kit.plane(0.62, 0.62, kit.basic(artTexture(`atelier-${floorTag}`, '#efe6d4', pick(ART_COLORS, v + 0.33), p.wallDark, p.accent), 0.95), ex, fy + 1.18, ez + 0.055, 0, 0, -0.06);
        colliders.push(rectCollider({ x0: ex - 0.45, x1: ex + 0.45, z0: ez - 0.4, z1: ez + 0.35 }));
        const tw = clamp(uw * 0.55, 0.62, 0.9);
        const td = clamp((ud - 1.0) * 0.9, 0.9, 1.5);
        const tx = roomMaxX - 0.2 - tw / 2;
        const tz = rz0 + td / 2;
        hiPolyTable(kit, tx, tz, tw, td, fy + 0.79, roomWood, darkTrim);
        colliders.push(rectCollider({ x0: tx - tw / 2, x1: roomMaxX - 0.06, z0: tz - td / 2, z1: tz + td / 2 }));
        for (let i = 0; i < 3; i++) kit.cyl(0.06, 0.07, 0.16, 8, kit.plain(pick(ART_COLORS, v + i * 0.19), { roughness: 0.7 }), tx - tw * 0.25 + i * 0.13, fy + 0.89, tz + td * 0.25);
        break;
      }
      case 'storage': {
        const unitD = Math.min(0.5, uw * 0.4);
        const sx = roomMaxX - 0.1 - unitD / 2;
        kit.box(unitD, 2.0, ud, roomWood, sx, fy + 1.0, rz0 + ud / 2);
        const count = Math.max(1, Math.floor(ud / 0.95));
        for (let i = 0; i < count; i++) {
          const pz = rz0 + (ud * (i + 0.5)) / count;
          kit.plane(Math.min(0.9, ud / count - 0.06), 1.8, kit.basic(bookshelfTexture(), 0.78), roomMaxX - 0.1 - unitD - 0.015, fy + 1.02, pz, 0, -PI / 2, 0);
        }
        colliders.push(rectCollider({ x0: roomMaxX - 0.1 - unitD, x1: roomMaxX - 0.06, z0: rz0, z1: rz0 + ud }));
        const cols = [p.accent, '#b9975b', '#8a6a4b', p.wallDark];
        for (let i = 0; i < 3; i++) {
          const s = 0.3 + (i % 2) * 0.08;
          kit.box(s, s * 0.8, s, kit.plain(cols[(Math.floor(v * 4) + i) % 4], { roughness: 0.85 }), rx0 + 0.22 + (i % 2) * 0.32, fy + s * 0.4, rz1 - 0.3 - i * 0.38);
        }
        colliders.push(rectCollider({ x0: rx0, x1: rx0 + 0.75, z0: rz1 - 1.35, z1: rz1 - 0.05 }));
        break;
      }
    }
  }

  /* ---------------------- Themed ground-floor dressing -------------------- */

  /**
   * Wainscot panelling, dado and picture rails, a stepped cornice, pilasters,
   * panelled window aprons and a fitted floor for any hall whose GROUND_FINISH
   * names its materials: dark wood for a bar, checker tile for a deli, marble
   * and brass for a bank, deep carpet and gold trim for a picture house.
   */
  function dressGroundFloor(style: GroundPlan['style'], freeLeftSpan: number): void {
    // Every place gets panelled walls, trim and a fitted floor: themed fronts
    // use their own finish table; other halls derive one from the house palette.
    const hardW = style === 'sacred' || style === 'gallery' || style === 'civic';
    const pat = spec.floorMaterial === 'marble' ? 'marble' : spec.floorMaterial === 'carpet' ? 'carpet' : spec.floorMaterial === 'tile' ? 'tiles' : 'planks';
    const fin: GroundFinish = GROUND_FINISH[style] ?? {
      floor: spec.floorMaterial,
      wall: spec.wallMaterial,
      floorCol: p.floor,
      wallCol: p.wall,
      wainscot: hardW ? 'stone' : 'wood',
      wainscotCol: hardW ? '#c8bda8' : p.wood,
      wainscotH: style === 'sacred' || style === 'gallery' ? 1.22 : 1.05,
      trimCol: pat === 'marble' || pat === 'carpet' ? p.metal : p.wallDark,
      pattern: pat,
      patternA: pat === 'marble' ? p.wallDark : p.floor,
      patternB: pat === 'planks' ? p.wood : pat === 'marble' ? p.metal : p.wallDark,
      accent: p.accent,
    };
    const lowH = Math.min(fin.wainscotH, Math.max(0.8, H - 1.05));
    const trimMat = kit.plain(fin.trimCol, { roughness: 0.4, metalness: 0.35 });
    const panelSet = fin.wainscot === 'wood' ? lib.wood : fin.wainscot === 'tile' ? lib.tile : fin.wainscot === 'stone' ? lib.facades.stone : fin.wainscot === 'marble' ? lib.marble : lib.paver;
    const panelOpts = { roughness: fin.wainscot === 'marble' ? 0.3 : 0.62, normalScale: fin.wainscot === 'marble' ? 0.3 : 0.6 };
    const panel = (len: number): THREE.MeshStandardMaterial =>
      kit.pbr(`wainscot-${fin.wainscot}`, panelSet, Math.max(0.4, len / 1.6), Math.max(0.3, lowH / 1.6), fin.wainscotCol, panelOpts);
    const stileMat = kit.plain(fin.wainscotCol, { roughness: 0.5, metalness: fin.wainscot === 'marble' ? 0.12 : 0.04 });
    const wallZ = -D / 2;
    // Wainscot skin on the back and side walls.
    kit.plane(W, lowH, panel(W), 0, lowH / 2, wallZ + 0.036);
    kit.plane(D, lowH, panel(D), -W / 2 + 0.036, lowH / 2, 0, 0, PI / 2, 0);
    kit.plane(D, lowH, panel(D), W / 2 - 0.036, lowH / 2, 0, 0, -PI / 2, 0);
    // Baseboard, dado rail, mid rail and raised stiles.
    kit.box(W, 0.16, 0.07, trimMat, 0, 0.08, wallZ + 0.035);
    kit.box(0.07, 0.16, D, trimMat, -W / 2 + 0.035, 0.08, 0);
    kit.box(0.07, 0.16, D, trimMat, W / 2 - 0.035, 0.08, 0);
    kit.box(W, 0.06, 0.078, trimMat, 0, lowH + 0.03, wallZ + 0.039);
    kit.box(0.078, 0.06, D, trimMat, -W / 2 + 0.039, lowH + 0.03, 0);
    kit.box(0.078, 0.06, D, trimMat, W / 2 - 0.039, lowH + 0.03, 0);
    const midY = 0.16 + (lowH - 0.16) * 0.55;
    kit.box(W - 0.1, 0.035, 0.022, stileMat, 0, midY, wallZ + 0.047);
    kit.box(0.022, 0.035, D - 0.1, stileMat, -W / 2 + 0.047, midY, 0);
    kit.box(0.022, 0.035, D - 0.1, stileMat, W / 2 - 0.047, midY, 0);
    const nStileBack = Math.max(2, Math.round(W / 1.15));
    for (let i = 0; i <= nStileBack; i++) {
      const x = -W / 2 + 0.12 + ((W - 0.24) * i) / nStileBack;
      kit.box(0.085, lowH - 0.2, 0.022, stileMat, x, 0.16 + (lowH - 0.2) / 2, wallZ + 0.047);
    }
    const nStileSide = Math.max(2, Math.round(D / 1.15));
    for (let i = 0; i <= nStileSide; i++) {
      const z = -D / 2 + 0.12 + ((D - 0.24) * i) / nStileSide;
      kit.box(0.022, lowH - 0.2, 0.085, stileMat, -W / 2 + 0.047, 0.16 + (lowH - 0.2) / 2, z);
      kit.box(0.022, lowH - 0.2, 0.085, stileMat, W / 2 - 0.047, 0.16 + (lowH - 0.2) / 2, z);
    }
    // Picture rail high on the wall, below the cornice.
    if (H >= 3.2) {
      const railY = H - 0.62;
      kit.box(W, 0.05, 0.045, trimMat, 0, railY, wallZ + 0.0225);
      kit.box(0.045, 0.05, D, trimMat, -W / 2 + 0.0225, railY, 0);
      kit.box(0.045, 0.05, D, trimMat, W / 2 - 0.0225, railY, 0);
    }
    // Stepped cornice under the existing crown moulding.
    for (const [cy, ch, ct] of [[H - 0.3, 0.055, 0.085], [H - 0.25, 0.05, 0.125]] as Array<[number, number, number]>) {
      kit.box(W, ch, ct, trimMat, 0, cy, wallZ + ct / 2);
      kit.box(ct, ch, D, trimMat, -W / 2 + ct / 2, cy, 0);
      kit.box(ct, ch, D, trimMat, W / 2 - ct / 2, cy, 0);
    }
    // Pilasters: back corners, the free back wall left of the stair, and bays along the side walls.
    const pilT = 0.075;
    const pilH = Math.max(0.6, H - 0.46);
    const pilY = 0.16 + pilH / 2;
    const backPil = (x: number): void => {
      kit.box(0.26, pilH, pilT, stileMat, x, pilY, wallZ + pilT / 2);
      kit.box(0.34, 0.3, pilT + 0.035, trimMat, x, 0.15, wallZ + (pilT + 0.035) / 2);
      kit.box(0.34, 0.16, pilT + 0.04, trimMat, x, H - 0.4, wallZ + (pilT + 0.04) / 2);
    };
    const sidePil = (sx: -1 | 1, z: number): void => {
      kit.box(pilT, pilH, 0.26, stileMat, sx * (W / 2 - pilT / 2), pilY, z);
      kit.box(pilT + 0.035, 0.3, 0.34, trimMat, sx * (W / 2 - (pilT + 0.035) / 2), 0.15, z);
      kit.box(pilT + 0.04, 0.16, 0.34, trimMat, sx * (W / 2 - (pilT + 0.04) / 2), H - 0.4, z);
    };
    backPil(-W / 2 + 0.19);
    backPil(W / 2 - 0.19);
    if (freeLeftSpan >= 1.45) backPil(shaft.xTop - 0.66);
    const nSidePil = Math.max(1, Math.floor((D - 0.9) / 4.2));
    for (let i = 0; i <= nSidePil; i++) {
      const z = -D / 2 + 0.5 + ((D - 1.0) * i) / nSidePil;
      sidePil(-1, z);
      sidePil(1, z);
    }
    // Fitted floor: patterned overlay, then an inset border that matches the place.
    if (fin.pattern === 'checker' || fin.pattern === 'planks' || fin.pattern === 'tiles') {
      const a = fin.patternA ?? fin.floorCol;
      const b = fin.patternB ?? '#000000';
      const tex = canvasTexture(`floor-${fin.pattern}-${code}`, 256, 256, (ctx) => {
        const rnd = mulberry32(spec.seed * 7.3 + fin.pattern.length * 1.7);
        ctx.fillStyle = a;
        ctx.fillRect(0, 0, 256, 256);
        if (fin.pattern === 'checker') {
          ctx.fillStyle = b;
          ctx.fillRect(0, 0, 128, 128);
          ctx.fillRect(128, 128, 128, 128);
          for (let i = 0; i < 4; i++) {
            ctx.fillStyle = `rgba(255,255,255,${0.03 + rnd() * 0.05})`;
            ctx.fillRect((i % 2) * 128 + 7, Math.floor(i / 2) * 128 + 7, 114, 114);
          }
          ctx.strokeStyle = 'rgba(0,0,0,0.24)';
          ctx.lineWidth = 3;
          for (const q of [0, 128, 256]) {
            ctx.beginPath(); ctx.moveTo(q, 0); ctx.lineTo(q, 256); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(0, q); ctx.lineTo(256, q); ctx.stroke();
          }
        } else if (fin.pattern === 'planks') {
          for (let i = 0; i < 4; i++) {
            const px = i * 64;
            ctx.fillStyle = a;
            ctx.fillRect(px, 0, 64, 256);
            ctx.globalAlpha = 0.12 + rnd() * 0.26;
            ctx.fillStyle = b;
            ctx.fillRect(px, 0, 64, 256);
            ctx.globalAlpha = 1;
            for (let k = 0; k < 5; k++) {
              ctx.fillStyle = `rgba(255,236,205,${0.03 + rnd() * 0.04})`;
              ctx.fillRect(px + 5 + rnd() * 54, rnd() * 256, 1.6, 26 + rnd() * 70);
            }
            ctx.fillStyle = 'rgba(14,8,4,0.46)';
            ctx.fillRect(px, ((i * 0.37 + 0.18) % 1) * 256, 64, 3);
            ctx.fillRect(px, 0, 2.5, 256);
          }
        } else {
          for (let i = 0; i < 2; i++) {
            for (let j = 0; j < 2; j++) {
              ctx.globalAlpha = 0.05 + rnd() * 0.12;
              ctx.fillStyle = b;
              ctx.fillRect(i * 128, j * 128, 128, 128);
              ctx.globalAlpha = 1;
              ctx.fillStyle = `rgba(255,255,255,${0.03 + rnd() * 0.04})`;
              ctx.fillRect(i * 128 + 9, j * 128 + 9, 110, 110);
            }
          }
          ctx.strokeStyle = 'rgba(24,20,16,0.32)';
          ctx.lineWidth = 4;
          for (const q of [0, 128, 256]) {
            ctx.beginPath(); ctx.moveTo(q, 0); ctx.lineTo(q, 256); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(0, q); ctx.lineTo(256, q); ctx.stroke();
          }
        }
      });
      const unitX = fin.pattern === 'checker' ? 1.0 : 1.2;
      const unitZ = fin.pattern === 'planks' ? 2.4 : unitX;
      const fmat = kit.textured(tex, W / unitX, D / unitZ, { roughness: fin.pattern === 'checker' ? 0.42 : 0.6, metalness: 0.04 });
      kit.plane(W, D, fmat, 0, 0.006, 0, -PI / 2);
      const borderMat = kit.plain(b, { roughness: 0.55, metalness: 0.04 });
      for (const [bw, bd, bx, bz] of [[W, 0.24, 0, -D / 2 + 0.12], [W, 0.24, 0, D / 2 - 0.12], [0.24, D - 0.48, -W / 2 + 0.12, 0], [0.24, D - 0.48, W / 2 - 0.12, 0]] as Array<[number, number, number, number]>) {
        kit.plane(bw, bd, borderMat, bx, 0.009, bz, -PI / 2);
      }
    } else if (fin.pattern === 'carpet') {
      const dark = kit.plain(fin.patternB ?? fin.floorCol, { roughness: 0.95 });
      const gold = kit.plain(fin.trimCol, { roughness: 0.42, metalness: 0.45 });
      for (const [bw, bd, bx, bz] of [[W, 0.44, 0, -D / 2 + 0.22], [W, 0.44, 0, D / 2 - 0.22], [0.44, D - 0.88, -W / 2 + 0.22, 0], [0.44, D - 0.88, W / 2 - 0.22, 0]] as Array<[number, number, number, number]>) {
        kit.plane(bw, bd, dark, bx, 0.009, bz, -PI / 2);
      }
      for (const [bw, bd, bx, bz] of [[W - 0.92, 0.06, 0, -D / 2 + 0.5], [W - 0.92, 0.06, 0, D / 2 - 0.5], [0.06, D - 1.0, -W / 2 + 0.5, 0], [0.06, D - 1.0, W / 2 - 0.5, 0]] as Array<[number, number, number, number]>) {
        kit.plane(bw, bd, gold, bx, 0.011, bz, -PI / 2);
      }
    } else {
      const dark = kit.plain(fin.patternA ?? '#4a3a2a', { roughness: 0.24, metalness: 0.08 });
      const inlay = kit.plain(fin.patternB ?? fin.trimCol, { roughness: 0.26, metalness: 0.85 });
      for (const [bw, bd, bx, bz] of [[W, 0.46, 0, -D / 2 + 0.23], [W, 0.46, 0, D / 2 - 0.23], [0.46, D - 0.92, -W / 2 + 0.23, 0], [0.46, D - 0.92, W / 2 - 0.23, 0]] as Array<[number, number, number, number]>) {
        kit.plane(bw, bd, dark, bx, 0.008, bz, -PI / 2);
      }
      for (const [bw, bd, bx, bz] of [[W - 0.98, 0.055, 0, -D / 2 + 0.55], [W - 0.98, 0.055, 0, D / 2 - 0.55], [0.055, D - 1.1, -W / 2 + 0.55, 0], [0.055, D - 1.1, W / 2 - 0.55, 0]] as Array<[number, number, number, number]>) {
        kit.plane(bw, bd, inlay, bx, 0.011, bz, -PI / 2);
      }
      for (const [bw, bd, bx, bz] of [[W - 1.32, 0.05, 0, -D / 2 + 0.73], [W - 1.32, 0.05, 0, D / 2 - 0.73], [0.05, D - 1.56, -W / 2 + 0.73, 0], [0.05, D - 1.56, W / 2 - 0.73, 0]] as Array<[number, number, number, number]>) {
        kit.plane(bw, bd, dark, bx, 0.009, bz, -PI / 2);
      }
    }
    // Dark ceiling wash for bars and picture houses (keeps the stair opening).
    if (fin.ceilCol && H >= 2.75) addHoledPlane('ceil', H - 0.03, lib.ceiling, fin.ceilCol, `ceil-${style}`, 2.3, { roughness: 0.95 });
    // Exposed joists across the front of timber-and-plaster shops.
    if (fin.beams && H >= 2.85) {
      const beamMat = kit.plain(p.wallDark, { roughness: 0.78 });
      const bz0 = storeyCount > 1 ? shaft.zFront + 1.35 : -D / 2;
      for (let z = bz0 + 0.55; z < innerZ - 0.25; z += 1.55) kit.box(W - 0.04, 0.15, 0.13, beamMat, 0, H - 0.105, z);
    }
    // Panelled aprons under the shop windows, capped with a timber sill board.
    for (const b of spec.bays ?? []) {
      const x0 = Math.max(-W / 2 + 0.06, b.x0 + 0.04);
      const x1 = Math.min(W / 2 - 0.06, b.x1 - 0.04);
      const ah = b.y0 - 0.02;
      if (x1 - x0 < 0.5 || ah < 0.25) continue;
      kit.plane(x1 - x0, ah, panel(x1 - x0), (x0 + x1) / 2, ah / 2, D / 2 - 0.036, 0, PI, 0);
      kit.box(x1 - x0 + 0.04, 0.055, 0.1, trimMat, (x0 + x1) / 2, b.y0 + 0.005, D / 2 - 0.052);
      const ns = Math.max(1, Math.round((x1 - x0) / 1.0));
      for (let i = 0; i <= ns; i++) {
        const px = x0 + 0.06 + ((x1 - x0 - 0.12) * i) / ns;
        kit.box(0.08, Math.max(0.1, ah - 0.12), 0.022, stileMat, px, 0.04 + (ah - 0.12) / 2, D / 2 - 0.047);
      }
    }
  }

  /* ------------------------------ Ground floor ----------------------------- */

  /**
   * Purpose halls: the real New York building uses (banks, hotels, theatres,
   * churches, libraries, post halls, galleries, schools, clinics, restaurants)
   * each get their own ground-floor scene. Every piece checks the free floor
   * so a hall always fits the house it belongs to.
   */
  const SHOP_STYLES = new Set<GroundPlan['style']>(['shop', 'cafe', 'deli', 'books', 'boutique', 'pizzeria', 'bar', 'bakery', 'florist', 'produce']);
  /**
   * Half-width of the clear walking aisle from the door. Narrow rooms trim the
   * aisle so both wings beside it keep usable floor for counters and furniture.
   */
  const corridorHalf = storeyCount > 1 ? clamp(W * 0.16 + 0.05, 0.72, 0.95) : clamp(W * 0.12 + 0.2, 0.56, 0.95);

  function furnishPurposeHall(style: GroundPlan['style'], gPlan: FloorPlan, freeLeftSpan: number): void {
    const v = groundPlan.variant;
    // The street door opens inward across the left wing. In tight rooms the wing beside the stair
    // cannot hold the table grid, so keep the aisle-side wing on the open right for the nook.
    const tightWing = storeyCount > 1 && D / 2 - 0.34 - (shaft.zFront + 1.35) < 1.5;
    const side = groundPlan.flip && !tightWing ? 1 : -1;
    // 4 mm slack on the clearance keeps items that stand exactly on the zone edge (rows that start at the stair guard) from being rejected by float rounding.
    const place = (x0: number, x1: number, z0: number, z1: number, pad = 0.4): boolean => gPlan.take(x0, x1, z0, z1, Math.max(0, pad - 0.004));
    const block = (x0: number, x1: number, z0: number, z1: number): void => {
      groundColliders.push(rectCollider({ x0, x1, z0, z1 }));
    };
    const stone = kit.pbr('hall-stone', lib.marble, 2.0, 0.8, '#e4ddd1', { roughness: 0.3, metalness: 0.05 });
    const wood = kit.pbr('hall-wood', lib.wood, 2.2, 0.8, p.wood, { roughness: 0.5 });
    const cloth = kit.plain(pick(['#7a3d34', '#36556b', '#4c6244', '#5a4a6b', p.accent], v), { roughness: 0.92 });
    const cloth2 = kit.plain(pick(['#38506a', '#55613f', '#7b4b63', '#6a4a38', '#8f3b2f'], v), { roughness: 0.92 });
    const paper = kit.plain('#efe9dc', { roughness: 0.9 });
    const warm = kit.glowing('#ffd39a', 2.4, '#2a2118');
    const green = kit.glowing('#4fbf8a', 2.2, '#0e2418');
    const art = (tag: string): THREE.Texture => artTexture(`hall-${tag}-${code}`, p.ceiling, pick(ART_COLORS, v + tag.length * 0.11), p.wallDark, p.accent);

    const counter = (x0: number, x1: number, z0: number, z1: number, body: THREE.Material, top: THREE.Material): void => {
      const cx = (x0 + x1) / 2;
      const cz = (z0 + z1) / 2;
      const cw = x1 - x0;
      const cl = z1 - z0;
      // Recessed toe kick, bevelled carcass, panelled aisle front and a bull-nosed top.
      kit.box(cw - 0.1, 0.13, cl - 0.06, darkTrim, cx, 0.065, cz);
      kit.bevelBox(cw - 0.02, 0.9, cl - 0.02, 0.022, body, cx, 0.57, cz);
      kit.bevelBox(cw + 0.14, 0.075, cl + 0.12, 0.03, top, cx, 1.04, cz);
      const frontX = side > 0 ? x0 : x1;
      const nPanel = Math.max(1, Math.round(cl / 0.72));
      for (let i = 0; i < nPanel; i++) {
        kit.bevelBox(0.03, 0.62, cl / nPanel - 0.12, 0.012, body, frontX - side * 0.012, 0.58, z0 + (cl * (i + 0.5)) / nPanel);
      }
      kit.box(cw - 0.16, 0.56, 0.03, cloth2, cx, 0.52, z1 + 0.02);
      block(x0, x1, z0, z1);
    };
    const chair = (x: number, z: number, dir: 1 | -1, mat: THREE.Material): void => {
      hiPolyChair(kit, x, 0, z, dir > 0 ? 0 : PI, mat, darkTrim);
      block(x - 0.24, x + 0.24, z - 0.24, z + 0.24);
    };
    const table = (x: number, z: number, w: number, d: number, top: THREE.Material): void => {
      hiPolyTable(kit, x, z, w, d, 0.79, top, darkTrim);
    };
    const poster = (texture: THREE.Texture, x: number, y: number, z: number, w: number, h: number, ry: number): void => {
      const nx = Math.sin(ry);
      const nz = Math.cos(ry);
      // Bevelled frame, pale mat liner and the print proud of the wall.
      kit.bevelBox(w + 0.14, h + 0.14, 0.055, 0.018, darkTrim, x + nx * 0.02, y, z + nz * 0.02, ry);
      kit.bevelBox(w + 0.045, h + 0.045, 0.06, 0.012, paper, x + nx * 0.032, y, z + nz * 0.032, ry);
      kit.plane(w, h, kit.basic(texture, 1.0), x + nx * 0.064, y, z + nz * 0.064, 0, ry, 0);
    };
    const shelf = (x: number, z: number, len: number, h: number, ry: number): void => {
      const c = Math.cos(ry);
      const s = Math.sin(ry);
      const off = (lx: number, lz: number): [number, number] => [x + lx * c + lz * s, z - lx * s + lz * c];
      // Carcass with a plinth, moulded cornice, front pilasters and a raised book plane.
      kit.bevelBox(0.34, h, len, 0.022, wood, x, h / 2, z, ry);
      kit.bevelBox(0.4, 0.13, len + 0.08, 0.02, wood, x, 0.065, z, ry);
      kit.bevelBox(0.42, 0.075, len + 0.14, 0.026, darkTrim, x, h + 0.02, z, ry);
      kit.bevelBox(0.38, 0.1, len + 0.08, 0.03, wood, x, h - 0.1, z, ry);
      const [fx, fz] = off(0, 0.176);
      kit.plane(len - 0.14, h - 0.24, kit.basic(bookshelfTexture(), 0.95), fx, h / 2 + 0.03, fz, 0, ry, 0);
      for (const lx of [-len / 2 + 0.035, len / 2 - 0.035]) {
        const [sx, sz] = off(lx, 0.162);
        kit.bevelBox(0.075, h - 0.08, 0.075, 0.022, wood, sx, h / 2 + 0.02, sz, ry);
      }
      // A pair of books left on the cornice.
      if (len >= 1.2) {
        const [bx, bz] = off(len * 0.28, 0.02);
        kit.bevelBox(0.26, 0.035, 0.19, 0.012, kit.plain('#7a3a32', { roughness: 0.82 }), bx, h + 0.075, bz, ry + 0.2);
        kit.bevelBox(0.22, 0.03, 0.16, 0.012, paper, bx, h + 0.108, bz, ry - 0.08);
      }
    };

    // Shared materials for the shop themes (café, deli, bookshop, florist, cinema ...).
    const glassMat = kit.glass();
    const glowC = (c: string, i = 1.9, base = '#1a1612'): THREE.Material => kit.glowing(c, i, base);
    const ovenGlow = glowC('#ffb04a', 2.0, '#2a1608');
    const coolBlue = glowC('#cfeaff', 1.15, '#16242c');
    const cakeCols = ['#d99a4c', '#c9763a', '#e8c27a', '#8a4a2c'];

    // --- Fit zone: the free floor the stair leaves around the door aisle. ---
    const aisleHalf = corridorHalf;
    const stripX1 = W / 2 - 0.3;
    const stripW = stripX1 - aisleHalf;
    const frontZ0 = storeyCount > 1 ? shaft.zFront + 1.35 : -D / 2 + 0.3;
    const frontZ1 = innerZ;
    const frontD = frontZ1 - frontZ0;
    const sidePad = stripW >= 1.35 ? 0.4 : 0.14;
    /** Longest side-wall piece that fits between the stair landing and the street wall. */
    const fitLen = (want: number, min: number): number => Math.max(min, Math.min(want, frontD - sidePad - 0.02));
    /** Width and wall-side start of a counter (or any piece) across the free strip. */
    const stripFit = (wantW: number, minW = 0.55): { cw: number; xWall: number } => {
      const cw = Math.min(wantW, Math.max(minW, stripW - sidePad - 0.02));
      return { cw, xWall: side > 0 ? stripX1 - cw : -stripX1 };
    };
    /** Tight front rooms (about 5 m deep) get a closer table footprint so two chairs still fit. */
    const tightFront = frontD < 2.05;
    const bSlot = tightFront ? 1.4 : 1.68;
    const bPad = tightFront ? 0.065 : 0.13;
    const bHalf = tightFront ? 0.7 : 0.78;
    const bChair = tightFront ? 0.43 : 0.54;
    /** Small café/bakery table (0.56 m) with two chairs facing each other. */
    const bistro = (x: number, z: number, topMat: THREE.Material, seatA: THREE.Material, seatB: THREE.Material, pad = bPad): boolean => {
      if (!place(x - 0.36, x + 0.36, z - bHalf, z + bHalf, pad)) return false;
      table(x, z, 0.56, 0.56, topMat);
      chair(x, z - bChair, 1, seatA);
      chair(x, z + bChair, -1, seatB);
      return true;
    };
    /** Row centres along z in a z-range of the front zone, back to front. */
    const frontRows = (slot: number, pad: number, maxRows = 8, gap = 0.16, zStart = frontZ0, zEnd = frontZ1): number[] => {
      const out: number[] = [];
      for (let z = zStart + pad + slot / 2; z + slot / 2 <= zEnd + 0.02 && out.length < maxRows; z += slot + gap) out.push(z);
      return out;
    };
    /** Column centres across the free strip: pad-aware, spreads out in wide rooms. */
    const stripCols = (opp: number, slot: number, pad: number, maxCols = 4, gap = Math.max(slot + 0.55, 2 * pad + 0.06)): number[] => {
      const lo = aisleHalf + pad + slot / 2;
      const hi = stripX1 - pad - slot / 2;
      if (hi < lo - 0.02) return [];
      const n = Math.min(maxCols, 1 + Math.floor((hi - lo + 0.06) / (slot + gap)));
      const out: number[] = [];
      for (let i = 0; i < n; i++) out.push(opp * (n === 1 ? (lo + hi) / 2 : lo + ((hi - lo) * i) / (n - 1)));
      return out;
    };
    const tableRows = (maxRows = 8, zEnd = frontZ1): number[] => frontRows(bSlot, bPad, maxRows, tightFront ? 0.1 : 0.16, frontZ0, zEnd);
    const tableCols = (opp: number, maxCols = 4): number[] => stripCols(opp, 0.72, Math.max(0.1, bPad), maxCols);
    /** True when a room is too tight for the regular table grid, so the opposite wing needs a nook. */
    const noTableGrid = (opp: number): boolean => tableRows(8).length === 0 || tableCols(opp).length === 0;

    /** Floating wall shelf on the wing wall, with goods standing on it. */
    const nookShelf = (opp: number, y: number, len: number, zc: number, goods: 'cups' | 'jars' | 'bread' | 'bottles' | 'plants' | 'books' | 'shoes' | 'boxes', tag = 0): void => {
      const x = opp * (W / 2 - 0.12);
      // Bull-nosed timber shelf on curved brackets.
      kit.bevelBox(0.22, 0.035, len, 0.012, wood, x, y, zc);
      for (const dz of [-len / 2 + 0.08, len / 2 - 0.08]) {
        kit.bevelBox(0.15, 0.026, 0.03, 0.008, darkTrim, x + opp * 0.03, y - 0.03, zc + dz);
        kit.tube([
          [x - opp * 0.085, y - 0.03, zc + dz],
          [x - opp * 0.04, y - 0.11, zc + dz],
          [x + opp * 0.045, y - 0.09, zc + dz],
          [x + opp * 0.075, y - 0.04, zc + dz],
        ], 0.011, darkTrim, 0, 0, 0, 8, 6);
      }
      const span = Math.max(0.12, len - 0.18);
      const step = goods === 'books' ? 0.2 : goods === 'bread' ? 0.17 : goods === 'shoes' ? 0.16 : 0.15;
      const n = Math.max(1, Math.floor(span / step) + 1);
      const face = x - opp * 0.025;
      const baseY = y + 0.018;
      for (let i = 0; i < n; i++) {
        const iz = zc - span / 2 + (n === 1 ? span / 2 : (span * i) / (n - 1));
        const k = i + tag;
        if (goods === 'cups') {
          const cm = kit.plain(['#efe9dc', '#d9c9a8', '#c9795a', '#e8dfc8'][k % 4], { roughness: 0.45 });
          const cup = (cy: number): void => {
            kit.lathe([[0.0, 0], [0.03, 0], [0.036, 0.012], [0.04, 0.07], [0.037, 0.074], [0.033, 0.066], [0.03, 0.014], [0.0, 0.01]], 14, cm, face, baseY + cy, iz);
            kit.torus(0.02, 0.006, cm, face - opp * 0.036, baseY + cy + 0.04, iz, 0, 0, 0, PI * 1.4, 6, 10);
          };
          cup(0.004);
          if (i % 3 === 1) cup(0.08);
          if (i % 4 === 2) kit.lathe([[0.0, 0.0], [0.06, 0.0], [0.072, 0.008], [0.074, 0.015], [0.05, 0.018], [0.0, 0.012]], 16, paper, face, baseY, iz);
        } else if (goods === 'jars') {
          const fill = 0.05 + (k % 3) * 0.02;
          kit.lathe([[0.0, 0], [0.044, 0], [0.05, 0.012], [0.05, 0.13], [0.04, 0.15], [0.042, 0.16], [0.0, 0.16]], 14, glassMat, face, baseY, iz);
          kit.cyl(0.04, 0.04, fill, 12, kit.plain(['#c94a3a', '#e0b45a', '#6a9a3a', '#e8dcc0'][k % 4], { roughness: 0.8 }), face, baseY + 0.02 + fill / 2, iz);
          kit.lathe([[0.0, 0], [0.044, 0], [0.045, 0.02], [0.03, 0.028], [0.0, 0.03]], 14, darkTrim, face, baseY + 0.158, iz);
        } else if (goods === 'bread') {
          const bm = kit.plain(['#c98a45', '#b8743a', '#e0b06a', '#a8683a'][k % 4], { roughness: 0.85 });
          kit.sphere(0.078, bm, face, baseY + 0.055, iz, 1.12, 0.78, 1.28);
          for (const so of [-0.032, 0.032]) kit.box(0.1, 0.012, 0.018, kit.plain('#efd9ae', { roughness: 0.9 }), face + opp * 0.012, baseY + 0.112, iz + so);
        } else if (goods === 'bottles') {
          const bm = kit.plain(['#3f7a4a', '#8a3a2c', '#c9a03a', '#4a2c5a', '#d9d2c4', '#2f5a7a'][k % 6], { roughness: 0.22, metalness: 0.05 });
          const bh = 0.2 + (k % 3) * 0.035;
          kit.lathe([[0.0, 0], [0.034, 0], [0.036, 0.012], [0.036, bh * 0.62], [0.028, bh * 0.82], [0.013, bh * 0.92], [0.013, bh + 0.055], [0.016, bh + 0.06], [0.0, bh + 0.062]], 14, bm, face, baseY, iz);
          kit.cyl(0.0375, 0.0375, 0.065, 14, kit.plain(k % 2 ? '#e8dcc0' : '#2a1c14', { roughness: 0.8 }), face, baseY + bh * 0.36, iz);
        } else if (goods === 'plants') {
          kit.lathe([[0.0, 0], [0.035, 0], [0.045, 0.015], [0.052, 0.085], [0.05, 0.1], [0.042, 0.09], [0.04, 0.02], [0.0, 0.012]], 12, kit.plain(i % 2 ? '#b9aa96' : '#4b3d32', { roughness: 0.75 }), face, baseY, iz);
          for (let l = 0; l < 4; l++) {
            const a = l * 1.6 + k * 0.7;
            addLeaf(kit, kit.plain(['#2f6b44', '#3f8450', '#4f9a5a'][(k + l) % 3], { roughness: 0.86 }), face + Math.sin(a) * 0.02, baseY + 0.075, iz + Math.cos(a) * 0.02, 0.14 + (l % 2) * 0.045, 0.06, a, 0.5, 0.15);
          }
        } else if (goods === 'books') {
          const bw = 0.13 + (k % 2) * 0.03;
          const bh = 0.16 + (k % 3) * 0.025;
          const bm = kit.plain(['#6d2b25', '#28455f', '#355c44', '#76582f', '#4c3159', '#8e3d2c'][k % 6], { roughness: 0.78 });
          kit.bevelBox(0.1, bh, bw, 0.012, bm, face, baseY + bh / 2, iz, 0, 0, (k % 3 - 1) * 0.045);
          kit.box(0.012, bh * 0.2, bw * 0.8, paper, face - opp * 0.052, baseY + bh * 0.72, iz);
        } else if (goods === 'shoes') {
          const sm = kit.plain(['#7a3a2a', '#2f3b46', '#8a7a64', '#3f2a20', '#b5443b', '#e8e2d4'][k % 6], { roughness: 0.6 });
          for (const so of [-0.048, 0.048]) {
            kit.bevelBox(0.24, 0.065, 0.085, 0.03, sm, face - opp * 0.03, baseY + 0.036, iz + so);
            kit.bevelBox(0.1, 0.05, 0.08, 0.024, sm, face - opp * 0.02, baseY + 0.082, iz + so + 0.01);
            kit.box(0.25, 0.014, 0.09, kit.plain('#e6dcc8', { roughness: 0.8 }), face - opp * 0.03, baseY + 0.006, iz + so);
          }
        } else {
          const bh = 0.1 + (k % 2) * 0.06;
          const bm = kit.plain(['#c94a3d', '#d8a53c', '#4c8f5e', '#e8e2d4', '#2f6fb0'][k % 5], { roughness: 0.65 });
          kit.bevelBox(0.16, bh, 0.13, 0.018, bm, face, baseY + bh / 2, iz);
          kit.box(0.17, bh * 0.22, 0.025, paper, face, baseY + bh * 0.55, iz);
        }
      }
      if (goods === 'plants') {
        for (const dz of [-len * 0.28, len * 0.28]) {
          addLeaf(kit, kit.plain('#3f8450', { roughness: 0.86 }), x - opp * 0.06, y + 0.02, zc + dz, 0.22, 0.09, opp > 0 ? -PI / 2 : PI / 2, 0.62, 0.1);
        }
      }
    };

    /** Small window two-top with one chair, facing the street. */
    const nookBistro = (kind: GroundPlan['style'], x: number, z: number, seed: number): void => {
      const topMat = kind === 'cafe' ? stone : wood;
      table(x, z, 0.56, 0.5, topMat);
      chair(x, z - 0.47, 1, seed % 2 ? cloth2 : cloth);
      block(x - 0.28, x + 0.28, z - 0.25, z + 0.25);
      if (kind === 'pizzeria') {
        kit.box(0.5, 0.01, 0.44, kit.plain('#b8392f', { roughness: 0.9 }), x, 0.8, z);
        kit.cyl(0.025, 0.03, 0.08, 8, brass, x + 0.12, 0.845, z - 0.08);
        kit.sphere(0.032, glowC('#ffd08a', 2.2, '#33231a'), x + 0.12, 0.93, z - 0.08);
        kit.cyl(0.04, 0.045, 0.09, 8, kit.plain('#8f6a3a', { roughness: 0.7 }), x - 0.1, 0.845, z + 0.08);
        return;
      }
      kit.cyl(0.075, 0.075, 0.012, 12, paper, x - 0.1, 0.796, z + 0.06);
      kit.cyl(0.034, 0.028, 0.065, 8, kind === 'cafe' ? paper : wood, x - 0.1, 0.834, z + 0.06);
      if (kind === 'bakery') {
        kit.cyl(0.08, 0.08, 0.014, 12, paper, x + 0.12, 0.797, z - 0.04);
        kit.sphere(0.06, kit.plain('#d9a05a', { roughness: 0.85 }), x + 0.12, 0.85, z - 0.04, 1.25, 0.7, 1.25);
      } else {
        kit.cyl(0.022, 0.03, 0.11, 8, kit.plain('#7a8f7a', { roughness: 0.4 }), x + 0.15, 0.875, z + 0.08);
        kit.sphere(0.05, kit.plain(['#e8879a', '#f0c04a', '#f2f0e8'][seed % 3], { roughness: 0.85 }), x + 0.15, 0.955, z + 0.08);
      }
    };

    /**
     * Fill the wing opposite the counter when the room is too small for the
     * regular table grid. Every piece is checked against the floor plan, so a
     * tiny room gets a proper little nook (table, shelf, plant) instead of a
     * bare wing beside the stair.
     */
    const fillWingNook = (kind: GroundPlan['style'], opp: number): boolean => {
      const wingW = stripX1 - aisleHalf;
      if (wingW < 0.5 || frontD < 0.7 || H < 2.3) return false;
      const before = gPlan.taken.length;
      const wx = opp * (stripX1 - Math.min(0.37, wingW * 0.45));
      const wallX = opp * (W / 2 - 0.07);
      const ry = opp > 0 ? -PI / 2 : PI / 2;
      const zMidW = (frontZ0 + frontZ1) / 2;
      const shelfLen = Math.min(frontD - 0.16, 2.8);

      if (kind === 'cafe' || kind === 'bakery' || kind === 'pizzeria') {
        let zT = frontZ1 - 0.035 - 0.25;
        let tables = 0;
        for (let i = 0; i < 4; i++, zT -= 1.0) {
          if (zT - 0.71 < frontZ0 + 0.025) break;
          if (!place(wx - 0.28, wx + 0.28, zT - 0.71, zT + 0.25, 0.025)) break;
          nookBistro(kind, wx, zT, i + Math.floor(v * 5));
          tables++;
        }
        if (tables > 0) {
          if (kind === 'bakery') {
            nookShelf(opp, Math.min(H - 0.5, 1.26), shelfLen, zMidW, 'bread', 1);
          } else {
            nookShelf(opp, 1.38, shelfLen, zMidW, kind === 'cafe' ? 'cups' : 'jars', 1);
            if (H >= 3.0) nookShelf(opp, 1.74, shelfLen, zMidW, kind === 'cafe' ? 'jars' : 'bottles', 4);
            if (kind === 'cafe' && H >= 2.95) poster(art('cafe-nook'), wallX, Math.min(2.42, H - 0.55), zMidW, 0.52, 0.64, ry);
          }
          if (H >= 2.75) addPendant(kit, wx, frontZ1 - 0.62, H - 0.06, 0.34, '#ffd08a', 3.0, 0.76);
        }
        return gPlan.taken.length > before;
      }

      if (kind === 'bar') {
        const zH = frontZ1 - 0.32;
        if (place(wx - 0.3, wx + 0.3, zH - 0.66, zH + 0.3, 0.025)) {
          kit.cyl(0.035, 0.035, 1.02, 8, black, wx, 0.51, zH);
          kit.cyl(0.3, 0.3, 0.05, 14, wood, wx, 1.04, zH);
          kit.cyl(0.2, 0.2, 0.04, 12, black, wx, 0.03, zH);
          kit.cyl(0.03, 0.034, 0.08, 8, paper, wx + 0.1, 1.1, zH + 0.04);
          kit.sphere(0.05, glowC('#ffd08a', 2.0, '#33231a'), wx - 0.1, 1.11, zH);
          const zS = zH - 0.47;
          kit.cyl(0.018, 0.018, 0.62, 6, brass, wx, 0.31, zS);
          kit.cyl(0.17, 0.17, 0.05, 12, brass, wx, 0.02, zS);
          kit.cyl(0.19, 0.2, 0.1, 12, kit.plain('#6a2a24', { roughness: 0.85 }), wx, 0.68, zS);
          block(wx - 0.3, wx + 0.3, zS - 0.2, zH + 0.3);
        }
        nookShelf(opp, 1.3, shelfLen, zMidW, 'bottles', 2);
        if (H >= 2.95) nookShelf(opp, 1.64, shelfLen, zMidW, 'bottles', 5);
        if (!compact && H >= 2.75) addPendant(kit, wx, zH - 0.1, H - 0.06, 0.5, '#ffcf8a', 2.7, 0.8);
        return gPlan.taken.length > before;
      }

      if (kind === 'books') {
        const bh = clamp(H - 0.75, 1.45, 2.1);
        const depth = 0.34;
        const bl = Math.max(0.45, Math.min(frontD - 0.08, 3.0));
        const bx0 = opp > 0 ? W / 2 - 0.33 - depth : -W / 2 + 0.33;
        const cx = bx0 + depth / 2;
        if (!place(bx0, bx0 + depth, zMidW - bl / 2, zMidW + bl / 2, 0.025)) return false;
        kit.box(depth, bh, bl, wood, cx, bh / 2, zMidW);
        kit.plane(bl - 0.1, bh - 0.14, kit.basic(bookshelfTexture(), 0.95), cx - opp * (depth / 2 + 0.006), bh / 2 + 0.04, zMidW, 0, -opp * PI / 2, 0);
        kit.box(depth + 0.06, 0.07, bl + 0.08, darkTrim, cx, bh + 0.035, zMidW);
        kit.box(depth + 0.02, 0.09, bl + 0.02, darkTrim, cx, 0.045, zMidW);
        for (const ez of [zMidW - bl / 2 + 0.025, zMidW + bl / 2 - 0.025]) kit.box(depth + 0.02, bh, 0.05, darkTrim, cx, bh / 2, ez);
        block(bx0, bx0 + depth, zMidW - bl / 2, zMidW + bl / 2);
        // Globe and a small stack of books on top of the low case.
        if (H - bh >= 0.62) {
          const ty = bh + 0.07;
          kit.cyl(0.1, 0.12, 0.05, 10, brass, cx, ty + 0.025, zMidW - bl * 0.26);
          kit.cyl(0.025, 0.03, 0.08, 6, brass, cx, ty + 0.08, zMidW - bl * 0.26);
          kit.sphere(0.13, kit.plain('#3f7a8a', { roughness: 0.5 }), cx, ty + 0.26, zMidW - bl * 0.26);
          for (let i = 0; i < 3; i++) kit.box(0.2, 0.035, 0.26 - i * 0.03, kit.plain(['#8a3a2c', '#28455f', '#76582f'][i], { roughness: 0.8 }), cx, ty + 0.018 + i * 0.036, zMidW + bl * 0.2, (i - 1) * 0.18);
          if (H >= 2.95) poster(art('books-nook'), wallX, Math.min(2.38, H - 0.58), zMidW, 0.56, 0.7, ry);
        }
        return true;
      }

      if (kind === 'boutique') {
        if (frontD < 0.9) return false;
        const railX = opp * (stripX1 - 0.27);
        const len = Math.max(0.55, frontD - 0.14);
        const z0 = frontZ0 + 0.07;
        if (!place(railX - 0.27, railX + 0.27, z0, z0 + len, 0.025)) return false;
        const pal = ['#d9c7a2', '#b85a4a', '#4a6a8a', '#e8e2d4', '#5a4a6a', '#c9905a', '#3f5a4a'];
        for (const ez of [z0 + 0.05, z0 + len - 0.05]) {
          kit.cyl(0.024, 0.024, 1.74, 8, brass, railX, 0.87, ez);
          kit.box(0.4, 0.04, 0.1, brass, railX, 0.03, ez);
        }
        kit.cyl(0.022, 0.022, len, 8, brass, railX, 1.72, z0 + len / 2, PI / 2, 0, 0);
        const n = Math.max(2, Math.floor((len - 0.18) / 0.19));
        for (let i = 0; i < n; i++) {
          const gh = 0.66 + ((i * 5) % 3) * 0.12;
          kit.box(0.42, gh, 0.1, kit.plain(pal[(i + Math.floor(v * 7)) % pal.length], { roughness: 0.9 }), railX, 1.7 - gh / 2, z0 + 0.14 + (i * (len - 0.28)) / Math.max(1, n - 1));
          kit.cyl(0.015, 0.015, 0.03, 6, brass, railX, 1.705, z0 + 0.14 + (i * (len - 0.28)) / Math.max(1, n - 1), 0, 0, PI / 2);
        }
        // Shoe boxes below the rail and a handbag shelf above it.
        for (let i = 0; i < 2; i++) kit.box(0.32, 0.12, 0.34, kit.plain(pal[(i + 3) % pal.length], { roughness: 0.85 }), railX, 0.06 + i * 0.125, z0 + len - 0.26 - i * 0.02);
        if (H >= 2.75) nookShelf(opp, 2.08, shelfLen, zMidW, 'shoes', 2);
        block(railX - 0.27, railX + 0.27, z0, z0 + len);
        return true;
      }

      if (kind === 'deli') {
        const crateW = Math.min(0.56, wingW - 0.14);
        let zC = frontZ1 - 0.05 - 0.38;
        let crates = 0;
        for (let i = 0; i < 3; i++, zC -= 0.8) {
          if (zC - 0.38 < frontZ0 + 0.03) break;
          if (!place(wx - crateW / 2, wx + crateW / 2, zC - 0.38, zC + 0.38, 0.025)) break;
          kit.box(crateW, 0.4, 0.68, wood, wx, 0.2, zC);
          kit.box(crateW - 0.1, 0.07, 0.56, kit.plain('#c9a45a', { roughness: 0.9 }), wx, 0.42, zC);
          const fruitCols = [['#b83a2e', '#e09a3a', '#7a9a3a'], ['#e8b23a', '#c94a3a', '#5a9a4a'], ['#7a3a8a', '#d9534a', '#8fb23a']][i % 3];
          for (let f = 0; f < 4; f++) kit.sphere(0.075, kit.plain(fruitCols[f % 3], { roughness: 0.8 }), wx - crateW * 0.28 + f * (crateW * 0.185), 0.5, zC + ((f % 2) - 0.5) * 0.2);
          if (wingW >= 0.95) {
            kit.box(crateW - 0.12, 0.26, 0.54, wood, wx, 0.63, zC + 0.02);
            for (let f = 0; f < 4; f++) kit.sphere(0.065, kit.plain(fruitCols[(f + 1) % 3], { roughness: 0.8 }), wx - crateW * 0.24 + f * (crateW * 0.16), 0.79, zC + 0.02);
          }
          block(wx - crateW / 2, wx + crateW / 2, zC - 0.38, zC + 0.38);
          crates++;
        }
        if (crates === 0) return false;
        nookShelf(opp, 1.32, shelfLen, zMidW, 'jars', 1);
        if (H >= 2.9) nookShelf(opp, 1.68, shelfLen, zMidW, 'boxes', 3);
        if (H >= 2.75) addPendant(kit, wx, frontZ1 - 0.62, H - 0.06, 0.36, '#fff0d2', 3.0, 0.78);
        return true;
      }

      // Florist and produce market: a tiered display stand along the wing wall.
      const flower = kind === 'florist';
      const standW = Math.min(0.5, wingW - 0.18);
      const len = Math.max(0.45, Math.min(frontD - 0.12, 3.2));
      const z0 = frontZ0 + 0.06;
      if (standW < 0.3 || !place(opp > 0 ? W / 2 - 0.32 - standW : -W / 2 + 0.32, opp > 0 ? W / 2 - 0.32 : -W / 2 + 0.32 + standW, z0, z0 + len, 0.025)) return false;
      const sx = opp * (W / 2 - 0.32 - standW / 2);
      const cols = flower ? ['#d9534a', '#e8879a', '#f0c04a', '#f2f0e8', '#9a6ac9', '#e8794a'] : ['#c9402e', '#e8962e', '#f0c53a', '#6a9a3a', '#7a3a8a', '#d9534a'];
      const greens = ['#3f7a46', '#4f8f54', '#2f5e3a'];
      kit.box(standW, 0.34, len, wood, sx, 0.17, z0 + len / 2);
      kit.box(standW * 0.56, 0.36, len, wood, sx + opp * standW * 0.2, 0.52, z0 + len / 2);
      const n = Math.max(2, Math.floor(len / 0.5));
      for (let i = 0; i < n; i++) {
        const bz = z0 + 0.25 + (i * (len - 0.5)) / Math.max(1, n - 1);
        const high = i % 2 === 0;
        const bx = sx + opp * standW * (high ? 0.2 : 0.24);
        const by = high ? 0.89 : 0.51;
        const c1 = cols[(i + Math.floor(v * 6)) % cols.length];
        const c2 = cols[(i + 2) % cols.length];
        if (flower) {
          kit.cyl(0.105, 0.08, 0.24, 10, kit.plain(i % 3 === 0 ? '#8a8f96' : '#4a5a66', { roughness: 0.4, metalness: 0.5 }), bx, by + 0.12, bz);
          kit.cyl(0.015, 0.015, 0.3, 5, kit.plain(greens[i % 3], { roughness: 0.9 }), bx, by + 0.38, bz);
          for (let k = 0; k < 3; k++) kit.sphere(0.09, kit.plain(k === 0 ? c1 : k === 1 ? c2 : greens[(i + k) % 3], { roughness: 0.85 }), bx + (k - 1) * 0.07, by + 0.52 + (k % 2) * 0.05, bz + ((k % 2) - 0.5) * 0.07);
        } else {
          kit.box(Math.min(0.46, standW * 0.5), 0.2, 0.46, kit.plain('#b08a5a', { roughness: 0.9 }), bx, by + 0.1, bz);
          for (let k = 0; k < 4; k++) kit.sphere(0.07, kit.plain(k % 2 ? c1 : c2, { roughness: 0.8 }), bx - 0.09 + (k % 2) * 0.18, by + 0.24, bz - 0.09 + Math.floor(k / 2) * 0.18);
        }
      }
      block(sx - standW / 2, sx + standW / 2, z0, z0 + len);
      nookShelf(opp, 1.5, shelfLen, (frontZ0 + frontZ1) / 2 + 0.0, flower ? 'plants' : 'jars', 2);
      if (H >= 2.95) nookShelf(opp, 1.86, shelfLen, (frontZ0 + frontZ1) / 2, flower ? 'plants' : 'boxes', 5);
      if (flower && H >= 2.75) {
        // Hanging basket over the display.
        const hz = z0 + len * 0.6;
        kit.cyl(0.012, 0.012, 0.46, 5, darkTrim, sx, H - 0.3, hz);
        kit.cyl(0.11, 0.08, 0.14, 10, kit.plain('#8a6a4a', { roughness: 0.8 }), sx, H - 0.57, hz);
        for (let k = 0; k < 5; k++) kit.sphere(0.07, kit.plain(cols[(k + 1) % cols.length], { roughness: 0.85 }), sx + Math.cos(k * 1.26) * 0.09, H - 0.46 + (k % 2) * 0.03, hz + Math.sin(k * 1.26) * 0.09);
        kit.sphere(0.06, kit.plain('#3f7a46', { roughness: 0.9 }), sx + 0.05, H - 0.66, hz + 0.04, 0.8, 1.9, 0.9);
      }
      return true;
    };

    if (style === 'cafe') {
      const taken0 = gPlan.taken.length;
      const len = fitLen(clamp(D * (0.34 + v * 0.12), 1.6, 5.2), 0.85);
      const { cw, xWall: bx0 } = stripFit(0.95);
      const bz0 = frontZ1 - len;
      const cx = bx0 + cw / 2;
      const zc = bz0 + len / 2;
      if (place(bx0, bx0 + cw, bz0, bz0 + len, sidePad)) {
        counter(bx0, bx0 + cw, bz0, bz0 + len, wood, stone);
        // Espresso machine, grinder, cups and a lit pastry case on the bar.
        const md = Math.min(0.66, len - 0.1);
        const zM = bz0 + 0.05 + md / 2;
        kit.box(Math.min(0.44, cw * 0.56), 0.4, md, steel, cx, 1.28, zM);
        kit.box(Math.min(0.48, cw * 0.6), 0.06, md + 0.04, darkTrim, cx, 1.51, zM);
        kit.box(0.05, 0.16, Math.min(0.4, md * 0.62), warm, cx - side * Math.min(0.24, cw * 0.34), 1.34, zM);
        let zNext = zM + md / 2 + 0.14;
        if (zNext + 0.16 < bz0 + len) {
          kit.box(0.28, 0.42, 0.28, black, cx, 1.29, zNext);
          kit.cyl(0.09, 0.11, 0.22, 10, glassMat, cx, 1.61, zNext);
          zNext += 0.38;
        }
        if (zNext + 0.08 < bz0 + len) {
          for (let i = 0; i < 3; i++) kit.cyl(0.045, 0.055, 0.12, 8, paper, cx + side * (0.1 - i * 0.07), 1.14, zNext);
        }
        if (len >= 2.35) {
          const pd = Math.min(0.86, len * 0.34);
          const pz = bz0 + len - 0.12 - pd / 2;
          kit.box(cw * 0.83, 0.05, pd, brass, cx, 1.1, pz);
          kit.box(cw * 0.76, 0.36, pd - 0.06, glassMat, cx, 1.31, pz);
          kit.box(cw * 0.66, 0.06, pd - 0.16, glowC('#ffe0b0', 1.25), cx, 1.15, pz);
          const np = Math.min(4, Math.max(2, Math.round(pd / 0.24)));
          for (let i = 0; i < np; i++) kit.sphere(0.08, kit.plain(cakeCols[i % 4], { roughness: 0.8 }), cx + (i - (np - 1) / 2) * Math.min(0.16, (cw * 0.5) / np), 1.3, pz + ((i % 2) - 0.5) * 0.18);
        }
        // Chalk menu board on the wall above the bar.
        const wallX = side > 0 ? W / 2 - 0.075 : -W / 2 + 0.075;
        const mbw = Math.min(1.9, Math.max(0.8, len * 0.72));
        const mby = Math.min(2.16, H - 0.78);
        kit.box(0.06, 0.86, mbw + 0.08, darkTrim, wallX - side * 0.01, mby, zc);
        kit.box(0.05, 0.74, mbw, kit.plain('#1f1b17', { roughness: 0.82 }), wallX - side * 0.055, mby, zc);
        for (let i = 0; i < 4; i++) kit.box(0.02, 0.045, mbw * (0.62 - 0.07 * (i % 2)), paper, wallX - side * 0.085, mby + 0.25 - i * 0.16, zc);
      }
      // Café tables on the other side of the aisle, down the whole free strip.
      const cafeTable = (tx: number, tz: number): void => {
        if (!bistro(tx, tz, stone, cloth, cloth2)) return;
        kit.cyl(0.045, 0.04, 0.1, 8, paper, tx + 0.12, 0.85, tz - 0.08);
        kit.cyl(0.03, 0.026, 0.07, 8, paper, tx - 0.12, 0.835, tz + 0.1);
      };
      for (const tz of tableRows(8)) for (const tx of tableCols(-side)) cafeTable(tx, tz);
      // Big rooms: more café tables on the free floor behind the counter.
      if (bz0 - frontZ0 >= 2.2) for (const tz of tableRows(5, bz0 - 0.45)) for (const tx of tableCols(side, 3)) cafeTable(tx, tz);
      // Tight rooms: a window two-top, wall shelves and a plant fill the wing beside the stair.
      if (noTableGrid(-side)) fillWingNook('cafe', -side);
      if (!compact && gPlan.taken.length > taken0) {
        addPendant(kit, cx, bz0 + len * 0.3, H - 0.06, 0.46, '#ffd08a', 3.0, clamp(W / 13, 0.8, 1.1));
        if (len >= 2.6) addPendant(kit, cx, bz0 + len * 0.74, H - 0.06, 0.46, '#ffd08a', 3.0, clamp(W / 13, 0.8, 1.1));
      }
      if (gPlan.taken.length > taken0) {
        addPlantIfFree(gPlan, side < 0 ? W / 2 - 0.72 : -W / 2 + 0.72, frontZ1 - 0.5, 0.8, 0);
        addBackOrFrontSign('CAFÉ', 'COFFEE · ESPRESSO · PASTRIES', '#ffe2b0', 'rgba(20,12,8,0.84)', true, freeLeftSpan);
      }
      return;
    }

    if (style === 'deli') {
      const len = fitLen(clamp(D * (0.36 + v * 0.12), 1.6, 5.4), 0.85);
      const { cw, xWall: bx0 } = stripFit(1.0);
      const bz0 = frontZ1 - len;
      const cx = bx0 + cw / 2;
      const zc = bz0 + len / 2;
      if (place(bx0, bx0 + cw, bz0, bz0 + len, sidePad)) {
        counter(bx0, bx0 + cw, bz0, bz0 + len, kit.plain('#d9d2c2', { roughness: 0.6 }), steel);
        // Refrigerated display case with lit trays of food.
        const cd = Math.max(0.42, len - 0.4);
        kit.box(cw * 0.72, 0.5, cd, glassMat, cx, 1.36, zc);
        kit.box(cw * 0.62, 0.03, Math.max(0.3, cd - 0.1), glowC('#fff0cf', 1.2), cx, 1.13, zc);
        kit.box(cw * 0.66, 0.05, cd + 0.06, warm, cx, 1.62, zc);
        const foods = ['#b8503c', '#d98a5a', '#e8cf9a', '#8a9a54', '#c9a05a', '#e6dcc4'];
        const trays = Math.max(1, Math.min(6, Math.floor((len - 0.5) / 0.36)));
        for (let i = 0; i < trays; i++) {
          const tz = trays === 1 ? zc : bz0 + 0.42 + (i * (len - 0.84)) / (trays - 1);
          kit.box(cw * 0.48, 0.07, Math.max(0.18, Math.min(0.3, (len - 0.84) / trays - 0.05)), kit.plain(foods[i % foods.length], { roughness: 0.85 }), cx, 1.2, tz);
          for (let k = 0; k < 3; k++) kit.sphere(0.05, kit.plain(foods[(i + k + 1) % foods.length], { roughness: 0.8 }), cx - cw * 0.18 + k * cw * 0.18, 1.27, tz);
        }
        if (len >= 1.5) kit.box(Math.min(0.4, cw * 0.5), 0.34, 0.28, kit.plain('#8f979e', { metalness: 0.7, roughness: 0.35 }), cx, 1.25, bz0 + len - 0.17);
        // Shelves of goods on the wall above the counter.
        const mx = side > 0 ? W / 2 - 0.19 : -W / 2 + 0.19;
        const sl = Math.min(2.8, Math.max(0.8, len * 0.66));
        const cols = ['#c94a3a', '#e0b45a', '#3f7a54', '#e9e2d0', '#7a4b8a', '#36624a'];
        const sy0 = len < 1.6 ? 1.74 : 1.56;
        for (let lv = 0; lv < 3; lv++) {
          const sy = sy0 + lv * 0.4;
          if (sy + 0.26 > H - 0.25) break;
          kit.box(0.3, 0.04, sl, wood, mx, sy, zc);
          const n = Math.max(1, Math.floor(sl / 0.4));
          for (let i = 0; i < n; i++) kit.box(0.2, 0.2 + ((i + lv) % 2) * 0.08, 0.22, kit.plain(cols[(i + lv * 2) % 6], { roughness: 0.75 }), mx - side * 0.05, sy + 0.14, zc - sl / 2 + 0.21 + i * 0.4);
        }
      }
      // Opposite side: glowing drinks coolers at the street end, produce crates behind them.
      const rows = frontRows(0.98, 0.1, 10);
      const dCols = stripCols(-side, 0.68, 0.1, 3);
      if (rows.length > 0 && dCols.length > 0) {
        const cz = rows[rows.length - 1];
        for (const ocx of dCols) {
          if (stripW >= 0.9 && place(ocx - 0.28, ocx + 0.28, cz - 0.44, cz + 0.44, 0.1)) {
            kit.box(0.56, 1.95, 0.88, kit.plain('#2a2e33', { metalness: 0.4, roughness: 0.4 }), ocx, 0.975, cz);
            kit.box(0.03, 1.62, 0.72, coolBlue, ocx + side * 0.292, 1.08, cz);
            const cols = ['#d64a3a', '#3f8f54', '#e0b84a', '#4a8fc9'];
            for (let lv = 0; lv < 4; lv++) for (let j = 0; j < 4; j++) kit.box(0.04, 0.24, 0.1, kit.plain(cols[(lv + j) % 4], { roughness: 0.5 }), ocx + side * 0.325, 0.5 + lv * 0.39, cz - 0.24 + j * 0.16);
            block(ocx - 0.28, ocx + 0.28, cz - 0.44, cz + 0.44);
          }
          for (let r = rows.length - 2; r >= 0; r--) {
            const crZ = rows[r];
            const cw2 = 0.66;
            if (!place(ocx - cw2 / 2, ocx + cw2 / 2, crZ - 0.38, crZ + 0.38, 0.08)) continue;
            kit.box(cw2, 0.4, 0.68, wood, ocx, 0.2, crZ);
            kit.box(cw2 - 0.1, 0.07, 0.56, kit.plain('#c9a45a', { roughness: 0.9 }), ocx, 0.42, crZ);
            for (let i = 0; i < 4; i++) kit.sphere(0.075, kit.plain(['#b83a2e', '#e09a3a', '#7a9a3a'][i % 3], { roughness: 0.8 }), ocx - cw2 * 0.28 + i * (cw2 * 0.185), 0.5, crZ + ((i % 2) - 0.5) * 0.2);
            if (stripW >= 1.3) {
              kit.box(cw2 - 0.12, 0.3, 0.56, wood, ocx, 0.66, crZ + 0.02);
              for (let i = 0; i < 4; i++) kit.sphere(0.07, kit.plain(['#e8b23a', '#c94a3a', '#5a9a4a'][i % 3], { roughness: 0.8 }), ocx - cw2 * 0.24 + i * (cw2 * 0.16), 0.86, crZ + 0.02 + ((i % 2) - 0.5) * 0.16);
            }
            block(ocx - cw2 / 2, ocx + cw2 / 2, crZ - 0.38, crZ + 0.38);
          }
        }
      }
      if (noTableGrid(-side)) fillWingNook('deli', -side);
      if (!compact && len >= 0.85) addPendant(kit, cx, bz0 + len * 0.5, H - 0.06, 0.42, '#fff0d2', 3.0, clamp(W / 13, 0.85, 1.15));
      addBackOrFrontSign('DELI & GROCERY', 'COLD CUTS · SANDWICHES · MARKET', '#ffe9b8', 'rgba(12,22,14,0.84)', false, freeLeftSpan);
      return;
    }

    if (style === 'books') {
      const taken0 = gPlan.taken.length;
      const hgt = Math.min(H - 0.35, 2.7);
      const sx = side > 0 ? stripX1 - 0.22 : -stripX1 + 0.22;
      const len = Math.max(0.55, Math.min(Math.min(3.8, D * (0.3 + v * 0.08)), frontD - sidePad - 0.06));
      const z1 = frontZ1 - 0.04;
      const z0 = z1 - len;
      if (place(sx - 0.2, sx + 0.2, z0, z1, sidePad >= 0.4 ? 0.34 : 0.1)) {
        // Bookcase along the side wall, spines facing the room.
        const zc = z0 + len / 2;
        kit.box(0.36, hgt, len, wood, sx, hgt / 2, zc);
        kit.plane(len - 0.12, hgt - 0.16, kit.basic(bookshelfTexture(), 0.95), sx - side * 0.185, hgt / 2 + 0.04, zc, 0, -side * PI / 2, 0);
        kit.box(0.42, 0.08, len + 0.1, darkTrim, sx, hgt + 0.04, zc);
        kit.box(0.4, 0.1, len + 0.04, darkTrim, sx, 0.05, zc);
        for (const ez of [z0 + 0.03, z1 - 0.03]) kit.box(0.4, hgt, 0.06, darkTrim, sx, hgt / 2, ez);
        block(sx - 0.2, sx + 0.2, z0, z1);
      }
      // Second bookcase on the back wall, left of the stair (wide rooms only).
      if (freeLeftSpan >= 1.95 && H >= 2.5) {
        const bw = clamp(Math.min(freeLeftSpan - 0.9, 1.7), 0.8, 1.7);
        const bxw = -W / 2 + 0.36;
        if (place(bxw, bxw + bw, -D / 2 + 0.34, -D / 2 + 0.7, 0.28)) {
          kit.box(bw, hgt, 0.36, wood, bxw + bw / 2, hgt / 2, -D / 2 + 0.52);
          kit.plane(bw - 0.1, hgt - 0.14, kit.basic(bookshelfTexture(), 0.96), bxw + bw / 2, hgt / 2 + 0.03, -D / 2 + 0.71);
          kit.box(bw + 0.08, 0.08, 0.42, darkTrim, bxw + bw / 2, hgt + 0.04, -D / 2 + 0.52);
          block(bxw, bxw + bw, -D / 2 + 0.34, -D / 2 + 0.7);
        }
      }
      // Reading tables with a lamp, books and two chairs down the strips.
      const tw = Math.min(0.72, Math.max(0.5, stripW - 0.5));
      let tables = 0;
      const readTable = (tx: number, tz: number): void => {
        if (!place(tx - 0.42, tx + 0.42, tz - bHalf, tz + bHalf, bPad)) return;
        table(tx, tz, tw, 0.58, wood);
        kit.box(0.3, 0.05, 0.22, kit.plain('#7a3a32', { roughness: 0.8 }), tx - tw * 0.2, 0.815, tz + 0.04);
        kit.box(0.27, 0.04, 0.2, paper, tx - tw * 0.2, 0.86, tz + 0.04, 0.15);
        kit.cyl(0.03, 0.05, 0.3, 8, brass, tx + tw * 0.26, 0.94, tz - 0.08);
        kit.cyl(0.12, 0.08, 0.16, 10, glowC('#ffd9a0', 1.5, '#3a2a18'), tx + tw * 0.26, 1.17, tz - 0.08);
        chair(tx, tz - bChair, 1, cloth);
        chair(tx, tz + bChair, -1, cloth2);
        tables++;
      };
      const bookCols = stripCols(-side, 0.84, Math.max(0.1, bPad), 4);
      for (const tz of tableRows(9)) for (const tx of bookCols) readTable(tx, tz);
      if (z0 - frontZ0 >= 2.2) for (const tz of tableRows(5, z0 - 0.5)) for (const tx of stripCols(side, 0.84, Math.max(0.1, bPad), 3)) readTable(tx, tz);
      // Tight rooms: a low bookcase with a globe and books fills the wing instead of a poster.
      const bookNook = bookCols.length === 0 || tableRows(9).length === 0 ? fillWingNook('books', -side) : false;
      if (!bookNook) poster(art(`books-${code}`), side > 0 ? -W / 2 + 0.08 : W / 2 - 0.08, 1.9, clamp(frontZ0 + 0.6, shaft.zFront + 1.9, frontZ1 - 0.75), 0.72, 1.0, side > 0 ? PI / 2 : -PI / 2);
      if (!compact && tables > 0) addPendant(kit, bookCols[0] ?? -side * (aisleHalf + stripW / 2), clamp(frontZ1 - 0.95, frontZ0 + 0.9, frontZ1 - 0.6), H - 0.06, 0.55, '#ffe0b0', 3.0, clamp(W / 13, 0.85, 1.1));
      if (gPlan.taken.length > taken0) addBackOrFrontSign('BOOKSHOP', 'NEW & USED · RARE FINDS', '#ffe6c2', 'rgba(18,12,8,0.84)', true, freeLeftSpan);
      return;
    }

    if (style === 'boutique') {
      const taken0 = gPlan.taken.length;
      const pal = ['#d9c7a2', '#b85a4a', '#4a6a8a', '#e8e2d4', '#5a4a6a', '#c9905a', '#3f5a4a'];
      // Brass clothes rail with hanging garments along one side.
      const railX = side > 0 ? stripX1 - 0.43 : -stripX1 + 0.43;
      const len = Math.max(0.8, Math.min(clamp(D * (0.3 + v * 0.08), 2.0, 3.8), frontD - sidePad - 0.06));
      const z0 = frontZ1 - 0.05 - len;
      if (place(railX - 0.3, railX + 0.3, z0, z0 + len, sidePad >= 0.4 ? 0.3 : 0.1)) {
        for (const ez of [z0 + 0.06, z0 + len - 0.06]) {
          kit.cyl(0.025, 0.025, 1.72, 8, brass, railX, 0.86, ez);
          kit.box(0.42, 0.04, 0.1, brass, railX, 0.03, ez);
        }
        kit.cyl(0.022, 0.022, len, 8, brass, railX, 1.7, z0 + len / 2, PI / 2, 0, 0);
        const n = Math.max(2, Math.floor((len - 0.2) / 0.2));
        for (let i = 0; i < n; i++) {
          const gh = 0.72 + ((i * 5) % 3) * 0.14;
          kit.box(0.44, gh, 0.1, kit.plain(pal[(i + Math.floor(v * 7)) % pal.length], { roughness: 0.9 }), railX, 1.67 - gh / 2, z0 + 0.15 + (i * (len - 0.3)) / Math.max(1, n - 1));
        }
        block(railX - 0.3, railX + 0.3, z0, z0 + len);
      }
      // Cash wrap with register and shopping bags at the street end of the opposite strip.
      const cw = Math.min(0.8, stripW - sidePad - 0.02);
      const cx0 = -side > 0 ? stripX1 - cw : -stripX1;
      const cz = frontZ1 - 0.52;
      if (cw >= 0.55 && place(cx0, cx0 + cw, cz - 0.45, cz + 0.45, Math.min(sidePad, 0.3))) {
        counter(cx0, cx0 + cw, cz - 0.45, cz + 0.45, kit.plain('#e9e2d6', { roughness: 0.5 }), wood);
        kit.box(Math.min(0.32, cw * 0.5), 0.2, 0.26, black, cx0 + cw / 2, 1.17, cz - 0.1);
        kit.box(0.24, 0.14, 0.03, coolBlue, cx0 + cw / 2, 1.22, cz - 0.24);
        kit.box(0.22, 0.3, 0.12, kit.plain(pal[2], { roughness: 0.85 }), cx0 + cw / 2 - Math.min(0.18, cw * 0.25), 1.2, cz + 0.22);
        kit.box(0.22, 0.26, 0.12, kit.plain(pal[4], { roughness: 0.85 }), cx0 + cw / 2 + Math.min(0.16, cw * 0.22), 1.18, cz + 0.22);
      }
      // Display plinths with folded clothes fill the rest of the opposite strip;
      // tight rooms get a garment rail and shoe shelf on the wing wall instead.
      const pw = Math.min(0.62, stripW - 0.2);
      const plinthRows = frontRows(0.74, 0.12, 8);
      const plinthCols = stripCols(-side, 0.62, 0.12);
      const nookB = plinthRows.length <= 1 || plinthCols.length === 0 ? fillWingNook('boutique', -side) : false;
      for (const pz of nookB ? [] : plinthRows) {
        for (const pcx of nookB ? [] : plinthCols) {
          if (pw < 0.42 || !place(pcx - pw / 2, pcx + pw / 2, pz - pw / 2, pz + pw / 2, 0.1)) continue;
          const k0 = Math.round(pz * 7) + Math.round(v * 10);
          const topY = 0.82 + ((k0 & 1) ? 0.12 : 0);
          kit.box(pw, topY, pw, stone, pcx, topY / 2, pz);
          for (let k = 0; k < 3; k++) kit.box(pw * 0.58, 0.07, pw * 0.48, kit.plain(pal[(k0 + k) % pal.length], { roughness: 0.9 }), pcx, topY + 0.04 + k * 0.075, pz);
          kit.cyl(0.1, 0.12, 0.22, 10, kit.plain(pal[(k0 + 3) % pal.length], { roughness: 0.85 }), pcx + pw * 0.26, topY + 0.12, pz - pw * 0.28);
          block(pcx - pw / 2, pcx + pw / 2, pz - pw / 2, pz + pw / 2);
        }
      }
      // Tall framed mirror on the opposite wall, in front of the panelling.
      const wallSide = -side;
      const mxF = wallSide * (W / 2 - 0.09);
      const mz = clamp(frontZ0 + frontD * 0.45, shaft.zFront + 1.9, frontZ1 - 0.95);
      if (!nookB && frontD >= 1.6) {
        kit.box(0.05, 1.86, 0.8, brass, mxF, 1.5, mz);
        kit.box(0.03, 1.7, 0.64, kit.plain('#d7e6ee', { roughness: 0.08, metalness: 0.85 }), mxF - wallSide * 0.035, 1.5, mz);
      }
      if (gPlan.taken.length > taken0) {
        addPlantIfFree(gPlan, side > 0 ? -W / 2 + 0.72 : W / 2 - 0.72, frontZ1 - 0.5, 0.8, 0);
        if (!compact) addPendant(kit, -side * (aisleHalf + stripW / 2), clamp(frontZ0 + frontD * 0.42, shaft.zFront + 2.0, frontZ1 - 0.9), H - 0.06, 0.5, '#ffe2b8', 2.8, clamp(W / 14, 0.8, 1.05));
        addBackOrFrontSign('BOUTIQUE', 'FASHION · ACCESSORIES', '#ffe6d6', 'rgba(18,12,14,0.84)', true, freeLeftSpan);
      }
      return;
    }

    if (style === 'pizzeria') {
      // Brick pizza oven against the back wall, left of the stair (wide rooms only).
      if (freeLeftSpan >= 2.25 && H >= 2.6) {
        const ow = clamp(Math.min(freeLeftSpan - 0.95, 1.7), 0.85, 1.7);
        const ox = -W / 2 + 0.38 + ow / 2;
        const oz = -D / 2 + 0.8;
        if (place(ox - ow / 2, ox + ow / 2, oz - 0.5, oz + 0.5, 0.28)) {
          const brick = kit.plain('#9a4b34', { roughness: 0.88 });
          kit.box(ow + 0.2, 0.9, 1.0, kit.plain('#6a6058', { roughness: 0.9 }), ox, 0.45, oz);
          kit.box(ow, 0.62, 0.86, brick, ox, 1.2, oz);
          kit.box(ow * 0.6, 0.56, 0.74, brick, ox, 1.78, oz - 0.02);
          kit.box(ow * 0.5, 0.36, 0.1, ovenGlow, ox, 1.24, oz + 0.43);
          kit.box(ow * 0.5 + 0.14, 0.07, 0.14, darkTrim, ox, 1.46, oz + 0.44);
          const pipeH = Math.min(0.9, H - 2.05);
          if (pipeH > 0.2) kit.box(0.34, pipeH, 0.34, steel, ox + ow * 0.3, 2.02 + pipeH / 2, oz - 0.1);
          block(ox - ow / 2 - 0.1, ox + ow / 2 + 0.1, oz - 0.5, oz + 0.5);
        }
      }
      // Service counter with a lit warmer case and pizza boxes.
      const len = fitLen(clamp(D * (0.3 + v * 0.1), 1.6, 4.8), 0.85);
      const { cw, xWall: bx0 } = stripFit(0.95);
      const bz0 = frontZ1 - len;
      const cx = bx0 + cw / 2;
      if (place(bx0, bx0 + cw, bz0, bz0 + len, sidePad)) {
        counter(bx0, bx0 + cw, bz0, bz0 + len, wood, stone);
        if (len >= 1.2) {
          const cd = Math.max(0.5, len - 0.75);
          const wz = bz0 + 0.2 + cd / 2;
          kit.box(cw * 0.7, 0.36, cd, glassMat, cx, 1.3, wz);
          kit.box(cw * 0.62, 0.03, Math.max(0.34, cd - 0.08), ovenGlow, cx, 1.13, wz);
          const np = Math.max(1, Math.min(3, Math.floor((len - 0.5) / 0.38)));
          for (let i = 0; i < np; i++) kit.cyl(0.15, 0.15, 0.03, 14, kit.plain('#e2b25a', { roughness: 0.8 }), cx, 1.16, np === 1 ? wz : bz0 + 0.48 + (i * (cd - 0.56)) / (np - 1));
        }
        if (len >= 1.45) {
          const bd = Math.min(0.42, len * 0.28);
          kit.box(Math.min(0.5, cw * 0.55), 0.22, bd, kit.plain('#d9c9a8', { roughness: 0.85 }), cx, 1.2, bz0 + len - 0.06 - bd / 2);
          kit.box(Math.min(0.5, cw * 0.55), 0.2, bd, kit.plain('#c9b590', { roughness: 0.85 }), cx, 1.42, bz0 + len - 0.08 - bd / 2);
        }
      }
      // Small tables with red cloths on the other side.
      const pizzaTable = (tx: number, tz: number): void => {
        if (!bistro(tx, tz, wood, cloth, cloth2)) return;
        kit.box(0.5, 0.012, 0.5, kit.plain('#b8392f', { roughness: 0.9 }), tx, 0.8, tz);
        kit.cyl(0.03, 0.035, 0.1, 8, brass, tx + 0.1, 0.86, tz - 0.08);
        kit.sphere(0.035, glowC('#ffd08a', 2.2, '#33231a'), tx + 0.1, 0.95, tz - 0.08);
      };
      for (const tz of tableRows(8)) for (const tx of tableCols(-side)) pizzaTable(tx, tz);
      if (bz0 - frontZ0 >= 2.2) for (const tz of tableRows(5, bz0 - 0.45)) for (const tx of tableCols(side, 3)) pizzaTable(tx, tz);
      if (noTableGrid(-side)) fillWingNook('pizzeria', -side);
      if (!compact && len >= 0.85) addPendant(kit, cx, bz0 + len * 0.45, H - 0.06, 0.5, '#ffcf8a', 3.0, clamp(W / 14, 0.85, 1.1));
      addBackOrFrontSign('PIZZERIA', 'WOOD-FIRED PIZZA · BY THE SLICE', '#ffe0ae', 'rgba(26,10,8,0.84)', true, freeLeftSpan);
      return;
    }

    if (style === 'bar') {
      const len = fitLen(clamp(D * (0.42 + v * 0.14), 1.8, 7.6), 0.85);
      const { cw, xWall: bx0 } = stripFit(0.8);
      const bz0 = frontZ1 - len;
      const cx = bx0 + cw / 2;
      const zc = bz0 + len / 2;
      if (place(bx0, bx0 + cw, bz0, bz0 + len, sidePad)) {
        counter(bx0, bx0 + cw, bz0, bz0 + len, kit.plain('#3a2218', { roughness: 0.55 }), kit.plain('#2a1f18', { roughness: 0.35, metalness: 0.1 }));
        // Brass foot rail and stools on the aisle side.
        const railX = bx0 + (side > 0 ? -0.12 : cw + 0.12);
        kit.cyl(0.03, 0.03, Math.max(0.4, len - 0.3), 8, brass, railX, 0.16, zc, PI / 2, 0, 0);
        const ns = Math.max(1, Math.min(8, Math.floor((len - 0.25) / 0.72)));
        const seatLeather = kit.plain('#6a2a24', { roughness: 0.82 });
        for (let i = 0; i < ns; i++) {
          const sz = ns === 1 ? zc : bz0 + 0.36 + (i * (len - 0.72)) / (ns - 1);
          const sx = railX + (side > 0 ? -0.28 : 0.28);
          hiPolyStool(kit, sx, sz, 0.73, seatLeather, brass, brass);
        }
        // Back bar: mirror panel and two bottle shelves on the wall.
        const mx = side > 0 ? W / 2 - 0.065 : -W / 2 + 0.065;
        const bl = Math.max(0.5, len - 0.4);
        if (H >= 3.0) {
          const mTop = Math.min(2.72, H - 0.5);
          const mh = Math.max(0.5, mTop - 1.35);
          kit.box(0.05, mh, bl, kit.plain('#7a8a92', { roughness: 0.12, metalness: 0.8 }), mx, 1.35 + mh / 2, zc);
        }
        const bcols = ['#c9a03a', '#3f7a4a', '#8a3a2c', '#d9d2c4', '#4a2c5a', '#c96a3a'];
        for (let lv = 0; lv < 2; lv++) {
          const sy = 1.44 + lv * 0.42;
          kit.box(0.24, 0.04, bl + 0.06, wood, mx - side * 0.13, sy, zc);
          const nb = Math.max(2, Math.min(14, Math.floor((len - 0.45) / 0.15)));
          for (let i = 0; i < nb; i++) {
            const bh = 0.24 + ((i + lv) % 3) * 0.05;
            kit.cyl(0.035, 0.04, bh, 8, kit.plain(bcols[(i + lv * 3) % 6], { roughness: 0.3 }), mx - side * 0.13, sy + 0.02 + bh / 2, bz0 + 0.3 + (i * (len - 0.6)) / Math.max(1, nb - 1));
          }
        }
        // Beer taps and glasses on the bar.
        const nt = len >= 2.2 ? 3 : 2;
        for (let i = 0; i < nt; i++) {
          const tz = bz0 + len * 0.34 + i * 0.15;
          kit.cyl(0.018, 0.018, 0.3, 6, brass, cx, 1.25, tz);
          kit.box(0.04, 0.2, 0.04, black, cx, 1.44, tz);
        }
        const ng = len >= 2.2 ? 3 : 1;
        for (let i = 0; i < ng; i++) kit.cyl(0.04, 0.035, 0.13, 8, paper, cx - side * 0.1, 1.16, bz0 + len * 0.62 + i * 0.14);
      }
      // Neon sign on the opposite wall and high tables down the free strip.
      // In tight rooms the nook bottle shelves own that wall, so the neon hangs above them.
      const tightBar = noTableGrid(-side);
      if (H >= 2.7) {
        const nx = side > 0 ? -W / 2 + 0.085 : W / 2 - 0.085;
        const ny = Math.min(tightBar ? 2.4 : 2.12, H - 0.55);
        kit.plane(Math.min(1.8, Math.max(0.9, len * 0.6)), 0.42, kit.basic(signTexture('BAR', 'COCKTAILS & BEER', '#ffe0a8', '#1a0c0c', true), 1.5), nx, ny, clamp(frontZ0 + 0.9, shaft.zFront + 2.0, frontZ1 - 1.0), 0, side > 0 ? PI / 2 : -PI / 2, 0);
      }
      const highTop = (tx: number, tz: number): void => {
        if (!place(tx - 0.4, tx + 0.4, tz - 0.4, tz + 0.4, 0.14)) return;
        // Turned cast-iron column with a foot ring and a bull-nosed round top.
        kit.lathe([
          [0.0, 0.0], [0.2, 0.0], [0.21, 0.012], [0.19, 0.03], [0.07, 0.055], [0.036, 0.09], [0.03, 0.5],
          [0.05, 0.56], [0.032, 0.62], [0.03, 0.92], [0.07, 0.96], [0.1, 0.99],
        ], 18, black, tx, 0.02, tz);
        kit.lathe([
          [0.0, 0.014], [0.265, 0.014], [0.295, 0.022], [0.305, 0.035], [0.305, 0.05], [0.288, 0.062], [0.25, 0.068], [0.0, 0.068],
        ], 28, wood, tx, 1.0, tz);
        kit.torus(0.15, 0.012, brass, tx, 0.34, tz, PI / 2, 0, 0, PI * 2, 7, 24);
        kit.lathe([[0.0, 0], [0.028, 0], [0.032, 0.012], [0.036, 0.07], [0.0, 0.07]], 14, paper, tx + 0.12, 1.068, tz);
        kit.sphere(0.05, glowC('#ffd08a', 2.0, '#33231a'), tx - 0.1, 1.1, tz);
        block(tx - 0.32, tx + 0.32, tz - 0.32, tz + 0.32);
      };
      for (const tz of frontRows(0.8, 0.14, 14, 0.42)) for (const tx of stripCols(-side, 0.8, 0.14, 3)) highTop(tx, tz);
      if (bz0 - frontZ0 >= 2.2) for (const tz of frontRows(0.8, 0.14, 6, 0.42, frontZ0, bz0 - 0.5)) for (const tx of stripCols(side, 0.8, 0.14, 3)) highTop(tx, tz);
      if (noTableGrid(-side)) fillWingNook('bar', -side);
      if (!compact && len >= 0.85) {
        addPendant(kit, cx, bz0 + len * 0.3, H - 0.06, 0.6, '#ffcf8a', 2.6, clamp(W / 14, 0.8, 1.05));
        if (len >= 3.0) addPendant(kit, cx, bz0 + len * 0.72, H - 0.06, 0.6, '#ffcf8a', 2.6, clamp(W / 14, 0.8, 1.05));
      }
      addBackOrFrontSign('BAR & GRILL', 'COCKTAILS · BEER · OPEN LATE', '#ffd9a0', 'rgba(10,8,8,0.86)', true, freeLeftSpan);
      return;
    }

    if (style === 'bakery') {
      const len = fitLen(clamp(D * (0.38 + v * 0.12), 1.6, 6.8), 0.85);
      const { cw, xWall: bx0 } = stripFit(0.95);
      const bz0 = frontZ1 - len;
      const cx = bx0 + cw / 2;
      const zc = bz0 + len / 2;
      const bread = ['#c98a45', '#b8743a', '#e0b06a', '#a8683a'];
      if (place(bx0, bx0 + cw, bz0, bz0 + len, sidePad)) {
        counter(bx0, bx0 + cw, bz0, bz0 + len, wood, stone);
        // Glass pastry case with trays of loaves and cakes.
        if (len >= 1.2) {
          const cd = Math.max(0.5, len - 0.42);
          kit.box(cw * 0.72, 0.4, cd, glassMat, cx, 1.32, zc);
          kit.box(cw * 0.64, 0.03, Math.max(0.34, cd - 0.1), glowC('#ffe2b4', 1.3), cx, 1.14, zc);
          kit.box(cw * 0.66, 0.05, cd + 0.06, brass, cx, 1.54, zc);
          const trays = Math.max(1, Math.min(12, Math.floor((len - 0.55) / 0.42)));
          for (let i = 0; i < trays; i++) {
            const tz = trays === 1 ? zc : bz0 + 0.42 + (i * (len - 0.84)) / (trays - 1);
            const td = Math.max(0.18, Math.min(0.34, (len - 0.84) / trays));
            kit.box(cw * 0.52, 0.03, td, kit.plain('#d9cdb4', { roughness: 0.8 }), cx, 1.185, tz);
            for (let k = 0; k < 3; k++) kit.sphere(0.075, kit.plain(bread[(i + k) % 4], { roughness: 0.85 }), cx - Math.min(0.14, cw * 0.2) + k * Math.min(0.14, cw * 0.2), 1.25, tz + ((k % 2) - 0.5) * Math.min(0.08, td * 0.3), 1.25, 0.8, 0.9);
          }
        }
        // Wall shelves with loaves behind the counter.
        const mx = side > 0 ? W / 2 - 0.18 : -W / 2 + 0.18;
        const sl = Math.min(4.6, Math.max(0.7, len * 0.66));
        for (let lv = 0; lv < 3; lv++) {
          const sy = 1.64 + lv * 0.4;
          if (sy + 0.22 > H - 0.22) break;
          kit.box(0.28, 0.04, sl, wood, mx, sy, zc);
          const nl = Math.max(2, Math.min(14, Math.floor(sl / 0.3)));
          for (let i = 0; i < nl; i++) kit.sphere(0.08, kit.plain(bread[(i + lv) % 4], { roughness: 0.85 }), mx - side * 0.04, sy + 0.085, zc - sl / 2 + 0.16 + (i * (sl - 0.32)) / Math.max(1, nl - 1), 1.3, 0.8, 0.9);
        }
        // Register and a cake stand.
        if (len >= 1.25) {
          const rw = Math.min(0.34, cw * 0.48);
          kit.box(rw, 0.22, 0.28, black, cx, 1.2, bz0 + len - 0.22);
          kit.box(rw - 0.06, 0.16, 0.03, warm, cx - side * 0.04, 1.3, bz0 + len - 0.37);
        }
        if (len >= 1.05) {
          kit.cyl(0.15, 0.06, 0.05, 12, paper, cx, 1.11, bz0 + 0.22);
          kit.cyl(0.12, 0.12, 0.14, 12, kit.plain('#f0e2c6', { roughness: 0.8 }), cx, 1.21, bz0 + 0.22);
        }
      }
      // Small bistro tables with two chairs down the strips.
      const bakeryTable = (tx: number, tz: number): void => {
        if (!bistro(tx, tz, wood, cloth, cloth2)) return;
        kit.cyl(0.035, 0.03, 0.08, 8, paper, tx, 0.83, tz + 0.08);
      };
      for (const tz of tableRows(8)) for (const tx of tableCols(-side)) bakeryTable(tx, tz);
      if (bz0 - frontZ0 >= 2.2) for (const tz of tableRows(5, bz0 - 0.45)) for (const tx of tableCols(side, 3)) bakeryTable(tx, tz);
      const bakeryNook = noTableGrid(-side) ? fillWingNook('bakery', -side) : false;
      // Wall rack of fresh loaves on the opposite wall (keeps clear of floor tables).
      if (H >= 2.75 && frontD >= 2.6) {
        const ox = -side * (W / 2 - 0.19);
        const rackLen = Math.min(7.0, frontD - 2.6);
        const rzc = frontZ0 + 1.3 + rackLen / 2;
        for (let lv = 0; lv < 3; lv++) {
          const sy = 1.32 + lv * 0.42;
          if (sy + 0.22 > H - 0.3) break;
          kit.box(0.3, 0.04, rackLen, wood, ox, sy, rzc);
          const nb = Math.max(2, Math.min(20, Math.floor(rackLen / 0.32)));
          for (let i = 0; i < nb; i++) kit.sphere(0.085, kit.plain(bread[(i + lv) % 4], { roughness: 0.85 }), ox + side * 0.05, sy + 0.085, rzc - rackLen / 2 + 0.16 + (i * (rackLen - 0.32)) / Math.max(1, nb - 1), 1.3, 0.8, 0.9);
        }
      }
      // The wall print needs the wall clear; in tight rooms the nook bread shelf hangs there instead.
      if (!bakeryNook) poster(art(`bakery-${code}`), side > 0 ? -W / 2 + 0.08 : W / 2 - 0.08, 1.9, clamp(frontZ0 + 0.55, shaft.zFront + 1.95, frontZ1 - 0.75), 0.78, 0.98, side > 0 ? PI / 2 : -PI / 2);
      if (!compact && len >= 0.85) addPendant(kit, cx, bz0 + len * 0.42, H - 0.06, 0.46, '#ffe0b0', 3.0, clamp(W / 14, 0.85, 1.1));
      addBackOrFrontSign('BAKERY', 'FRESH BREAD · CAKES · COFFEE', '#ffe6c0', 'rgba(24,14,8,0.84)', true, freeLeftSpan);
      return;
    }

    if (style === 'florist' || style === 'produce') {
      const taken0 = gPlan.taken.length;
      const flower = style === 'florist';
      const cols = flower ? ['#d9534a', '#e8879a', '#f0c04a', '#f2f0e8', '#9a6ac9', '#e8794a'] : ['#c9402e', '#e8962e', '#f0c53a', '#6a9a3a', '#7a3a8a', '#d9534a'];
      const greens = ['#3f7a46', '#4f8f54', '#2f5e3a'];
      // Tiered stand with buckets of flowers / crates of fruit along one side.
      const standW = clamp(stripW - sidePad - 0.04, 0.55, 1.25);
      const len = Math.max(0.8, Math.min(clamp(D * (0.34 + v * 0.1), 1.8, 7.2), frontD - sidePad - 0.06));
      const sx = side > 0 ? stripX1 - standW / 2 : -stripX1 + standW / 2;
      const z1 = frontZ1 - 0.04;
      const z0 = z1 - len;
      if (place(sx - standW / 2, sx + standW / 2, z0, z1, sidePad >= 0.4 ? 0.3 : 0.1)) {
        kit.box(standW, 0.34, len, wood, sx, 0.17, z0 + len / 2);
        kit.box(standW * 0.56, 0.36, len, wood, sx + side * standW * 0.2, 0.52, z0 + len / 2);
        const n = Math.max(2, Math.floor(len / 0.5));
        for (let i = 0; i < n; i++) {
          const bz = z0 + 0.26 + (i * (len - 0.52)) / Math.max(1, n - 1);
          const high = i % 2 === 0;
          const bx = sx + side * standW * (high ? 0.2 : 0.26);
          const by = high ? 0.89 : 0.51;
          const c1 = cols[(i + Math.floor(v * 6)) % cols.length];
          const c2 = cols[(i + 2) % cols.length];
          if (flower) {
            kit.cyl(0.105, 0.08, 0.24, 10, kit.plain(i % 3 === 0 ? '#8a8f96' : '#4a5a66', { roughness: 0.4, metalness: 0.5 }), bx, by + 0.12, bz);
            kit.cyl(0.015, 0.015, 0.3, 5, kit.plain(greens[i % 3], { roughness: 0.9 }), bx, by + 0.38, bz);
            for (let k = 0; k < 3; k++) kit.sphere(0.09, kit.plain(k === 0 ? c1 : k === 1 ? c2 : greens[(i + k) % 3], { roughness: 0.85 }), bx + (k - 1) * 0.08, by + 0.52 + (k % 2) * 0.05, bz + ((k % 2) - 0.5) * 0.07);
          } else {
            kit.box(Math.min(0.46, standW * 0.5), 0.2, 0.46, kit.plain('#b08a5a', { roughness: 0.9 }), bx, by + 0.1, bz);
            for (let k = 0; k < 4; k++) kit.sphere(0.075, kit.plain(k % 2 ? c1 : c2, { roughness: 0.8 }), bx - 0.1 + (k % 2) * 0.2, by + 0.24, bz - 0.1 + Math.floor(k / 2) * 0.2);
          }
        }
        block(sx - standW / 2, sx + standW / 2, z0, z1);
      }
      // Wrapping / weighing counter at the street end of the opposite strip.
      const cw = Math.min(frontD >= 5 ? 1.5 : 0.8, stripW - 0.3);
      const cx0 = -side > 0 ? stripX1 - cw : -stripX1;
      const cz = frontZ1 - 0.52;
      if (cw >= 0.55 && place(cx0, cx0 + cw, cz - 0.45, cz + 0.45, Math.min(sidePad, 0.26))) {
        counter(cx0, cx0 + cw, cz - 0.45, cz + 0.45, wood, stone);
        const mx = cx0 + cw / 2;
        if (flower) {
          kit.cyl(0.09, 0.09, 0.56, 10, paper, mx - 0.14, 1.17, cz - 0.05, 0, 0, PI / 2);
          for (let i = 0; i < 3; i++) kit.cyl(0.05, 0.05, 0.05, 8, kit.plain(cols[i], { roughness: 0.7 }), mx + 0.16, 1.11, cz + 0.24 - i * 0.1);
        } else {
          kit.cyl(0.14, 0.14, 0.04, 12, steel, mx, 1.11, cz - 0.1);
          kit.cyl(0.03, 0.03, 0.34, 8, steel, mx, 1.28, cz - 0.24);
          kit.box(0.22, 0.1, 0.03, coolBlue, mx, 1.36, cz - 0.26);
          kit.box(0.34, 0.12, 0.42, kit.plain('#5a3a28', { roughness: 0.85 }), mx, 1.14, cz + 0.24);
        }
      }
      // Floor buckets (flowers) or stacked crates (produce) between the stair and the counter.
      const buckets0 = gPlan.taken.length;
      for (const tz of frontRows(0.56, 0.08, 12)) {
        if (tz > cz - 0.55) break;
        for (const fx of stripCols(-side, 0.48, 0.08, 4, 0.3)) {
          if (!place(fx - 0.24, fx + 0.24, tz - 0.27, tz + 0.27, 0.08)) continue;
          const ci = Math.abs(Math.round(tz * 9)) + Math.round(Math.abs(fx) * 3);
          if (flower) {
            kit.cyl(0.15, 0.115, 0.34, 12, kit.plain('#6a7076', { roughness: 0.45, metalness: 0.4 }), fx, 0.17, tz);
            for (let k = 0; k < 4; k++) {
              kit.cyl(0.012, 0.012, 0.56, 5, kit.plain(greens[k % 3], { roughness: 0.9 }), fx + (k - 1.5) * 0.045, 0.58, tz + ((k % 2) - 0.5) * 0.05);
              kit.sphere(0.085, kit.plain(cols[(ci + k) % cols.length], { roughness: 0.85 }), fx + (k - 1.5) * 0.09, 0.9 + (k % 2) * 0.07, tz + ((k % 2) - 0.5) * 0.07);
            }
          } else {
            kit.box(0.48, 0.34, 0.5, wood, fx, 0.17, tz);
            for (let k = 0; k < 4; k++) kit.sphere(0.08, kit.plain(cols[(k + ci * 2) % cols.length], { roughness: 0.8 }), fx - 0.11 + (k % 2) * 0.22, 0.39, tz - 0.11 + Math.floor(k / 2) * 0.22);
            if (stripW >= 1.25) {
              kit.box(0.42, 0.28, 0.44, wood, fx, 0.59, tz + 0.02);
              for (let k = 0; k < 4; k++) kit.sphere(0.07, kit.plain(cols[(k + 3 + ci) % cols.length], { roughness: 0.8 }), fx - 0.09 + (k % 2) * 0.18, 0.78, tz - 0.09 + Math.floor(k / 2) * 0.18);
            }
          }
          block(fx - 0.26, fx + 0.26, tz - 0.27, tz + 0.27);
        }
      }
      // Tight rooms: a tiered display stand on the wing wall, with hanging baskets for flowers.
      if (gPlan.taken.length === buckets0) fillWingNook(style, -side);
      if (gPlan.taken.length > taken0) {
        addPlantIfFree(gPlan, side > 0 ? -W / 2 + 0.72 : W / 2 - 0.72, frontZ1 - 0.5, 0.9, 0);
        if (!compact) addPendant(kit, sx, z0 + len / 2, H - 0.06, 0.42, '#fff0d8', 3.0, clamp(W / 14, 0.85, 1.1));
        if (flower) addBackOrFrontSign('FLORIST', 'FLOWERS · PLANTS · BOUQUETS', '#ffe6ee', 'rgba(14,24,16,0.84)', true, freeLeftSpan);
        else addBackOrFrontSign('PRODUCE MARKET', 'FRUIT · VEGETABLES · FRESH DAILY', '#ffeab0', 'rgba(14,22,10,0.84)', false, freeLeftSpan);
      }
      return;
    }

    if (style === 'cinema') {
      // Auditorium: rows of red seats on the left, facing a lit screen on the back wall.
      const sx0 = -W / 2 + 0.42;
      const sx1 = -1.16;
      const zoneW = sx1 - sx0;
      const nSeat = Math.floor(zoneW / 0.56);
      const pitch = 0.96;
      const seatRed = kit.plain('#a82632', { roughness: 0.9 });
      const seatRed2 = kit.plain('#b42c38', { roughness: 0.9 });
      let rows = 0;
      if (nSeat >= 2) {
        const firstX = sx0 + (zoneW - nSeat * 0.56) / 2 + 0.03;
        for (let z = -D / 2 + 2.85; z <= innerZ - 1.2; z += pitch) {
          if (!place(sx0, sx1, z - 0.3, z + 0.3, 0.14)) continue;
          rows++;
          for (let i = 0; i < nSeat; i++) {
            const px = firstX + i * 0.56 + 0.25;
            // Plush auditorium seat: rounded cushion, padded back shell, armrest with cup holder.
            kit.bevelBox(0.5, 0.15, 0.5, 0.055, seatRed, px, 0.45, z + 0.02);
            kit.bevelBox(0.48, 0.13, 0.46, 0.045, kit.plain('#4a121a', { roughness: 0.85 }), px, 0.28, z + 0.02);
            kit.bevelBox(0.5, 0.62, 0.13, 0.055, i % 2 ? seatRed2 : seatRed, px, 0.8, z - 0.26, 0, -0.1, 0);
            kit.bevelBox(0.5, 0.1, 0.14, 0.04, i % 2 ? seatRed2 : seatRed, px, 1.12, z - 0.33, 0, -0.1, 0);
            kit.bevelBox(0.07, 0.27, 0.5, 0.025, darkTrim, px + 0.27, 0.59, z);
            kit.cyl(0.04, 0.045, 0.035, 12, darkTrim, px + 0.27, 0.735, z + 0.16);
          }
          block(sx0, sx1, z - 0.32, z + 0.28);
        }
      }
      const bx1 = Math.min(sx1, -W / 2 + freeLeftSpan - 0.3);
      if (rows > 0 && bx1 - sx0 >= 1.3) {
        const scx = (sx0 + bx1) / 2;
        const sw = clamp(bx1 - sx0 - 0.35, 1.3, 3.4);
        const sh = clamp(H * 0.42, 1.3, 1.95);
        const sy = clamp(H * 0.56, 1.55, 2.05);
        kit.box(sw + 0.22, sh + 0.22, 0.08, darkTrim, scx, sy, -D / 2 + 0.33);
        kit.box(sw, sh, 0.06, kit.glowing('#dfeaf6', 1.12, '#10161f'), scx, sy, -D / 2 + 0.38);
        kit.box(sw * 0.5, sh * 0.2, 0.03, kit.glowing('#9fc4ea', 1.0, '#10161f'), scx, sy - sh * 0.18, -D / 2 + 0.42);
        kit.box(0.46, 0.44, 0.3, black, scx - sw * 0.3, 0.22, -D / 2 + 0.56);
        kit.box(0.46, 0.44, 0.3, black, scx + sw * 0.3, 0.22, -D / 2 + 0.56);
      }
      // Foyer: concession counter with popcorn machine on the right, near the door.
      const cw = 0.9;
      const len = clamp(D * (0.24 + v * 0.08), 1.5, 3.2);
      const bx0 = W / 2 - 0.34 - cw;
      const bz0 = clamp(innerZ - len - 0.8, shaft.zFront + 2.2, innerZ - len);
      const cx = bx0 + cw / 2;
      const zc = bz0 + len / 2;
      if (place(bx0, bx0 + cw, bz0, bz0 + len, 0.36)) {
        counter(bx0, bx0 + cw, bz0, bz0 + len, kit.plain('#42181f', { roughness: 0.6 }), stone);
        kit.box(cw * 0.72, 0.42, len - 0.4, glassMat, cx, 1.32, zc);
        kit.box(cw * 0.62, 0.03, len - 0.5, warm, cx, 1.13, zc);
        for (let i = 0; i < 4; i++) kit.sphere(0.08, kit.plain('#f2e2b0', { roughness: 0.9 }), cx, 1.24, bz0 + 0.38 + i * 0.26, 1.0, 0.9, 1.0);
        kit.box(0.42, 0.5, 0.42, kit.plain('#b8323c', { roughness: 0.5 }), cx, 1.34, bz0 + len - 0.28);
        kit.box(0.34, 0.3, 0.3, glowC('#ffd98e', 1.5), cx, 1.72, bz0 + len - 0.28);
        for (let i = 0; i < 3; i++) kit.cyl(0.045, 0.035, 0.16, 8, kit.plain(i % 2 ? '#c93a36' : '#e8e2d4', { roughness: 0.6 }), cx - side * 0.12, 1.17, bz0 + 0.3 + i * 0.1);
      }
      // Lit movie posters on both walls, brass rope posts along the aisle.
      poster(art(`cinema-a-${code}`), W / 2 - 0.075, 1.85, clamp(shaft.zFront + 2.3, shaft.zFront + 2.0, innerZ - 0.9), 0.8, 1.15, -PI / 2);
      poster(art(`cinema-b-${code}`), -W / 2 + 0.075, 1.85, clamp(shaft.zFront + 2.2, shaft.zFront + 1.95, innerZ - 0.9), 0.8, 1.15, PI / 2);
      for (const pz of [-D / 2 + 2.7, -D / 2 + 3.7, -D / 2 + 4.7]) {
        if (pz > innerZ - 1.1) continue;
        kit.cyl(0.025, 0.025, 0.95, 8, brass, 1.05, 0.475, pz);
        kit.sphere(0.05, brass, 1.05, 0.98, pz);
        kit.cyl(0.13, 0.15, 0.04, 10, brass, 1.05, 0.02, pz);
      }
      // Low step lights trace both edges of the aisle toward the screen.
      for (let lz = -D / 2 + 2.2; lz <= innerZ - 1.25; lz += 1.15) {
        for (const lx of [-0.84, 0.84]) kit.box(0.08, 0.035, 0.17, kit.glowing('#ffcf8a', 2.0, '#2a2018'), lx, 0.03, lz);
      }
      if (!compact && rows > 0) addPendant(kit, (sx0 + sx1) / 2, clamp(-D / 2 + 4.4, -D / 2 + 2.4, innerZ - 1.4), H - 0.06, 0.55, '#ffcf8a', 2.2, 0.9);
      return;
    }

    if (style === 'bank') {
      // Teller counter along one side with a glass screen, brass rail and ATMs.
      const cw = 1.05;
      const len = clamp(D * (0.4 + v * 0.12), 2.2, 7.5);
      const bx0 = side > 0 ? W / 2 - 0.34 - cw : -W / 2 + 0.34;
      const bx1 = bx0 + cw;
      const bz0 = clamp(shaft.zFront + 2.05, -D / 2 + 2.2, innerZ - len);
      if (place(bx0, bx1, bz0, bz0 + len, 0.42)) {
        const cx = (bx0 + bx1) / 2;
        const zc = bz0 + len / 2;
        kit.box(cw, 1.02, len, stone, cx, 0.51, zc);
        kit.box(cw + 0.14, 0.08, len + 0.12, wood, cx, 1.06, zc);
        kit.box(0.05, 0.76, len, kit.glass(), cx, 1.62, zc);
        kit.box(0.1, 0.07, len + 0.1, brass, cx, 2.03, zc);
        const n = Math.max(2, Math.round(len / 1.2));
        for (let i = 0; i <= n; i++) kit.box(0.07, 1.02, 0.07, brass, cx, 1.56, bz0 + 0.04 + ((len - 0.08) * i) / n);
        for (let i = 0; i < n; i++) {
          const tz = bz0 + 0.04 + (len * (i + 0.5)) / n;
          kit.box(0.3, 0.24, 0.42, black, cx, 1.24, tz);
          kit.box(0.025, 0.15, 0.3, kit.glowing('#8fe5d6', 1.5, '#11221f'), cx - side * 0.17, 1.26, tz);
        }
        block(bx0, bx1, bz0, bz0 + len);
        // Wall clock above the teller counter.
        if (!compact && H >= 3.0) {
          const clockY = Math.min(3.35, H - 0.95);
          const wx = side * (W / 2 - 0.065);
          const fx = wx - side * 0.052;
          kit.cyl(0.44, 0.44, 0.06, 22, darkTrim, wx, clockY, zc, 0, 0, PI / 2);
          kit.cyl(0.37, 0.37, 0.075, 22, paper, wx - side * 0.008, clockY, zc, 0, 0, PI / 2);
          kit.box(0.022, 0.3, 0.03, black, fx, clockY + 0.06, zc - 0.02, 0, 0.55, 0);
          kit.box(0.022, 0.22, 0.035, black, fx, clockY + 0.02, zc + 0.03, 0, -0.9, 0);
          kit.cyl(0.035, 0.035, 0.04, 8, brass, fx, clockY, zc, 0, 0, PI / 2);
        }
      }
      // Vault door: a big brass wheel on the back wall, left of the stair.
      if (freeLeftSpan >= 2.0 && H >= 2.9) {
        const vx = -W / 2 + 1.05;
        kit.box(1.86, 2.3, 0.1, darkTrim, vx, 1.3, -D / 2 + 0.06);
        kit.cyl(0.82, 0.82, 0.14, 20, steel, vx, 1.3, -D / 2 + 0.13, PI / 2, 0, 0);
        kit.cyl(0.6, 0.6, 0.06, 20, brass, vx, 1.3, -D / 2 + 0.22, PI / 2, 0, 0);
        kit.torus(0.3, 0.04, brass, vx, 1.3, -D / 2 + 0.27);
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * PI * 2;
          kit.cyl(0.045, 0.045, 0.5, 8, steel, vx + Math.cos(a) * 0.3, 1.3 + Math.sin(a) * 0.3, -D / 2 + 0.27, 0, 0, a + PI / 2);
        }
        kit.box(0.36, 0.22, 0.03, warm, vx, 2.62, -D / 2 + 0.12);
      }
      // Cash machine on the opposite wall.
      const ax = -side * (W / 2 - 0.6);
      const az = clamp(D * 0.14 + (v - 0.5) * 1.2, shaft.zFront + 2.0, innerZ - 0.9);
      const am0 = -side > 0 ? W / 2 - 0.95 : -W / 2 + 0.3;
      if (place(am0, am0 + 0.65, az - 0.38, az + 0.38, 0.3)) {
        kit.box(0.7, 2.05, 0.74, kit.plain('#363c42', { roughness: 0.35, metalness: 0.5 }), ax, 1.025, az);
        kit.box(0.05, 0.44, 0.5, kit.glowing('#8fe5d6', 1.5, '#0d1c2b'), ax - side * 0.37, 1.42, az);
        kit.box(0.26, 0.16, 0.56, stone, ax - side * 0.3, 1.02, az);
        block(ax - 0.4, ax + 0.4, az - 0.4, az + 0.4);
      }
      // Brass rope queue in front of the counter.
      const qx = side > 0 ? bx0 - 1.05 : bx1 + 1.05;
      if (len >= 2.4 && place(qx - 0.12, qx + 0.12, bz0 + 0.2, bz0 + len - 0.2, 0.2)) {
        for (let i = 0; i < 3; i++) {
          const qz = bz0 + 0.3 + ((len - 0.6) * i) / 2;
          kit.cyl(0.16, 0.19, 0.04, 12, brass, qx, 0.02, qz);
          kit.cyl(0.025, 0.025, 0.92, 8, brass, qx, 0.48, qz);
          kit.sphere(0.055, brass, qx, 0.97, qz);
          if (i > 0) kit.box(0.035, 0.035, (len - 0.6) / 2, cloth2, qx, 0.86, qz - (len - 0.6) / 4);
        }
        block(qx - 0.14, qx + 0.14, bz0 + 0.15, bz0 + len - 0.15);
      }
      // Grand banking hall: marble columns, writing desks, benches, art and plants.
      if (!compact && H >= 3.0) {
        const colMat = kit.plain('#d5cab6', { roughness: 0.34 });
        const colH = H - 0.42;
        const colXs = W >= 11 ? [aisleHalf + stripW * 0.42, -(aisleHalf + stripW * 0.42)] : [];
        for (let cz = frontZ0 + 1.1; cz <= frontZ1 - 0.9; cz += 3.1) {
          for (const cx of colXs) {
            if (!place(cx - 0.34, cx + 0.34, cz - 0.34, cz + 0.34, 0.42)) continue;
            kit.box(0.54, 0.2, 0.54, colMat, cx, 0.1, cz);
            kit.box(0.46, 0.08, 0.46, brass, cx, 0.24, cz);
            kit.cyl(0.19, 0.21, colH - 0.54, 14, colMat, cx, 0.28 + (colH - 0.54) / 2, cz);
            kit.box(0.46, 0.07, 0.46, brass, cx, colH - 0.25, cz);
            kit.box(0.56, 0.16, 0.56, colMat, cx, colH - 0.13, cz);
            block(cx - 0.3, cx + 0.3, cz - 0.3, cz + 0.3);
          }
        }
        // Writing desks with banker lamps along the opposite wall.
        const wallSide = -side;
        const dx = wallSide * (W / 2 - 0.66);
        const deskX0 = dx - 0.3;
        for (let dz = frontZ0 + 1.35; dz <= frontZ1 - 0.75; dz += 2.35) {
          if (!place(deskX0, deskX0 + 0.6, dz - 0.65, dz + 0.65, 0.34)) continue;
          kit.box(0.6, 0.06, 1.3, wood, dx, 0.77, dz);
          kit.box(0.5, 0.7, 0.38, darkTrim, dx, 0.38, dz - 0.42);
          kit.box(0.5, 0.7, 0.38, darkTrim, dx, 0.38, dz + 0.42);
          kit.cyl(0.06, 0.08, 0.04, 10, brass, dx - wallSide * 0.12, 0.82, dz - 0.36);
          kit.cyl(0.014, 0.014, 0.26, 6, brass, dx - wallSide * 0.12, 0.97, dz - 0.36);
          kit.box(0.16, 0.09, 0.28, green, dx - wallSide * 0.12, 1.13, dz - 0.36);
          kit.box(0.3, 0.012, 0.42, paper, dx, 0.806, dz + 0.24, 0, 0.12, 0);
          kit.box(0.02, 0.02, 0.14, black, dx - wallSide * 0.06, 0.82, dz + 0.02, 0.4, 0, 0);
          const stx = dx - wallSide * 0.68;
          kit.cyl(0.03, 0.03, 0.36, 8, darkTrim, stx, 0.18, dz);
          kit.cyl(0.19, 0.2, 0.14, 12, cloth, stx, 0.46, dz);
          kit.cyl(0.18, 0.18, 0.04, 12, brass, stx, 0.02, dz);
          block(deskX0, deskX0 + 0.6, dz - 0.65, dz + 0.65);
        }
        // Leather benches on the front zone, facing the hall.
        for (const bx of [-2.6, 2.6]) {
          if (Math.abs(bx) + 1.0 > stripX1 - 0.4) continue;
          const bzB = frontZ1 - 0.8;
          if (!place(bx - 0.9, bx + 0.9, bzB - 0.3, bzB + 0.3, 0.36)) continue;
          const leather = kit.plain('#5a3a28', { roughness: 0.6 });
          kit.box(1.72, 0.12, 0.5, leather, bx, 0.47, bzB);
          kit.box(1.72, 0.3, 0.08, leather, bx, 0.66, bzB + 0.21);
          for (const lx of [-0.72, 0, 0.72]) kit.box(0.06, 0.4, 0.44, brass, bx + lx, 0.2, bzB);
          block(bx - 0.86, bx + 0.86, bzB - 0.26, bzB + 0.26);
        }
        // Framed pictures on the teller wall past the counter.
        const artX = side * (W / 2 - 0.08);
        const ah = H >= 4.2 ? 1.5 : 1.1;
        const ay = H >= 4.2 ? 2.95 : 2.25;
        for (let az = bz0 + len + 1.3, ai = 0; az <= frontZ1 - 0.75 && ai < 2; az += 1.8, ai++) poster(art(`bank-hall-${ai}`), artX, ay, az, 1.15, ah, -side * PI / 2);
        addPlantIfFree(gPlan, -(stripX1 - 0.7), frontZ1 - 0.7, 1.3, 0);
        addPlantIfFree(gPlan, stripX1 - 0.7, frontZ1 - 0.7, 1.3, 1);
      }
      return;
    }

    if (style === 'hotel') {
      // Reception desk with a brass key rack on the wall behind it.
      const cw = 1.0;
      const len = clamp(D * (0.34 + v * 0.14), 1.8, 4.6);
      const bx0 = side > 0 ? W / 2 - 0.34 - cw : -W / 2 + 0.34;
      const bz0 = clamp(shaft.zFront + 2.1, -D / 2 + 2.2, innerZ - len);
      if (place(bx0, bx0 + cw, bz0, bz0 + len, 0.42)) {
        const cx = bx0 + cw / 2;
        const zc = bz0 + len / 2;
        counter(bx0, bx0 + cw, bz0, bz0 + len, wood, stone);
        const kx = side * (W / 2 - 0.06);
        kit.box(0.06, 1.2, len - 0.3, darkTrim, kx, 1.72, zc);
        const cols = Math.max(3, Math.floor((len - 0.5) / 0.32));
        for (let i = 0; i < cols; i++) for (let r = 0; r < 3; r++) {
          const kz = zc - (len - 0.6) / 2 + 0.15 + ((len - 0.6) * i) / Math.max(1, cols - 1);
          kit.box(0.07, 0.2, 0.22, brass, kx - side * 0.04, 1.34 + r * 0.3, kz);
          kit.box(0.03, 0.06, 0.05, kit.glowing('#ffcf85', 1.5, '#2b2118'), kx - side * 0.09, 1.34 + r * 0.3, kz);
        }
        kit.cyl(0.16, 0.18, 0.05, 12, brass, cx, 1.1, bz0 + len * 0.35);
        kit.sphere(0.07, brass, cx, 1.16, bz0 + len * 0.35);
        kit.box(0.52, 0.36, 0.05, black, cx, 1.34, bz0 + len * 0.68);
        kit.box(0.46, 0.28, 0.02, kit.glowing('#9ee9ff', 1.2, '#0d1c2b'), cx, 1.34, bz0 + len * 0.68 + 0.035);
      }
      // Bell stand and luggage cart near the entrance.
      const lx = side > 0 ? -W / 2 + 1.1 : W / 2 - 1.1;
      const lz = clamp(D * 0.2, shaft.zFront + 1.75, innerZ - 0.9);
      if (place(lx - 0.55, lx + 0.55, lz - 0.5, lz + 0.5, 0.4)) {
        kit.box(0.95, 0.07, 0.5, brass, lx, 0.12, lz);
        kit.box(0.95, 0.05, 0.5, cloth2, lx, 0.86, lz - 0.24);
        kit.box(0.9, 0.12, 0.46, cloth2, lx, 0.55, lz);
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) kit.cyl(0.07, 0.07, 0.06, 10, black, lx + sx * 0.4, 0.07, lz + sz * 0.2, 0, 0, PI / 2);
        kit.box(0.72, 0.4, 0.36, kit.plain('#7b4b33', { roughness: 0.7 }), lx - 0.05, 0.32, lz);
        kit.box(0.6, 0.3, 0.34, pick([cloth, cloth2], v), lx + 0.06, 0.7, lz);
        block(lx - 0.52, lx + 0.52, lz - 0.3, lz + 0.3);
      }
      // Guest lounge: two armchairs and a low table on the other side.
      const gx = -side * (W / 2 - 1.0);
      const gz = clamp(shaft.zFront + 2.6 + v * 0.8, shaft.zFront + 2.2, innerZ - 1.4);
      if (gx - 0.6 > -W / 2 + 0.3 && gx + 0.6 < W / 2 - 0.3 && place(gx - 0.7, gx + 0.7, gz - 0.8, gz + 1.4, 0.36)) {
        chair(gx, gz - 0.45, 1, cloth);
        chair(gx, gz + 1.0, -1, cloth2);
        table(gx, gz + 0.28, 0.5, 0.5, stone);
        kit.cyl(0.08, 0.1, 0.22, 10, brass, gx, 0.9, gz + 0.28);
        kit.sphere(0.12, warm, gx, 1.08, gz + 0.28);
      }
      if (!compact) {
        const hx = clamp(-W * 0.08, -W / 2 + 1.6, W / 2 - 1.6);
        for (const dx of [-0.7, 0, 0.7]) addPendant(kit, hx + dx, clamp(D * 0.06, shaft.zFront + 1.8, innerZ - 1.2), H - 0.06, 0.55 + Math.abs(dx) * 0.12, '#ffd49a', 2.9, clamp(W / 15, 0.9, 1.25));
      }
      // Framed art on the wall opposite the reception desk, and potted palms by the lounge.
      {
        const wxh = side > 0 ? -W / 2 + 0.075 : W / 2 - 0.075;
        const ryh = side > 0 ? PI / 2 : -PI / 2;
        for (let i = 0; i < 2; i++) {
          const az = clamp(shaft.zFront + 2.3 + i * 1.5, shaft.zFront + 1.9, innerZ - 0.85);
          if (Math.abs(az - lz) > 0.95) wallPoster(artTexture(`hotel-art-${i}-${code}`, p.ceiling, pick(ART_COLORS, groundPlan.variant + i * 0.31), p.wallDark, p.accent), wxh, 1.86, az, 0.72, 0.92, ryh);
        }
        addPlantIfFree(gPlan, wxh + (side > 0 ? 0.65 : -0.65), frontZ1 - 0.6, 1.05, 0);
      }
      return;
    }

    if (style === 'theatre') {
      // Box office with a brass-framed ticket window on one side.
      const bx0 = side > 0 ? W / 2 - 1.0 : -W / 2 + 0.34;
      const bz0 = clamp(shaft.zFront + 2.4, -D / 2 + 1.6, innerZ - 1.6);
      if (place(bx0, bx0 + 0.66, bz0, bz0 + 1.5, 0.4)) {
        const cx = bx0 + 0.33;
        kit.box(0.66, 1.4, 1.5, wood, cx, 0.7, bz0 + 0.75);
        kit.box(0.14, 0.9, 1.1, kit.glass(), cx - side * 0.28, 1.5, bz0 + 0.75);
        kit.box(0.72, 0.1, 1.6, brass, cx, 1.98, bz0 + 0.75);
        kit.box(0.5, 0.08, 1.0, stone, cx - side * 0.3, 1.0, bz0 + 0.75);
        kit.box(0.05, 0.2, 0.44, warm, cx - side * 0.36, 1.84, bz0 + 0.75);
        block(bx0, bx0 + 0.66, bz0, bz0 + 1.5);
      }
      // Auditorium doors on the back wall, left of the stair.
      if (freeLeftSpan >= 2.2 && H >= 2.9) {
        const doors = freeLeftSpan >= 3.6 ? 3 : 2;
        for (let i = 0; i < doors; i++) {
          const dx = -W / 2 + 0.85 + i * 1.15;
          for (const sx of [-1, 1]) {
            kit.box(0.44, 2.2, 0.09, wood, dx + sx * 0.23, 1.1, -D / 2 + 0.09);
            kit.box(0.05, 0.22, 0.05, brass, dx + sx * 0.06, 1.12, -D / 2 + 0.16);
            kit.box(0.3, 0.36, 0.02, wood, dx + sx * 0.23, 1.74, -D / 2 + 0.145);
          }
          kit.box(1.06, 0.12, 0.16, brass, dx, 2.28, -D / 2 + 0.12);
          kit.box(0.08, 2.32, 0.16, brass, dx - 0.5, 1.16, -D / 2 + 0.12);
          kit.box(0.08, 2.32, 0.16, brass, dx + 0.5, 1.16, -D / 2 + 0.12);
          kit.box(0.26, 0.12, 0.03, kit.glowing('#ffbe6a', 2.2, '#2a1a0e'), dx, 2.5, -D / 2 + 0.08);
        }
      }
      // Poster frames on the opposite wall of the foyer.
      const px = -side * (W / 2 - 0.07);
      for (let i = 0; i < 2; i++) {
        const pz = clamp(shaft.zFront + 2.2 + i * (1.35 + v * 0.3), shaft.zFront + 1.8, innerZ - 0.9);
        poster(art(`poster-${i}`), px, 1.72, pz, 0.86, 1.2, -side * PI / 2);
      }
      if (!compact && H < 3.4) addPendant(kit, 0, clamp(D * 0.02, shaft.zFront + 1.9, innerZ - 1.4), H - 0.06, 0.7, '#ffd08a', 3.2, 1.5);
      // Brass and crystal chandelier with candle bulbs over the foyer centre.
      if (!compact && H >= 3.4) {
        const hz = clamp(D * 0.02, shaft.zFront + 1.9, innerZ - 1.4);
        const hy = H - 0.9;
        kit.cyl(0.025, 0.025, 0.74, 6, brass, 0, H - 0.06 - 0.37, hz);
        kit.torus(0.62, 0.045, brass, 0, hy, hz, PI / 2, 0, 0);
        kit.torus(0.42, 0.035, brass, 0, hy - 0.2, hz, PI / 2, 0, 0);
        kit.cyl(0.06, 0.1, 0.52, 10, brass, 0, hy - 0.12, hz);
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * PI * 2;
          const px = Math.cos(a) * 0.56;
          const pz = hz + Math.sin(a) * 0.56;
          kit.cyl(0.03, 0.035, 0.14, 8, paper, px, hy + 0.12, pz);
          kit.sphere(0.06, kit.glowing('#ffe2b0', 2.6, '#33231a'), px, hy + 0.23, pz, 1.0, 1.25, 1.0);
          if (i % 2 === 0) kit.sphere(0.035, kit.glowing('#fff0d0', 1.8, '#33231a'), Math.cos(a + 0.4) * 0.42, hy - 0.08, hz + Math.sin(a + 0.4) * 0.42);
        }
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * PI * 2;
          kit.cyl(0.012, 0.012, 0.3, 5, brass, Math.cos(a) * 0.52, hy + 0.12, hz + Math.sin(a) * 0.52);
        }
      }
      return;
    }

    if (style === 'sacred') {
      // Pews in rows on the left side of the aisle, facing the altar at the back wall.
      const pewW = clamp(W * 0.34, 1.8, 3.4);
      const px0 = -W / 2 + 0.36;
      for (let r = 0; r < 4; r++) {
        const pz = -D / 2 + 2.2 + r * 1.16;
        if (pz > innerZ - 1.4) break;
        if (!place(px0, px0 + pewW, pz - 0.3, pz + 0.34, 0.28)) continue;
        kit.box(pewW, 0.09, 0.46, wood, px0 + pewW / 2, 0.47, pz);
        kit.box(pewW, 0.58, 0.08, wood, px0 + pewW / 2, 0.82, pz + 0.2);
        for (const sx of [-1, 1]) kit.box(0.08, 0.74, 0.5, wood, px0 + pewW / 2 + sx * (pewW / 2 - 0.05), 0.37, pz + 0.02);
        block(px0, px0 + pewW, pz - 0.25, pz + 0.26);
      }
      // Altar table, candles and a standing cross at the back.
      if (freeLeftSpan >= 1.9) {
        const ax = -W / 2 + clamp(freeLeftSpan * 0.5, 0.9, 2.0);
        kit.box(1.5, 0.94, 0.62, wood, ax, 0.47, -D / 2 + 0.62);
        kit.box(1.66, 0.08, 0.74, stone, ax, 0.98, -D / 2 + 0.62);
        kit.box(0.85, 0.26, 0.04, cloth2, ax, 0.78, -D / 2 + 0.95);
        for (const sx of [-1, 1]) {
          kit.cyl(0.03, 0.05, 0.34, 8, brass, ax + sx * 0.5, 1.2, -D / 2 + 0.6);
          kit.sphere(0.075, warm, ax + sx * 0.5, 1.4, -D / 2 + 0.6, 1, 1.5, 1);
        }
        kit.box(0.12, 1.25, 0.09, darkTrim, ax, 1.98, -D / 2 + 0.22);
        kit.box(0.62, 0.12, 0.09, darkTrim, ax, 2.24, -D / 2 + 0.22);
        kit.box(0.08, 1.0, 0.06, brass, ax, 1.98, -D / 2 + 0.28);
        kit.box(0.5, 0.08, 0.06, brass, ax, 2.24, -D / 2 + 0.28);
        block(ax - 0.85, ax + 0.85, -D / 2 + 0.28, -D / 2 + 1.0);
        // Three tall stained-glass lancets glow above the altar in the high hall.
        if (H >= 4.3) {
          const gcols = ['#3a6fb0', '#b8424a', '#d8a34a'];
          const gy = clamp(H - 1.75, 2.9, 3.5);
          const gh = clamp(H - gy - 0.5, 0.9, 1.75);
          for (let i = 0; i < 3; i++) {
            const gx = ax + (i - 1) * 0.62;
            kit.box(0.5, gh + 0.16, 0.05, darkTrim, gx, gy, -D / 2 + 0.055);
            kit.box(0.4, gh, 0.035, kit.glowing(gcols[i], 1.05, '#111a24'), gx, gy, -D / 2 + 0.085);
            kit.cyl(0.2, 0.2, 0.035, 12, kit.glowing(gcols[(i + 1) % 3], 1.05, '#111a24'), gx, gy + gh / 2 + 0.08, -D / 2 + 0.085, PI / 2, 0, 0);
            kit.box(0.45, 0.045, 0.03, darkTrim, gx, gy + gh * 0.3, -D / 2 + 0.106);
            kit.box(0.035, gh + 0.14, 0.03, darkTrim, gx, gy + 0.02, -D / 2 + 0.106);
          }
        }
      }
      // Stone columns and a stone font by the door.
      for (const cxx of [-1.0, -W / 2 + 0.9]) {
        const cz = clamp(shaft.zFront + 2.1, -D / 2 + 2.6, innerZ - 1.2);
        if (!place(cxx - 0.3, cxx + 0.3, cz - 0.3, cz + 0.3, 0.3)) continue;
        const colH = Math.min(2.6, H - 0.7);
        kit.box(0.62, 0.3, 0.62, stone, cxx, 0.15, cz);
        kit.cyl(0.22, 0.25, colH, 12, stone, cxx, 0.3 + colH / 2, cz);
        kit.box(0.58, 0.24, 0.58, stone, cxx, 0.42 + colH, cz);
        block(cxx - 0.32, cxx + 0.32, cz - 0.32, cz + 0.32);
      }
      const fx = side > 0 ? -W / 2 + 0.95 : W / 2 - 0.95;
      const fz = clamp(innerZ - 0.85, shaft.zFront + 1.6, innerZ - 0.7);
      if (place(fx - 0.34, fx + 0.34, fz - 0.34, fz + 0.34, 0.32)) {
        kit.cyl(0.3, 0.34, 0.9, 8, stone, fx, 0.45, fz);
        kit.cyl(0.36, 0.36, 0.08, 8, brass, fx, 0.94, fz);
        kit.cyl(0.22, 0.22, 0.05, 12, kit.glass(), fx, 0.985, fz);
        block(fx - 0.36, fx + 0.36, fz - 0.36, fz + 0.36);
      }
      return;
    }

    if (style === 'library') {
      // Tall bookcases along one wall.
      const sx = side > 0 ? W / 2 - 0.24 : -W / 2 + 0.24;
      const ry = side > 0 ? -PI / 2 : PI / 2;
      for (let i = 0; i < 2; i++) {
        const len = clamp(D * (0.34 - i * 0.06), 1.4, 3.2);
        const z0 = shaft.zFront + 1.9 + i * (len + 0.25);
        if (z0 + len > innerZ - 0.2) break;
        const x0 = side > 0 ? W / 2 - 0.94 : -W / 2 + 0.3;
        if (!place(x0, x0 + 0.64, z0, z0 + len, 0.24)) continue;
        shelf(sx, z0 + len / 2, len, 2.5, ry);
        block(x0, x0 + 0.64, z0, z0 + len);
      }
      // Reading tables with green banker lamps and chairs.
      const tSide = -side;
      const tx = tSide * (W / 2 - clamp(W * 0.3, 1.6, 3.0));
      for (let i = 0; i < 2; i++) {
        const tz = clamp(shaft.zFront + 2.2 + i * 2.0 + v * 0.4, shaft.zFront + 1.9, innerZ - 1.2);
        if (tx - 0.8 < -W / 2 + 0.3 || tx + 0.8 > W / 2 - 0.3) continue;
        if (!place(tx - 0.76, tx + 0.76, tz - 0.9, tz + 0.9, 0.34)) continue;
        table(tx, tz, 1.3, 0.72, wood);
        kit.box(0.36, 0.03, 0.26, green, tx, 0.82, tz);
        kit.cyl(0.03, 0.03, 0.28, 6, brass, tx, 0.94, tz);
        kit.cyl(0.13, 0.2, 0.14, 12, green, tx, 1.12, tz);
        kit.sphere(0.07, warm, tx, 1.07, tz);
        chair(tx, tz - 0.66, 1, cloth);
        chair(tx, tz + 0.66, -1, cloth);
      }
      // Matching bookcases along the reading side, behind the tables, and potted palms.
      for (let i = 0; i < 2; i++) {
        const len = clamp(D * (0.3 - i * 0.05), 1.2, 2.8);
        const z0 = shaft.zFront + 2.0 + i * (len + 0.3);
        if (z0 + len > innerZ - 0.2) break;
        const x0 = tSide > 0 ? W / 2 - 0.94 : -W / 2 + 0.3;
        if (!place(x0, x0 + 0.64, z0, z0 + len, 0.24)) continue;
        shelf(tSide > 0 ? W / 2 - 0.24 : -W / 2 + 0.24, z0 + len / 2, len, 2.5, tSide > 0 ? -PI / 2 : PI / 2);
        block(x0, x0 + 0.64, z0, z0 + len);
      }
      addPlantIfFree(gPlan, -W / 2 + 0.7, innerZ - 0.55, 0.85, 0);
      addPlantIfFree(gPlan, W / 2 - 0.7, innerZ - 0.55, 0.85, 0);
      // Card catalogue near the entrance.
      const kx = -tSide * (W / 2 - 0.95);
      const kz = clamp(D * 0.18, shaft.zFront + 1.7, innerZ - 0.9);
      if (kx - 0.4 > -W / 2 + 0.3 && kx + 0.4 < W / 2 - 0.3 && place(kx - 0.42, kx + 0.42, kz - 0.5, kz + 0.5, 0.34)) {
        kit.box(0.72, 1.1, 0.92, wood, kx, 0.55, kz);
        for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) kit.box(0.05, 0.2, 0.24, brass, kx - Math.sign(kx) * 0.37, 0.35 + r * 0.3, kz - 0.28 + c * 0.28);
        block(kx - 0.4, kx + 0.4, kz - 0.5, kz + 0.5);
      }
      if (!compact) addPendant(kit, tx, clamp(shaft.zFront + 2.4, 0, innerZ - 1.4), H - 0.06, 0.6, '#ffd9a0', 2.6, 1.2);
      return;
    }

    if (style === 'civic') {
      const title = spec.purpose === 'post' ? 'POST OFFICE' : spec.purpose === 'station' ? 'DEPARTURES' : 'CITY SERVICES';
      const sub = spec.purpose === 'post' ? 'STAMPS · PARCELS · MAIL' : spec.purpose === 'station' ? 'NEW YORK · ALL LINES' : 'PERMITS · RECORDS · HELP';
      // Service counter with glass screens on one side.
      const cw = 0.9;
      const len = clamp(D * (0.34 + v * 0.12), 1.8, 4.8);
      const bx0 = side > 0 ? W / 2 - 0.34 - cw : -W / 2 + 0.34;
      const bz0 = clamp(shaft.zFront + 2.15, -D / 2 + 2.2, innerZ - len);
      if (place(bx0, bx0 + cw, bz0, bz0 + len, 0.42)) {
        const cx = bx0 + cw / 2;
        counter(bx0, bx0 + cw, bz0, bz0 + len, wood, stone);
        kit.box(0.05, 0.72, len - 0.3, kit.glass(), cx, 1.55, bz0 + len / 2);
        kit.box(0.08, 0.06, len - 0.24, brass, cx, 1.93, bz0 + len / 2);
        const n = Math.max(2, Math.round(len / 1.3));
        for (let i = 0; i <= n; i++) kit.box(0.06, 0.9, 0.06, brass, cx, 1.5, bz0 + 0.18 + ((len - 0.36) * i) / n);
        for (let i = 0; i < n; i++) {
          const tz = bz0 + 0.18 + ((len - 0.36) * (i + 0.5)) / n;
          kit.box(0.32, 0.2, 0.34, black, cx, 1.18, tz);
          kit.box(0.3, 0.42, 0.36, paper, cx + side * 0.1, 1.3, tz);
        }
        block(bx0, bx0 + cw, bz0, bz0 + len);
      }
      // Notice or departure board on the back wall, left of the stair.
      if (freeLeftSpan >= 2.2) {
        const bw = clamp(freeLeftSpan - 0.9, 1.4, 2.8);
        const bx = -W / 2 + 0.55 + bw / 2;
        kit.box(bw + 0.16, 1.12, 0.08, darkTrim, bx, 2.05, -D / 2 + 0.07);
        kit.plane(bw, 0.96, kit.basic(signTexture(title, sub, '#ffd899', '#131a22', true), 1.35), bx, 2.05, -D / 2 + 0.115);
      }
      // Wooden benches on the opposite side.
      const x0b = -side > 0 ? W / 2 - 1.2 : -W / 2 + 0.34;
      const x1b = -side > 0 ? W / 2 - 0.34 : -W / 2 + 1.2;
      for (let i = 0; i < 2; i++) {
        const bz = clamp(shaft.zFront + 2.2 + i * (1.3 + v * 0.3), shaft.zFront + 1.9, innerZ - 0.9);
        if (!place(x0b, x1b, bz - 0.32, bz + 0.32, 0.3)) continue;
        kit.box(x1b - x0b, 0.09, 0.5, wood, (x0b + x1b) / 2, 0.45, bz);
        kit.box(x1b - x0b, 0.52, 0.08, wood, (x0b + x1b) / 2, 0.78, bz + 0.22 * side);
        for (const sx of [-1, 1]) kit.box(0.08, 0.46, 0.48, darkTrim, (x0b + x1b) / 2 + sx * ((x1b - x0b) / 2 - 0.08), 0.23, bz);
        block(x0b, x1b, bz - 0.3, bz + 0.3);
      }
      // Poster stand near the entrance.
      const kx = side > 0 ? -W / 2 + 0.95 : W / 2 - 0.95;
      const kz = clamp(innerZ - 0.95, shaft.zFront + 1.7, innerZ - 0.7);
      if (place(kx - 0.4, kx + 0.4, kz - 0.35, kz + 0.35, 0.3)) {
        kit.box(0.6, 1.25, 0.06, darkTrim, kx, 1.45, kz, 0, 0, 0.06 * side);
        kit.plane(0.5, 0.7, kit.basic(art('notice'), 0.95), kx, 1.5, kz + 0.035, 0, 0, 0.06 * side);
        kit.cyl(0.04, 0.05, 1.0, 8, brass, kx, 0.5, kz);
        block(kx - 0.36, kx + 0.36, kz - 0.16, kz + 0.16);
      }
      if (H >= 2.8) addCeilingPanel(kit, clamp(W * 0.24, 1.6, 3.2), 0.24, 0, clamp(D * 0.08, shaft.zFront + 1.5, innerZ - 1.0), H - 0.07, '#fff0d6', 2.15);
      addPlantIfFree(gPlan, side > 0 ? -W / 2 + 0.7 : W / 2 - 0.7, innerZ - 0.55, 0.82, 0);
      return;
    }

    if (style === 'gallery') {
      // Stone plinths with sculpture down the open side.
      const px = -side * (W / 2 - clamp(W * 0.24, 1.5, 2.6));
      for (let i = 0; i < 3; i++) {
        const pz = clamp(shaft.zFront + 2.0 + i * 1.55 + v * 0.3, shaft.zFront + 1.8, innerZ - 0.9);
        if (!place(px - 0.3, px + 0.3, pz - 0.3, pz + 0.3, 0.34)) continue;
        const top = 0.95 + (i % 2) * 0.18;
        kit.box(0.52, top, 0.52, stone, px, top / 2, pz);
        if (i % 3 === 0) kit.sphere(0.2, cloth, px, top + 0.22, pz, 1, 1.15, 1);
        else if (i % 3 === 1) kit.torus(0.18, 0.06, brass, px, top + 0.24, pz, PI / 2, 0, 0);
        else kit.cyl(0.02, 0.2, 0.42, 12, cloth2, px, top + 0.21, pz);
        block(px - 0.3, px + 0.3, pz - 0.3, pz + 0.3);
      }
      // Framed art on both side walls and a guard bench.
      poster(art('g1'), side * (W / 2 - 0.07), 1.75, clamp(shaft.zFront + 2.3, -D / 2 + 1.6, innerZ - 1.1), 0.86, 1.1, side > 0 ? -PI / 2 : PI / 2);
      poster(art('g2'), -side * (W / 2 - 0.07), 1.75, clamp(shaft.zFront + 2.9, -D / 2 + 1.6, innerZ - 1.1), 0.86, 1.1, -side > 0 ? -PI / 2 : PI / 2);
      const bxx = -side * (W / 2 - 1.0);
      const bz = clamp(D * 0.3, shaft.zFront + 1.9, innerZ - 1.0);
      if (bxx - 0.7 > -W / 2 + 0.3 && bxx + 0.7 < W / 2 - 0.3 && place(bxx - 0.7, bxx + 0.7, bz - 0.3, bz + 0.3, 0.3)) {
        kit.box(1.3, 0.09, 0.46, wood, bxx, 0.46, bz);
        for (const sx of [-1, 1]) kit.box(0.08, 0.42, 0.42, darkTrim, bxx + sx * 0.55, 0.21, bz);
        block(bxx - 0.65, bxx + 0.65, bz - 0.25, bz + 0.25);
      }
      if (!compact) addPendant(kit, 0, clamp(D * 0.04, shaft.zFront + 1.8, innerZ - 1.4), H - 0.06, 0.6, '#ffe0b4', 2.8, 1.25);
      return;
    }

    if (style === 'school') {
      // Classroom desks in two rows, facing the chalkboard.
      const cols = W >= 11 ? 3 : 2;
      for (let r = 0; r < 3; r++) for (let c = 0; c < cols; c++) {
        const dx = -side * (W / 2 - 1.5) + (c - (cols - 1) / 2) * 1.55;
        const dz = clamp(shaft.zFront + 2.4 + r * 1.95 + v * 0.3, shaft.zFront + 2.0, innerZ - 1.2);
        if (dx - 0.62 < -W / 2 + 0.3 || dx + 0.62 > W / 2 - 0.3) continue;
        if (!place(dx - 0.62, dx + 0.62, dz - 0.6, dz + 0.6, 0.32)) continue;
        table(dx, dz, 1.0, 0.56, wood);
        kit.box(0.32, 0.22, 0.04, paper, dx - 0.2, 0.9, dz - 0.12);
        kit.box(0.36, 0.26, 0.03, paper, dx + 0.22, 0.92, dz);
        chair(dx, dz + 0.62, -1, cloth);
      }
      // Chalkboard on the back wall left of the stair.
      if (freeLeftSpan >= 2.2 && H >= 2.8) {
        const bw = clamp(freeLeftSpan - 0.9, 1.6, 3.0);
        const bx = -W / 2 + 0.6 + bw / 2;
        kit.box(bw + 0.14, 1.2, 0.06, wood, bx, 1.72, -D / 2 + 0.05);
        kit.box(bw, 1.06, 0.03, kit.plain('#1f3a30', { roughness: 0.85 }), bx, 1.72, -D / 2 + 0.09);
        kit.plane(bw * 0.86, 0.9, kit.basic(art('board'), 0.82), bx, 1.72, -D / 2 + 0.115);
        kit.box(bw * 0.5, 0.05, 0.08, paper, bx - bw * 0.1, 1.11, -D / 2 + 0.13);
      }
      // Lockers along the opposite wall.
      const lx = side > 0 ? -W / 2 + 0.34 : W / 2 - 0.9;
      const lz = clamp(shaft.zFront + 2.2, -D / 2 + 1.8, innerZ - 2.0);
      const lockN = Math.max(2, Math.min(4, Math.floor((innerZ - 0.5 - lz) / 0.48)));
      if (place(lx, lx + 0.56, lz, lz + lockN * 0.46, 0.26)) {
        const mat = kit.plain(pick(['#3c5a6e', '#6e4a3c', '#4a6350'], v), { roughness: 0.5, metalness: 0.3 });
        kit.box(0.56, 1.9, lockN * 0.46, mat, lx + 0.28, 0.95, lz + lockN * 0.23);
        for (let i = 0; i < lockN; i++) {
          const zz = lz + 0.23 + i * 0.46;
          kit.box(0.03, 0.16, 0.36, darkTrim, lx + 0.575, 1.55, zz);
          kit.box(0.04, 0.1, 0.05, brass, lx + 0.59, 1.0, zz + 0.14);
        }
        block(lx, lx + 0.6, lz, lz + lockN * 0.46);
      }
      return;
    }

    if (style === 'clinic') {
      // Reception counter with a frosted privacy screen.
      const cw = 0.9;
      const len = clamp(D * (0.34 + v * 0.1), 1.8, 4.2);
      const bx0 = side > 0 ? W / 2 - 0.34 - cw : -W / 2 + 0.34;
      const bz0 = clamp(shaft.zFront + 2.2, -D / 2 + 2.2, innerZ - len);
      if (place(bx0, bx0 + cw, bz0, bz0 + len, 0.42)) {
        const cx = bx0 + cw / 2;
        counter(bx0, bx0 + cw, bz0, bz0 + len, kit.pbr('clinic-white', lib.paver, 1.6, 1.0, '#eef0ee', { roughness: 0.5 }), stone);
        kit.box(0.05, 1.1, len - 0.5, kit.glass(), cx, 1.62, bz0 + len / 2);
        kit.box(0.5, 0.34, 0.05, black, cx, 1.34, bz0 + len * 0.4);
        kit.box(0.44, 0.26, 0.02, kit.glowing('#9ee9ff', 1.2, '#0d1c2b'), cx, 1.34, bz0 + len * 0.4 + 0.035);
        kit.box(0.03, 0.3, 0.9, kit.plain('#bfe8de', { roughness: 0.22, emissive: '#3fae92', emissiveIntensity: 0.45 }), cx + side * 0.12, 2.0, bz0 + len / 2);
      }
      // Waiting chairs in a row on the opposite side.
      const rowX = -side * (W / 2 - 0.9);
      const waitMat = kit.plain('#4f7d8c', { roughness: 0.85 });
      for (let i = 0; i < 4; i++) {
        const cz = clamp(shaft.zFront + 2.0 + i * 0.62 + v * 0.5, shaft.zFront + 1.9, innerZ - 0.7);
        if (cz + 0.26 > innerZ) break;
        if (!place(rowX - 0.24, rowX + 0.24, cz - 0.24, cz + 0.24, 0.16)) continue;
        chair(rowX, cz, -1, waitMat);
      }
      // Exam-room door with a lit plaque on the back wall, left of the stair.
      if (freeLeftSpan >= 2.2 && H >= 2.8) {
        const dx = -W / 2 + 1.3;
        kit.box(1.06, 2.2, 0.06, darkTrim, dx, 1.1, -D / 2 + 0.05);
        kit.box(0.92, 2.08, 0.07, kit.plain('#e9efec', { roughness: 0.5 }), dx, 1.04, -D / 2 + 0.08);
        kit.box(0.92, 0.34, 0.075, kit.plain('#dfe8e4', { roughness: 0.45 }), dx, 1.74, -D / 2 + 0.084);
        kit.box(0.22, 0.08, 0.04, steel, dx - 0.32, 1.04, -D / 2 + 0.125);
        kit.sphere(0.035, brass, dx + 0.34, 1.02, -D / 2 + 0.13);
        kit.box(0.42, 0.12, 0.03, kit.plain('#3f8f6a', { roughness: 0.6 }), dx, 2.34, -D / 2 + 0.1);
        kit.plane(0.34, 0.085, kit.basic(signTexture('EXAM 1', '', '#f0f4f0', '#3f8f6a', false), 1.0), dx, 2.34, -D / 2 + 0.12);
      }
      // Water cooler and health posters.
      const wx = side > 0 ? -W / 2 + 0.7 : W / 2 - 0.7;
      const wz = clamp(innerZ - 0.75, shaft.zFront + 1.6, innerZ - 0.6);
      if (place(wx - 0.25, wx + 0.25, wz - 0.25, wz + 0.25, 0.25)) {
        kit.cyl(0.2, 0.24, 1.0, 10, kit.plain('#e9ecec', { roughness: 0.5 }), wx, 0.5, wz);
        kit.cyl(0.16, 0.16, 0.42, 12, kit.glass(), wx, 1.25, wz);
        block(wx - 0.24, wx + 0.24, wz - 0.24, wz + 0.24);
      }
      poster(art('health-a'), side * (W / 2 - 0.07), 1.75, clamp(shaft.zFront + 2.3, -D / 2 + 1.6, innerZ - 1.2), 0.7, 0.92, side > 0 ? -PI / 2 : PI / 2);
      poster(art('health-b'), side * (W / 2 - 0.07), 1.75, clamp(shaft.zFront + 3.3, -D / 2 + 1.6, innerZ - 0.7), 0.7, 0.92, side > 0 ? -PI / 2 : PI / 2);
      return;
    }

    if (style === 'dining') {
      // Bar counter along one side with stools and a brass foot rail.
      const cw = 0.68;
      const len = clamp(D * (0.36 + v * 0.12), 2.0, 5.2);
      const bx0 = side > 0 ? W / 2 - 0.34 - cw : -W / 2 + 0.34;
      const bz0 = clamp(shaft.zFront + 2.05, -D / 2 + 2.2, innerZ - len);
      if (place(bx0 - 0.42, bx0 + cw, bz0, bz0 + len, 0.4)) {
        const cx = bx0 + cw / 2;
        const bcz = bz0 + len / 2;
        kit.box(cw - 0.1, 0.12, len - 0.06, darkTrim, cx, 0.06, bcz);
        kit.bevelBox(cw - 0.02, 0.94, len - 0.02, 0.025, wood, cx, 0.59, bcz);
        kit.bevelBox(cw + 0.3, 0.075, len + 0.14, 0.03, stone, cx - side * 0.1, 1.09, bcz);
        kit.bevelBox(0.05, 0.035, len - 0.3, 0.015, brass, cx - side * 0.36, 0.28, bcz);
        const barFrontX = side > 0 ? bx0 : bx0 + cw;
        const nBarPanel = Math.max(1, Math.round(len / 0.72));
        for (let i = 0; i < nBarPanel; i++) {
          kit.bevelBox(0.03, 0.64, len / nBarPanel - 0.12, 0.012, wood, barFrontX - side * 0.012, 0.6, bz0 + (len * (i + 0.5)) / nBarPanel);
        }
        const n = Math.max(2, Math.round(len / 0.9));
        for (let i = 0; i < n; i++) {
          const sz = bz0 + 0.35 + ((len - 0.7) * i) / Math.max(1, n - 1);
          hiPolyStool(kit, cx - side * 0.62, sz, 0.75, cloth, brass, brass);
        }
        block(bx0 - 0.42, bx0 + cw, bz0, bz0 + len);
        // Back-bar shelves with wine and spirit bottles above the counter.
        for (const wy of [1.52, 1.88]) {
          if (wy + 0.3 > H - 0.25) break;
          const wl = Math.max(0.6, len - 0.4);
          kit.box(0.22, 0.035, wl, wood, side * (W / 2 - 0.125), wy, bz0 + len / 2);
          const wn = Math.max(2, Math.floor(wl / 0.17));
          for (let i = 0; i < wn; i++) kit.cyl(0.032, 0.036, 0.27, 8, kit.plain(['#3f4a2c', '#8a3a2c', '#c9a03a', '#2f2a24', '#4a6a8a'][(i + (wy > 1.7 ? 2 : 0)) % 5], { roughness: 0.3 }), side * (W / 2 - 0.145), wy + 0.155, bz0 + 0.2 + 0.05 + (i * (wl - 0.2)) / Math.max(1, wn - 1));
        }
      }
      // Menu board on the back wall, left of the stair.
      if (freeLeftSpan >= 2.0) {
        const bw = clamp(freeLeftSpan - 1.0, 1.3, 2.4);
        const bx = -W / 2 + 0.55 + bw / 2;
        kit.box(bw + 0.12, 0.92, 0.06, darkTrim, bx, 1.95, -D / 2 + 0.05);
        kit.plane(bw, 0.8, kit.basic(signTexture(spec.title, 'KITCHEN · BAR · TABLE', '#ffe2ae', '#1b1310', true), 1.2), bx, 1.95, -D / 2 + 0.09);
      }
      // Small tables for two on the open floor: columns from the open wall across to the bar, rows down the room.
      const firstCol = -side * (W / 2 - 1.2);
      const cols: number[] = [firstCol];
      for (let k = 1; k * 2.9 < W - 4.6; k++) cols.push(firstCol + side * k * 2.9);
      for (const tx of cols) {
        if (tx - 0.86 < -W / 2 + 0.3 || tx + 0.86 > W / 2 - 0.3) continue;
        for (let i = 0; i < 7; i++) {
          const tz = clamp(shaft.zFront + 2.37 + i * 1.75 + v * 0.3, shaft.zFront + 2.0, innerZ - 1.0);
          if (!place(tx - 0.86, tx + 0.86, tz - 0.56, tz + 0.56, 0.3)) continue;
          table(tx, tz, 0.72, 0.72, wood);
          kit.cyl(0.07, 0.09, 0.18, 10, brass, tx, 0.88, tz);
          kit.sphere(0.06, warm, tx, 1.0, tz);
          chair(tx - 0.62, tz, 1, cloth);
          chair(tx + 0.62, tz, -1, cloth);
        }
      }
      if (!compact) addPendant(kit, clamp(-W * 0.14, -W / 2 + 1.2, W / 2 - 1.2), clamp(D * 0.1, shaft.zFront + 1.8, innerZ - 1.2), H - 0.06, 0.5, '#ffcf92', 3.0, 1.1);
      return;
    }

    if (style === 'mall') {
      // Concourse: lit directory board, a kiosk cart, display bays and a bench.
      if (freeLeftSpan >= 2.3 && H >= 2.85) {
        const bw = clamp(Math.min(freeLeftSpan - 0.55, 2.7), 1.3, 2.7);
        const bx = -W / 2 + 0.5 + bw / 2;
        kit.box(bw + 0.16, 1.3, 0.07, darkTrim, bx, 1.62, -D / 2 + 0.055);
        kit.plane(bw, 1.04, kit.basic(signTexture('DIRECTORY', 'SHOPS · DINING · LEVEL 1', '#ffe2ae', '#14181f', true), 1.15), bx, 1.78, -D / 2 + 0.095);
        for (let i = 0; i < 3; i += 1) {
          kit.box(bw * 0.82, 0.07, 0.03, kit.glowing(i === 0 ? '#ffd27d' : '#9edfff', 1.5, '#191a1e'), bx, 1.44 - i * 0.13, -D / 2 + 0.125);
        }
      }
      // Lit shop windows on the back wall: the concourse reads as a mall the
      // moment a visitor steps in from the street.
      const mallShops: ReadonlyArray<readonly [string, string]> = [
        ['A&S · FASHION', 'NEW SEASON · LEVEL 1'],
        ['METRO SHOES', 'SNEAKERS · LEATHER · SALE'],
        ['GOTHAM GIFTS', 'SOUVENIRS · NYC · OPEN LATE'],
      ];
      if (W >= 8.5 && freeLeftSpan >= 6.2 && H >= 2.95) {
        const dirW = clamp(Math.min(freeLeftSpan - 0.55, 2.7), 1.3, 2.7);
        const leftEdge = -W / 2 + 0.5 + dirW + 0.45;
        const rightEdge = shaft.xTop - 0.65;
        const span = rightEdge - leftEdge;
        const bays = span >= 7.4 ? 3 : span >= 4.7 ? 2 : span >= 2.2 ? 1 : 0;
        const gap = 0.34;
        const bayW = bays > 0 ? clamp((span - gap * (bays - 1)) / bays, 1.15, 2.35) : 0;
        const rowW = bays * bayW + gap * Math.max(0, bays - 1);
        const startX = leftEdge + Math.max(0, (span - rowW) / 2);
        for (let i = 0; i < bays; i += 1) {
          const cx = startX + i * (bayW + gap) + bayW / 2;
          if (cx + bayW / 2 > rightEdge + 0.01) break;
          const zBack = -D / 2 + 0.045;
          const shop = mallShops[(i + Math.floor(groundPlan.variant * 3)) % mallShops.length];
          // Bronze frame and pilasters.
          kit.box(bayW + 0.18, 2.5, 0.08, darkTrim, cx, 1.32, zBack);
          kit.box(0.12, 2.62, 0.12, brass, cx - bayW / 2 - 0.09, 1.31, zBack + 0.03);
          kit.box(0.12, 2.62, 0.12, brass, cx + bayW / 2 + 0.09, 1.31, zBack + 0.03);
          // Warm lit display box behind glass with two shelves of goods.
          kit.plane(bayW - 0.06, 1.66, kit.glowing(i % 2 === 0 ? '#ffe2b0' : '#dcecff', 1.1, '#201c17'), cx, 1.18, zBack + 0.045);
          for (let sh = 0; sh < 2; sh += 1) {
            const sy = 0.5 + sh * 0.62;
            kit.box(bayW - 0.14, 0.045, 0.16, wood, cx, sy, zBack + 0.14);
            const n = Math.max(3, Math.floor((bayW - 0.24) / 0.28));
            for (let g = 0; g < n; g += 1) {
              const gx = cx - (bayW - 0.3) / 2 + (g * (bayW - 0.3)) / Math.max(1, n - 1);
              const gh = 0.2 + ((g + sh + i) % 3) * 0.07;
              const goods = pick(['#c94a3d', '#2f6fb0', '#d8a53c', '#4c8f5e', '#8a4d9e', '#e8e2d4'], v + g * 0.13 + sh * 0.29 + i * 0.41);
              kit.box(0.2, gh, 0.17, kit.plain(goods, { roughness: 0.6 }), gx, sy + 0.025 + gh / 2, zBack + 0.14);
            }
          }
          kit.box(bayW - 0.06, 1.62, 0.025, kit.glass(), cx, 1.18, zBack + 0.24);
          // Lit shop name above the glass.
          kit.box(bayW + 0.06, 0.44, 0.07, kit.plain('#14161b', { roughness: 0.5 }), cx, 2.82, zBack + 0.05);
          kit.plane(bayW - 0.14, 0.34, kit.basic(signTexture(shop[0], shop[1], '#ffe2ae', '#14161b', true), 1.2), cx, 2.82, zBack + 0.09);
        }
      }
      // Bright ceiling light panels down the concourse.
      if (H >= 2.85) {
        const pz0 = clamp(shaft.zFront + 1.9, -D / 2 + 2.6, innerZ - 2.2);
        addCeilingPanel(kit, clamp(W * 0.3, 2.2, 4.6), 0.55, 0, pz0, H - 0.07, '#fff0d6', 2.3);
        const pz1 = pz0 - 3.1;
        if (pz1 > -D / 2 + 1.6) addCeilingPanel(kit, clamp(W * 0.3, 2.2, 4.6), 0.55, 0, pz1, H - 0.07, '#fff0d6', 2.3);
      }
      // Kiosk cart in the middle of the concourse.
      const kx = -side * (W / 2 - clamp(W * 0.26, 1.45, 2.35));
      const kz = clamp(shaft.zFront + 2.65 + v * 0.5, shaft.zFront + 2.35, innerZ - 1.15);
      if (W >= 4.6 && place(kx - 0.76, kx + 0.76, kz - 0.56, kz + 0.56, 0.45)) {
        kit.box(1.3, 0.92, 0.84, wood, kx, 0.46, kz);
        kit.box(1.42, 0.07, 0.96, stone, kx, 0.955, kz);
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) kit.box(0.06, 1.86, 0.06, brass, kx + sx * 0.67, 0.93, kz + sz * 0.45);
        kit.box(1.5, 0.07, 1.04, cloth, kx, 1.9, kz);
        kit.box(1.38, 0.13, 0.04, kit.glowing('#ffe2b0', 1.8, '#2a2118'), kx, 1.78, kz + 0.49);
        for (let i = 0; i < 4; i += 1) {
          const gx = kx - 0.45 + i * 0.3;
          const gh = 0.16 + (i % 2) * 0.09;
          kit.box(0.22, gh, 0.26, kit.plain(pick(['#c94a3d', '#2f6fb0', '#d8a53c', '#4c8f5e', '#8a4d9e'], v + i * 0.17), { roughness: 0.6 }), gx, 1.0 + gh / 2, kz + 0.12);
        }
        kit.box(1.16, 0.03, 0.04, kit.glass(), kx, 1.24, kz + 0.46);
        block(kx - 0.76, kx + 0.76, kz - 0.56, kz + 0.56);
      }
      // Illuminated display bays along the side wall.
      const bayZ0 = clamp(shaft.zFront + 2.25, -D / 2 + 1.9, innerZ - 1.9);
      const bayLen = clamp((innerZ - 0.5 - bayZ0) / 2 - 0.12, 0.85, 1.5);
      for (let i = 0; i < 2; i += 1) {
        const z0 = bayZ0 + i * (bayLen + 0.24);
        const z1 = z0 + bayLen;
        if (bayLen < 0.85 || z1 > innerZ - 0.35) break;
        const x0 = side > 0 ? W / 2 - 0.46 : -W / 2 + 0.06;
        const x1 = side > 0 ? W / 2 - 0.06 : -W / 2 + 0.46;
        if (!place(x0, x1, z0, z1, 0.22)) continue;
        const cx = (x0 + x1) / 2;
        const cz = (z0 + z1) / 2;
        kit.box(0.36, 0.32, bayLen, stone, cx, 0.16, cz);
        kit.box(0.05, 1.54, bayLen - 0.04, darkTrim, cx - side * 0.14, 1.12, cz);
        kit.box(0.05, 1.54, 0.05, darkTrim, cx - side * 0.12, 1.12, z0 + 0.025);
        kit.box(0.05, 1.54, 0.05, darkTrim, cx - side * 0.12, 1.12, z1 - 0.025);
        kit.box(0.06, 0.07, bayLen, brass, cx - side * 0.11, 1.9, cz);
        kit.plane(bayLen - 0.16, 1.36, kit.glowing(i === 0 ? '#ffe0ab' : '#cfe9ff', 1.15, '#1c1d22'), cx - side * 0.105, 1.1, cz, 0, side > 0 ? -PI / 2 : PI / 2, 0);
        kit.cyl(0.1, 0.13, 0.72, 8, cloth, cx, 0.7, cz - 0.12);
        kit.sphere(0.085, kit.plain('#e6c4a2', { roughness: 0.7 }), cx, 1.15, cz - 0.12);
        kit.cyl(0.028, 0.028, 0.34, 6, darkTrim, cx, 0.39, cz - 0.12);
        kit.box(0.2, 0.2, 0.24, kit.plain(pick(['#b5443b', '#2e6aa3', '#d4a23c'], v + i * 0.31), { roughness: 0.6 }), cx, 0.42, cz + 0.18);
        kit.box(0.18, 0.12, 0.2, kit.plain('#e8e2d4', { roughness: 0.7 }), cx, 0.6, cz + 0.18);
        block(x0, x1, z0, z1);
      }
      // Bench and planter on the open side near the back.
      const benchX = side * (W / 2 - 0.82);
      const benchZ = clamp(innerZ - 0.78, shaft.zFront + 1.9, innerZ - 0.55);
      if (W >= 4.6 && place(benchX - 0.52, benchX + 0.52, benchZ - 0.28, benchZ + 0.28, 0.28)) {
        kit.box(0.98, 0.09, 0.46, wood, benchX, 0.46, benchZ);
        for (const sx of [-1, 1]) kit.box(0.08, 0.42, 0.4, darkTrim, benchX + sx * 0.41, 0.21, benchZ);
        block(benchX - 0.49, benchX + 0.49, benchZ - 0.23, benchZ + 0.23);
      }
      addPlantIfFree(gPlan, -side * (W / 2 - 0.7), innerZ - 0.62, 0.8, 0);
      if (!compact) addPendant(kit, 0, clamp(D * 0.12, shaft.zFront + 1.8, innerZ - 1.3), H - 0.06, 0.55, '#ffe0b4', 2.9, 1.2);
      return;
    }
  }

  /**
   * Compact reading of a purpose hall for a narrow fitted floor: a lit name
   * board and the one prop that says what the place is (teller counter,
   * bookcase, altar, plinth...), so no New York use opens into a bare box.
   */
  function furnishCompactHall(style: GroundPlan['style'], gPlan: FloorPlan, freeLeftSpan: number, withSign = true): void {
    const v = groundPlan.variant;
    // Tight rooms: keep the single prop on the open right wing seen from the door, not behind the door leaf.
    const tightWing = storeyCount > 1 && D / 2 - 0.34 - (shaft.zFront + 1.35) < 1.5;
    const side = tightWing || groundPlan.flip ? 1 : -1;
    const stone = kit.pbr('hall-stone', lib.marble, 2.0, 0.8, '#e4ddd1', { roughness: 0.3, metalness: 0.05 });
    const wood = kit.pbr('hall-wood', lib.wood, 2.2, 0.8, p.wood, { roughness: 0.5 });
    const cloth = kit.plain(pick(['#7a3d34', '#36556b', '#4c6244', '#5a4a6b', p.accent], v), { roughness: 0.92 });
    const white = kit.plain('#eef1ef', { roughness: 0.55 });
    const paper = kit.plain('#efe9dc', { roughness: 0.9 });
    const green = kit.glowing('#4fbf8a', 2.2, '#0e2418');
    const warm = kit.glowing('#ffd39a', 2.4, '#2a2118');
    const glassMat = kit.glass();
    const glowC = (c: string, i = 1.9, base = '#1a1612'): THREE.Material => kit.glowing(c, i, base);
    const ovenGlow = glowC('#ffb04a', 2.0, '#2a1608');
    const coolBlue = glowC('#cfeaff', 1.15, '#16242c');

    const subs: Record<string, string> = {
      bank: 'TELLER · CASH · VAULT',
      hotel: 'RECEPTION · KEYS · GUESTS',
      theatre: 'BOX OFFICE · TONIGHT',
      cinema: 'TICKETS · POPCORN · SCREEN 1',
      cafe: 'COFFEE · PASTRIES',
      deli: 'GROCERY · COLD CUTS',
      books: 'BOOKS · NEW & USED',
      boutique: 'FASHION · ACCESSORIES',
      pizzeria: 'PIZZA · BY THE SLICE',
      bar: 'COCKTAILS · BEER',
      bakery: 'BREAD · CAKES',
      florist: 'FLOWERS · PLANTS',
      produce: 'FRUIT · VEGETABLES',
      sacred: 'SANCTUARY · QUIET',
      library: 'BOOKS · READING ROOM',
      civic: 'INFORMATION · SERVICE',
      gallery: 'EXHIBITION · GALLERY',
      school: 'CLASSROOM · ROOM 1',
      clinic: 'PATIENTS · CARE',
      dining: 'TODAY’S MENU',
      mall: 'DIRECTORY · SHOPS · DINING',
    };
    // Lit hall sign on the back wall (beside the stair, or centred in a one-storey house).
    const span = storeyCount > 1 ? freeLeftSpan : W - 0.6;
    if (withSign && span >= 1.25 && H >= 2.6) {
      const boardW = clamp(Math.min(span - 0.35, W * 0.55), 0.9, 2.3);
      const bx = -W / 2 + 0.4 + boardW / 2;
      const by = Math.min(2.12, H - 0.45);
      kit.box(boardW + 0.1, 0.66, 0.06, darkTrim, bx, by, -D / 2 + 0.05);
      kit.plane(boardW, 0.54, kit.basic(signTexture(spec.title, subs[style] ?? 'NEW YORK', '#ffe2ae', '#1b1310', true), 1.2), bx, by, -D / 2 + 0.09);
    }

    // One prop between the aisle and the side wall, clear of the door path.
    // 6 cm of take-padding on each side plus a few mm of slack keeps the prop clear of the aisle.
    const freeSide = W / 2 - 0.42 - corridorHalf - 0.07;
    const cw = clamp(Math.min(W * 0.34, freeSide), 0.4, 1.4);
    if (freeSide < 0.4) return;
    const cx = side * (W / 2 - 0.36 - cw / 2);
    const cz = clamp(Math.min(D * 0.3, innerZ - 0.5), -D / 2 + 0.65, innerZ - 0.5);
    const x0 = cx - cw / 2;
    const x1 = cx + cw / 2;
    const z0 = cz - 0.25;
    const z1 = cz + 0.25;
    if (!gPlan.take(x0, x1, z0, z1, 0.06)) return;
    groundColliders.push(rectCollider({ x0, x1, z0, z1 }));
    const front = z1 + 0.03;

    if (style === 'bank') {
      kit.box(cw, 1.0, 0.5, stone, cx, 0.5, cz);
      kit.box(cw + 0.1, 0.07, 0.56, wood, cx, 1.035, cz);
      kit.box(cw * 0.86, 0.68, 0.04, kit.glass(), cx, 1.46, cz);
      kit.box(0.34, 0.28, 0.26, black, cx, 1.22, cz - 0.02);
      kit.box(0.26, 0.03, 0.03, green, cx, 1.27, front);
    } else if (style === 'hotel') {
      kit.box(cw, 0.98, 0.5, wood, cx, 0.49, cz);
      kit.box(cw + 0.12, 0.07, 0.58, stone, cx, 1.005, cz);
      kit.box(cw * 0.66, 0.5, 0.04, darkTrim, cx, 1.32, cz - 0.19);
      for (let i = 0; i < 4; i++) kit.box(0.05, 0.07, 0.05, brass, cx - cw * 0.24 + i * cw * 0.16, 1.32, cz - 0.16);
      kit.cyl(0.09, 0.11, 0.06, 12, brass, cx, 1.07, front - 0.14);
      kit.sphere(0.035, brass, cx, 1.12, front - 0.14);
    } else if (style === 'theatre') {
      kit.box(cw * 0.8, 0.92, 0.48, cloth, cx, 0.46, cz);
      kit.box(cw * 0.8 + 0.08, 0.07, 0.54, wood, cx, 0.955, cz);
      kit.box(cw * 0.62 + 0.12, 0.72, 0.05, darkTrim, cx, 1.42, cz);
      kit.plane(cw * 0.62, 0.62, kit.basic(artTexture(`compact-${code}`, pick(ART_COLORS, v), p.accent, '#1b1713', '#f3e7cf'), 1.0), cx, 1.42, cz + 0.035);
    } else if (style === 'sacred') {
      kit.box(cw * 0.86, 0.94, 0.52, stone, cx, 0.47, cz);
      kit.box(cw * 0.9 + 0.08, 0.06, 0.58, white, cx, 0.97, cz);
      kit.box(0.075, 0.62, 0.075, brass, cx, 1.34, cz);
      kit.box(0.28, 0.075, 0.075, brass, cx, 1.44, cz);
      for (const sx of [-1, 1]) {
        kit.cyl(0.035, 0.045, 0.3, 10, brass, cx + sx * cw * 0.32, 1.15, cz);
        kit.sphere(0.045, warm, cx + sx * cw * 0.32, 1.33, cz);
      }
    } else if (style === 'library') {
      kit.box(cw, 1.86, 0.32, wood, cx, 0.93, cz - 0.04);
      kit.plane(cw - 0.12, 1.66, kit.basic(bookshelfTexture(), 0.95), cx, 0.98, cz + 0.125);
      kit.box(cw + 0.06, 0.06, 0.38, darkTrim, cx, 1.89, cz - 0.04);
    } else if (style === 'gallery') {
      kit.box(cw * 0.72, 0.95, 0.5, white, cx, 0.475, cz);
      kit.box(cw * 0.68 + 0.12, 0.82, 0.05, darkTrim, cx, 1.48, cz);
      kit.plane(cw * 0.68, 0.72, kit.basic(artTexture(`compact-${code}`, pick(ART_COLORS, v + 0.3), p.accent, '#1b1713', '#f3e7cf'), 1.0), cx, 1.48, cz + 0.035);
    } else if (style === 'school') {
      kit.box(cw, 0.7, 0.48, wood, cx, 0.35, cz);
      kit.box(cw + 0.08, 0.06, 0.54, kit.plain('#4a5d47', { roughness: 0.6 }), cx, 0.73, cz);
      kit.box(0.32, 0.05, 0.24, paper, cx - cw * 0.16, 0.785, cz);
      kit.box(0.3, 0.04, 0.22, cloth, cx + cw * 0.18, 0.78, cz);
      kit.sphere(0.06, kit.plain('#b2372c', { roughness: 0.5 }), cx + cw * 0.02, 0.82, cz + 0.02);
      kit.box(cw * 0.78, 0.56, 0.04, kit.plain('#2c3a31', { roughness: 0.9 }), cx, 1.5, cz - 0.19);
    } else if (style === 'clinic') {
      kit.box(cw, 0.96, 0.5, white, cx, 0.48, cz);
      kit.box(cw + 0.1, 0.06, 0.56, steel, cx, 0.99, cz);
      kit.box(0.09, 0.3, 0.04, green, cx - 0.02, 1.12, cz + 0.26);
      kit.box(0.3, 0.09, 0.04, green, cx - 0.02, 1.12, cz + 0.26);
      kit.box(0.26, 0.18, 0.03, kit.glowing('#bfe8ef', 1.2, '#163038'), cx + cw * 0.25, 1.28, cz - 0.2);
    } else if (style === 'dining') {
      kit.box(cw * 0.7, 0.72, 0.5, wood, cx, 0.36, cz);
      kit.box(cw * 0.74 + 0.08, 0.06, 0.56, stone, cx, 0.75, cz);
      kit.box(cw * 0.4, 0.012, 0.5, cloth, cx - cw * 0.14, 0.786, cz);
      kit.cyl(0.035, 0.045, 0.1, 10, brass, cx + cw * 0.14, 0.83, cz);
      kit.sphere(0.035, warm, cx + cw * 0.14, 0.9, cz);
      kit.box(0.36, 0.3, 0.03, darkTrim, cx - cw * 0.16, 0.94, cz - 0.16);
      kit.box(0.3, 0.24, 0.02, paper, cx - cw * 0.16, 0.94, cz - 0.14);
    } else if (style === 'mall') {
      // Directory stand with a lit header and listing strips.
      kit.box(cw, 1.72, 0.34, darkTrim, cx, 0.86, cz - 0.02);
      kit.box(cw + 0.08, 0.07, 0.4, stone, cx, 1.76, cz - 0.02);
      kit.plane(cw - 0.16, 0.46, kit.basic(signTexture('DIRECTORY', 'SHOPS · DINING · LEVEL 1', '#ffe2ae', '#14181f', true), 1.15), cx, 1.46, cz + 0.16);
      for (let i = 0; i < 4; i += 1) {
        kit.box(cw - 0.24, 0.1, 0.02, i % 2 === 0 ? warm : paper, cx, 1.1 - i * 0.17, cz + 0.16);
      }
    } else if (style === 'cafe') {
      kit.box(cw, 0.96, 0.5, wood, cx, 0.48, cz);
      kit.box(cw + 0.12, 0.07, 0.56, stone, cx, 0.995, cz);
      kit.box(cw * 0.46, 0.32, 0.36, steel, cx - cw * 0.2, 1.2, cz);
      kit.box(0.06, 0.12, 0.24, warm, cx - cw * 0.2, 1.22, cz + 0.2);
      kit.box(cw * 0.34, 0.24, 0.34, glassMat, cx + cw * 0.24, 1.15, cz);
      kit.box(cw * 0.28, 0.03, 0.28, warm, cx + cw * 0.24, 1.05, cz);
      kit.cyl(0.05, 0.04, 0.1, 8, paper, cx + cw * 0.14, 1.08, cz + 0.18);
    } else if (style === 'deli') {
      kit.box(cw, 0.92, 0.5, white, cx, 0.46, cz);
      kit.box(cw + 0.1, 0.06, 0.56, steel, cx, 0.95, cz);
      kit.box(cw * 0.82, 0.36, 0.4, glassMat, cx, 1.2, cz);
      kit.box(cw * 0.7, 0.04, 0.34, glowC('#ffe9c2', 1.2), cx, 1.04, cz);
      for (let i = 0; i < 4; i++) kit.box(cw * 0.14, 0.1, 0.2, kit.plain(['#b8503c', '#d98a5a', '#e8cf9a', '#8a9a54'][i], { roughness: 0.85 }), cx - cw * 0.28 + i * cw * 0.18, 1.16, cz);
    } else if (style === 'books') {
      kit.box(cw, 1.88, 0.36, wood, cx, 0.94, cz - 0.06);
      kit.plane(cw - 0.12, 1.68, kit.basic(bookshelfTexture(), 0.95), cx, 0.99, cz + 0.125);
      kit.box(cw + 0.06, 0.07, 0.42, darkTrim, cx, 1.9, cz - 0.06);
      kit.box(0.3, 0.05, 0.22, kit.plain('#7a3a32', { roughness: 0.85 }), cx, 0.98, cz + 0.26, 0.2);
      kit.box(0.27, 0.04, 0.2, paper, cx, 1.025, cz + 0.26, 0.2);
    } else if (style === 'boutique') {
      kit.box(cw * 0.7, 0.95, 0.5, stone, cx, 0.475, cz);
      for (let k = 0; k < 3; k++) kit.box(cw * 0.42, 0.07, 0.28, kit.plain(['#b85a4a', '#4a6a8a', '#e8e2d4'][k], { roughness: 0.9 }), cx, 0.99 + k * 0.075, cz);
      kit.cyl(0.1, 0.12, 0.24, 10, kit.plain('#c9905a', { roughness: 0.85 }), cx + cw * 0.26, 1.08, cz + 0.04);
      kit.box(0.24, 0.26, 0.1, kit.plain('#3f5a4a', { roughness: 0.85 }), cx - cw * 0.26, 1.09, cz + 0.08);
    } else if (style === 'pizzeria') {
      kit.box(cw, 1.5, 0.6, kit.plain('#9a4b34', { roughness: 0.88 }), cx, 0.75, cz - 0.04);
      kit.box(cw * 0.56, 0.34, 0.08, ovenGlow, cx, 1.0, cz + 0.28);
      kit.box(cw + 0.1, 0.08, 0.7, stone, cx, 1.54, cz - 0.04);
      kit.box(cw * 0.5, 0.03, 0.36, wood, cx, 1.6, cz + 0.02);
      kit.sphere(0.09, kit.plain('#e2b25a', { roughness: 0.8 }), cx, 1.67, cz + 0.04, 1.2, 0.5, 1.2);
    } else if (style === 'bar') {
      kit.box(cw, 1.02, 0.5, kit.plain('#3a2218', { roughness: 0.55 }), cx, 0.51, cz);
      kit.box(cw + 0.12, 0.07, 0.58, kit.plain('#2a1f18', { roughness: 0.35, metalness: 0.1 }), cx, 1.065, cz);
      kit.cyl(0.025, 0.025, cw - 0.1, 6, brass, cx, 0.18, cz + 0.3, 0, 0, PI / 2);
      for (let i = 0; i < 4; i++) kit.cyl(0.035, 0.04, 0.28, 8, kit.plain(['#c9a03a', '#3f7a4a', '#8a3a2c', '#4a2c5a'][i], { roughness: 0.3 }), cx - cw * 0.3 + i * cw * 0.2, 1.24, cz);
      kit.box(cw * 0.6, 0.5, 0.04, kit.basic(signTexture('BAR', '', '#ffe0a8', '#1a0c0c', true), 1.5), cx, 2.1, cz - 0.18);
    } else if (style === 'bakery') {
      kit.box(cw, 0.96, 0.5, wood, cx, 0.48, cz);
      kit.box(cw + 0.12, 0.07, 0.56, stone, cx, 0.995, cz);
      kit.box(cw * 0.82, 0.36, 0.4, glassMat, cx, 1.22, cz);
      kit.box(cw * 0.7, 0.04, 0.34, glowC('#ffe2b4', 1.3), cx, 1.06, cz);
      for (let i = 0; i < 4; i++) kit.sphere(0.075, kit.plain(['#c98a45', '#b8743a', '#e0b06a'][i % 3], { roughness: 0.85 }), cx - cw * 0.27 + i * cw * 0.18, 1.16, cz, 1.25, 0.8, 0.9);
    } else if (style === 'florist') {
      kit.box(cw * 0.8, 0.74, 0.5, wood, cx, 0.37, cz);
      for (let i = 0; i < 4; i++) {
        const bx = cx - cw * 0.27 + i * cw * 0.18;
        kit.cyl(0.09, 0.07, 0.2, 10, kit.plain(i % 2 ? '#8a8f96' : '#4a5a66', { roughness: 0.4, metalness: 0.5 }), bx, 0.84, cz);
        kit.sphere(0.105, kit.plain(['#d9534a', '#e8879a', '#f0c04a', '#9a6ac9'][i], { roughness: 0.85 }), bx, 1.06, cz);
        kit.sphere(0.075, kit.plain('#3f7a46', { roughness: 0.9 }), bx + 0.07, 0.98, cz + 0.04);
      }
    } else if (style === 'produce') {
      kit.box(cw, 0.36, 0.5, wood, cx, 0.18, cz);
      kit.box(cw * 0.82, 0.2, 0.42, kit.plain('#b08a5a', { roughness: 0.9 }), cx, 0.46, cz);
      for (let i = 0; i < 6; i++) kit.sphere(0.07, kit.plain(['#c9402e', '#e8962e', '#f0c53a', '#6a9a3a', '#7a3a8a', '#d9534a'][i], { roughness: 0.8 }), cx - cw * 0.3 + (i % 3) * cw * 0.3, 0.6, cz - 0.1 + Math.floor(i / 3) * 0.2);
    } else if (style === 'cinema') {
      kit.box(cw, 0.94, 0.5, kit.plain('#42181f', { roughness: 0.6 }), cx, 0.47, cz);
      kit.box(cw + 0.12, 0.07, 0.56, stone, cx, 0.975, cz);
      kit.box(cw * 0.46, 0.42, 0.4, glassMat, cx - cw * 0.2, 1.24, cz);
      kit.box(cw * 0.36, 0.04, 0.34, warm, cx - cw * 0.2, 1.06, cz);
      kit.box(0.3, 0.36, 0.3, kit.plain('#b8323c', { roughness: 0.5 }), cx + cw * 0.26, 1.2, cz);
      kit.box(0.24, 0.2, 0.04, warm, cx + cw * 0.26, 1.44, cz + 0.16);
      kit.box(cw * 0.7, 0.5, 0.05, darkTrim, cx, 1.86, cz - 0.14);
      kit.box(cw * 0.62, 0.42, 0.04, kit.glowing('#dfeaf6', 1.12, '#10161f'), cx, 1.86, cz - 0.11);
    } else {
      // Civic desk: service counter with a paper stack and a brass lamp.
      kit.box(cw, 0.96, 0.5, wood, cx, 0.48, cz);
      kit.box(cw + 0.1, 0.06, 0.56, stone, cx, 0.99, cz);
      kit.box(0.3, 0.05, 0.22, paper, cx - cw * 0.18, 1.045, cz);
      kit.cyl(0.025, 0.04, 0.3, 8, brass, cx + cw * 0.24, 1.17, cz - 0.1);
      kit.sphere(0.075, warm, cx + cw * 0.24, 1.35, cz - 0.1);
    }
  }

  /** Framed wall print in the ground-floor shell (same look as the hall poster helper). */
  const wallPoster = (texture: THREE.Texture, x: number, y: number, z: number, w: number, h: number, ry: number): void => {
    const nx = Math.sin(ry);
    const nz = Math.cos(ry);
    // Bevelled frame, pale mat liner and the print proud of the wall.
    kit.bevelBox(w + 0.14, h + 0.14, 0.055, 0.018, darkTrim, x + nx * 0.02, y, z + nz * 0.02, ry);
    kit.bevelBox(w + 0.045, h + 0.045, 0.06, 0.012, kit.plain('#e6dcc8', { roughness: 0.8 }), x + nx * 0.032, y, z + nz * 0.032, ry);
    kit.plane(w, h, kit.basic(texture, 1.0), x + nx * 0.064, y, z + nz * 0.064, 0, ry, 0);
  };

  const groundColliders: InteriorCollider[] = [];
  const groundBlockers: InteriorCollider[] = [];
  const groundRooms: InteriorRoomZone[] = [];
  const entranceX = 0;
  {
    addStoreyShell(0, frontWindowSpecs(0));
    if (storeyCount > 1) {
      addFlight(0);
      addHoleTrim(H - 0.03);
      groundBlockers.push({ x: (shaft.xTop + shaft.xBottom) / 2, z: shaft.zFront, hw: run / 2, hd: 0.06 });
      // Close the under-stair nook on the left and at the back stringer, so a
      // ground-floor walker can only step onto the flight from its bottom landing.
      groundBlockers.push({ x: shaft.xTop, z: zMid, hw: 0.06, hd: stairW / 2 });
      groundBlockers.push({ x: (shaft.xTop + shaft.xBottom) / 2, z: shaft.zBack, hw: run / 2, hd: 0.06 });
    }
    // Runner rug from the doorway towards the middle of the room.
    const runnerLen = clamp(Math.min(D * 0.4, D / 2 - 1.2), 1.2, 5.0);
    kit.plane(clamp(W * 0.14, 1.0, 1.55), runnerLen, rugMat, 0, 0.012, D / 2 - 0.7 - runnerLen / 2, -PI / 2);

    const gArea: Rect = { x0: -W / 2 + 0.3, x1: W / 2 - 0.3, z0: -D / 2 + 0.3, z1: innerZ };
    const gReserved: Rect[] = storeyCount > 1
      ? [
          // Stair shaft and right-hand landing.
          { x0: shaft.xTop - 0.5, x1: W / 2, z0: -D / 2, z1: shaft.zFront + 0.4 },
          // Clear strip in front of the guard rail that links the aisle to the stair.
          { x0: Math.min(-1.05, shaft.xTop - 0.6), x1: W / 2, z0: shaft.zFront + 0.4, z1: shaft.zFront + 1.35 },
          // Straight aisle from the street door into the room.
          { x0: -corridorHalf, x1: corridorHalf, z0: shaft.zFront + 1.35, z1: D / 2 },
        ]
      : [
          // Single-storey house: no stair, so only the aisle from the street door stays clear.
          { x0: -corridorHalf, x1: corridorHalf, z0: -D / 2 + 0.3, z1: D / 2 },
        ];
    const gPlan = new FloorPlan(gArea, gReserved);
    const freeLeftSpan = shaft.xTop - (-W / 2 + 0.3);
    dressGroundFloor(groundPlan.style, freeLeftSpan);

    if (groundPlan.style === 'lobby') {
      // ---- Elevator bank on the back wall, left of the stair ----
      const steelDoor = kit.pbr('elevator', lib.metal, 1.0, 1.9, arch === 'deco-tower' ? '#b7985e' : '#aab1b8', { metalness: 0.9, roughness: 0.3 });
      const frame = kit.plain(arch === 'deco-tower' ? '#6e583b' : '#32383f', { metalness: 0.65, roughness: 0.35 });
      const doorW = 1.22;
      const doorH = 2.38;
      const spacing = 1.48;
      let elevCount = groundPlan.variant > 0.5 ? 3 : 2;
      const lobbyTaken0 = gPlan.taken.length;
      let elevPlaced = false;
      let elevRight = -W / 2 + 0.3;
      while (elevCount >= 1) {
        const bankW = (elevCount - 1) * spacing + doorW + 0.5;
        const bx0 = -W / 2 + 0.42;
        const bx1 = bx0 + bankW;
        if (gPlan.take(bx0, bx1, -D / 2 + 0.3, -D / 2 + 0.72, 0.35)) {
          const startX = (bx0 + bx1) / 2 - ((elevCount - 1) * spacing) / 2;
          for (let i = 0; i < elevCount; i++) {
            const x = startX + i * spacing;
            kit.box(doorW + 0.22, doorH + 0.24, 0.09, frame, x, 1.2, -D / 2 + 0.06);
            kit.box(doorW, doorH, 0.07, steelDoor, x - 0.01, 1.19, -D / 2 + 0.115);
            kit.box(doorW + 0.04, doorH, 0.06, steelDoor, x + 0.01, 1.19, -D / 2 + 0.12);
            kit.box(0.035, doorH - 0.05, 0.07, black, x, 1.19, -D / 2 + 0.155);
            kit.box(0.36, 0.1, 0.04, kit.glowing(i === 0 ? '#ffd08a' : '#9be8ff', 1.9, '#1b1c1e'), x, doorH + 0.36, -D / 2 + 0.13);
            kit.cyl(0.055, 0.055, 0.03, 10, brass, x + 0.46, 1.46, -D / 2 + 0.15, PI / 2, 0, 0);
            kit.plane(0.42, 0.42, kit.basic(signTexture(`${i + 1}`, '', '#2a1b08', '#e8c47e', true), 1.0), x, doorH + 0.56, -D / 2 + 0.13);
          }
          const callX = startX + (elevCount - 1) * spacing + doorW / 2 + 0.32;
          if (callX + 0.12 < bx1 + 0.1) {
            kit.box(0.18, 0.34, 0.05, frame, callX, 1.28, -D / 2 + 0.09);
            kit.box(0.055, 0.055, 0.03, kit.glowing('#ffcf85', 2.4, '#2b2b2b'), callX, 1.34, -D / 2 + 0.12);
          }
          elevPlaced = true;
          elevRight = bx1;
          break;
        }
        elevCount -= 1;
      }
      if (!elevPlaced) {
        kit.box(0.06, 0.9, 0.7, darkTrim, -W / 2 + 0.035, 1.55, -D / 2 + 1.3);
        kit.plane(0.56, 0.76, kit.basic(signTexture(spec.title, 'DIRECTORY', '#ffe0a4', '#1d1a16', true), 1.0), -W / 2 + 0.075, 1.55, -D / 2 + 1.3, 0, PI / 2, 0);
      }

      // ---- Reception desk (left of the entrance aisle) ----
      const wantW = clamp(W * 0.3, 1.4, 4.2);
      const deskMinZ = shaft.zFront + 2.95;
      const deskMaxZ = innerZ - 1.0;
      const deskZ = clamp(-D * 0.04 + (groundPlan.variant - 0.5) * 0.8, deskMinZ, deskMaxZ);
      const aisleEdge = corridorHalf + 0.65;
      let dx0: number;
      let dx1: number;
      if (groundPlan.flip) {
        dx0 = aisleEdge;
        dx1 = Math.min(W / 2 - 0.42, dx0 + wantW);
        if (dx1 - dx0 < 1.1) {
          dx1 = -aisleEdge;
          dx0 = Math.max(-W / 2 + 0.42, dx1 - wantW);
        }
      } else {
        dx1 = -aisleEdge;
        dx0 = Math.max(-W / 2 + 0.42, dx1 - wantW);
        if (dx1 - dx0 < 1.1) {
          dx0 = aisleEdge;
          dx1 = Math.min(W / 2 - 0.42, dx0 + wantW);
        }
      }
      const deskW = dx1 - dx0;
      if (deskMaxZ > deskMinZ && deskW >= 0.8 && gPlan.take(dx0, dx1, deskZ - 1.15, deskZ + 0.56, 0.42)) {
        const dxc = (dx0 + dx1) / 2;
        const deskTop = kit.pbr('desk-top', lib.marble, 2.2, 0.7, '#e5ded2', { roughness: 0.36, metalness: 0.04 });
        const deskFront = kit.pbr('desk-front', lib.wood, 2.4, 0.7, p.wood, { roughness: 0.52 });
        kit.box(deskW, 0.1, 0.9, deskTop, dxc, 1.06, deskZ);
        kit.box(deskW - 0.14, 0.94, 0.72, deskFront, dxc, 0.53, deskZ);
        kit.box(deskW + 0.1, 0.07, 0.06, brass, dxc, 1.0, deskZ + 0.49);
        kit.box(deskW * 0.45, 0.62, 0.03, kit.glowOrAccent(p), dxc, 0.54, deskZ + 0.375);
        kit.box(0.62, 0.38, 0.045, black, dxc - deskW * 0.2, 1.36, deskZ - 0.16);
        kit.plane(0.55, 0.31, kit.basic(signTexture('WELCOME', spec.title, '#9ee9ff', '#0d1c2b', false), 1.15), dxc - deskW * 0.2, 1.36, deskZ - 0.132);
        kit.box(0.12, 0.16, 0.12, black, dxc - deskW * 0.2, 1.1, deskZ - 0.16);
        kit.cyl(0.05, 0.06, 0.24, 8, brass, dxc + deskW * 0.24, 1.23, deskZ - 0.18);
        kit.sphere(0.12, kit.glowing('#ffd08a', 2.4, '#2b2118'), dxc + deskW * 0.24, 1.39, deskZ - 0.18);
        kit.box(0.56, 0.1, 0.54, black, dxc - deskW * 0.05, 0.52, deskZ - 0.68);
        kit.box(0.54, 0.58, 0.08, black, dxc - deskW * 0.05, 0.88, deskZ - 0.95);
        kit.cyl(0.06, 0.07, 0.44, 8, black, dxc - deskW * 0.05, 0.27, deskZ - 0.68);
        groundColliders.push(rectCollider({ x0: dx0, x1: dx1, z0: deskZ - 1.1, z1: deskZ + 0.55 }));
      }

      // ---- Lounge seating between the desk and the stair, on the seating wall ----
      {
        const side = groundPlan.flip ? 1 : -1;
        const sofaX0 = side < 0 ? -W / 2 + 0.3 : W / 2 - 1.55;
        const sofaX1 = side < 0 ? -W / 2 + 1.55 : W / 2 - 0.3;
        const zHi = deskZ - 1.6;
        const zLo = shaft.zFront + 1.35 + 0.5;
        const len = clamp(zHi - zLo, 0, 2.8);
        if (len >= 1.3 && gPlan.take(sofaX0, sofaX1, zLo, zHi, 0.42)) {
          const zc = (zLo + zHi) / 2;
          addSofaZ(kit, side * (W / 2 - 0.25), side, 0, zc, len, sofaFabric, sofaCushion, darkTrim);
          groundColliders.push(rectCollider({ x0: sofaX0, x1: sofaX1, z0: zLo, z1: zHi }));
          const tableX0 = side < 0 ? -W / 2 + 2.65 : W / 2 - 3.25;
          const tableX1 = tableX0 + 0.6;
          if (gPlan.take(tableX0, tableX1, zc - 0.55, zc + 0.55, 0.36)) {
            const tableX = (tableX0 + tableX1) / 2;
            kit.box(0.6, 0.06, 1.05, kit.pbr('table-top', lib.marble, 0.8, 1.2, '#d9d1c4', { roughness: 0.35 }), tableX, 0.42, zc);
            for (const dz of [-0.4, 0.4]) kit.cyl(0.035, 0.035, 0.4, 8, brass, tableX, 0.21, zc + dz);
            groundColliders.push(rectCollider({ x0: tableX0, x1: tableX1, z0: zc - 0.55, z1: zc + 0.55 }));
          }
        }
      }

      // Tight lobbies cannot fit the lift bank, desk or lounge: give them a small reception desk instead.
      if (gPlan.taken.length === lobbyTaken0) furnishCompactHall('lobby', gPlan, freeLeftSpan, false);
      addBackOrFrontSign(spec.title, `${spec.kind} · EST. ${spec.year ?? 1920}`, '#ffd699', 'rgba(9,12,16,0.78)', arch !== 'glass-tower' && arch !== 'concrete-office', freeLeftSpan);

      addPlantIfFree(gPlan, -W / 2 + 0.75, innerZ - 0.55, clamp(W / 16, 0.8, 1.15), 0);
      addPlantIfFree(gPlan, W / 2 - 0.75, innerZ - 0.55, clamp(W / 18, 0.72, 1.0), 0);

      const cx = clamp(-W * 0.08, -W / 2 + 1.6, 0.4);
      const cz = clamp(deskZ, shaft.zFront + 1.2, innerZ - 1.4);
      if (!compact) {
        addPendant(kit, cx - 0.9, cz, H - 0.06, 0.7, '#ffd196', 3.0, clamp(W / 13, 0.9, 1.3));
        addPendant(kit, cx + 0.9, cz, H - 0.06, 0.7, '#ffd196', 3.0, clamp(W / 13, 0.9, 1.3));
      }
      const panelZ1 = clamp(-D * 0.2, shaft.zFront + 1.0, 0);
      const panelZ2 = clamp(D * 0.2, shaft.zFront + 1.2, innerZ - 0.9);
      addCeilingPanel(kit, clamp(W * 0.28, 2.0, 4.0), 0.22, 0, panelZ1, H - 0.08, '#ffe2b8', 2.0);
      addCeilingPanel(kit, clamp(W * 0.28, 2.0, 4.0), 0.22, 0, panelZ2, H - 0.08, '#ffe2b8', 2.0);
      // Brass-rimmed wall clock on the clear piece of back wall: beside the lift bank, never over it.
      const clLo = elevPlaced ? elevRight + 0.3 : -W / 2 + 0.3;
      const clHi = shaft.xTop - 0.25;
      if (clHi - clLo >= 0.85 && H >= 2.95 && (elevPlaced || freeLeftSpan >= 1.75)) {
        const clx = (clLo + clHi) / 2;
        const cly = Math.min(2.9, H - 0.62);
        kit.cyl(0.33, 0.33, 0.055, 22, darkTrim, clx, cly, -D / 2 + 0.085, PI / 2, 0, 0);
        kit.cyl(0.28, 0.28, 0.03, 22, brass, clx, cly, -D / 2 + 0.112, PI / 2, 0, 0);
        kit.cyl(0.255, 0.255, 0.035, 22, kit.plain('#efe6d2', { roughness: 0.65 }), clx, cly, -D / 2 + 0.122, PI / 2, 0, 0);
        kit.box(0.028, 0.16, 0.022, black, clx + 0.035, cly + 0.07, -D / 2 + 0.144, 0, 0, -0.55);
        kit.box(0.024, 0.2, 0.02, black, clx - 0.04, cly + 0.04, -D / 2 + 0.15, 0, 0, 0.95);
        kit.cyl(0.03, 0.03, 0.05, 8, brass, clx, cly, -D / 2 + 0.155, PI / 2, 0, 0);
      }
      if (H >= 2.8) {
        const zS = clamp(deskZ - 0.5, shaft.zFront + 1.4, innerZ - 1.0);
        for (const sx of [-1, 1]) {
          const xS = sx * (W / 2 - 0.075);
          kit.box(0.05, 0.2, 0.12, brass, xS - sx * 0.035, 1.8, zS);
          kit.cyl(0.075, 0.1, 0.1, 10, kit.glowing('#ffdcae', 2.2, '#2a2118'), xS - sx * 0.1, 1.97, zS);
          kit.sphere(0.09, kit.glowOrAccent(p), xS - sx * 0.12, 1.86, zS, 1.0, 1.3, 1.0);
        }
      }
    } else if (groundPlan.style === 'shop') {
      // ---- Shelving on the shelving wall (left by default, mirrored per house) ----
      const shelfDepth = 0.42;
      const shelfSide = groundPlan.flip ? 1 : -1;
      // Narrow shops trim the shelf, counter and their clearances so both walls still get used.
      const shopFrontZ0 = storeyCount > 1 ? shaft.zFront + 1.35 : -D / 2 + 0.3;
      const shopFrontD = innerZ - shopFrontZ0;
      const narrowShop = shopFrontD < 2.4 || W < 5.2;
      const shelfPad = narrowShop ? 0.04 : 0.42;
      const minShelf = narrowShop ? 0.7 : 1.2;
      const wantLen = clamp(D - 2.5, 0, 6.2) * (0.82 + groundPlan.variant * 0.18);
      let shelfRect: Rect | null = null;
      if (wantLen >= minShelf) {
        const sx0 = shelfSide < 0 ? -W / 2 + 0.3 : W / 2 - 0.3 - shelfDepth - 0.06;
        const sx1 = sx0 + shelfDepth + 0.06;
        // Back wall run (left of the stair or in a one-storey room) first, then the front run on either wall.
        const zones: Array<[number, number]> = storeyCount > 1
          ? [[-D / 2 + 0.42, shaft.zFront + 0.15], [shopFrontZ0 + shelfPad + 0.02, innerZ - 0.05]]
          : [[-D / 2 + 0.42, innerZ - 0.05]];
        for (const [z0, z1] of zones) {
          const len = Math.min(wantLen, z1 - z0);
          if (len < minShelf) continue;
          if (gPlan.take(sx0, sx1, z0, z0 + len, shelfPad)) {
            shelfRect = { x0: sx0, x1: sx1, z0, z1: z0 + len };
            break;
          }
        }
      }
      if (shelfRect) {
        const { x0, x1, z0: sz0, z1: sz1 } = shelfRect;
        const shelfLen = sz1 - sz0;
        const shelfZ = (sz0 + sz1) / 2;
        const shelfX = shelfSide < 0 ? x0 + shelfDepth / 2 : x1 - shelfDepth / 2;
        const inward = -shelfSide;
        const shelfMat = kit.pbr('shelves', lib.wood, 2, 2.2, p.wood, { roughness: 0.58 });
        const tierH = 0.62;
        const tiers = Math.max(1, Math.min(4, Math.floor((H - 1.35) / tierH)));
        const shelfH = tiers * tierH + 1.0;
        kit.box(shelfDepth, shelfH, shelfLen, shelfMat, shelfX, shelfH / 2, shelfZ);
        for (let t = 0; t < tiers; t++) kit.box(shelfDepth + 0.06, 0.045, shelfLen, shelfMat, shelfX + inward * 0.02, 0.92 + t * tierH, shelfZ);
        kit.box(0.1, 0.06, shelfLen, kit.glowing('#ffe0aa', 2.5, '#1c1c1c'), shelfX + inward * 0.3, 0.92 + tiers * tierH + 0.2, shelfZ);
        const productGeo = new THREE.BoxGeometry(1, 1, 1);
        const productMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.74, metalness: 0.02 });
        const cols = [p.accent, '#e2b34c', '#3e8c91', '#ece2cf', '#7a4b8a', '#36624a', '#e07a45', '#294d7b', '#bfa37a', '#f0c9a4'];
        const mats: THREE.Matrix4[] = [];
        const colors: THREE.Color[] = [];
        for (let t = 0; t < tiers; t++) {
          const shelfY = 0.965 + t * tierH;
          const n = Math.floor(shelfLen / 0.24);
          for (let i = 0; i < n; i++) {
            if (rng() < 0.16) continue;
            const h = 0.2 + rng() * 0.26;
            const w = 0.11 + rng() * 0.1;
            const z = sz0 + 0.14 + i * 0.24 + rng() * 0.05;
            const m = new THREE.Matrix4();
            kit.addMatrix(m, shelfX + inward * (0.12 + rng() * 0.06), shelfY + h / 2, z, rng() * 0.3, w, h, 0.15 + rng() * 0.1);
            mats.push(m);
            colors.push(new THREE.Color(cols[Math.floor(rng() * cols.length)]));
          }
        }
        const productMesh = kit.instanced(productGeo, productMat, mats, colors);
        productMesh.name = 'ShopProducts_Instanced';
        groundColliders.push(rectCollider(shelfRect));
      }

      // ---- Counter with register, on the side opposite the shelving ----
      // Narrow shops trim the counter to the strip between the wall and the aisle.
      const counterW = Math.min(clamp(W * (0.24 + groundPlan.variant * 0.1), 1.2, 3.8), Math.max(0.6, W / 2 - corridorHalf - 0.72));
      const counterMat = kit.pbr('counter', lib.wood, 2.2, 0.8, p.wood, { roughness: 0.55 });
      const counterSide = shelfSide < 0 ? 1 : -1;
      const cLo = counterSide < 0 ? -W / 2 + 0.38 + counterW / 2 : corridorHalf + 0.08 + counterW / 2;
      const cHi = counterSide < 0 ? -(corridorHalf + 0.08 + counterW / 2) : W / 2 - 0.38 - counterW / 2;
      const counterSeed = 0.25 + groundPlan.variant * 0.3;
      const counterX = counterSide < 0 ? cHi - (cHi - cLo) * counterSeed : cLo + (cHi - cLo) * counterSeed;
      const shopPad = shopFrontD >= 2.4 ? 0.48 : 0.05;
      const zLo = shopFrontZ0 + shopPad + 0.46;
      const zHi = innerZ - shopPad - 0.46;
      let counterZ = zHi >= zLo ? zLo + (zHi - zLo) * (0.2 + groundPlan.variant * 0.55) : (shopFrontZ0 + innerZ) / 2;
      let counterOk = false;
      if (counterW >= 0.6 && cLo <= cHi) {
        counterOk = gPlan.take(counterX - counterW / 2, counterX + counterW / 2, counterZ - 0.46, counterZ + 0.46, shopPad);
        if (!counterOk && zHi >= zLo) {
          counterZ = zHi;
          counterOk = gPlan.take(counterX - counterW / 2, counterX + counterW / 2, counterZ - 0.46, counterZ + 0.46, shopPad);
        }
      }
      if (counterOk) {
        kit.box(counterW, 0.96, 0.72, counterMat, counterX, 0.48, counterZ);
        kit.box(counterW + 0.14, 0.08, 0.86, kit.pbr('counter-top', lib.marble, 1.4, 0.6, '#e4dbcd', { roughness: 0.34 }), counterX, 1.0, counterZ);
        kit.box(counterW * 0.5, 0.64, 0.03, kit.plain(p.accent, { roughness: 0.6 }), counterX, 0.52, counterZ + 0.38);
        const regW = Math.min(0.42, counterW * 0.5);
        kit.box(regW, 0.26, 0.34, black, counterX - counterW * 0.2, 1.17, counterZ);
        kit.box(regW * 0.8, 0.2, 0.04, kit.glowing('#8fe5d6', 1.6, '#11221f'), counterX - counterW * 0.2, 1.34, counterZ - 0.12, 0, -0.4);
        kit.box(0.72, 0.32, 0.46, kit.plain('#ccd8df', { roughness: 0.12, metalness: 0.1 }), counterX + counterW * 0.18, 1.22, counterZ);
        groundColliders.push(rectCollider({ x0: counterX - counterW / 2, x1: counterX + counterW / 2, z0: counterZ - 0.42, z1: counterZ + 0.46 }));
      }

      // Wide store floors: island display tables of folded goods fill the open floor.
      if (W >= 8 && D >= 7) {
        const goodsCols = [p.accent, '#e2b34c', '#3e8c91', '#ece2cf', '#7a4b8a', '#36624a', '#e07a45'];
        const tagPaper = kit.plain('#efe9dc', { roughness: 0.9 });
        for (let r = 0, iz = -D / 2 + 2.0; iz < innerZ - 1.2; iz += 2.6, r++) {
          for (let c = 0, ix = -W / 2 + 2.2; ix < W / 2 - 2.0; ix += 3.1, c++) {
            if ((r + c) % 2) continue;
            if (!gPlan.take(ix - 0.8, ix + 0.8, iz - 0.45, iz + 0.45, 0.75)) continue;
            kit.box(1.4, 0.62, 0.7, counterMat, ix, 0.31, iz);
            kit.box(1.5, 0.06, 0.8, kit.pbr('counter-top', lib.marble, 1.4, 0.6, '#e4dbcd', { roughness: 0.34 }), ix, 0.65, iz);
            for (let k = 0; k < 3; k++) kit.box(0.3, 0.07 + (k % 2) * 0.05, 0.34, kit.plain(goodsCols[(k + r + c) % goodsCols.length], { roughness: 0.85 }), ix - 0.42 + k * 0.42, 0.72 + (k % 2) * 0.025, iz + (k % 2) * 0.06);
            kit.box(0.34, 0.2, 0.03, darkTrim, ix, 0.42, iz + 0.365);
            kit.box(0.28, 0.14, 0.02, tagPaper, ix, 0.42, iz + 0.385);
            groundColliders.push(rectCollider({ x0: ix - 0.75, x1: ix + 0.75, z0: iz - 0.4, z1: iz + 0.4 }));
          }
        }
      }

      // Neon sign: back wall when it fits, otherwise above the door or on the left wall.
      const neonW = clamp(W * 0.34, 2.2, 4.0);
      const neonH = neonW * 0.1875;
      const neonTex = signTexture(spec.title.toUpperCase(), 'OPEN LATE · NEW YORK', '#ffdf9e', '#160b0b', true);
      if (freeLeftSpan >= neonW + 0.5) {
        const nx = (-W / 2 + 0.3 + shaft.xTop - 0.2) / 2;
        const ny = Math.min(H - 0.7, 3.35);
        kit.plane(neonW, neonH, kit.basic(neonTex, 1.65), nx, ny, -D / 2 + 0.09);
        kit.box(neonW + 0.2, 0.04, 0.07, kit.glowing(p.accent, 2.6, '#1e1010'), nx, ny - neonH / 2 - 0.04, -D / 2 + 0.1);
      } else if (H >= 3.6) {
        kit.plane(Math.min(neonW, W - 2.2), neonH, kit.basic(neonTex, 1.65), 0, H - 0.52, D / 2 - 0.09, 0, PI, 0);
      } else {
        kit.plane(Math.min(neonW, D * 0.5), neonH, kit.basic(neonTex, 1.65), -W / 2 + 0.28, H - 0.45, D * 0.12, 0, PI / 2, 0);
      }

      addPlantIfFree(gPlan, -W / 2 + 0.72, innerZ - 0.52, 0.8, 0);
      addPlantIfFree(gPlan, W / 2 - 0.72, innerZ - 0.52, 0.85, 0);

      const pendX = counterOk ? counterX : clamp(-W * 0.12, -W / 2 + 1.2, W / 2 - 1.2);
      const pendZ = counterOk ? counterZ - 0.05 : clamp(D * 0.1, shaft.zFront + 1.6, innerZ - 1.2);
      if (!compact) {
        for (const dx of [-0.9, 0.9]) {
          addPendant(kit, pendX + dx, pendZ, H - 0.06, 0.55 + (dx > 0 ? 0.12 : 0), '#ffd08e', 3.0, 1.05);
        }
      }
      const pz1 = clamp(-D * 0.25, shaft.zFront + 1.1, 0);
      const pz2 = clamp(D * 0.26, shaft.zFront + 1.3, innerZ - 0.9);
      addCeilingPanel(kit, clamp(W * 0.26, 1.8, 3.2), 0.2, 0, pz1, H - 0.08, '#ffe1b4', 2.4);
      addCeilingPanel(kit, clamp(W * 0.26, 1.8, 3.2), 0.2, 0, pz2, H - 0.08, '#ffe1b4', 2.4);
    } else if (groundPlan.style === 'walkup') {
      // ---- Brick walk-up lobby ----
      const aptDoor = kit.pbr('apt-door', lib.wood, 1, 2.2, p.wood, { roughness: 0.62 });
      if (freeLeftSpan >= 2.1) {
        const mailW = 1.5;
        const mailX = clamp((-W / 2 + 0.3 + shaft.xTop - 0.2) / 2, -W / 2 + 1.1, shaft.xTop - 1.0);
        const mailY = 1.72;
        const brassBox = kit.pbr('mailbox', lib.metal, 0.7, 0.7, '#b9975b', { metalness: 0.82, roughness: 0.32 });
        kit.box(mailW + 0.12, 1.22, 0.12, darkTrim, mailX, mailY, -D / 2 + 0.08);
        for (let c = 0; c < 4; c++) {
          for (let r = 0; r < 4; r++) {
            const mx = mailX - mailW / 2 + 0.22 + c * 0.355;
            const my = mailY - 0.42 + r * 0.27;
            kit.box(0.3, 0.215, 0.05, brassBox, mx, my, -D / 2 + 0.155);
            kit.box(0.18, 0.026, 0.02, kit.plain('#1b1713', { roughness: 0.5, metalness: 0.5 }), mx, my + 0.045, -D / 2 + 0.187);
            kit.box(0.035, 0.035, 0.02, kit.glowing('#ffcf87', 1.4, '#3b2a15'), mx + 0.085, my - 0.035, -D / 2 + 0.188);
          }
        }
        const ix = mailX - mailW / 2 - 0.34;
        if (ix > -W / 2 + 0.35) {
          kit.box(0.25, 0.4, 0.05, kit.plain('#4e5257', { metalness: 0.7, roughness: 0.35 }), ix, 1.48, -D / 2 + 0.12);
          kit.box(0.14, 0.035, 0.025, kit.glowing('#ffbb66', 1.8, '#302012'), ix, 1.58, -D / 2 + 0.155);
          for (let k = 0; k < 5; k++) kit.box(0.11, 0.022, 0.02, brass, ix - 0.05 + (k % 3) * 0.045, 1.43 - Math.floor(k / 3) * 0.05, -D / 2 + 0.155);
        }
        groundColliders.push(rectCollider({ x0: mailX - mailW / 2 - 0.08, x1: mailX + mailW / 2 + 0.08, z0: -D / 2 + 0.3, z1: -D / 2 + 0.7 }));
      }
      {
        const adZ = -D / 2 + 1.35;
        kit.box(0.09, 2.12, 1.02, aptDoor, -W / 2 + 0.055, 1.06, adZ);
        kit.box(0.14, 0.1, 1.28, darkTrim, -W / 2 + 0.07, 2.18, adZ);
        kit.box(0.14, 2.24, 0.09, darkTrim, -W / 2 + 0.07, 1.12, adZ - 0.6);
        kit.box(0.14, 2.24, 0.09, darkTrim, -W / 2 + 0.07, 1.12, adZ + 0.6);
        kit.sphere(0.055, brass, -W / 2 + 0.13, 1.04, adZ + 0.38);
        kit.plane(0.36, 0.2, kit.basic(signTexture(String(spec.index * 7 + 113).slice(-3), '', '#3c2a12', '#d8b472', true), 1), -W / 2 + 0.105, 1.86, adZ, 0, PI / 2, 0);
      }
      if (gPlan.take(-W / 2 + 0.35, -W / 2 + 1.85, -D / 2 + 0.32, -D / 2 + 1.0, 0.4)) {
        const tx = -W / 2 + 1.1;
        const tz = -D / 2 + 0.62;
        kit.box(1.3, 0.07, 0.46, kit.pbr('console', lib.wood, 1.2, 0.6, p.wood, { roughness: 0.55 }), tx, 0.82, tz);
        for (const dx of [-0.52, 0.52]) kit.box(0.06, 0.8, 0.06, darkTrim, tx + dx, 0.41, tz);
        kit.sphere(0.13, kit.plain('#25211d', { roughness: 0.5, metalness: 0.35 }), tx - 0.28, 0.96, tz, 1.3, 0.55, 0.9);
        groundColliders.push(rectCollider({ x0: -W / 2 + 0.35, x1: -W / 2 + 1.85, z0: -D / 2 + 0.32, z1: -D / 2 + 1.0 }));
      }
      const noticeZ = clamp(D * 0.12, Math.max(shaft.zFront + 1.6, -D / 2 + 2.15), innerZ - 1.2);
      {
        const nz = noticeZ;
        kit.box(0.05, 0.54, 0.42, darkTrim, -W / 2 + 0.05, 1.85, nz);
        kit.plane(0.32, 0.44, kit.basic(signTexture('NOTICE', 'LAUNDRY · TUESDAY', '#e9dcc4', '#3d3228', true), 0.9), -W / 2 + 0.085, 1.85, nz, 0, PI / 2, 0);
      }
      {
        const side = groundPlan.flip ? 1 : -1;
        const sz = clamp(shaft.zFront + 1.9 + groundPlan.variant * 1.2, shaft.zFront + 1.7, innerZ - 1.1);
        const sofaX0 = side < 0 ? -W / 2 + 0.32 : W / 2 - 1.25;
        const sofaX1 = sofaX0 + 0.93;
        if (gPlan.take(sofaX0, sofaX1, sz - 0.5, sz + 0.5, 0.42)) {
          const fabric = kit.plain(p.accent, { roughness: 0.95 });
          const ax = side * (W / 2 - 0.78);
          kit.box(0.85, 0.36, 0.82, fabric, ax, 0.34, sz);
          kit.box(0.17, 0.64, 0.82, fabric, ax - side * 0.4, 0.68, sz);
          kit.box(0.85, 0.12, 0.12, fabric, ax, 0.64, sz - 0.35);
          kit.box(0.85, 0.12, 0.12, fabric, ax, 0.64, sz + 0.35);
          kit.cyl(0.05, 0.06, 0.14, 8, darkTrim, ax - side * 0.32, 0.08, sz - 0.3);
          kit.cyl(0.05, 0.06, 0.14, 8, darkTrim, ax - side * 0.32, 0.08, sz + 0.3);
          groundColliders.push(rectCollider({ x0: sofaX0, x1: sofaX1, z0: sz - 0.5, z1: sz + 0.5 }));
        }
      }
      addPlantIfFree(gPlan, W / 2 - 0.75, innerZ - 0.55, 0.82, 0);
      addPlantIfFree(gPlan, -W / 2 + 0.72, innerZ - 0.55, 0.72, 0);
      // Hall wall: a row of framed family photos above the seating and an umbrella stand by the door.
      {
        const ws = groundPlan.flip ? 1 : -1;
        // Fit two or three frames in the clear span, starting past the NOTICE board on the left wall.
        const lo = Math.max(shaft.zFront + 1.35, ws < 0 ? noticeZ + 0.44 : -Infinity);
        const hi = innerZ - 0.55;
        if (hi - lo >= 0.85) {
          const n = hi - lo >= 1.35 ? 3 : 2;
          const span = Math.min(n === 3 ? 1.8 : 1.1, hi - lo);
          const start = lo + (hi - lo - span) / 2;
          const step = span / n;
          for (let i = 0; i < n; i++) {
            const big = n === 3 && i === 1;
            const pw = Math.min(big ? 0.4 : 0.3, step - 0.09);
            if (pw < 0.17) continue;
            const pz = start + step * (i + 0.5);
            wallPoster(artTexture(`walkup-photo-${i}-${code}`, p.ceiling, pick(ART_COLORS, groundPlan.variant + i * 0.23), p.wallDark, p.accent), ws * (W / 2 - 0.075), 1.86 + (big ? 0.05 : 0), pz, pw, pw * 1.15, ws > 0 ? -PI / 2 : PI / 2);
          }
        }
        const ux = ws * (corridorHalf + 0.32);
        const uz = innerZ - 0.26;
        if (gPlan.take(ux - 0.16, ux + 0.16, uz - 0.16, uz + 0.16, 0.08)) {
          kit.cyl(0.13, 0.15, 0.46, 10, brass, ux, 0.23, uz);
          kit.cyl(0.125, 0.125, 0.03, 10, kit.plain('#2a2118', { roughness: 0.6 }), ux, 0.47, uz);
          kit.cyl(0.018, 0.02, 0.82, 6, darkTrim, ux - 0.03, 0.5, uz + 0.02, 0.1, 0, 0.08);
          kit.sphere(0.032, darkTrim, ux - 0.11, 0.9, uz + 0.02);
          kit.cyl(0.016, 0.018, 0.76, 6, kit.plain(p.accent, { roughness: 0.7 }), ux + 0.05, 0.48, uz - 0.02, -0.07, 0, -0.06);
          groundColliders.push(rectCollider({ x0: ux - 0.16, x1: ux + 0.16, z0: uz - 0.16, z1: uz + 0.16 }));
        }
        if (H >= 2.8) {
          const zS = clamp(D * 0.2, shaft.zFront + 1.5, innerZ - 1.0);
          for (const sx of [-1, 1]) {
            // Keep the left sconce clear of the NOTICE board.
            if (sx < 0 && Math.abs(zS - noticeZ) < 0.44) continue;
            const xS = sx * (W / 2 - 0.075);
            kit.box(0.05, 0.18, 0.11, brass, xS - sx * 0.035, 1.95, zS);
            kit.cyl(0.07, 0.095, 0.1, 10, kit.glowing('#ffdcae', 2.2, '#2a2118'), xS - sx * 0.1, 2.1, zS);
          }
        }
      }
      addBackOrFrontSign(spec.title, `${spec.kind} · EST. ${spec.year ?? 1920}`, '#ffd699', 'rgba(9,12,16,0.78)', true, freeLeftSpan);
      if (!compact) {
        addPendant(kit, clamp(-W * 0.1, -W / 2 + 1.5, 0.5), clamp(D * 0.14, shaft.zFront + 1.6, innerZ - 1.4), H - 0.06, 0.52, '#ffcf8c', 2.9, clamp(W / 12, 0.95, 1.25));
      }
      addCeilingPanel(kit, clamp(W * 0.26, 1.8, 3.2), 0.2, 0, clamp(D * 0.2, shaft.zFront + 1.3, innerZ - 0.9), H - 0.08, '#ffe2b8', 2.2);
    } else {
      const takenBefore = gPlan.taken.length;
      furnishPurposeHall(groundPlan.style, gPlan, freeLeftSpan);
      if (gPlan.taken.length === takenBefore) furnishCompactHall(groundPlan.style, gPlan, freeLeftSpan);
    }

    // Shared accent print for the ground floor, unique to this house.
    const art = artTexture(`g-${code}`, p.ceiling, pick(ART_COLORS, groundPlan.variant), p.wallDark, p.accent);
    const artSide = SHOP_STYLES.has(groundPlan.style) || (groundPlan.style === 'lobby' && groundPlan.flip) ? 1 : -1;
    const artPos = artSide > 0
      ? { x: W / 2 - 0.075, z: clamp(D * 0.3, shaft.zFront + 1.8, innerZ - 1.1), ry: -PI / 2 }
      : { x: -W / 2 + 0.075, z: clamp(D * 0.02, shaft.zFront + 1.9, innerZ - 1.4), ry: PI / 2 };
    // Themed shops hang their own wall pieces (menu boards, shelves, mirrors, posters) in that spot.
    const themedWall = groundPlan.style === 'cafe' || groundPlan.style === 'deli' || groundPlan.style === 'books' || groundPlan.style === 'boutique' || groundPlan.style === 'pizzeria' || groundPlan.style === 'bar' || groundPlan.style === 'bakery' || groundPlan.style === 'florist' || groundPlan.style === 'produce';
    if (!compact && !themedWall) {
      kit.box(0.045, 0.82, 1.06, darkTrim, artPos.x, 1.86, artPos.z);
      kit.plane(0.94, 0.7, kit.basic(art, 0.92), artPos.x + (artSide > 0 ? -0.03 : 0.03), 1.86, artPos.z, 0, artPos.ry, 0);
    }

    levelLights.push(addLevelLights(0));
    floors.push({
      y: 0, ceiling: H, label: spec.floorLabel, colliders: groundColliders, blockers: groundBlockers,
      rooms: groundRooms,
    });
  }

  /* --------------------------- Stair flights up --------------------------- */

  for (let k = 0; k < storeyCount - 1; k++) {
    stairs.push({ xTop: shaft.xTop, xBottom: shaft.xBottom, zBack: shaft.zBack, zFront: shaft.zFront, yLow: floorY(k), yHigh: floorY(k + 1) });
  }

  /* ------------------------------ Upper floors ---------------------------- */

  for (let k = 1; k < storeyCount; k++) {
    const fy = floorY(k);
    const cy = ceilY(k);
    const ch = cy - fy;
    const colliders: InteriorCollider[] = [];
    const blockers: InteriorCollider[] = [];
    const rooms: InteriorRoomZone[] = [];

        addStoreyShell(k, frontWindowSpecs(k));
    addHoleTrim(fy + 0.014);
    if (k < storeyCount - 1) addHoleTrim(cy - 0.03);
    addGuard(k);
    blockers.push({ x: (shaft.xTop + shaft.xBottom) / 2, z: shaft.zFront, hw: run / 2, hd: 0.06 });
    if (k < storeyCount - 1) {
      addFlight(k);
    } else {
      // Top storey: the shaft opens down to the landing below, so guard its right
      // edge. The rail is visual only: the walking surface check already refuses to
      // step off the edge, and the flight below passes under this rail on its way
      // down, so a blocker here would trap the walker at the bottom of the flight.
      addSideGuard(k);
    }

    const reserved: Rect[] = [
      { x0: -W / 2, x1: shaft.xTop + 0.25, z0: -D / 2, z1: shaft.zFront + 1.35 },
      { x0: shaft.xTop - 0.25, x1: W / 2, z0: -D / 2, z1: shaft.zFront + 0.95 },
    ];
    const area: Rect = { x0: -W / 2 + 0.32, x1: W / 2 - 0.32, z0: -D / 2 + 0.32, z1: innerZ };
    const plan = new FloorPlan(area, reserved);

    const officeKind = isOfficeArch;
    const roomPlan = roomZoneFor(k);
    const storeyPlan = planAt(k);
    const variant = storeyPlan?.variant ?? 0.5;
    const srng = mulberry32(spec.seed * 13.7 + k * 0.618 + 0.211);
    let hasRoom = false;
    let roomMaxX = 0;
    let roomMinZ = 0;
    {
      const roomW = roomPlan.roomW;
      const roomD = roomPlan.roomD;
      const rp = roomPlan.room;
      if (roomPlan.hasRoom && rp) {
        hasRoom = true;
        roomMaxX = -W / 2 + roomW;
        roomMinZ = D / 2 - roomD;
        const doorW = 1.2;
        const doorX = -W / 2 + clamp(rp.doorInset, 0.8, roomW - 1.35);
        const doorH = Math.min(2.15, ch - 0.4);
        const wallLong = wallMatLongFor(ch);
        const wallShort = wallMatShortFor(ch);
        const a1x0 = -W / 2;
        const a1x1 = doorX - doorW / 2;
        const a2x0 = doorX + doorW / 2;
        const a2x1 = roomMaxX + 0.06;
        if (a1x1 - a1x0 > 0.06) {
          kit.box(a1x1 - a1x0, ch, 0.12, wallShort, (a1x0 + a1x1) / 2, fy + ch / 2, roomMinZ);
          kit.box(a1x1 - a1x0, 0.14, 0.05, darkTrim, (a1x0 + a1x1) / 2, fy + 0.07, roomMinZ - 0.08);
          blockers.push({ x: (a1x0 + a1x1) / 2, z: roomMinZ, hw: (a1x1 - a1x0) / 2, hd: 0.06 });
        }
        kit.box(a2x1 - a2x0, ch, 0.12, wallShort, (a2x0 + a2x1) / 2, fy + ch / 2, roomMinZ);
        kit.box(a2x1 - a2x0, 0.14, 0.05, darkTrim, (a2x0 + a2x1) / 2, fy + 0.07, roomMinZ - 0.08);
        kit.box(0.12, ch, D / 2 - roomMinZ + 0.2, wallLong, roomMaxX, fy + ch / 2, (roomMinZ + D / 2) / 2);
        for (const sx of [-1, 1]) kit.box(0.11, doorH + 0.1, 0.22, darkTrim, doorX + sx * (doorW / 2 + 0.06), fy + (doorH + 0.1) / 2, roomMinZ);
        kit.box(doorW + 0.34, 0.12, 0.22, darkTrim, doorX, fy + doorH + 0.05, roomMinZ);
        kit.box(doorW, 0.025, 0.28, darkTrim, doorX, fy + 0.012, roomMinZ);
        blockers.push({ x: (a2x0 + a2x1) / 2, z: roomMinZ, hw: (a2x1 - a2x0) / 2, hd: 0.06 });
        blockers.push({ x: roomMaxX, z: (roomMinZ + D / 2) / 2, hw: 0.06, hd: (D / 2 - roomMinZ + 0.2) / 2 });
        rooms.push({ minX: -W / 2 + 0.3, maxX: roomMaxX - 0.08, minZ: roomMinZ + 0.08, maxZ: D / 2 - 0.2, doorX, doorZ: roomMinZ });
        const roomReserved: Rect[] = [
          { x0: doorX - 0.72, x1: doorX + 0.72, z0: roomMinZ - 0.85, z1: roomMinZ + 0.85 },
          { x0: -W / 2, x1: doorX + 0.72, z0: roomMinZ, z1: D / 2 },
        ];
        plan.taken.push(...roomReserved);
        // Keep open-floor furniture clear of the partition wall face.
        plan.taken.push({ x0: roomMaxX, x1: roomMaxX + 0.14, z0: roomMinZ, z1: D / 2 });
        furnishRoom(rp, `${code}-${k}`, fy, roomMaxX, roomMinZ, ch, colliders);
      }
    }

    if (officeKind) {
      // ---- Break counter (and fridge) on the right wall ----
      {
        const bLen = clamp(D * (0.2 + variant * 0.1), 1.2, 2.2);
        const bz0 = shaft.zFront + 1.95;
        const bz1 = bz0 + bLen;
        const withFridge = bz1 + 0.1 + 0.79 <= innerZ;
        const zEnd = bz1 + (withFridge ? 0.79 : 0);
        if (plan.take(W / 2 - 1.0, W / 2 - 0.3, bz0, zEnd, 0.42)) {
          const base = kit.pbr('break-base', lib.wood, 1.2, 0.8, p.wood, { roughness: 0.55 });
          const top = kit.pbr('break-top', lib.marble, 1.4, 0.6, '#e4dbcd', { roughness: 0.34 });
          addKitchenetteZ(kit, W / 2 - 0.25, -1, fy, bz0, bz1, base, top, steel, black, darkTrim, withFridge);
          colliders.push(rectCollider({ x0: W / 2 - 1.0, x1: W / 2 - 0.3, z0: bz0, z1: zEnd }));
        }
      }
      // ---- Desks ----
      const deskTop = kit.pbr('desk-office-top', lib.wood, 1.4, 0.8, srng() > 0.5 ? '#c9b594' : '#b9a482', { roughness: 0.5 });
      const deskLeg = kit.plain(srng() > 0.5 ? '#d8d5cf' : '#b9bcc0', { roughness: 0.45, metalness: 0.3 });
      const glow = kit.basic(signTexture('WORK', spec.title, pick(['#9ee9ff', '#ffd08a', '#8fe5d6'], variant), '#0d1c2b', false), 1.15);
      const maxDesks = hasRoom ? (variant > 0.55 ? 3 : 2) : (variant > 0.45 ? 4 : 3);
      let desks = 0;
      const tryDesk = (xc: number, zc: number, face: 1 | -1): boolean => {
        const z0 = face > 0 ? zc - 0.42 : zc - 0.42 - 0.98;
        const z1 = face > 0 ? zc + 0.42 + 0.98 : zc + 0.42;
        if (!plan.take(xc - 0.8, xc + 0.8, z0, z1, 0.42)) return false;
        addDeskPod(kit, xc, fy, zc, face, deskTop, deskLeg, black, glow, chairFabric);
        colliders.push(rectCollider({ x0: xc - 0.8, x1: xc + 0.8, z0, z1 }));
        desks += 1;
        return true;
      };
      const xRaw: number[] = hasRoom
        ? [-W / 2 + 2.0, -W / 2 + 4.2, -W / 2 + 6.4, roomMaxX + 1.7, roomMaxX + 3.9, W / 2 - 2.1]
        : [-W / 2 + 2.0, -W / 2 + 4.2, W / 2 - 2.1, W / 2 - 4.3];
      const zRaw: number[] = [shaft.zFront + 2.65, D * 0.05, D / 2 - 1.95, roomMinZ - 1.55];
      // Every house fills its open floor in its own order and count.
      const rotate = <T,>(list: T[], by: number): T[] => list.map((_, i) => list[(i + by) % list.length]);
      const xCands = rotate(xRaw, Math.floor(variant * xRaw.length));
      const zCands = rotate(zRaw, Math.floor(srng() * zRaw.length));
      for (const zc of zCands) {
        for (const xc of xCands) {
          if (desks >= maxDesks) break;
          if (srng() < 0.16 && desks >= 1) continue;
          tryDesk(xc, zc, 1);
        }
      }
      // ---- Lounge sofa along the left wall ----
      {
        const len = clamp(D * (0.17 + variant * 0.06), 1.4, 2.4);
        const zCands = hasRoom
          ? [(shaft.zFront + 1.45 + roomMinZ - 0.55) / 2, D * 0.14, D * 0.3]
          : [clamp(D * 0.06, shaft.zFront + 1.95, innerZ - 1.5), D * 0.2, D * 0.34];
        let zc = NaN;
        for (const zTry of zCands) {
          if (plan.take(-W / 2 + 0.3, -W / 2 + 1.55, zTry - len / 2, zTry + len / 2, 0.42)) {
            zc = zTry;
            break;
          }
        }
        if (Number.isFinite(zc)) {
          addSofaZ(kit, -W / 2 + 0.25, 1, fy, zc, len, kit.plain(pick(['#38506a', p.accent, '#55613f', '#7b4b63', '#6a4a38'], variant), { roughness: 0.92 }), sofaCushion, darkTrim);
          colliders.push(rectCollider({ x0: -W / 2 + 0.3, x1: -W / 2 + 1.55, z0: zc - len / 2, z1: zc + len / 2 }));
          if (plan.take(-W / 2 + 2.65, -W / 2 + 3.25, zc - 0.5, zc + 0.5, 0.36)) {
            addCoffeeTable(kit, -W / 2 + 2.95, fy, zc, 0.6, 1.0, deskTop, darkTrim);
            colliders.push(rectCollider({ x0: -W / 2 +2.65, x1: -W / 2 + 3.25, z0: zc - 0.5, z1: zc + 0.5 }));
          }
        }
      }
      // ---- Archive shelf on the partition face ----
      if (hasRoom) {
        const bx = clamp(roomMaxX - 0.85, -W / 2 + 1.6, roomMaxX - 0.65);
        if (plan.take(bx - 0.55, bx + 0.55, roomMinZ - 0.46, roomMinZ - 0.06, 0.3)) {
          const shelfMat = kit.pbr('shelf-upper', lib.wood, 1.2, 1.6, p.wood, { roughness: 0.55 });
          kit.box(1.0, 1.8, 0.34, shelfMat, bx, fy + 0.9, roomMinZ - 0.28);
          kit.plane(0.9, 1.6, kit.basic(signTexture('ARCHIVE', spec.title, '#f0d9a8', '#2b2018', true), 0.95), bx, fy + 1.0, roomMinZ - 0.47, 0, PI, 0);
          colliders.push(rectCollider({ x0: bx - 0.5, x1: bx + 0.5, z0: roomMinZ - 0.46, z1: roomMinZ - 0.08 }));
        }
      }
    } else {
      // ---- Living / studio furniture ----
      const bedWood = kit.pbr('bed-wood-2', lib.wood, 1.2, 0.8, p.wood, { roughness: 0.55 });
      const blanketMat = kit.plain(pick(FABRICS, variant), { roughness: 0.94 });
      if (!hasRoom) {
        const bedZ = clamp(D * (0.02 + variant * 0.08), shaft.zFront + 2.4, innerZ - 1.35);
        const rect = { x0: -W / 2 + 0.3, x1: -W / 2 + 2.45, z0: bedZ - 0.72, z1: bedZ + 0.72 };
        if (plan.take(rect.x0, rect.x1, rect.z0, rect.z1, 0.42)) {
          addBedLeft(kit, -W / 2 + 0.25, fy, bedZ, 1.3, bedWood, sheetMat, blanketMat, pillowMat);
          colliders.push(rectCollider(rect));
        }
      }
      // Sofa against the left wall.
      {
        const len = clamp(D * 0.24, 1.6, 2.7);
        const zc = hasRoom
          ? (shaft.zFront + 1.45 + roomMinZ - 0.55) / 2
          : clamp(D * 0.3, shaft.zFront + 2.6, innerZ - 1.35);
        if (plan.take(-W / 2 + 0.3, -W / 2 + 1.55, zc - len / 2, zc + len / 2, 0.42)) {
          const fabric = kit.plain(pick(['#8f3b2f', '#35566b', '#55613f', '#7b4b63', p.accent], variant), { roughness: 0.93 });
          addSofaZ(kit, -W / 2 + 0.25, 1, fy, zc, len, fabric, sofaCushion, darkTrim);
          colliders.push(rectCollider({ x0: -W / 2 + 0.3, x1: -W / 2 + 1.55, z0: zc - len / 2, z1: zc + len / 2 }));
          if (plan.take(-W / 2 + 2.65, -W / 2 + 3.25, zc - 0.55, zc + 0.55, 0.36)) {
            addCoffeeTable(kit, -W / 2 + 2.95, fy, zc, 0.6, 1.05, kit.pbr('coffee-top', lib.wood, 0.8, 1.0, p.wood, { roughness: 0.45 }), darkTrim);
            colliders.push(rectCollider({ x0: -W / 2 + 2.65, x1: -W / 2 + 3.25, z0: zc - 0.55, z1: zc + 0.55 }));
          }
        }
      }
      // Kitchenette (with fridge) on the right wall.
      {
        const kLen = clamp(D * (0.22 + variant * 0.1), 1.4, 2.4);
        const kz0 = shaft.zFront + 1.95;
        const kz1 = kz0 + kLen;
        const withFridge = kz1 + 0.1 + 0.79 <= innerZ;
        const rect = { x0: W / 2 - 1.0, x1: W / 2 - 0.3, z0: kz0, z1: kz1 + (withFridge ? 0.79 : 0) };
        if (plan.take(rect.x0, rect.x1, rect.z0, rect.z1, 0.42)) {
          const base = kit.pbr('kitchen-base', lib.wood, 1.2, 0.8, p.wood, { roughness: 0.55 });
          const top = kit.pbr('kitchen-top', lib.marble, 1.4, 0.6, '#d9d1c4', { roughness: 0.36 });
          addKitchenetteZ(kit, W / 2 - 0.25, -1, fy, kz0, kz1, base, top, steel, black, darkTrim, withFridge);
          colliders.push(rectCollider(rect));
        }
      }
      // Dining table in the front-right corner.
      {
        const dx = hasRoom ? roomMaxX + 1.75 : clamp(W * (0.14 + variant * 0.14), -W / 2 + 2.9, W / 2 - 1.3);
        const dz = D / 2 - 1.55;
        if (plan.take(dx - 0.95, dx + 0.95, dz - 0.62, dz + 0.62, 0.4)) {
          const top = kit.pbr('dine-top', lib.wood, 1.2, 0.8, p.wood, { roughness: 0.45 });
          addDiningSet(kit, dx, fy, dz, 0.9, 0.9, top, darkTrim, chairFabric);
          colliders.push(rectCollider({ x0: dx - 0.95, x1: dx + 0.95, z0: dz - 0.62, z1: dz + 0.62 }));
        }
      }
      if (hasRoom) {
        const tvX = roomMaxX - 0.95;
        if (plan.take(tvX - 0.66, tvX + 0.66, roomMinZ - 0.52, roomMinZ - 0.06, 0.2)) {
          const wood = kit.pbr('console-upper', lib.wood, 1.2, 0.5, p.wood, { roughness: 0.5 });
          kit.box(1.3, 0.46, 0.36, wood, tvX, fy + 0.23, roomMinZ - 0.28);
          kit.box(1.14, 0.66, 0.05, black, tvX, fy + 1.32, roomMinZ - 0.11);
          kit.plane(1.04, 0.56, kit.basic(signTexture('NEW YORK', 'EVENING NEWS', '#ffe1b0', '#16222e', false), 1.05), tvX, fy + 1.32, roomMinZ - 0.082);
          colliders.push(rectCollider({ x0: tvX - 0.65, x1: tvX + 0.65, z0: roomMinZ - 0.5, z1: roomMinZ - 0.08 }));
        }
      }
    }

    // Shared upper-floor accents: rug, art, plants, ceiling light.
    {
      const rugW = clamp(W * (0.16 + variant * 0.08), 1.3, 2.6);
      const rugD = clamp(D * (0.2 + variant * 0.08), 1.4, 2.8);
      const rx = clamp(-W * 0.06, -W / 2 + 1.9, W / 2 - 1.9);
      const rz = clamp(D * 0.08, shaft.zFront + 1.8, innerZ - 1.6);
      if (plan.free(rx - rugW / 2, rx + rugW / 2, rz - rugD / 2, rz + rugD / 2, 0.0)) {
        kit.plane(rugW, rugD, rugMat, rx, fy + 0.013, rz, -PI / 2);
      }
      addPlantIfFree(plan, -W / 2 + 0.7, innerZ - 0.5, 0.85, fy);
      addPlantIfFree(plan, W / 2 - 0.7, innerZ - 0.5, 0.78, fy);
      const az = clamp(-D * 0.05 + (variant - 0.5) * 0.8, shaft.zFront + 1.9, innerZ - 1.4);
      if (plan.free(-W / 2 + 0.3, -W / 2 + 0.5, az - 0.55, az + 0.55, 0)) {
        const art = artTexture(`u-${code}-${k}`, p.ceiling, pick(ART_COLORS, srng()), p.wallDark, p.accent);
        kit.bevelBox(0.055, 0.82, 1.06, 0.02, darkTrim, -W / 2 + 0.075, fy + 1.8, az);
        kit.bevelBox(0.06, 0.72, 0.96, 0.014, kit.plain('#e6dcc8', { roughness: 0.8 }), -W / 2 + 0.086, fy + 1.8, az);
        kit.plane(0.86, 0.62, kit.basic(art, 0.92), -W / 2 + 0.12, fy + 1.8, az, 0, PI / 2, 0);
      }
      // Second framed piece on the other wall, offset so two rooms never hang the same pair.
      const az2 = clamp(D * 0.12 + (variant - 0.5) * 0.9, shaft.zFront + 2.0, innerZ - 1.2);
      if (plan.free(W / 2 - 0.5, W / 2 - 0.3, az2 - 0.55, az2 + 0.55, 0)) {
        const art2 = artTexture(`u2-${code}-${k}`, p.ceiling, pick(ART_COLORS, srng()), p.wallDark, p.accent);
        kit.bevelBox(0.055, 0.82, 1.06, 0.02, darkTrim, W / 2 - 0.075, fy + 1.8, az2);
        kit.bevelBox(0.06, 0.72, 0.96, 0.014, kit.plain('#e6dcc8', { roughness: 0.8 }), W / 2 - 0.086, fy + 1.8, az2);
        kit.plane(0.86, 0.62, kit.basic(art2, 0.92), W / 2 - 0.12, fy + 1.8, az2, 0, -PI / 2, 0);
      }
      const panelZ = clamp(D * 0.1, shaft.zFront + 1.4, innerZ - 1.1);
      addCeilingPanel(kit, clamp(W * 0.24, 1.8, 3.2), 0.2, clamp(-0.1 * W, -2, 0), panelZ, cy - 0.07, '#ffe2b8', 2.2);
      if (ch >= 2.8) {
        addPendant(kit, clamp(-W * 0.2, -W / 2 + 1.4, 0.3), clamp(D * 0.16, shaft.zFront + 1.9, innerZ - 1.3), cy - 0.04, 0.55, '#ffd196', 3.0, 1.0);
      }
    }

    const label = storeyPlan?.label ?? (officeKind ? `Floor ${k + 1} · Open office` : `Floor ${k + 1} · Apartment`);
    levelLights.push(addLevelLights(k));
    floors.push({ y: fy, ceiling: ch, label, colliders, blockers, rooms });
  }

  /* ------------------------------ Finish kit ------------------------------ */

  const homeZ = D / 2 - clamp(D * 0.08, 1.15, 1.7);
  const homeX = 0;
  const fov = W < 8.2 ? 77 : 70;
  kit.mergeStatic();

  return {
    group: kit.group,
    spec,
    enclosed: true,
    homePosition: new THREE.Vector3(homeX, 1.66, homeZ),
    homeYaw: 0,
    homePitch: 0.02,
    fov,
    entranceX,
    frontZ: D / 2,
    doorHalfWidth: 0.62,
    bounds,
    wallThickness: 0.25,
    colliders: groundColliders,
    floors,
    stairs,
    frontWindows,
    levelLights,
    update(): void {
      /* static interior; lights are steady */
    },
    dispose(): void {
      kit.dispose();
    },
  };
}

/* -------------------------------------------------------------------------- */
/* Grand Central Terminal — Main Concourse                                     */
/* -------------------------------------------------------------------------- */

function buildGrandCentral(spec: InteriorSpec, lib: TextureLibrary): InteriorRuntime {
  const kit = new Kit();
  const W = 56;
  const D = 38;
  const H = 21;
  const p = spec.palette;
  const colliders: InteriorCollider[] = [];

  const floorMat = kit.pbr('gc-floor', lib.marble, 15, 10, '#d7c7a9', { roughness: 0.25, metalness: 0.05 });
  kit.plane(W, D, floorMat, 0, 0, 0, -PI / 2);
  // Warm stone walls.
  const stone = kit.pbr('gc-stone', lib.facades.stone, 8, 4.5, '#c8b38e', { roughness: 0.7, normalScale: 0.45 });
  const stoneDark = kit.pbr('gc-stone-dark', lib.facades.stone, 8, 1.4, '#7c6a56', { roughness: 0.72, normalScale: 0.5 });
  kit.box(0.6, H, D + 2, stone, -W / 2 - 0.3, H / 2, 0);
  kit.box(0.6, H, D + 2, stone, W / 2 + 0.3, H / 2, 0);
  kit.box(W + 2, H, 0.6, stone, 0, H / 2, -D / 2 - 0.3);
  addStreetWallWithDoorway(kit, {
    outerW: W + 2,
    height: H,
    thickness: 0.6,
    z: D / 2 + 0.3,
    wall: stone,
    trim: stoneDark,
    doorX: 0,
    doorW: 2.2,
    doorH: 3.5,
  });
  // Wainscot and cornice bands.
  for (const sx of [-1, 1]) {
    kit.box(0.14, 1.2, D, stoneDark, sx * (W / 2 - 0.05), 0.6, 0);
    kit.box(0.26, 0.3, D, stoneDark, sx * (W / 2 - 0.12), 2.5, 0);
    kit.box(0.36, 0.42, D, stoneDark, sx * (W / 2 - 0.16), 15.2, 0);
    kit.box(0.28, 0.25, D, kit.plain(p.metal, { metalness: 0.8, roughness: 0.3 }), sx * (W / 2 - 0.14), 15.55, 0);
  }
  kit.box(W, 1.3, 0.16, stoneDark, 0, 0.65, -D / 2 + 0.06);
  kit.box(W, 0.42, 0.32, stoneDark, 0, 15.2, -D / 2 + 0.15);

  // Celestial ceiling (the zodiac ceiling is the star of the room).
  const cel = kit.basic(celestialTexture(), 1.08);
  kit.plane(W, D, cel, 0, H, 0, PI / 2);
  kit.box(W, 0.4, 1.0, stoneDark, 0, H - 0.25, -D / 2 + 0.5);
  kit.box(W, 0.4, 1.0, stoneDark, 0, H - 0.25, D / 2 - 0.5);
  for (const z of [-12, -4, 4, 12]) {
    kit.box(W, 0.35, 0.6, stoneDark, 0, H - 0.2, z);
  }

  // Giant arched windows along both side walls with columns between them.
  const winTex = archWindowTexture('grand');
  const winMat = kit.basic(winTex, 1.7);
  const colMat = kit.pbr('gc-column', lib.marble, 1.4, 5, '#d4c4a6', { roughness: 0.45 });
  const windowZ = [-12, -4, 4, 12];
  for (const wz of windowZ) {
    for (const sx of [-1, 1]) {
      kit.plane(7.2, 12.6, winMat, sx * (W / 2 - 0.03), 9.6, wz, 0, sx < 0 ? PI / 2 : -PI / 2, 0);
    }
  }
  for (const cz of [-16, -8, 0, 8, 16]) {
    for (const sx of [-1, 1]) {
      const x = sx * (W / 2 - 0.55);
      // Moulded column: stepped plinth, entasis shaft in 22 segments, layered capital and gilded top.
      kit.bevelBox(1.55, 0.35, 1.55, 0.06, stoneDark, x, 0.175, cz);
      kit.bevelBox(1.3, 0.22, 1.3, 0.05, stoneDark, x, 0.44, cz);
      kit.lathe([[0.64, 0], [0.66, 0.08], [0.58, 0.16], [0.53, 0.3], [0.52, 1.2], [0.5, 6.8], [0.49, 12.4], [0.54, 12.85], [0.62, 12.95], [0.62, 13.1], [0.56, 13.2]], 22, colMat, x, 0.52, cz);
      kit.bevelBox(1.42, 0.3, 1.42, 0.07, stoneDark, x, 13.95, cz);
      kit.bevelBox(1.56, 0.14, 1.56, 0.05, stoneDark, x, 14.12, cz);
      kit.lathe([[0.52, 0], [0.56, 0.12], [0.66, 0.2], [0.7, 0.3], [0.64, 0.38]], 22, kit.plain(p.metal, { metalness: 0.8, roughness: 0.3 }), x, 14.2, cz);
    }
  }
  // Far wall arched window trio.
  const endWinZ = -D / 2 + 0.05;
  for (const ex of [-12, 0, 12]) {
    kit.plane(ex === 0 ? 9.5 : 8.2, ex === 0 ? 14.8 : 13.4, winMat, ex, ex === 0 ? 10.7 : 10.0, endWinZ, 0, 0, 0);
  }
  kit.plane(19, 2.2, kit.basic(signTexture('Grand Central Terminal', '42nd Street · New York', '#ffd89a', '#2b2118', true), 1.2), 0, 18.6, endWinZ + 0.06);

  // Info booth with the four-faced brass clock.
  const boothX = 0;
  const boothZ = 2.4;
  colliders.push({ x: boothX, z: boothZ, hw: 2.95, hd: 2.95 });
  const marble = kit.pbr('gc-booth-marble', lib.marble, 2.2, 1.2, '#cfb991', { roughness: 0.32 });
  const wood = kit.pbr('gc-booth-wood', lib.wood, 2.2, 1.2, '#6f4528', { roughness: 0.45 });
  const brass = kit.plain('#c9a154', { roughness: 0.22, metalness: 0.9 });
  // Round kiosk drum: stepped marble base, panelled timber drum, brass bands and a domed cornice.
  kit.lathe([[0.0, 0], [3.95, 0], [3.95, 0.12], [3.82, 0.2], [3.72, 0.34], [0.0, 0.34]], 40, marble, boothX, 0, boothZ);
  kit.lathe([[3.36, 0], [3.36, 0.12], [3.28, 0.22], [3.22, 0.95], [3.18, 1.18], [3.08, 1.24]], 40, wood, boothX, 0.36, boothZ);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * PI * 2;
    kit.bevelBox(0.16, 0.86, 0.035, 0.012, wood, boothX + Math.sin(a) * 3.27, 0.98, boothZ + Math.cos(a) * 3.27, a);
  }
  kit.lathe([[3.12, 0], [3.28, 0.03], [3.3, 0.1], [3.2, 0.16], [3.12, 0.17]], 40, brass, boothX, 1.6, boothZ);
  kit.lathe([[2.96, 0], [3.02, 0.05], [3.02, 0.86], [2.96, 0.94]], 40, stone, boothX, 1.72, boothZ);
  kit.lathe([[3.06, 0], [3.34, 0.12], [3.3, 0.24], [2.96, 0.28], [2.9, 0.24]], 40, brass, boothX, 2.66, boothZ);
  kit.lathe([[3.22, 0], [3.18, 0.12], [3.16, 0.62], [2.72, 0.74], [2.6, 0.86]], 40, kit.plain('#2f5e57', { roughness: 0.5 }), boothX, 2.92, boothZ);
  kit.lathe([[0.3, 0], [0.4, 0.08], [0.26, 0.22], [0.2, 0.5], [0.2, 2.2], [0.26, 2.5], [0.4, 2.64], [0.52, 2.72], [0.3, 2.86]], 20, brass, boothX, 3.86, boothZ);
  kit.sphere(0.42, kit.glowing('#ffd58e', 2.8, '#2e2415'), boothX, 6.65, boothZ);
  // Four clock faces.
  const clockTex = clockFaceTexture();
  const clockMat = kit.basic(clockTex, 1.05);
  const clockY = 6.66;
  kit.bevelBox(1.7, 1.7, 1.7, 0.075, brass, boothX, clockY, boothZ);
  kit.plane(1.56, 1.56, clockMat, boothX, clockY, boothZ + 0.862);
  kit.plane(1.56, 1.56, clockMat, boothX, clockY, boothZ - 0.862, 0, PI, 0);
  kit.plane(1.56, 1.56, clockMat, boothX + 0.862, clockY, boothZ, 0, PI / 2, 0);
  kit.plane(1.56, 1.56, clockMat, boothX - 0.862, clockY, boothZ, 0, -PI / 2, 0);
  kit.torus(0.84, 0.045, brass, boothX, clockY, boothZ + 0.87, 0, 0, 0, PI * 2, 8, 36);
  kit.torus(0.84, 0.045, brass, boothX, clockY, boothZ - 0.87, 0, 0, 0, PI * 2, 8, 36);
  kit.torus(0.84, 0.045, brass, boothX + 0.87, clockY, boothZ, 0, PI / 2, 0, PI * 2, 8, 36);
  kit.torus(0.84, 0.045, brass, boothX - 0.87, clockY, boothZ, 0, PI / 2, 0, PI * 2, 8, 36);
  // INFORMATION lettering on the kiosk band.
  const infoTex = signTexture('Information', '', '#3a2712', '#d4b06a', true);
  for (const [dx, dz, ry] of [[0, 3.04, 0], [0, -3.04, PI], [3.04, 0, PI / 2], [-3.04, 0, -PI / 2]] as Array<[number, number, number]>) {
    kit.plane(2.4, 0.42, kit.basic(infoTex, 0.92), boothX + dx, 2.08, boothZ + dz, 0, ry, 0);
  }

  // Ticket windows along the right wall near the entrance side.
  const ticketMat = kit.pbr('gc-ticket', lib.wood, 1.6, 1.2, '#5b3b25', { roughness: 0.52 });
  for (let i = 0; i < 3; i++) {
    const tz = 7.2 + i * 3.0;
    kit.box(0.35, 3.2, 2.55, ticketMat, W / 2 - 0.65, 1.6, tz);
    kit.box(0.08, 1.32, 1.85, kit.glass(), W / 2 - 0.85, 2.05, tz, 0, -PI / 2, 0);
    kit.box(0.5, 0.12, 2.65, brass, W / 2 - 0.88, 1.3, tz);
    kit.box(0.04, 0.2, 2.0, kit.glowing('#ffcc82', 1.8, '#2e2112'), W / 2 - 0.88, 3.34, tz);
    kit.plane(0.72, 0.34, kit.basic(signTexture('TICKETS', '', '#2d1f10', '#d7b26b', false), 0.95), W / 2 - 0.875, 3.68, tz, 0, -PI / 2, 0);
  }

  // Benches arranged around the floor.
  const benchWood = kit.pbr('gc-bench', lib.wood, 2, 0.8, '#5a3a24', { roughness: 0.5 });
  const addBench = (x: number, z: number, ry: number): void => {
    const c = Math.cos(ry);
    const s = Math.sin(ry);
    const tx = (lx: number, lz: number): number => x + lx * c + lz * s;
    const tz = (lx: number, lz: number): number => z - lx * s + lz * c;
    kit.bevelBox(5.0, 0.14, 0.72, 0.05, benchWood, tx(0, 0), 0.56, tz(0, 0), ry);
    kit.bevelBox(5.0, 0.7, 0.12, 0.045, benchWood, tx(0, -0.32), 0.98, tz(0, -0.32), ry, -0.08, 0);
    kit.bevelBox(5.0, 0.1, 0.16, 0.045, benchWood, tx(0, -0.37), 1.3, tz(0, -0.37), ry, -0.08, 0);
    for (const lx of [-2.2, 2.2]) {
      kit.bevelBox(0.16, 0.56, 0.64, 0.04, stoneDark, tx(lx, 0), 0.3, tz(lx, 0), ry);
    }
  };
  addBench(-12, -7, PI / 2);
  addBench(12, -7, -PI / 2);
  addBench(-12, 9, PI / 2);
  addBench(12, 9, -PI / 2);

  // Hanging globe lamps along the side aisles.
  const globeGlow = kit.glowing('#ffd391', 3.2, '#2c2114');
  for (const lx of [-17, 17]) {
    for (const lz of [-11, -3, 5, 13]) {
      kit.cyl(0.03, 0.03, 3.2, 12, kit.plain('#2b2722', { metalness: 0.7, roughness: 0.4 }), lx, H - 1.6, lz);
      kit.sphere(0.44, globeGlow, lx, H - 3.45, lz);
      kit.lathe([[0.3, 0], [0.32, 0.04], [0.5, 0.2], [0.52, 0.26], [0.14, 0.34], [0.08, 0.42]], 20, brass, lx, H - 3.12, lz);
    }
  }

  // Warm light shafts from the western windows.
  const shaftMat = kit.basic(canvasTexture('shaft', 8, 8, (ctx) => {
    const g = ctx.createLinearGradient(0, 0, 0, 8);
    g.addColorStop(0, 'rgba(255,220,160,0.75)');
    g.addColorStop(1, 'rgba(255,190,120,0.05)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 8, 8);
  }), 0.55, { transparent: true, additive: true, side: THREE.DoubleSide });
  for (const wz of [-12, -4, 4, 12]) {
    kit.plane(4.2, 14, shaftMat, -18, 9.0, wz, 0, PI / 2, -0.34);
  }

  kit.light('hemi', '#ffe3c2', 1.05, 0, 0, 12, 0, '#3a2a22');
  kit.light('point', '#ffd49d', 210, 72, 0, 14.5, 0);
  kit.light('point', '#ffc987', 100, 50, -15, 10.5, 0);
  kit.light('point', '#ffc987', 100, 50, 15, 10.5, 0);
  kit.light('dir', '#ffd3a2', 0.7, 0, -18, 12, 0);
  kit.mergeStatic();

  return {
    group: kit.group,
    spec,
    enclosed: true,
    homePosition: new THREE.Vector3(0, 1.72, 16.1),
    homeYaw: 0,
    homePitch: 0.115,
    fov: 72,
    entranceX: 0,
    frontZ: D / 2,
    doorHalfWidth: 0.62,
    bounds: { minX: -W / 2 + 0.95, maxX: W / 2 - 0.95, minZ: -D / 2 + 0.95, maxZ: D / 2 + 0.05 },
    wallThickness: 0.6,
    colliders,
    floors: [
      { y: 0, ceiling: H, label: spec.floorLabel, colliders, blockers: [], rooms: [] },
    ],
    stairs: [],
    update(elapsed: number): void {
      const pulse = 0.94 + 0.06 * Math.sin(elapsed * 0.7);
      globeGlow.emissiveIntensity = 3.2 * pulse;
    },
    dispose(): void {
      kit.dispose();
    },
  };
}

/* -------------------------------------------------------------------------- */
/* New York Public Library — Rose Main Reading Room                            */
/* -------------------------------------------------------------------------- */

function buildNypl(spec: InteriorSpec, lib: TextureLibrary): InteriorRuntime {
  const kit = new Kit();
  const W = 23;
  const D = 46;
  const H = 14.5;
  const p = spec.palette;
  const rng = mulberry32(1911);
  const colliders: InteriorCollider[] = [];

  const floorMat = kit.pbr('nypl-floor', lib.wood, 7, 15, '#7b5031', { roughness: 0.48 });
  kit.plane(W, D, floorMat, 0, 0, 0, -PI / 2);
  const rugMat = kit.pbr('nypl-rug', lib.carpet, 1.5, 14, '#6f2a26', { roughness: 0.97 });
  kit.plane(3.3, 37, rugMat, 0, 0.016, 0, -PI / 2);

  const woodWall = kit.pbr('nypl-wood', lib.wood, 4, 1.3, '#6a4027', { roughness: 0.52 });
  const upperWall = kit.pbr('nypl-upper', lib.facades.stone, 5, 2.6, '#c4ad87', { roughness: 0.72, normalScale: 0.4 });
  // Lower wainscot boxes and upper walls along both sides.
  kit.box(0.45, 3.9, D + 2, woodWall, -W / 2 - 0.22, 1.95, 0);
  kit.box(0.45, 3.9, D + 2, woodWall, W / 2 + 0.22, 1.95, 0);
  kit.box(0.4, H - 3.6, D + 2, upperWall, -W / 2 - 0.25, 3.6 + (H - 3.6) / 2, 0);
  kit.box(0.4, H - 3.6, D + 2, upperWall, W / 2 + 0.25, 3.6 + (H - 3.6) / 2, 0);
  kit.box(W + 2, 3.9, 0.45, woodWall, 0, 1.95, -D / 2 - 0.22);
  kit.box(W + 2, H - 3.6, 0.4, upperWall, 0, 3.6 + (H - 3.6) / 2, -D / 2 - 0.25);
  // Moldings.
  const brass = kit.plain('#b58d4d', { roughness: 0.25, metalness: 0.86 });
  const darkWood = kit.plain('#3f2617', { roughness: 0.56 });
  addStreetWallWithDoorway(kit, {
    outerW: W + 2,
    height: H,
    thickness: 0.45,
    z: D / 2 + 0.22,
    wall: woodWall,
    trim: darkWood,
    doorX: 0,
    doorW: 1.92,
    doorH: 3.2,
  });
  for (const sx of [-1, 1]) {
    kit.box(0.14, 0.25, D, darkWood, sx * (W / 2 - 0.05), 3.9, 0);
    kit.box(0.1, 0.1, D, brass, sx * (W / 2 - 0.1), 3.72, 0);
    kit.box(0.2, 0.24, D, darkWood, sx * (W / 2 - 0.08), 0.12, 0);
  }

  // Mural ceiling and elliptical ribs.
  kit.plane(W + 0.4, D, kit.basic(libraryMuralTexture(), 0.86), 0, H, 0, PI / 2);
  const ribMat = kit.pbr('nypl-rib', lib.facades.stone, 2.4, 0.4, '#d2bf9c', { roughness: 0.68 });
  for (const z of [-17.5, -10.5, -3.5, 3.5, 10.5, 17.5]) {
    kit.torus(11.25, 0.24, ribMat, 0, 7.2, z, 0, 0, 0, PI, 8, 32).scale.set(1, 0.62, 1);
    kit.torus(11.1, 0.06, brass, 0, 7.2, z, 0, 0, 0, PI, 6, 32).scale.set(1, 0.62, 1);
  }

  // Tall arched windows on both walls.
  const windowTex = archWindowTexture('library');
  const winMat = kit.basic(windowTex, 1.6);
  const windowZ = [-15, -7.5, 0, 7.5, 15];
  for (const wz of windowZ) {
    for (const sx of [-1, 1]) {
      kit.plane(4.5, 8.8, winMat, sx * (W / 2 - 0.06), 8.5, wz, 0, sx < 0 ? PI / 2 : -PI / 2, 0);
      // Pilasters between windows.
      const pz = wz - 3.75;
      kit.box(0.55, 9.2, 0.62, upperWall, sx * (W / 2 - 0.3), 8.2, pz);
      kit.box(0.8, 0.35, 0.85, darkWood, sx * (W / 2 - 0.35), 3.95, pz);
      kit.box(0.8, 0.28, 0.82, brass, sx * (W / 2 - 0.35), 12.8, pz);
    }
  }
  // Big end window and title.
  kit.plane(9.0, 11.0, winMat, 0, 8.3, -D / 2 + 0.04);
  kit.plane(16, 1.7, kit.basic(signTexture('New York Public Library', 'Rose Main Reading Room', '#ffe0a4', '#2e1e12', true), 1.15), 0, 13.25, -D / 2 + 0.08);

  // Bookshelves along the lower walls and end wall.
  const bookTex = bookshelfTexture();
  const bookMat = kit.basic(bookTex, 0.9);
  const shelfMat = kit.pbr('nypl-shelf', lib.wood, 1.8, 0.8, '#563520', { roughness: 0.52 });
  const shelfZ = [-11.25, -3.75, 3.75, 11.25];
  for (const sz of shelfZ) {
    for (const sx of [-1, 1]) {
      kit.box(0.42, 3.7, 4.7, shelfMat, sx * (W / 2 - 0.26), 1.85, sz);
      kit.plane(4.45, 3.36, bookMat, sx * (W / 2 - 0.48), 1.98, sz, 0, sx < 0 ? PI / 2 : -PI / 2, 0);
      kit.box(0.56, 0.18, 4.95, darkWood, sx * (W / 2 - 0.28), 3.78, sz);
    }
  }
  for (const sx of [-1, 1]) {
    kit.box(3.3, 3.7, 0.42, shelfMat, sx * 7.8, 1.85, -D / 2 + 0.28);
    kit.plane(3.05, 3.3, bookMat, sx * 7.8, 1.98, -D / 2 + 0.5);
  }

  // Long oak reading tables: 2 columns × 5 rows.
  const tableMat = kit.pbr('nypl-table', lib.wood, 2.5, 0.9, '#684328', { roughness: 0.45 });
  const tableX = [-5.2, 5.2];
  const tableZ = [-14, -8, -2, 4, 10];
  const chairMat = kit.plain('#4b2e1b', { roughness: 0.6 });
  const chairMatrices: THREE.Matrix4[] = [];
  const lampBaseMatrices: THREE.Matrix4[] = [];
  const lampStemMatrices: THREE.Matrix4[] = [];
  const lampShadeMatrices: THREE.Matrix4[] = [];
  const lampLightMatrices: THREE.Matrix4[] = [];
  const tableLen = 5.0;
  const tableW = 1.62;
  for (const tx of tableX) {
    for (const tz of tableZ) colliders.push({ x: tx, z: tz, hw: tableW / 2 + 0.36, hd: tableLen / 2 + 0.32 });
  }

  for (const tx of tableX) {
    for (const tz of tableZ) {
      // Bull-nosed oak top on moulded trestles with a turned centre post.
      kit.bevelBox(tableW, 0.085, tableLen, 0.032, tableMat, tx, 0.79, tz);
      kit.bevelBox(tableW - 0.18, 0.1, tableLen - 0.2, 0.022, darkWood, tx, 0.72, tz);
      for (const lz of [-tableLen / 2 + 0.32, tableLen / 2 - 0.32]) {
        kit.bevelBox(0.24, 0.74, 0.16, 0.028, darkWood, tx, 0.37, tz + lz);
        kit.bevelBox(tableW + 0.12, 0.07, 0.34, 0.03, darkWood, tx, 0.035, tz + lz);
        kit.bevelBox(0.36, 0.05, 0.2, 0.018, darkWood, tx, 0.71, tz + lz);
      }
      kit.lathe([[0.09, 0], [0.1, 0.03], [0.07, 0.12], [0.05, 0.3], [0.085, 0.42], [0.06, 0.56], [0.08, 0.68]], 14, darkWood, tx, 0, tz);
      kit.bevelBox(tableW + 0.08, 0.035, 0.1, 0.012, brass, tx, 0.76, tz);

      // Chairs on both sides.
      for (const side of [-1, 1]) {
        for (const cz of [-1.7, 0, 1.7]) {
          const cxp = tx + side * 1.16;
          const czp = tz + cz + (rng() - 0.5) * 0.12;
          const ry = side > 0 ? -PI / 2 : PI / 2;
          const mChair = new THREE.Matrix4();
          kit.addMatrix(mChair, cxp, 0, czp, ry + (rng() - 0.5) * 0.1, 1, 1, 1);
          chairMatrices.push(mChair);
        }
      }

      // Two green banker lamps on each table.
      for (const lz of [-1.15, 1.15]) {
        const mBase = new THREE.Matrix4();
        kit.addMatrix(mBase, tx, 0.85, tz + lz, 0, 1, 1, 1);
        lampBaseMatrices.push(mBase);
        const mStem = new THREE.Matrix4();
        kit.addMatrix(mStem, tx, 1.01, tz + lz, 0, 1, 1, 1);
        lampStemMatrices.push(mStem);
        const mShade = new THREE.Matrix4();
        kit.addMatrix(mShade, tx, 1.17, tz + lz, PI / 2, 1, 1, 1);
        lampShadeMatrices.push(mShade);
        const mLight = new THREE.Matrix4();
        kit.addMatrix(mLight, tx, 1.12, tz + lz, 0, 1, 1, 1);
        lampLightMatrices.push(mLight);
      }
    }
  }

  // One rounded library chair geometry, instanced for every seat in the room.
  const chairParts: THREE.BufferGeometry[] = [];
  const addChairPart = (w: number, h: number, d: number, r: number, px: number, py: number, pz: number, rx = 0): void => {
    const g = new RoundedBoxGeometry(w, h, d, 2, r);
    if (rx !== 0) g.rotateX(rx);
    g.translate(px, py, pz);
    chairParts.push(g);
  };
  addChairPart(0.48, 0.065, 0.46, 0.03, 0, 0.495, 0);
  addChairPart(0.42, 0.04, 0.4, 0.014, 0, 0.445, 0);
  addChairPart(0.46, 0.44, 0.06, 0.025, 0, 0.82, -0.225, -0.1);
  addChairPart(0.48, 0.06, 0.08, 0.028, 0, 1.045, -0.25, -0.1);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const leg = new THREE.CylinderGeometry(0.018, 0.026, 0.45, 8);
      leg.translate(sx * 0.19, 0.225, sz * 0.18);
      chairParts.push(leg);
    }
    const post = new THREE.CylinderGeometry(0.02, 0.022, 0.58, 8);
    post.rotateX(-0.1);
    post.translate(sx * 0.2, 0.75, -0.225);
    chairParts.push(post);
  }
  const chairGeo = mergeGeometries(chairParts, false) ?? new THREE.BoxGeometry(1, 1, 1);
  for (const g of chairParts) g.dispose();
  const seatMesh = kit.instanced(chairGeo, chairMat, chairMatrices);
  seatMesh.name = 'NYPL_Chairs_Instanced';
  kit.instanced(new THREE.CylinderGeometry(0.17, 0.21, 0.035, 12), brass, lampBaseMatrices);
  kit.instanced(new THREE.CylinderGeometry(0.022, 0.03, 0.3, 8), brass, lampStemMatrices);
  const shadeMat = kit.plain('#1f5139', {
    roughness: 0.32, metalness: 0.1, emissive: '#2fcf7e', emissiveIntensity: 1.9,
  });
  kit.instanced(new THREE.CylinderGeometry(0.13, 0.13, 0.52, 12, 1, false, 0, PI), shadeMat, lampShadeMatrices);
  kit.instanced(
    new THREE.BoxGeometry(0.46, 0.035, 0.11),
    kit.glowing('#ffe2a6', 3.6, '#3b2d16'),
    lampLightMatrices,
  );

  // A few open books on the tables.
  for (let i = 0; i < 9; i++) {
    const tx = tableX[i % 2];
    const tz = tableZ[Math.floor(i / 2) % 5] + (rng() - 0.5) * 2.2;
    kit.box(0.36, 0.045, 0.5, kit.plain(i % 2 ? '#e6d7b8' : '#d6c39f', { roughness: 0.9 }), tx + (rng() - 0.5) * 0.8, 0.86, tz, rng() * 0.6);
    kit.box(0.38, 0.015, 0.54, kit.plain(i % 3 === 0 ? '#7a2d26' : '#254a5b', { roughness: 0.7 }), tx + (rng() - 0.5) * 0.7, 0.835, tz + 0.5, rng() * 0.5);
  }

  // Chandeliers along the centre aisle.
  const chandBrass = brass;
  const chandGlow = kit.glowing('#ffe0aa', 3.3, '#2a2014');
  const chandelierZ = [-13, -4.5, 4.5, 13];
  for (const cz of chandelierZ) {
    kit.cyl(0.035, 0.035, 3.3, 6, darkWood, 0, H - 1.65, cz);
    kit.torus(1.25, 0.07, chandBrass, 0, 10.6, cz, PI / 2, 0, 0);
    kit.torus(0.72, 0.05, chandBrass, 0, 9.95, cz, PI / 2, 0, 0);
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * PI * 2;
      kit.sphere(0.13, chandGlow, Math.cos(a) * 1.25, 10.72, cz + Math.sin(a) * 1.25);
    }
    kit.sphere(0.36, chandGlow, 0, 10.1, cz, 1, 1.35, 1);
  }

  kit.light('hemi', '#ffe6c5', 0.86, 0, 0, 10, 0, '#37271d');
  kit.light('point', '#ffe0ae', 95, 34, 0, 10.6, -7.5);
  kit.light('point', '#ffe0ae', 95, 34, 0, 10.6, 7.5);
  kit.light('point', '#ffd08a', 60, 30, 0, 6.0, 0);
  kit.light('dir', '#ffd8a6', 0.55, 0, -10, 9, 0);
  kit.mergeStatic();

  return {
    group: kit.group,
    spec,
    enclosed: true,
    homePosition: new THREE.Vector3(0, 1.68, 20.6),
    homeYaw: 0,
    homePitch: 0.085,
    fov: 68,
    entranceX: 0,
    frontZ: D / 2,
    doorHalfWidth: 0.62,
    bounds: { minX: -W / 2 + 0.95, maxX: W / 2 - 0.95, minZ: -D / 2 + 0.95, maxZ: D / 2 + 0.05 },
    wallThickness: 0.45,
    colliders,
    floors: [
      { y: 0, ceiling: H, label: spec.floorLabel, colliders, blockers: [], rooms: [] },
    ],
    stairs: [],
    update(elapsed: number): void {
      chandGlow.emissiveIntensity = 3.15 + 0.15 * Math.sin(elapsed * 0.9);
    },
    dispose(): void {
      kit.dispose();
    },
  };
}

/* -------------------------------------------------------------------------- */
/* Empire State Building — 86th Floor Observatory (open air)                  */
/* -------------------------------------------------------------------------- */

function buildObservatory(spec: InteriorSpec, lib: TextureLibrary): InteriorRuntime {
  const kit = new Kit();
  const W = 24;
  const D = 18;
  const steel = kit.pbr('obs-steel', lib.metal, 2, 1, '#8f989f', { metalness: 0.88, roughness: 0.3 });
  const deco = kit.pbr('obs-deco', lib.facades.stone, 3, 1, '#c2b08f', { roughness: 0.62, normalScale: 0.4 });
  const floorMat = kit.pbr('obs-floor', lib.tile, 12, 9, '#7e7a75', { roughness: 0.42 });
  const brass = kit.plain('#c49a52', { roughness: 0.26, metalness: 0.88 });
  const dark = kit.plain('#1e232a', { metalness: 0.55, roughness: 0.42 });

  // Deck slab.
  kit.box(W + 1.0, 0.35, D + 1.0, steel, 0, -0.2, 0);
  kit.plane(W, D, floorMat, 0, 0.0, 0, -PI / 2);
  kit.plane(7.2, 7.2, kit.basic(compassTexture(), 0.95, { transparent: true }), 0, 0.012, 0.5, -PI / 2);
  // Brass inlay border.
  for (const sz of [-1, 1]) kit.box(W, 0.025, 0.14, brass, 0, 0.012, sz * (D / 2 - 0.45));
  for (const sx of [-1, 1]) kit.box(0.14, 0.025, D, brass, sx * (W / 2 - 0.45), 0.012, 0);

  // Parapet walls: east, north and south sides. West side connects to the tower bridge.
  const parH = 1.22;
  const parT = 0.34;
  const addParapet = (w: number, x: number, z: number, d: number): void => {
    kit.box(w, parH, d, deco, x, parH / 2, z);
    kit.box(w + (d > w ? 0.06 : 0.0), 0.1, d + (w > d ? 0.06 : 0.0), steel, x, parH + 0.05, z);
    // Art Deco vertical fluting on the outer face.
    const along = w >= d ? w : d;
    const n = Math.floor(along / 1.6);
    for (let i = 0; i < n; i++) {
      const off = -along / 2 + 0.8 + i * 1.6;
      if (w >= d) kit.box(0.32, parH - 0.25, 0.05, steel, x + off, 0.62, z + (z > 0 ? d / 2 + 0.028 : -d / 2 - 0.028));
      else kit.box(0.05, parH - 0.25, 0.32, steel, x + (x > 0 ? w / 2 + 0.028 : -w / 2 - 0.028), 0.62, z + off);
    }
  };
  addParapet(W + parT, 0, D / 2 + parT / 2, parT);
  addParapet(W + parT, 0, -D / 2 - parT / 2, parT);
  addParapet(parT, W / 2 + parT / 2, 0, D + parT * 2);
  // West side has short returns and an open bridge to the tower.
  addParapet(parT, -W / 2 - parT / 2, D / 2 - 2.2, 5.6);
  addParapet(parT, -W / 2 - parT / 2, -D / 2 + 2.2, 5.6);
  // Bridge back toward the Empire State tower.
  kit.box(20, 0.3, 4.4, steel, -W / 2 - 10.4, -0.06, 0);
  kit.box(20, 1.3, 0.2, deco, -W / 2 - 10.4, 0.65, 2.3);
  kit.box(20, 1.3, 0.2, deco, -W / 2 - 10.4, 0.65, -2.3);
  kit.box(20.2, 0.12, 4.9, steel, -W / 2 - 10.4, 1.35, 0);

  // Handrail on brass posts above the parapet.
  const railY = parH + 0.62;
  for (const z of [D / 2 - 0.1, -D / 2 + 0.1]) {
    kit.cyl(0.045, 0.045, W - 0.8, 8, brass, 0, railY, z, 0, 0, PI / 2);
    for (let x = -W / 2 + 0.7; x < W / 2; x += 2.3) kit.cyl(0.035, 0.035, 0.55, 6, brass, x, parH + 0.36, z);
  }
  kit.cyl(0.045, 0.045, D - 0.8, 8, brass, W / 2 - 0.1, railY, 0, PI / 2, 0, 0);
  for (let z = -D / 2 + 0.7; z < D / 2; z += 2.3) kit.cyl(0.035, 0.035, 0.55, 6, brass, W / 2 - 0.1, parH + 0.36, z);

  // Corner pylons with glowing lanterns.
  const lantern = kit.glowing('#ffd08c', 3.3, '#2a2117');
  for (const sx of [1, -1]) {
    for (const sz of [-1, 1]) {
      const px = sx * (W / 2 - 0.3);
      const pz = sz * (D / 2 - 0.3);
      kit.box(1.15, 2.05, 1.15, deco, px, 1.025, pz);
      kit.box(1.32, 0.14, 1.32, steel, px, 2.1, pz);
      kit.box(0.86, 0.12, 0.86, steel, px, 2.2, pz);
      kit.box(0.6, 0.42, 0.6, lantern, px, 2.48, pz);
      kit.box(0.82, 0.1, 0.82, steel, px, 2.74, pz);
      kit.box(0.12, 0.7, 0.12, brass, px, 3.1, pz);
    }
  }

  // Coin-operated tower viewers along the east parapet.
  const viewerMatrices: THREE.Matrix4[] = [];
  const viewerBaseMatrices: THREE.Matrix4[] = [];
  for (let i = 0; i < 5; i++) {
    const vz = -6 + i * 3;
    const vx = W / 2 - 1.2;
    const m1 = new THREE.Matrix4();
    kit.addMatrix(m1, vx, 0.72, vz, 0, 1, 1, 1);
    viewerBaseMatrices.push(m1);
    const m2 = new THREE.Matrix4();
    kit.addMatrix(m2, vx, 1.52, vz, 0.2 * (i - 2), 1, 1, 1);
    viewerMatrices.push(m2);
  }
  kit.instanced(new THREE.CylinderGeometry(0.1, 0.17, 1.45, 10), steel, viewerBaseMatrices);
  kit.instanced(new THREE.BoxGeometry(0.72, 0.34, 0.42), dark, viewerMatrices);

  // Benches and a small interpretive plaque.
  const benchMat = kit.pbr('obs-bench', lib.wood, 1.5, 0.5, '#6f4a2c', { roughness: 0.52 });
  for (const sz of [-1, 1]) {
    kit.box(4.2, 0.14, 0.66, benchMat, -5.5, 0.52, sz * 5.6);
    kit.box(0.66, 0.66, 0.13, benchMat, -5.5, 0.86, sz * 5.88);
    for (const dx of [-1.7, 1.7]) kit.box(0.12, 0.52, 0.58, steel, -5.5 + dx, 0.26, sz * 5.6);
  }
  kit.box(1.5, 0.9, 0.08, steel, 7.6, 1.0, -D / 2 + 0.7, 0.35);
  kit.plane(
    1.34, 0.76,
    kit.basic(signTexture('Empire State', '86th Floor Observatory · 320 m', '#ffdb9c', '#1d242c', true), 0.95),
    7.62, 1.0, -D / 2 + 0.75, 0, 0.35, 0,
  );

  // Warm accent lights.
  kit.light('point', '#ffd29a', 22, 18, 0, 3.2, 2);
  kit.light('point', '#ffc07d', 12, 14, -6, 2.6, 0);
  kit.light('point', '#ffc07d', 12, 14, 6, 2.6, 0);

  // Local coordinates, then shifted onto the east face of the real tower.
  const group = kit.group;
  const deckWorldX = 24.9 + 58;
  const deckWorldZ = 949.8;
  const deckWorldY = 320;
  group.position.set(deckWorldX, deckWorldY, deckWorldZ);
  const homeLocal = new THREE.Vector3(0.5, 1.7, 5.2);
  const homePosition = homeLocal.clone().add(group.position);
  // Look south-east toward the Chrysler crown.
  const homeYaw = -1.16;
  const homePitch = -0.02;
  const lanternMat = lantern;
  kit.mergeStatic();

  return {
    group,
    spec,
    enclosed: false,
    homePosition,
    homeYaw,
    homePitch,
    fov: 68,
    entranceX: 0,
    frontZ: 0,
    doorHalfWidth: 0,
    bounds: { minX: -W / 2 + 0.8, maxX: W / 2 - 0.8, minZ: -D / 2 + 0.8, maxZ: D / 2 - 0.8 },
    wallThickness: 0,
    colliders: [],
    floors: [
      { y: 0, ceiling: 4.2, label: spec.floorLabel, colliders: [], blockers: [], rooms: [] },
    ],
    stairs: [],
    update(elapsed: number): void {
      lanternMat.emissiveIntensity = 3.15 + 0.2 * Math.sin(elapsed * 1.3);
    },
    dispose(): void {
      kit.dispose();
    },
  };
}

/* -------------------------------------------------------------------------- */
/* Public entry                                                               */
/* -------------------------------------------------------------------------- */

export function buildInterior(spec: InteriorSpec, lib: TextureLibrary): InteriorRuntime {
  if (spec.landmark === 'grand-central') return buildGrandCentral(spec, lib);
  if (spec.landmark === 'nypl') return buildNypl(spec, lib);
  if (spec.landmark === 'observatory') return buildObservatory(spec, lib);
  return buildGeneric(spec, lib);
}
