/** Merged-geometry builder with UV scaling, PBR materials and collision boxes. */

import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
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
  normalScale: number;
  envIntensity: number;
  castShadow?: boolean;
  receiveShadow?: boolean;
}

export const BUCKET_DEFS: Record<BucketKey, BucketDef> = {
  concrete: { tex: 'concrete', color: 0xc9c6ba, roughness: 1.0, metalness: 0.02, normalScale: 1.0, envIntensity: 0.8, castShadow: true, receiveShadow: true },
  plaster: { tex: 'plaster', color: 0xe6dfcf, roughness: 1.0, metalness: 0.0, normalScale: 0.9, envIntensity: 0.7, castShadow: true, receiveShadow: true },
  // Per-theme upper wall finishes so rooms read as different places, not one repeated corridor.
  plasterLab: { tex: 'plaster', color: 0xc2dad6, roughness: 1.0, metalness: 0.0, normalScale: 0.9, envIntensity: 0.75, castShadow: true, receiveShadow: true },
  plasterHydro: { tex: 'plaster', color: 0xa9c4a4, roughness: 1.0, metalness: 0.0, normalScale: 1.0, envIntensity: 0.75, castShadow: true, receiveShadow: true },
  plasterDorm: { tex: 'plaster', color: 0xd7b7a2, roughness: 1.0, metalness: 0.0, normalScale: 0.9, envIntensity: 0.7, castShadow: true, receiveShadow: true },
  plasterChapel: { tex: 'plaster', color: 0xc9a384, roughness: 1.0, metalness: 0.0, normalScale: 1.0, envIntensity: 0.7, castShadow: true, receiveShadow: true },
  plasterUtility: { tex: 'plaster', color: 0xbcc4bd, roughness: 1.0, metalness: 0.02, normalScale: 1.0, envIntensity: 0.75, castShadow: true, receiveShadow: true },
  floor: { tex: 'floor', color: 0xaab5b4, roughness: 1.0, metalness: 0.03, normalScale: 0.9, envIntensity: 1.0, castShadow: false, receiveShadow: true },
  ceiling: { tex: 'concrete', color: 0xa9b0aa, roughness: 1.0, metalness: 0.02, normalScale: 0.9, envIntensity: 0.65, castShadow: false, receiveShadow: true },
  trimMetal: { tex: 'metal', color: 0xb4c2c0, roughness: 1.0, metalness: 0.78, normalScale: 0.8, envIntensity: 1.15, castShadow: true, receiveShadow: true },
  darkMetal: { tex: 'metal', color: 0x5c6a6c, roughness: 1.0, metalness: 0.72, normalScale: 0.9, envIntensity: 1.05, castShadow: true, receiveShadow: true },
  rust: { tex: 'rust', color: 0xd2a488, roughness: 1.0, metalness: 0.22, normalScale: 1.05, envIntensity: 0.8, castShadow: true, receiveShadow: true },
  wood: { tex: 'wood', color: 0xd9b58a, roughness: 1.0, metalness: 0.0, normalScale: 0.95, envIntensity: 0.7, castShadow: true, receiveShadow: true },
  fabric: { tex: 'fabric', color: 0xcfc9b4, roughness: 1.0, metalness: 0.0, normalScale: 0.8, envIntensity: 0.55, castShadow: true, receiveShadow: true },
  plastic: { tex: 'plastic', color: 0xc2cac6, roughness: 1.0, metalness: 0.02, normalScale: 0.55, envIntensity: 0.9, castShadow: true, receiveShadow: true },
  paper: { tex: 'paper', color: 0xfff3dd, roughness: 1.0, metalness: 0.0, normalScale: 0.4, envIntensity: 0.5, castShadow: false, receiveShadow: true },
  foliage: { tex: 'foliage', color: 0x9fc38a, roughness: 1.0, metalness: 0.0, normalScale: 0.9, envIntensity: 0.5, castShadow: true, receiveShadow: true },
  ceramic: { tex: 'plaster', color: 0xf0ede4, roughness: 0.8, metalness: 0.0, normalScale: 0.35, envIntensity: 1.0, castShadow: true, receiveShadow: true },
  hazard: { tex: 'hazard', color: 0xffffff, roughness: 1.0, metalness: 0.04, normalScale: 0.65, envIntensity: 0.8, castShadow: false, receiveShadow: true },
  rubber: { tex: 'plastic', color: 0x414948, roughness: 1.0, metalness: 0.0, normalScale: 0.7, envIntensity: 0.55, castShadow: true, receiveShadow: true },
  greenMetal: { tex: 'metal', color: 0x7a9b89, roughness: 1.0, metalness: 0.48, normalScale: 0.8, envIntensity: 0.95, castShadow: true, receiveShadow: true },
  glass: { tex: 'plastic', color: 0xc3ece8, roughness: 0.32, metalness: 0.12, normalScale: 0.25, envIntensity: 1.3, castShadow: false, receiveShadow: false },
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
}

export interface BuildResult {
  group: THREE.Group;
  materials: Record<BucketKey, THREE.MeshStandardMaterial>;
  geometries: Partial<Record<BucketKey, THREE.BufferGeometry>>;
  triangles: number;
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
    let triangles = 0;
    for (const [key, list] of this.lists) {
      if (list.length === 0) continue;
      const def = this.defs[key];
      const tex = textures[def.tex];
      const material = new THREE.MeshStandardMaterial({
        name: `LR_${key}`,
        map: tex.map,
        normalMap: tex.normal,
        normalScale: new THREE.Vector2(def.normalScale, def.normalScale),
        roughnessMap: tex.roughness,
        roughness: def.roughness,
        color: def.color,
        metalness: def.metalness,
        envMapIntensity: def.envIntensity,
      });
      if (key === 'glass') {
        material.transparent = true;
        material.opacity = 0.3;
        material.depthWrite = false;
        material.roughness = 0.1;
        material.metalness = 0.25;
      }
      materials[key] = material;
      const merged = mergeGeometries(list, false);
      if (!merged) {
        console.warn(`[geometry] merge failed for bucket ${key}`);
        continue;
      }
      merged.computeBoundingSphere();
      geometries[key] = merged;
      triangles += merged.getAttribute('position').count / 3;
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
    return { group, materials, geometries, triangles };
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
    envMapIntensity: 0.6,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  mesh.position.set(x, y, z);
  mesh.rotation.y = ry;
  mesh.receiveShadow = true;
  return mesh;
}

export { DEG };
