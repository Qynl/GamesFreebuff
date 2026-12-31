import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { BuildingData, StreetData } from './types';
import { classifyBuilding } from './classify';

/**
 * Real street doors for every building.
 *
 * Each door is placed on the footprint edge that faces the nearest street.
 * Doors are drawn with instanced meshes (stone portals, steps, leaves, glass,
 * handles, lanterns and enamel street numbers), so all 6,225 entrances cost
 * only a handful of draw calls. The door of the building you enter is
 * animated around its hinge.
 */

export type SignKind =
  | 'LOBBY'
  | 'RESIDENCES'
  | 'STUDIO'
  | 'GALLERY'
  | 'CAFE'
  | 'MARKET'
  | 'BOOKS'
  | 'BAR'
  | 'DELI'
  | 'FLORIST'
  | 'PIZZA'
  | 'BAKERY';

const SHOP_SIGNS: SignKind[] = ['CAFE', 'MARKET', 'BOOKS', 'BAR', 'DELI', 'FLORIST', 'PIZZA', 'BAKERY'];

export interface DoorAnchor {
  /** Building index in the dataset. */
  index: number;
  buildingId: string;
  /** Door centre on the facade plane, y = 0. */
  x: number;
  z: number;
  /** Outward facade normal. */
  nx: number;
  nz: number;
  /** Rotation around +Y so that local +Z points outward. */
  yaw: number;
  /** Leaf width after clamping to the edge length. */
  leafW: number;
  /** X scale applied to the 1.3 m door template. */
  scale: number;
  edgeLen: number;
  streetName: string;
  streetKind: StreetData['kind'];
  sign: SignKind;
}

export interface DoorPick {
  index: number;
  anchor: DoorAnchor;
}

export interface DoorSystem {
  group: THREE.Group;
  anchors: DoorAnchor[];
  pickMesh: THREE.InstancedMesh;
  pick(raycaster: THREE.Raycaster): DoorPick | null;
  getAnchor(index: number): DoorAnchor | undefined;
  /** World position at the centre of the doorway, on the ground. */
  doorPoint(index: number, out?: THREE.Vector3): THREE.Vector3 | null;
  setOpen(index: number, open: boolean, immediate?: boolean): void;
  openProgress(index: number): number;
  isOpen(index: number): boolean;
  update(dt: number, elapsed: number, nightGlow: number): void;
  setHighlight(index: number | null): void;
  dispose(): void;
}

interface StreetSeg {
  x1: number;
  z1: number;
  x2: number;
  z2: number;
  half: number;
  kind: StreetData['kind'];
  name: string;
}

interface NearStreet {
  adj: number;
  dist: number;
  seg: StreetSeg | null;
}

const CELL = 95;

function key(ix: number, iz: number): string {
  return `${ix}|${iz}`;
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

function hash01(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, v));
}

function buildStreetIndex(streets: StreetData[]): { grid: Map<string, StreetSeg[]>; all: StreetSeg[] } {
  const grid = new Map<string, StreetSeg[]>();
  const all: StreetSeg[] = [];
  for (const s of streets) {
    const pts = s.pts;
    for (let i = 0; i + 3 < pts.length; i += 2) {
      const x1 = pts[i];
      const z1 = pts[i + 1];
      const x2 = pts[i + 2];
      const z2 = pts[i + 3];
      const seg: StreetSeg = {
        x1,
        z1,
        x2,
        z2,
        half: s.width * 0.5,
        kind: s.kind,
        name: s.name,
      };
      all.push(seg);
      // Generous padding so an edge probe finds streets one or two blocks away.
      const minIx = Math.floor((Math.min(x1, x2) - 70) / CELL);
      const maxIx = Math.floor((Math.max(x1, x2) + 70) / CELL);
      const minIz = Math.floor((Math.min(z1, z2) - 70) / CELL);
      const maxIz = Math.floor((Math.max(z1, z2) + 70) / CELL);
      for (let ix = minIx; ix <= maxIx; ix++) {
        for (let iz = minIz; iz <= maxIz; iz++) {
          const k = key(ix, iz);
          let list = grid.get(k);
          if (!list) {
            list = [];
            grid.set(k, list);
          }
          list.push(seg);
        }
      }
    }
  }
  return { grid, all };
}

