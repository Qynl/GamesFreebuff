/** Merged-geometry builder with UV scaling, collision boxes and point-cloud sampling. */

import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mulberry32, type RNG } from './rng';
import type { TexKey, TextureLibrary } from './textures';

export type BucketKey =
  | 'concrete'
  | 'plaster'
  | 'plasterLab'
  | 'plasterHydro'
  | 'plasterDorm'
  | 'plasterChapel'
  | 'plasterUtility'
  | 'floor'
  | 'trimMetal'
  | 'darkMetal'
  | 'rust'
  | 'wood'
  | 'fabric'
  | 'plastic'
  | 'paper'
  | 'foliage'
  | 'ceramic'
  | 'hazard'
  | 'rubber'
  | 'greenMetal'
  | 'glass'
  | 'ceiling';

export interface BucketDef {
  tex: TexKey;
  color: number;
  roughness: number;
  metalness: number;
  bumpScale: number;
  pointColor: [number, number, number];
  samplePoints?: boolean;
  castShadow?: boolean;
  receiveShadow?: boolean;
}

export const BUCKET_DEFS: Record<BucketKey, BucketDef> = {
  concrete: { tex: 'concrete', color: 0x9aa3a0, roughness: 0.82, metalness: 0.02, bumpScale: 0.9, pointColor: [0.5, 0.58, 0.6], castShadow: true, receiveShadow: true },
  plaster: { tex: 'plaster', color: 0xb0ad9e, roughness: 0.9, metalness: 0.0, bumpScale: 0.75, pointColor: [0.56, 0.56, 0.5], castShadow: true, receiveShadow: true },
  // Per-theme upper wall finishes so rooms read as different places, not one repeated corridor.
  plasterLab: { tex: 'plaster', color: 0x92aaa9, roughness: 0.84, metalness: 0.0, bumpScale: 0.7, pointColor: [0.45, 0.6, 0.62], castShadow: true, receiveShadow: true },
  plasterHydro: { tex: 'plaster', color: 0x7d917a, roughness: 0.92, metalness: 0.0, bumpScale: 0.85, pointColor: [0.38, 0.52, 0.4], castShadow: true, receiveShadow: true },
  plasterDorm: { tex: 'plaster', color: 0xa08d80, roughness: 0.92, metalness: 0.0, bumpScale: 0.7, pointColor: [0.55, 0.47, 0.42], castShadow: true, receiveShadow: true },
  plasterChapel: { tex: 'plaster', color: 0x7c6352, roughness: 0.9, metalness: 0.0, bumpScale: 0.8, pointColor: [0.5, 0.38, 0.3], castShadow: true, receiveShadow: true },
  plasterUtility: { tex: 'plaster', color: 0x7e8682, roughness: 0.88, metalness: 0.02, bumpScale: 0.9, pointColor: [0.42, 0.47, 0.46], castShadow: true, receiveShadow: true },
  floor: { tex: 'floor', color: 0x8d9797, roughness: 0.62, metalness: 0.04, bumpScale: 0.7, pointColor: [0.36, 0.44, 0.47], castShadow: false, receiveShadow: true },
  ceiling: { tex: 'concrete', color: 0x66706f, roughness: 0.9, metalness: 0.02, bumpScale: 0.8, pointColor: [0.18, 0.22, 0.24], castShadow: false, receiveShadow: true },
  trimMetal: { tex: 'metal', color: 0x7e8a88, roughness: 0.44, metalness: 0.72, bumpScale: 0.45, pointColor: [0.5, 0.62, 0.64], castShadow: true, receiveShadow: true },
  darkMetal: { tex: 'metal', color: 0x2d3637, roughness: 0.48, metalness: 0.62, bumpScale: 0.5, pointColor: [0.32, 0.4, 0.42], castShadow: true, receiveShadow: true },
  rust: { tex: 'rust', color: 0xb39179, roughness: 0.88, metalness: 0.25, bumpScale: 0.9, pointColor: [0.52, 0.34, 0.24], castShadow: true, receiveShadow: true },
  wood: { tex: 'wood', color: 0xb59a7c, roughness: 0.72, metalness: 0.0, bumpScale: 0.7, pointColor: [0.5, 0.38, 0.27], castShadow: true, receiveShadow: true },
  fabric: { tex: 'fabric', color: 0xa6a38e, roughness: 0.96, metalness: 0.0, bumpScale: 0.5, pointColor: [0.45, 0.46, 0.42], castShadow: true, receiveShadow: true },
  plastic: { tex: 'plastic', color: 0x8f9b99, roughness: 0.58, metalness: 0.02, bumpScale: 0.25, pointColor: [0.42, 0.5, 0.5], castShadow: true, receiveShadow: true },
  paper: { tex: 'paper', color: 0xf0e7d0, roughness: 0.92, metalness: 0.0, bumpScale: 0.2, pointColor: [0.7, 0.68, 0.6], castShadow: false, receiveShadow: true },
  foliage: { tex: 'foliage', color: 0x8fae7d, roughness: 0.82, metalness: 0.0, bumpScale: 0.6, pointColor: [0.25, 0.42, 0.25], castShadow: true, receiveShadow: true },
  ceramic: { tex: 'plaster', color: 0xc4c2b6, roughness: 0.35, metalness: 0.0, bumpScale: 0.25, pointColor: [0.6, 0.65, 0.64], castShadow: true, receiveShadow: true },
  hazard: { tex: 'hazard', color: 0xffffff, roughness: 0.7, metalness: 0.05, bumpScale: 0.5, pointColor: [0.65, 0.52, 0.22], castShadow: false, receiveShadow: true },
  rubber: { tex: 'plastic', color: 0x202524, roughness: 0.86, metalness: 0.0, bumpScale: 0.4, pointColor: [0.16, 0.2, 0.2], castShadow: true, receiveShadow: true },
  greenMetal: { tex: 'metal', color: 0x4f6d61, roughness: 0.58, metalness: 0.45, bumpScale: 0.5, pointColor: [0.3, 0.46, 0.42], castShadow: true, receiveShadow: true },
  glass: { tex: 'plastic', color: 0x9bd1c9, roughness: 0.12, metalness: 0.12, bumpScale: 0.1, pointColor: [0.45, 0.68, 0.68], castShadow: false, receiveShadow: false },
};