function segDistance(px: number, pz: number, seg: StreetSeg): number {
  const dx = seg.x2 - seg.x1;
  const dz = seg.z2 - seg.z1;
  const len2 = dx * dx + dz * dz;
  if (len2 < 1e-6) return Math.hypot(px - seg.x1, pz - seg.z1);
  const t = clamp(((px - seg.x1) * dx + (pz - seg.z1) * dz) / len2, 0, 1);
  return Math.hypot(px - (seg.x1 + dx * t), pz - (seg.z1 + dz * t));
}

function scoreStreet(dist: number, seg: StreetSeg): number {
  // Distance from wall to curb. Avenues get a small bonus so corner doors
  // prefer the avenue frontage.
  const sidewalk = dist - seg.half;
  const kindBonus = seg.kind === 'avenue' ? 2.2 : seg.kind === 'street' ? 0.4 : 0;
  return sidewalk - kindBonus;
}

function nearestStreet(
  x: number,
  z: number,
  index: { grid: Map<string, StreetSeg[]>; all: StreetSeg[] },
): NearStreet {
  const ix = Math.floor(x / CELL);
  const iz = Math.floor(z / CELL);
  const seen = new Set<StreetSeg>();
  let best: NearStreet = { adj: Number.POSITIVE_INFINITY, dist: Number.POSITIVE_INFINITY, seg: null };
  for (let dx = -1; dx <= 1; dx++) {
    for (let dz = -1; dz <= 1; dz++) {
      const list = index.grid.get(key(ix + dx, iz + dz));
      if (!list) continue;
      for (const seg of list) {
        if (seen.has(seg)) continue;
        seen.add(seg);
        const dist = segDistance(x, z, seg);
        const adj = scoreStreet(dist, seg);
        // Prefer the nearest street; break ties by score (avenue bonus).
        if (dist < best.dist - 4 || (Math.abs(dist - best.dist) <= 4 && adj < best.adj)) {
          best = { adj, dist, seg };
        }
      }
    }
  }
  if (!best.seg) {
    for (const seg of index.all) {
      const dist = segDistance(x, z, seg);
      const adj = scoreStreet(dist, seg);
      if (dist < best.dist - 4 || (Math.abs(dist - best.dist) <= 4 && adj < best.adj)) {
        best = { adj, dist, seg };
      }
    }
  }
  return best;
}

function signForBuilding(building: BuildingData, index: number): SignKind {
  const cls = classifyBuilding(building, index);
  const roll = hash01(Number(building.id) * 0.0013 + index * 0.77);
  switch (cls.archetype) {
    case 'shopfront':
      return SHOP_SIGNS[Math.floor(roll * SHOP_SIGNS.length) % SHOP_SIGNS.length];
    case 'brick-walkup':
      return 'RESIDENCES';
    case 'loft':
      return roll > 0.5 ? 'STUDIO' : 'GALLERY';
    default:
      return 'LOBBY';
  }
}