export interface Collider {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  minY: number;
  maxY: number;
  tag?: string;
}

export interface BoxOpts {
  ry?: number;
  uv?: number;
  collide?: boolean;
  tag?: string;
  pointColor?: boolean;
}

export interface BuildResult {
  group: THREE.Group;
  materials: Record<BucketKey, THREE.MeshStandardMaterial>;
  geometries: Partial<Record<BucketKey, THREE.BufferGeometry>>;
}

const DEG = Math.PI / 180;

function scaleBoxUV(g: THREE.BufferGeometry, w: number, h: number, d: number, scale: number, ou: number, ov: number): void {
  const uv = g.getAttribute('uv') as THREE.BufferAttribute;
  const arr = uv.array as Float32Array;
  // BoxGeometry face order: +x, -x, +y, -y, +z, -z; four vertices per face.
  const dims: Array<[number, number]> = [
    [d, h],
    [d, h],
    [w, d],
    [w, d],
    [w, h],
    [w, h],
  ];
  for (let f = 0; f < 6; f++) {
    for (let v = 0; v < 4; v++) {
      const i = (f * 4 + v) * 2;
      arr[i] = arr[i] * dims[f][0] * scale + ou;
      arr[i + 1] = arr[i + 1] * dims[f][1] * scale + ov;
    }
  }
  uv.needsUpdate = true;
}

function scaleCylinderUV(g: THREE.BufferGeometry, r: number, h: number, scale: number): void {
  const uv = g.getAttribute('uv') as THREE.BufferAttribute;
  const arr = uv.array as Float32Array;
  for (let i = 0; i < arr.length; i += 2) {
    arr[i] = arr[i] * Math.max(1, 2 * Math.PI * r) * scale;
    arr[i + 1] = arr[i + 1] * h * scale;
  }
  uv.needsUpdate = true;
}

function cleanGeometry(g: THREE.BufferGeometry): THREE.BufferGeometry {
  const nonIndexed = g.index ? g.toNonIndexed() : g;
  // Keep only attributes that every bucket shares.
  for (const name of Object.keys(nonIndexed.attributes)) {
    if (name !== 'position' && name !== 'normal' && name !== 'uv') nonIndexed.deleteAttribute(name);
  }
  if (!nonIndexed.getAttribute('normal')) nonIndexed.computeVertexNormals();
  if (!nonIndexed.getAttribute('uv')) {
    const count = nonIndexed.getAttribute('position').count;
    nonIndexed.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
  }
  return nonIndexed;
}