function makeAnchor(building: BuildingData, index: number, streets: ReturnType<typeof buildStreetIndex>): DoorAnchor {
  const pts = building.pts;
  const n = Math.floor(pts.length / 2);
  const ccw = signedArea(pts) > 0;
  const sign = signForBuilding(building, index);

  let bestScore = Number.POSITIVE_INFINITY;
  let best:
    | {
        x: number;
        z: number;
        nx: number;
        nz: number;
        len: number;
        near: NearStreet;
      }
    | null = null;

  if (n >= 3) {
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const x0 = pts[i * 2];
      const z0 = pts[i * 2 + 1];
      const x1 = pts[j * 2];
      const z1 = pts[j * 2 + 1];
      const dx = x1 - x0;
      const dz = z1 - z0;
      const len = Math.hypot(dx, dz);
      if (len < 0.6) continue;
      const nx = ccw ? dz / len : -dz / len;
      const nz = ccw ? -dx / len : dx / len;
      const mx = (x0 + x1) * 0.5;
      const mz = (z0 + z1) * 0.5;
      // Probe a little way out from the wall so street-side edges win.
      const probe = nearestStreet(mx + nx * 1.6, mz + nz * 1.6, streets);
      // Wide street frontages (not tiny facade facets) make the real entrance:
      // a cathedral or hotel on the avenue gets its main portal, not a side chapel.
      const fullEdge = clamp(building.w * 0.3, 4.2, 18);
      const shortEdgePenalty = len < fullEdge ? (fullEdge - len) * 0.9 : 0;
      const score = (Number.isFinite(probe.adj) ? probe.adj : 55) + shortEdgePenalty;
      if (score < bestScore) {
        bestScore = score;
        best = { x: mx, z: mz, nx, nz, len, near: probe };
      }
    }
  }

  if (!best) {
    // Extremely small or malformed footprint: use the oriented box front.
    const len = Math.max(1.4, building.d);
    best = {
      x: building.cx + building.w * 0.5,
      z: building.cz,
      nx: 1,
      nz: 0,
      len,
      near: nearestStreet(building.cx, building.cz, streets),
    };
  }

  const leafW = clamp(best.len - 0.55, 0.98, 1.34);
  return {
    index,
    buildingId: building.id,
    x: best.x,
    z: best.z,
    nx: best.nx,
    nz: best.nz,
    yaw: Math.atan2(best.nx, best.nz),
    leafW,
    scale: leafW / 1.3,
    edgeLen: best.len,
    streetName: best.near.seg?.name ?? '',
    streetKind: best.near.seg?.kind ?? 'other',
    sign,
  };
}

/* -------------------------------------------------------------------------- */
/* Geometry                                                                   */
/* -------------------------------------------------------------------------- */

function mergedBoxes(specs: Array<[number, number, number, number, number, number]>): THREE.BufferGeometry {
  const geos = specs.map(([w, h, d, x, y, z]) => new THREE.BoxGeometry(w, h, d).translate(x, y, z));
  const merged = mergeGeometries(geos, false);
  for (const g of geos) g.dispose();
  if (!merged) throw new Error('Door geometry merge failed');
  return merged;
}

function makePortalGeometry(): THREE.BufferGeometry {
  return mergedBoxes([
    // Heavy stone pilasters flanking the door, with plinth and cap.
    [0.24, 2.44, 0.40, -0.93, 1.60, 0.12],
    [0.24, 2.44, 0.40, 0.93, 1.60, 0.12],
    [0.32, 0.40, 0.46, -0.93, 0.20, 0.14],
    [0.32, 0.40, 0.46, 0.93, 0.20, 0.14],
    [0.32, 0.14, 0.46, -0.93, 2.86, 0.14],
    [0.32, 0.14, 0.46, 0.93, 2.86, 0.14],
    // Recessed jambs and architrave lining.
    [0.10, 2.60, 0.34, -0.69, 1.30, 0.09],
    [0.10, 2.60, 0.34, 0.69, 1.30, 0.09],
    [0.08, 2.52, 0.30, -0.78, 1.26, 0.07],
    [0.08, 2.52, 0.30, 0.78, 1.26, 0.07],
    // Header, frieze and projecting cornice.
    [1.60, 0.30, 0.36, 0, 2.71, 0.10],
    [2.12, 0.26, 0.44, 0, 2.99, 0.12],
    [2.42, 0.12, 0.62, 0, 3.18, 0.17],
    // Overdoor spandrel panel (the street number plaque hangs on it).
    [2.26, 0.62, 0.22, 0, 3.41, 0.09],
    // Lantern arms and caps.
    [0.06, 0.06, 0.34, -1.12, 2.24, 0.16],
    [0.06, 0.06, 0.34, 1.12, 2.24, 0.16],
    [0.04, 0.22, 0.04, -1.12, 2.34, 0.30],
    [0.04, 0.22, 0.04, 1.12, 2.34, 0.30],
    [0.26, 0.05, 0.26, -1.12, 2.17, 0.30],
    [0.26, 0.05, 0.26, 1.12, 2.17, 0.30],
    [0.05, 0.09, 0.05, -1.12, 2.235, 0.30],
    [0.05, 0.09, 0.05, 1.12, 2.235, 0.30],
  ]);
}

function makeStepGeometry(): THREE.BufferGeometry {
  return mergedBoxes([
    // Two worn stone steps with cheek blocks.
    [2.0, 0.085, 0.82, 0, 0.045, 0.48],
    [2.26, 0.05, 1.12, 0, 0.025, 0.60],
    [0.2, 0.30, 0.94, -1.06, 0.15, 0.46],
    [0.2, 0.30, 0.94, 1.06, 0.15, 0.46],
  ]);
}

/** Leaf parts are built in hinge space: hinge at x = 0, leaf extends to +1.3. */
function makeLeafFrameGeometry(): THREE.BufferGeometry {
  return mergedBoxes([
    [1.3, 2.46, 0.07, 0.65, 1.25, 0],
    // Two raised lower panels.
    [0.5, 0.8, 0.028, 0.37, 0.62, 0.048],
    [0.5, 0.8, 0.028, 0.93, 0.62, 0.048],
    // Stiles, top rail, lock rail and a brass kick plate.
    [0.075, 2.46, 0.10, 0.04, 1.25, 0.015],
    [0.075, 2.46, 0.10, 1.26, 1.25, 0.015],
    [1.3, 0.10, 0.10, 0.65, 2.41, 0.015],
    [1.3, 0.09, 0.09, 0.65, 1.0, 0.02],
    [1.16, 0.18, 0.03, 0.65, 0.13, 0.048],
  ]);
}

function makeLeafGlassGeometry(): THREE.BufferGeometry {
  // Upper glazed light with a divided 2 x 3 grid of muntins.
  return mergedBoxes([
    [1.1, 1.3, 0.025, 0.65, 1.7, 0.046],
    [1.1, 0.035, 0.045, 0.65, 1.7, 0.06],
    [0.035, 1.3, 0.045, 0.65, 1.7, 0.06],
    [1.1, 0.03, 0.04, 0.65, 1.37, 0.058],
    [1.1, 0.03, 0.04, 0.65, 2.03, 0.058],
  ]);
}

function makeLeafHandleGeometry(): THREE.BufferGeometry {
  return mergedBoxes([
    [0.12, 0.46, 0.025, 1.14, 1.18, 0.052],
    [0.035, 0.40, 0.055, 1.14, 1.18, 0.088],
    [0.18, 0.035, 0.05, 1.08, 1.34, 0.078],
    [0.18, 0.035, 0.05, 1.08, 1.02, 0.078],
  ]);
}

function makeLanternGeometry(): THREE.BufferGeometry {
  // Square caged-glass wall lanterns; one tapered body per side.
  const bodies: THREE.BufferGeometry[] = [];
  for (const sx of [-1.12, 1.12]) {
    const body = new THREE.CylinderGeometry(0.1, 0.14, 0.3, 4, 1);
    body.rotateY(Math.PI / 4);
    body.translate(sx, 1.98, 0.30);
    bodies.push(body);
  }
  const merged = mergeGeometries(bodies, false);
  for (const g of bodies) g.dispose();
  if (!merged) throw new Error('Lantern merge failed');
  return merged;
}

/* -------------------------------------------------------------------------- */
/* Street number plaques                                                      */
/* -------------------------------------------------------------------------- */

const PLAQUE_NUMBERS = ['114', '128', '142', '156', '204', '218', '232', '246', '308', '322', '336', '410', '424', '512', '638', '742'];