export class WorldBuilder {
  private readonly lists = new Map<BucketKey, THREE.BufferGeometry[]>();
  readonly colliders: Collider[] = [];
  private readonly defs: Record<BucketKey, BucketDef>;

  constructor(extra?: Partial<Record<BucketKey, BucketDef>>) {
    this.defs = { ...BUCKET_DEFS, ...(extra ?? {}) };
  }

  addGeometry(key: BucketKey, g: THREE.BufferGeometry, x: number, y: number, z: number, ry = 0, rx = 0, rz = 0): void {
    const clean = cleanGeometry(g);
    if (rx !== 0) clean.rotateX(rx);
    if (rz !== 0) clean.rotateZ(rz);
    if (ry !== 0) clean.rotateY(ry);
    clean.translate(x, y, z);
    let list = this.lists.get(key);
    if (!list) {
      list = [];
      this.lists.set(key, list);
    }
    list.push(clean);
  }

  /** A cylinder stretched between two world points. Great for tripod legs, pipes and cables. */
  addBeam(key: BucketKey, radius: number, x1: number, y1: number, z1: number, x2: number, y2: number, z2: number, radial = 7): void {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dy, dz);
    if (len < 0.001) return;
    const g = new THREE.CylinderGeometry(radius, radius, len, radial, 1, false);
    scaleCylinderUV(g, radius, len, 0.5);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(dx / len, dy / len, dz / len));
    g.applyQuaternion(q);
    g.translate((x1 + x2) / 2, (y1 + y2) / 2, (z1 + z2) / 2);
    this.addGeometry(key, g, 0, 0, 0);
  }

  addBox(key: BucketKey, w: number, h: number, d: number, x: number, y: number, z: number, opts: BoxOpts = {}): void {
    const ry = opts.ry ?? 0;
    const scale = opts.uv ?? 0.34;
    const g = new THREE.BoxGeometry(w, h, d);
    scaleBoxUV(g, w, h, d, scale, x * scale * 0.31 + z * scale * 0.17, y * scale * 0.23 + z * scale * 0.13);
    this.addGeometry(key, g, x, y, z, ry);
    if (opts.collide) {
      const c = Math.abs(Math.cos(ry));
      const s = Math.abs(Math.sin(ry));
      const hx = (c * w + s * d) / 2;
      const hz = (s * w + c * d) / 2;
      this.colliders.push({ minX: x - hx, maxX: x + hx, minZ: z - hz, maxZ: z + hz, minY: y - h / 2, maxY: y + h / 2, tag: opts.tag });
    }
  }

  addCylinder(
    key: BucketKey,
    rTop: number,
    rBottom: number,
    h: number,
    radial: number,
    x: number,
    y: number,
    z: number,
    opts: { ry?: number; rx?: number; rz?: number; uv?: number; collide?: boolean; open?: boolean; tag?: string } = {},
  ): void {
    const g = new THREE.CylinderGeometry(rTop, rBottom, h, radial, 1, opts.open ?? false);
    const scale = opts.uv ?? 0.5;
    scaleCylinderUV(g, Math.max(rTop, rBottom), h, scale);
    this.addGeometry(key, g, x, y, z, opts.ry ?? 0, opts.rx ?? 0, opts.rz ?? 0);
    if (opts.collide) {
      const r = Math.max(rTop, rBottom);
      this.colliders.push({ minX: x - r, maxX: x + r, minZ: z - r, maxZ: z + r, minY: y - h / 2, maxY: y + h / 2, tag: opts.tag });
    }
  }

  addSphere(key: BucketKey, radius: number, x: number, y: number, z: number, opts: { ws?: number; hs?: number; collide?: boolean; scaleY?: number } = {}): void {
    const g = new THREE.SphereGeometry(radius, opts.ws ?? 12, opts.hs ?? 8);
    this.addGeometry(key, g, x, y, z);
    if (opts.collide) {
      this.colliders.push({ minX: x - radius, maxX: x + radius, minZ: z - radius, maxZ: z + radius, minY: y - radius, maxY: y + radius });
    }
  }

  /** Adds an oriented box collider (only used when caller manages custom collision). */
  addCollider(minX: number, maxX: number, minZ: number, maxZ: number, tag = ''): void {
    this.colliders.push({ minX, maxX, minZ, maxZ, minY: 0, maxY: 2, tag });
  }

  build(textures: TextureLibrary): BuildResult {
    const group = new THREE.Group();
    group.name = 'StaticWorld';
    const materials = {} as Record<BucketKey, THREE.MeshStandardMaterial>;
    const geometries: Partial<Record<BucketKey, THREE.BufferGeometry>> = {};
    for (const [key, list] of this.lists) {
      if (list.length === 0) continue;
      const def = this.defs[key];
      const tex = textures[def.tex];
      const material = new THREE.MeshStandardMaterial({
        name: `LR_${key}`,
        map: tex.map,
        bumpMap: tex.bump,
        bumpScale: def.bumpScale,
        color: def.color,
        roughness: def.roughness,
        metalness: def.metalness,
        envMapIntensity: 0.55,
      });
      if (key === 'glass') {
        material.transparent = true;
        material.opacity = 0.28;
        material.depthWrite = false;
        material.roughness = 0.08;
        material.metalness = 0.2;
      }
      materials[key] = material;
      const merged = mergeGeometries(list, false);
      if (!merged) {
        console.warn(`[geometry] merge failed for bucket ${key}`);
        continue;
      }
      merged.computeBoundingSphere();
      geometries[key] = merged;
      const mesh = new THREE.Mesh(merged, material);
      mesh.name = `bucket-${key}`;
      mesh.castShadow = def.castShadow ?? false;
      mesh.receiveShadow = def.receiveShadow ?? true;
      if (key === 'glass') mesh.renderOrder = 2;
      mesh.matrixAutoUpdate = false;
      mesh.updateMatrix();
      group.add(mesh);
      // free source chunks
      for (const g of list) g.dispose();
    }
    return { group, materials, geometries };
  }
}