function makePlaqueAtlas(): THREE.CanvasTexture {
  const cw = 128;
  const ch = 64;
  const canvas = document.createElement('canvas');
  canvas.width = cw * 4;
  canvas.height = ch * 4;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const bgs = ['#14261c', '#1d1a15', '#161d26', '#2a1a16', '#1f2a22', '#22201c'];
    for (let i = 0; i < PLAQUE_NUMBERS.length; i++) {
      const col = i % 4;
      const row = Math.floor(i / 4);
      ctx.save();
      ctx.translate(col * cw, row * ch);
      ctx.fillStyle = bgs[i % bgs.length];
      ctx.fillRect(0, 0, cw, ch);
      ctx.strokeStyle = '#c9a25a';
      ctx.lineWidth = 4;
      ctx.strokeRect(4, 4, cw - 8, ch - 8);
      ctx.strokeStyle = 'rgba(255,235,190,0.35)';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(9, 9, cw - 18, ch - 18);
      ctx.fillStyle = '#f0d79c';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = "700 34px Georgia, 'Times New Roman', serif";
      ctx.fillText(PLAQUE_NUMBERS[i], cw / 2, ch / 2 + 2);
      ctx.restore();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.name = 'NYC_StreetNumbers';
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

function makePlaqueGeometry(anchors: DoorAnchor[]): THREE.BufferGeometry {
  const pos: number[] = [];
  const nor: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  const hw = 0.27;
  const hh = 0.13;
  const y0 = 3.3;
  const y1 = y0 + hh * 2;
  const z = 0.215;
  let v = 0;
  for (let i = 0; i < anchors.length; i++) {
    const a = anchors[i];
    const c = Math.cos(a.yaw);
    const s = Math.sin(a.yaw);
    const cell = Math.abs(Math.floor(hash01(Number(a.buildingId) * 0.00037 + i * 0.711) * PLAQUE_NUMBERS.length)) % PLAQUE_NUMBERS.length;
    const col = cell % 4;
    const row = Math.floor(cell / 4);
    const u0 = col / 4;
    const u1 = u0 + 1 / 4;
    const vTop = 1 - row / 4;
    const vBot = vTop - 1 / 4;
    const wx = (lx: number) => a.x + lx * c + z * s;
    const wz = (lx: number) => a.z - lx * s + z * c;
    pos.push(wx(-hw), y0, wz(-hw), wx(hw), y0, wz(hw), wx(hw), y1, wz(hw), wx(-hw), y1, wz(-hw));
    for (let k = 0; k < 4; k++) nor.push(s, 0, c);
    uv.push(u0, vBot, u1, vBot, u1, vTop, u0, vTop);
    idx.push(v, v + 1, v + 2, v, v + 2, v + 3);
    v += 4;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(nor), 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(uv), 2));
  geo.setIndex(idx);
  geo.computeBoundingSphere();
  return geo;
}

function makeHighlightTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 352;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 256, 352);
    ctx.strokeStyle = 'rgba(255, 214, 150, 0.72)';
    ctx.lineWidth = 5;
    ctx.shadowColor = 'rgba(255, 190, 110, 0.6)';
    ctx.shadowBlur = 9;
    const r = 22;
    ctx.beginPath();
    ctx.roundRect(20, 16, 216, 320, r);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 240, 210, 0.32)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(32, 28, 192, 296, r - 4);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/* -------------------------------------------------------------------------- */
/* Factory                                                                    */
/* -------------------------------------------------------------------------- */

/** Door anchor of every footprint; pure data, also used by the interior fit tests. */
export function computeDoorAnchors(buildings: BuildingData[], streets: StreetData[], fallbackStreets: StreetData[] = []): DoorAnchor[] {
  const streetIndex = buildStreetIndex(streets.length > 0 ? streets : fallbackStreets);
  return buildings.map((b, i) => makeAnchor(b, i, streetIndex));
}