export function getBucketDef(key: BucketKey): BucketDef {
  return BUCKET_DEFS[key];
}

/** Adds a wall label plane (separate mesh; kept out of merges because of its unique map). */
export function makeLabelPlane(tex: THREE.Texture, w: number, h: number, x: number, y: number, z: number, ry: number): THREE.Mesh {
  const mat = new THREE.MeshStandardMaterial({
    map: tex,
    roughness: 0.82,
    metalness: 0.02,
    emissive: new THREE.Color(0x1b231c),
    emissiveMap: tex,
    emissiveIntensity: 0.35,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  mesh.position.set(x, y, z);
  mesh.rotation.y = ry;
  mesh.receiveShadow = true;
  return mesh;
}

export interface PointSample {
  positions: Float32Array;
  normals: Float32Array;
  colors: Float32Array;
  count: number;
}

/** Axis-aligned world box that restricts sampling to one room's geometry. */
export interface SampleRegion {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  maxY: number;
}

function triangleInRegion(pos: THREE.BufferAttribute, i: number, region: SampleRegion): boolean {
  const cx = (pos.getX(i) + pos.getX(i + 1) + pos.getX(i + 2)) / 3;
  const cz = (pos.getZ(i) + pos.getZ(i + 1) + pos.getZ(i + 2)) / 3;
  const cy = (pos.getY(i) + pos.getY(i + 1) + pos.getY(i + 2)) / 3;
  return cx >= region.minX && cx <= region.maxX && cz >= region.minZ && cz <= region.maxZ && cy <= region.maxY;
}

/** Triangle area inside a region box (used to apportion the point budget between rooms). */
export function geometryAreaInRegion(geo: THREE.BufferGeometry, region: SampleRegion): number {
  const pos = geo.getAttribute('position') as THREE.BufferAttribute | undefined;
  if (!pos) return 0;
  let area = 0;
  for (let i = 0; i + 2 < pos.count; i += 3) {
    if (!triangleInRegion(pos, i, region)) continue;
    const x1 = pos.getX(i + 1) - pos.getX(i);
    const y1 = pos.getY(i + 1) - pos.getY(i);
    const z1 = pos.getZ(i + 1) - pos.getZ(i);
    const x2 = pos.getX(i + 2) - pos.getX(i);
    const y2 = pos.getY(i + 2) - pos.getY(i);
    const z2 = pos.getZ(i + 2) - pos.getZ(i);
    const cx = y1 * z2 - z1 * y2;
    const cy = z1 * x2 - x1 * z2;
    const cz = x1 * y2 - y1 * x2;
    const a = 0.5 * Math.sqrt(cx * cx + cy * cy + cz * cz);
    if (Number.isFinite(a)) area += a;
  }
  return area;
}

/**
 * Uniform area sampling of a non-indexed geometry, offset slightly along normals so the
 * additive points survive the depth test against the surface they came from.
 * When `region` is given, only triangles whose centroid lies inside it are sampled.
 */
export function sampleGeometryPoints(
  geo: THREE.BufferGeometry,
  count: number,
  tint: [number, number, number],
  seed: number,
  offset = 0.035,
  region?: SampleRegion,
): PointSample {
  const pos = geo.getAttribute('position') as THREE.BufferAttribute;
  const nor = geo.getAttribute('normal') as THREE.BufferAttribute;
  const triCount = Math.floor(pos.count / 3);
  const included: number[] = [];
  const cumulative: number[] = [];
  let total = 0;
  for (let t = 0; t < triCount; t++) {
    const i = t * 3;
    if (region && !triangleInRegion(pos, i, region)) continue;
    const x1 = pos.getX(i + 1) - pos.getX(i);
    const y1 = pos.getY(i + 1) - pos.getY(i);
    const z1 = pos.getZ(i + 1) - pos.getZ(i);
    const x2 = pos.getX(i + 2) - pos.getX(i);
    const y2 = pos.getY(i + 2) - pos.getY(i);
    const z2 = pos.getZ(i + 2) - pos.getZ(i);
    const cx = y1 * z2 - z1 * y2;
    const cy = z1 * x2 - x1 * z2;
    const cz = x1 * y2 - y1 * x2;
    const area = 0.5 * Math.sqrt(cx * cx + cy * cy + cz * cz);
    if (!Number.isFinite(area) || area <= 0) continue;
    total += area;
    included.push(t);
    cumulative.push(total);
  }
  const outCount = Math.max(1, count);
  const positions = new Float32Array(outCount * 3);
  const normals = new Float32Array(outCount * 3);
  const colors = new Float32Array(outCount * 3);
  if (total <= 0 || included.length === 0) return { positions, normals, colors, count: outCount };
  const rng: RNG = mulberry32(seed);
  let lo = 0;
  let hi = included.length - 1;
  for (let s = 0; s < outCount; s++) {
    const target = rng() * total;
    lo = 0;
    hi = included.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (cumulative[mid] < target) lo = mid + 1;
      else hi = mid;
    }
    const t = included[lo];
    const i = t * 3;
    let r1 = rng();
    let r2 = rng();
    if (r1 + r2 > 1) {
      r1 = 1 - r1;
      r2 = 1 - r2;
    }
    const r0 = 1 - r1 - r2;
    const px = pos.getX(i) * r0 + pos.getX(i + 1) * r1 + pos.getX(i + 2) * r2;
    const py = pos.getY(i) * r0 + pos.getY(i + 1) * r1 + pos.getY(i + 2) * r2;
    const pz = pos.getZ(i) * r0 + pos.getZ(i + 1) * r1 + pos.getZ(i + 2) * r2;
    let nx = nor.getX(i) * r0 + nor.getX(i + 1) * r1 + nor.getX(i + 2) * r2;
    let ny = nor.getY(i) * r0 + nor.getY(i + 1) * r1 + nor.getY(i + 2) * r2;
    let nz = nor.getZ(i) * r0 + nor.getZ(i + 1) * r1 + nor.getZ(i + 2) * r2;
    const nl = Math.hypot(nx, ny, nz) || 1;
    nx /= nl;
    ny /= nl;
    nz /= nl;
    const o = s * 3;
    positions[o] = px + nx * offset;
    positions[o + 1] = py + ny * offset;
    positions[o + 2] = pz + nz * offset;
    normals[o] = nx;
    normals[o + 1] = ny;
    normals[o + 2] = nz;
    const v = 0.86 + rng() * 0.28;
    colors[o] = tint[0] * v;
    colors[o + 1] = tint[1] * v;
    colors[o + 2] = tint[2] * v;
  }
  return { positions, normals, colors, count: outCount };
}

export function mergePointSamples(samples: PointSample[]): PointSample {
  let total = 0;
  for (const s of samples) total += s.count;
  const positions = new Float32Array(total * 3);
  const normals = new Float32Array(total * 3);
  const colors = new Float32Array(total * 3);
  let o = 0;
  for (const s of samples) {
    positions.set(s.positions, o);
    normals.set(s.normals, o);
    colors.set(s.colors, o);
    o += s.positions.length;
  }
  return { positions, normals, colors, count: total };
}

export { DEG };