export function createDoors(buildings: BuildingData[], streets: StreetData[], fallbackStreets: StreetData[]): DoorSystem {
  const anchors = computeDoorAnchors(buildings, streets, fallbackStreets);
  const count = anchors.length;

  const group = new THREE.Group();
  group.name = 'NYC_Doors';

  const yAxis = new THREE.Vector3(0, 1, 0);
  const tmpQ = new THREE.Quaternion();
  const tmpS = new THREE.Vector3();
  const tmpP = new THREE.Vector3();
  const tmpM = new THREE.Matrix4();
  const placeMatrices: THREE.Matrix4[] = new Array(count);

  for (let i = 0; i < count; i++) {
    const a = anchors[i];
    tmpP.set(a.x + a.nx * 0.02, 0, a.z + a.nz * 0.02);
    tmpQ.setFromAxisAngle(yAxis, a.yaw);
    tmpS.set(a.scale, 1, 1);
    placeMatrices[i] = new THREE.Matrix4().compose(tmpP, tmpQ, tmpS);
  }

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];
  const own = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const ownMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  // 1. Portal surrounds: stone / bronze / painted cast iron per building.
  const portalGeo = own(makePortalGeometry());
  const portalMat = ownMat(
    new THREE.MeshStandardMaterial({
      name: 'NYCDoorPortal',
      color: '#ffffff',
      roughness: 0.56,
      metalness: 0.3,
      envMapIntensity: 0.75,
    }),
  );
  const portalMesh = new THREE.InstancedMesh(portalGeo, portalMat, count);
  portalMesh.name = 'NYC_DoorPortals';
  const portalPalette = ['#8a8378', '#7c756a', '#5f5a52', '#3a3f3d', '#2f3438', '#4a3b2f', '#b0a898', '#6d6558'];
  const stepPalette = ['#8a8478', '#7d766c', '#9a958a', '#6e6a62', '#8f8676'];
  const instColor = new THREE.Color();
  for (let i = 0; i < count; i++) {
    portalMesh.setMatrixAt(i, placeMatrices[i]);
    const rollP = hash01(Number(anchors[i].buildingId) * 0.0023 + i * 0.91);
    instColor.set(portalPalette[Math.floor(rollP * portalPalette.length) % portalPalette.length]);
    portalMesh.setColorAt(i, instColor);
  }
  portalMesh.instanceMatrix.needsUpdate = true;
  if (portalMesh.instanceColor) portalMesh.instanceColor.needsUpdate = true;
  portalMesh.frustumCulled = false;
  group.add(portalMesh);

  // 2. Stone steps with cheek blocks.
  const stepGeo = own(makeStepGeometry());
  const stepMat = ownMat(
    new THREE.MeshStandardMaterial({ name: 'NYCDoorSteps', color: '#ffffff', roughness: 0.86, metalness: 0.03 }),
  );
  const stepMesh = new THREE.InstancedMesh(stepGeo, stepMat, count);
  stepMesh.name = 'NYC_DoorSteps';
  for (let i = 0; i < count; i++) {
    stepMesh.setMatrixAt(i, placeMatrices[i]);
    const rollS = hash01(Number(anchors[i].buildingId) * 0.0041 + i * 1.73);
    instColor.set(stepPalette[Math.floor(rollS * stepPalette.length) % stepPalette.length]);
    stepMesh.setColorAt(i, instColor);
  }
  stepMesh.instanceMatrix.needsUpdate = true;
  if (stepMesh.instanceColor) stepMesh.instanceColor.needsUpdate = true;
  stepMesh.frustumCulled = false;
  group.add(stepMesh);

  // 3. Door leaves. Geometry lives in hinge space; the instance matrix puts the
  // hinge on the left jamb (x = -0.65) so rotation swings the leaf inward.
  const leafFrameGeo = own(makeLeafFrameGeometry());
  const leafGlassGeo = own(makeLeafGlassGeometry());
  const leafHandleGeo = own(makeLeafHandleGeometry());

  const leafFrameMat = ownMat(
    new THREE.MeshStandardMaterial({
      name: 'NYCDoorLeaf',
      color: '#ffffff',
      roughness: 0.4,
      metalness: 0.34,
      envMapIntensity: 0.95,
    }),
  );
  const leafGlassMat = ownMat(
    new THREE.MeshStandardMaterial({
      name: 'NYCDoorGlass',
      color: '#33434d',
      roughness: 0.12,
      metalness: 0.55,
      emissive: new THREE.Color('#ffd08a'),
      emissiveIntensity: 0.22,
      envMapIntensity: 1.1,
    }),
  );
  const leafHandleMat = ownMat(
    new THREE.MeshStandardMaterial({
      name: 'NYCDoorBrass',
      color: '#c9a35a',
      roughness: 0.22,
      metalness: 0.9,
      emissive: new THREE.Color('#3a2a12'),
      emissiveIntensity: 0.3,
    }),
  );

  const leafFrame = new THREE.InstancedMesh(leafFrameGeo, leafFrameMat, count);
  leafFrame.name = 'NYC_DoorLeaves';
  const leafGlass = new THREE.InstancedMesh(leafGlassGeo, leafGlassMat, count);
  leafGlass.name = 'NYC_DoorGlass';
  const leafHandle = new THREE.InstancedMesh(leafHandleGeo, leafHandleMat, count);
  leafHandle.name = 'NYC_DoorHandles';
  leafFrame.frustumCulled = false;
  leafGlass.frustumCulled = false;
  leafHandle.frustumCulled = false;
  group.add(leafFrame, leafGlass, leafHandle);

  // Per-leaf paint colours: oxblood, forest, navy, walnut, charcoal, bronze.
  const leafPalette = ['#5b3926', '#3b2417', '#24352d', '#1f2b3a', '#4a2a2c', '#2c2c30', '#6a4b2c'];
  const leafColor = new THREE.Color();
  for (let i = 0; i < count; i++) {
    const roll = hash01(Number(anchors[i].buildingId) * 0.0031 + i * 1.37);
    leafColor.set(leafPalette[Math.floor(roll * leafPalette.length) % leafPalette.length]);
    leafFrame.setColorAt(i, leafColor);
  }
  if (leafFrame.instanceColor) leafFrame.instanceColor.needsUpdate = true;

  // 4. Caged-glass wall lanterns (soft HDR so bloom kisses them without blowout).
  const lanternGeo = own(makeLanternGeometry());
  const lanternMat = ownMat(
    new THREE.MeshBasicMaterial({ name: 'NYCDoorLanterns', color: new THREE.Color(1.9, 1.24, 0.62), toneMapped: false }),
  );
  const lanternMesh = new THREE.InstancedMesh(lanternGeo, lanternMat, count);
  lanternMesh.name = 'NYC_DoorLanterns';
  for (let i = 0; i < count; i++) lanternMesh.setMatrixAt(i, placeMatrices[i]);
  lanternMesh.instanceMatrix.needsUpdate = true;
  lanternMesh.frustumCulled = false;
  group.add(lanternMesh);

  // 5. Enamel street-number plaques on the overdoor panel, one merged mesh.
  const plaqueTex = makePlaqueAtlas();
  textures.push(plaqueTex);
  const plaqueGeo = own(makePlaqueGeometry(anchors));
  const plaqueMat = ownMat(
    new THREE.MeshStandardMaterial({
      name: 'NYCStreetNumbers',
      map: plaqueTex,
      roughness: 0.45,
      metalness: 0.25,
      envMapIntensity: 0.6,
    }),
  );
  const plaqueMesh = new THREE.Mesh(plaqueGeo, plaqueMat);
  plaqueMesh.name = 'NYC_StreetNumbers';
  plaqueMesh.frustumCulled = false;
  group.add(plaqueMesh);

  // 6. Invisible pick boxes: cheap, generous ray targets for every doorway.
  const pickGeo = own(new THREE.BoxGeometry(2.0, 3.1, 1.05).translate(0, 1.55, 0.24));
  const pickMat = ownMat(new THREE.MeshBasicMaterial({ visible: false }));
  const pickMesh = new THREE.InstancedMesh(pickGeo, pickMat, count);
  pickMesh.name = 'NYC_DoorPicks';
  for (let i = 0; i < count; i++) pickMesh.setMatrixAt(i, placeMatrices[i]);
  pickMesh.instanceMatrix.needsUpdate = true;
  pickMesh.frustumCulled = false;
  pickMesh.updateMatrixWorld(true);
  group.add(pickMesh);

  // 7. Hover highlight frame.
  const highlightTex = makeHighlightTexture();
  textures.push(highlightTex);
  const highlightMat = ownMat(
    new THREE.MeshBasicMaterial({
      name: 'NYCDoorHighlight',
      map: highlightTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: false,
      opacity: 0.6,
    }),
  );
  const highlight = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 3.5), highlightMat);
  geometries.push(highlight.geometry);
  highlight.name = 'NYC_DoorHighlight';
  highlight.position.set(0, 1.75, 0);
  highlight.visible = false;
  highlight.renderOrder = 8;
  group.add(highlight);

  // Leaf transform helpers.
  const hingeOffset = new THREE.Matrix4();
  const hingeRot = new THREE.Matrix4();
  const hingeMat = new THREE.Matrix4();
  const leafBase: THREE.Matrix4[] = new Array(count);
  for (let i = 0; i < count; i++) {
    const a = anchors[i];
    tmpP.set(a.x + a.nx * 0.02, 0, a.z + a.nz * 0.02);
    tmpQ.setFromAxisAngle(yAxis, a.yaw);
    tmpS.set(a.scale, 1, 1);
    leafBase[i] = new THREE.Matrix4().compose(tmpP, tmpQ, tmpS);
  }

  function applyLeaf(i: number, angle: number): void {
    hingeOffset.makeTranslation(-0.65, 0.06, 0.05);
    hingeRot.makeRotationY(angle);
    hingeMat.copy(leafBase[i]).multiply(hingeOffset).multiply(hingeRot);
    leafFrame.setMatrixAt(i, hingeMat);
    leafGlass.setMatrixAt(i, hingeMat);
    leafHandle.setMatrixAt(i, hingeMat);
    leafFrame.instanceMatrix.needsUpdate = true;
    leafGlass.instanceMatrix.needsUpdate = true;
    leafHandle.instanceMatrix.needsUpdate = true;
  }
  for (let i = 0; i < count; i++) applyLeaf(i, 0);

  const openValue = new Map<number, number>();
  const openTarget = new Map<number, number>();
  let highlighted: number | null = null;

  function setHighlight(index: number | null): void {
    if (highlighted === index) return;
    highlighted = index;
    if (index === null) {
      highlight.visible = false;
      return;
    }
    const a = anchors[index];
    if (!a) {
      highlight.visible = false;
      return;
    }
    highlight.position.set(a.x + a.nx * 0.4, 1.78, a.z + a.nz * 0.4);
    highlight.rotation.set(0, a.yaw, 0);
    highlight.scale.set(a.scale, 1, 1);
    highlight.visible = true;
  }

  return {
    group,
    anchors,
    pickMesh,
    pick(raycaster: THREE.Raycaster): DoorPick | null {
      const hits = raycaster.intersectObject(pickMesh, false);
      if (hits.length === 0) return null;
      const id = hits[0].instanceId;
      if (id === undefined || id < 0 || id >= anchors.length) return null;
      return { index: id, anchor: anchors[id] };
    },
    getAnchor(index: number): DoorAnchor | undefined {
      return anchors[index];
    },
    doorPoint(index: number, out = new THREE.Vector3()): THREE.Vector3 | null {
      const a = anchors[index];
      if (!a) return null;
      return out.set(a.x, 0, a.z);
    },
    setOpen(index: number, open: boolean, immediate = false): void {
      if (index < 0 || index >= anchors.length) return;
      openTarget.set(index, open ? 1 : 0);
      if (immediate) {
        openValue.set(index, open ? 1 : 0);
        applyLeaf(index, Math.sin((open ? 1 : 0) * Math.PI * 0.5) * 1.64);
      } else if (!openValue.has(index)) {
        openValue.set(index, 0);
      }
    },
    openProgress(index: number): number {
      return openValue.get(index) ?? 0;
    },
    isOpen(index: number): boolean {
      return (openTarget.get(index) ?? 0) >= 0.99;
    },
    update(dt: number, elapsed: number, nightGlow: number): void {
      const step = Math.min(1, Math.max(0, dt) * 3.8);
      for (const [index, target] of openTarget) {
        const current = openValue.get(index) ?? 0;
        if (Math.abs(target - current) < 0.0005) {
          if (current !== target) {
            openValue.set(index, target);
            applyLeaf(index, Math.sin(target * Math.PI * 0.5) * 1.64);
          }
          continue;
        }
        const next = current + clamp(target - current, -step, step);
        openValue.set(index, next);
        const eased = Math.sin(clamp(next, 0, 1) * Math.PI * 0.5);
        applyLeaf(index, eased * 1.64);
      }
      if (highlighted !== null) {
        const s = 1 + Math.sin(elapsed * 4.2) * 0.018;
        const a = anchors[highlighted];
        highlight.scale.set(a.scale * s, s, 1);
        highlightMat.opacity = 0.5 + 0.16 * Math.sin(elapsed * 5.0);
      }
      const glow = clamp(nightGlow, 0, 1);
      const lamp = 0.36 + 0.64 * glow;
      lanternMat.color.setRGB(2.05 * lamp, 1.32 * lamp, 0.66 * lamp);
      leafGlassMat.emissiveIntensity = 0.08 + 0.5 * glow;
    },
    setHighlight,
    dispose(): void {
      for (const g of geometries) g.dispose();
      for (const m of materials) m.dispose();
      for (const t of textures) t.dispose();
      for (const mesh of [portalMesh, stepMesh, leafFrame, leafGlass, leafHandle, lanternMesh, pickMesh]) {
        mesh.dispose();
      }
      plaqueMesh.geometry.dispose();
      group.clear();
    },
  };
}
