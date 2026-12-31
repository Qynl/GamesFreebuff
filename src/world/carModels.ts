import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/**
 * carModels.ts
 * ------------
 * High-poly vehicle geometry for Midtown traffic. Every kit is authored in
 * vehicle-local metres: +Z is the front of the vehicle, +X is its left side
 * when seen from behind, Y = 0 is the road surface. Parts are grouped by the
 * material that draws them so the traffic system can instance each group in a
 * single draw call.
 *
 * The bodies are smooth-shaded superellipse lofts (sections along the length)
 * with separate glazing panels, wheel arches, grille, lamps, mirrors, trim and
 * lathe-turned tyres and multi-spoke rims. Nearby vehicles use this kit; far
 * vehicles keep the cheap box kit so the city-wide triangle budget stays low.
 */

export type WheelOffset = readonly [number, number, number];

export interface WheelSet {
  tire: THREE.BufferGeometry;
  rim: THREE.BufferGeometry;
}

export interface HighCarKit extends WheelSet {
  paint: THREE.BufferGeometry;
  glass: THREE.BufferGeometry;
  trim: THREE.BufferGeometry;
  chrome: THREE.BufferGeometry;
  head: THREE.BufferGeometry;
  tail: THREE.BufferGeometry;
  plate: THREE.BufferGeometry;
  taxiSign: THREE.BufferGeometry;
  wheels: readonly WheelOffset[];
}

export interface BusKit extends WheelSet {
  paint: THREE.BufferGeometry;
  band: THREE.BufferGeometry;
  glass: THREE.BufferGeometry;
  sign: THREE.BufferGeometry;
  trim: THREE.BufferGeometry;
  chrome: THREE.BufferGeometry;
  head: THREE.BufferGeometry;
  tail: THREE.BufferGeometry;
  wheels: readonly WheelOffset[];
}

export interface TruckKit extends WheelSet {
  cargo: THREE.BufferGeometry;
  cab: THREE.BufferGeometry;
  trim: THREE.BufferGeometry;
  glass: THREE.BufferGeometry;
  chrome: THREE.BufferGeometry;
  head: THREE.BufferGeometry;
  tail: THREE.BufferGeometry;
  wheels: readonly WheelOffset[];
}

/* -------------------------------------------------------------------------- */
/* Small geometry helpers                                                     */
/* -------------------------------------------------------------------------- */

function flat(g: THREE.BufferGeometry): THREE.BufferGeometry {
  const out = g.index ? g.toNonIndexed() : g;
  if (out !== g) g.dispose();
  if (!out.attributes.normal) out.computeVertexNormals();
  if (!out.attributes.uv) {
    out.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(out.attributes.position.count * 2), 2));
  }
  return out;
}

function merge(parts: THREE.BufferGeometry[], label: string): THREE.BufferGeometry {
  const list = parts.map(flat);
  const merged = mergeGeometries(list, false);
  if (!merged) {
    for (const g of list) g.dispose();
    throw new Error(`carModels: failed to merge geometry for ${label}`);
  }
  for (const g of list) g.dispose();
  merged.computeBoundingSphere();
  return merged;
}

interface Xf {
  x?: number;
  y?: number;
  z?: number;
  rx?: number;
  ry?: number;
  rz?: number;
  sx?: number;
  sy?: number;
  sz?: number;
}

/** Scale, then rotate X, Y, Z, then translate — a terse authoring transform. */
function xf<T extends THREE.BufferGeometry>(g: T, o: Xf): T {
  if (o.sx !== undefined || o.sy !== undefined || o.sz !== undefined) g.scale(o.sx ?? 1, o.sy ?? 1, o.sz ?? 1);
  if (o.rx) g.rotateX(o.rx);
  if (o.ry) g.rotateY(o.ry);
  if (o.rz) g.rotateZ(o.rz);
  if (o.x !== undefined || o.y !== undefined || o.z !== undefined) g.translate(o.x ?? 0, o.y ?? 0, o.z ?? 0);
  return g;
}

function box(w: number, h: number, d: number, o: Xf = {}): THREE.BufferGeometry {
  return xf(new THREE.BoxGeometry(w, h, d), o);
}

function cyl(rTop: number, rBottom: number, h: number, seg: number, o: Xf = {}, open = false): THREE.BufferGeometry {
  return xf(new THREE.CylinderGeometry(rTop, rBottom, h, seg, 1, open), o);
}

function pod(r: number, sx: number, sy: number, sz: number, o: Xf = {}): THREE.BufferGeometry {
  return xf(new THREE.SphereGeometry(r, 12, 8), { sx, sy, sz, ...o });
}

/** Flat glazing panel. `out` is the direction the glass faces; winding is fixed automatically. */
function panel(
  pts: ReadonlyArray<readonly [number, number, number]>,
  out: readonly [number, number, number],
  push = 0,
): THREE.BufferGeometry {
  const a = pts[0];
  const b = pts[1];
  const c = pts[2];
  const ux = b[0] - a[0];
  const uy = b[1] - a[1];
  const uz = b[2] - a[2];
  const vx = c[0] - a[0];
  const vy = c[1] - a[1];
  const vz = c[2] - a[2];
  let nx = uy * vz - uz * vy;
  let ny = uz * vx - ux * vz;
  let nz = ux * vy - uy * vx;
  const nl = Math.hypot(nx, ny, nz) || 1;
  nx /= nl;
  ny /= nl;
  nz /= nl;
  const ol = Math.hypot(out[0], out[1], out[2]) || 1;
  const ox = out[0] / ol;
  const oy = out[1] / ol;
  const oz = out[2] / ol;
  const order = nx * ox + ny * oy + nz * oz >= 0 ? [0, 1, 2, 3] : [3, 2, 1, 0];
  const v: number[] = [];
  for (const k of order) {
    const p = pts[k];
    v.push(p[0] + ox * push, p[1] + oy * push, p[2] + oz * push);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(
      [v[0], v[1], v[2], v[3], v[4], v[5], v[6], v[7], v[8], v[0], v[1], v[2], v[6], v[7], v[8], v[9], v[10], v[11]],
      3,
    ),
  );
  g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(12), 2));
  g.computeVertexNormals();
  return g;
}

interface Station {
  z: number;
  /** Half width. */
  hw: number;
  /** Bottom and top of the section at this station. */
  yb: number;
  yt: number;
  /** Superellipse exponent: 3-4 is round, 5-8 is a rounded box. */
  n?: number;
}

/** One superellipse ring in the XY plane (CCW seen from +Z). */
function sectionRing(st: Station, segs: number): Array<[number, number]> {
  const yc = (st.yb + st.yt) / 2;
  const hh = (st.yt - st.yb) / 2;
  const e = 2 / (st.n ?? 4.5);
  const out: Array<[number, number]> = [];
  for (let i = 0; i < segs; i += 1) {
    const t = (i / segs) * Math.PI * 2;
    const c = Math.cos(t);
    const s = Math.sin(t);
    out.push([st.hw * Math.sign(c) * Math.pow(Math.abs(c), e), yc + hh * Math.sign(s) * Math.pow(Math.abs(s), e)]);
  }
  return out;
}

/**
 * Loft smooth sections along +Z. Stations must be ordered by increasing z.
 * The result is an indexed, smooth-normal geometry with optional flat caps.
 */
function loft(stations: Station[], segs: number, caps: 'both' | 'none' = 'both'): THREE.BufferGeometry {
  const pos: number[] = [];
  const idx: number[] = [];
  for (const st of stations) {
    for (const [x, y] of sectionRing(st, segs)) pos.push(x, y, st.z);
  }
  for (let s = 0; s < stations.length - 1; s += 1) {
    const a = s * segs;
    const b = (s + 1) * segs;
    for (let i = 0; i < segs; i += 1) {
      const j = (i + 1) % segs;
      idx.push(a + i, a + j, b + j, a + i, b + j, b + i);
    }
  }
  if (caps === 'both') {
    const first = stations[0];
    const bc = pos.length / 3;
    pos.push(0, (first.yb + first.yt) / 2, first.z);
    for (let i = 0; i < segs; i += 1) idx.push(bc, (i + 1) % segs, i);
    const last = stations[stations.length - 1];
    const off = (stations.length - 1) * segs;
    const fc = pos.length / 3;
    pos.push(0, (last.yb + last.yt) / 2, last.z);
    for (let i = 0; i < segs; i += 1) idx.push(fc, off + i, off + ((i + 1) % segs));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/* -------------------------------------------------------------------------- */
/* Wheels                                                                     */
/* -------------------------------------------------------------------------- */

/**
 * Lathe-turned tyre with rounded shoulders and open bead, plus an alloy rim
 * with dished lip, hub, centre cap and five twin spokes visible on both faces.
 * Axis of rotation is local X. Centre at the origin.
 */
export function makeWheelGeometries(radius: number, width: number, rimRadius: number, segments: number): WheelSet {
  const halfW = width / 2;
  const midR = rimRadius + (radius - rimRadius) * 0.56;
  const profile: Array<[number, number]> = [
    [rimRadius * 0.99, -halfW * 0.82],
    [midR, -halfW],
    [radius * 0.955, -halfW * 0.86],
    [radius, -halfW * 0.48],
    [radius, halfW * 0.48],
    [radius * 0.955, halfW * 0.86],
    [midR, halfW],
    [rimRadius * 0.99, halfW * 0.82],
  ];
  const tire = new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), segments);
  tire.rotateZ(Math.PI / 2);
  tire.computeBoundingSphere();

  const parts: THREE.BufferGeometry[] = [];
  const hub = new THREE.CylinderGeometry(rimRadius * 0.3, rimRadius * 0.32, width * 0.9, 10, 1);
  hub.rotateZ(Math.PI / 2);
  parts.push(hub);
  // Centre cap, a shallow dome on both faces.
  for (const side of [-1, 1]) {
    parts.push(xf(new THREE.CylinderGeometry(rimRadius * 0.16, rimRadius * 0.2, width * 0.06, 8, 1), { rz: Math.PI / 2, x: side * width * 0.46 }));
    // Rim lip ring.
    const lip = new THREE.TorusGeometry(rimRadius * 0.92, rimRadius * 0.085, 4, 12);
    lip.rotateY(Math.PI / 2);
    lip.translate(side * width * 0.3, 0, 0);
    parts.push(lip);
    // Five spokes, staggered between the two faces for a twisted look.
    for (let k = 0; k < 5; k += 1) {
      const spoke = new THREE.BoxGeometry(width * 0.075, rimRadius * 0.78, rimRadius * 0.24);
      spoke.translate(0, rimRadius * 0.52, 0);
      spoke.rotateX((k / 5) * Math.PI * 2 + side * 0.22);
      spoke.translate(side * width * 0.31, 0, 0);
      parts.push(spoke);
    }
  }
  const rim = merge(parts, 'wheel rim');
  return { tire: flat(tire), rim };
}

/* -------------------------------------------------------------------------- */
/* Car                                                                        */
/* -------------------------------------------------------------------------- */

/** Wheel centres for the high-poly car: [x, y, z] in metres. */
const CAR_WHEELS: readonly WheelOffset[] = [
  [-0.84, 0.34, 1.46],
  [0.84, 0.34, 1.46],
  [-0.84, 0.34, -1.46],
  [0.84, 0.34, -1.46],
];

export function buildHighCarKit(): HighCarKit {
  const paint: THREE.BufferGeometry[] = [];
  const glass: THREE.BufferGeometry[] = [];
  const trim: THREE.BufferGeometry[] = [];
  const chrome: THREE.BufferGeometry[] = [];
  const head: THREE.BufferGeometry[] = [];
  const tail: THREE.BufferGeometry[] = [];
  const plate: THREE.BufferGeometry[] = [];

  /* Lower body shell: rear bumper -> boot -> doors -> bonnet -> nose. */
  paint.push(
    loft(
      [
        { z: -2.30, hw: 0.70, yb: 0.40, yt: 0.84, n: 3.4 },
        { z: -2.22, hw: 0.84, yb: 0.31, yt: 0.92, n: 4.2 },
        { z: -2.04, hw: 0.90, yb: 0.25, yt: 0.975, n: 4.6 },
        { z: -1.45, hw: 0.925, yb: 0.225, yt: 0.985, n: 5 },
        { z: -0.55, hw: 0.935, yb: 0.215, yt: 0.995, n: 5 },
        { z: 0.20, hw: 0.935, yb: 0.215, yt: 0.995, n: 5 },
        { z: 0.80, hw: 0.92, yb: 0.23, yt: 0.955, n: 4.8 },
        { z: 1.30, hw: 0.90, yb: 0.25, yt: 0.90, n: 4.5 },
        { z: 1.95, hw: 0.86, yb: 0.29, yt: 0.84, n: 4.2 },
        { z: 2.22, hw: 0.80, yb: 0.34, yt: 0.78, n: 3.8 },
        { z: 2.30, hw: 0.64, yb: 0.43, yt: 0.72, n: 3.2 },
      ],
      20,
    ),
  );

  /* Greenhouse: painted roof, pillars and cant rails; glass is laid on top. */
  paint.push(
    loft(
      [
        { z: -1.62, hw: 0.78, yb: 0.90, yt: 1.0, n: 6 },
        { z: -1.36, hw: 0.82, yb: 0.90, yt: 1.09, n: 7 },
        { z: -0.92, hw: 0.82, yb: 0.90, yt: 1.42, n: 7 },
        { z: -0.40, hw: 0.82, yb: 0.90, yt: 1.45, n: 7 },
        { z: 0.20, hw: 0.82, yb: 0.90, yt: 1.45, n: 7 },
        { z: 0.46, hw: 0.815, yb: 0.90, yt: 1.35, n: 7 },
        { z: 0.78, hw: 0.80, yb: 0.90, yt: 1.10, n: 7 },
        { z: 0.95, hw: 0.77, yb: 0.90, yt: 0.97, n: 6 },
      ],
      18,
    ),
  );

  /* Door mirrors: painted pods on short stalks, with glass faces. */
  for (const s of [-1, 1]) {
    paint.push(pod(0.085, 1.05, 0.72, 0.62, { x: s * 1.0, y: 1.03, z: 0.60 }));
    trim.push(box(0.10, 0.028, 0.055, { x: s * 0.925, y: 1.0, z: 0.63 }));
    glass.push(pod(0.072, 0.36, 0.7, 0.62, { x: s * 1.008, y: 1.03, z: 0.548 }));
  }

  /* Glazing: windscreen, rear screen and two side windows per side. */
  glass.push(panel([[-0.60, 1.125, 0.80], [0.60, 1.125, 0.80], [0.51, 1.355, 0.485], [-0.51, 1.355, 0.485]], [0, 0.75, 0.66], 0.014));
  glass.push(panel([[0.58, 1.12, -1.375], [-0.58, 1.12, -1.375], [-0.50, 1.375, -0.95], [0.50, 1.375, -0.95]], [0, 0.72, -0.69], 0.014));
  glass.push(panel([[0.842, 1.015, 0.64], [0.842, 1.015, -0.14], [0.822, 1.35, -0.14], [0.822, 1.35, 0.24]], [1, 0, 0], 0.008));
  glass.push(panel([[0.842, 1.015, -0.31], [0.842, 1.015, -1.24], [0.822, 1.35, -0.93], [0.822, 1.35, -0.31]], [1, 0, 0], 0.008));
  glass.push(panel([[-0.842, 1.015, -0.14], [-0.842, 1.015, 0.64], [-0.822, 1.35, 0.24], [-0.822, 1.35, -0.14]], [-1, 0, 0], 0.008));
  glass.push(panel([[-0.842, 1.015, -1.24], [-0.842, 1.015, -0.31], [-0.822, 1.35, -0.31], [-0.822, 1.35, -0.93]], [-1, 0, 0], 0.008));

  /* Wheel arches (dark surround + shaded well behind each tyre). */
  for (const s of [-1, 1]) {
    for (const zw of [1.46, -1.46]) {
      const arch = new THREE.TorusGeometry(0.40, 0.027, 5, 12, Math.PI);
      arch.rotateY(Math.PI / 2);
      arch.translate(s * 0.918, 0.34, zw);
      trim.push(arch);
      const well = new THREE.CircleGeometry(0.405, 18);
      well.rotateY((s * Math.PI) / 2);
      well.translate(s * 0.905, 0.34, zw);
      trim.push(well);
    }
    /* Rocker sill between the wheels, with a slim bright sill strip. */
    trim.push(box(0.03, 0.07, 1.82, { x: s * 0.906, y: 0.245, z: 0 }));
  }

  /* Front fascia: grille, lower intake, splitter and wipers. */
  trim.push(box(0.60, 0.13, 0.055, { x: 0, y: 0.635, z: 2.305 }));
  trim.push(box(1.04, 0.07, 0.05, { x: 0, y: 0.365, z: 2.25 }));
  trim.push(box(1.34, 0.045, 0.08, { x: 0, y: 0.265, z: 2.22 }));
  trim.push(box(0.34, 0.016, 0.022, { x: 0.2, y: 1.14, z: 0.83, ry: -0.18, rz: 0.16 }));
  trim.push(box(0.32, 0.016, 0.022, { x: -0.24, y: 1.14, z: 0.83, ry: 0.18, rz: 0.16 }));
  /* Rear diffuser and antenna. */
  trim.push(box(1.16, 0.085, 0.06, { x: 0, y: 0.315, z: -2.26 }));
  trim.push(cyl(0.006, 0.009, 0.38, 6, { rx: -0.5, x: 0, y: 1.62, z: -0.92 }));

  /* Chrome: grille slats, door handles, exhaust tips, boot strip. */
  for (const y of [0.585, 0.635, 0.685]) {
    chrome.push(box(0.56, 0.014, 0.022, { x: 0, y, z: 2.336 }));
  }
  for (const s of [-1, 1]) {
    chrome.push(box(0.03, 0.028, 0.16, { x: s * 0.912, y: 0.9, z: 0.1 }));
    chrome.push(box(0.03, 0.028, 0.16, { x: s * 0.912, y: 0.9, z: -0.86 }));
    chrome.push(cyl(0.036, 0.036, 0.17, 12, { rx: Math.PI / 2, x: s * 0.46, y: 0.265, z: -2.285 }));
  }
  chrome.push(box(0.9, 0.02, 0.022, { x: 0, y: 0.89, z: -2.254 }));

  /* Lamps: sculpted pods wrapping round the corners. */
  for (const s of [-1, 1]) {
    head.push(pod(0.1, 1.9, 0.72, 0.56, { ry: s * 0.22, x: s * 0.545, y: 0.695, z: 2.215 }));
    tail.push(pod(0.1, 1.95, 0.68, 0.5, { ry: -s * 0.22, x: s * 0.55, y: 0.795, z: -2.265 }));
  }

  /* Licence plates, front and rear. */
  plate.push(box(0.34, 0.14, 0.02, { x: 0, y: 0.495, z: 2.296 }));
  plate.push(box(0.34, 0.15, 0.02, { x: 0, y: 0.51, z: -2.324 }));

  /* Roof medallion shared by taxis. */
  const taxiSign = merge(
    [box(0.64, 0.035, 0.26, { x: 0, y: 1.463, z: -0.2 }), box(0.56, 0.17, 0.24, { x: 0, y: 1.56, z: -0.2 })],
    'taxi sign',
  );

  const wheel = makeWheelGeometries(0.345, 0.23, 0.205, 18);
  return {
    paint: merge(paint, 'car paint'),
    glass: merge(glass, 'car glass'),
    trim: merge(trim, 'car trim'),
    chrome: merge(chrome, 'car chrome'),
    head: merge(head, 'car headlights'),
    tail: merge(tail, 'car taillights'),
    plate: merge(plate, 'car plates'),
    taxiSign,
    tire: wheel.tire,
    rim: wheel.rim,
    wheels: CAR_WHEELS,
  };
}

/* -------------------------------------------------------------------------- */
/* City bus                                                                   */
/* -------------------------------------------------------------------------- */

export function buildBusKit(): BusKit {
  const paint: THREE.BufferGeometry[] = [];
  const glass: THREE.BufferGeometry[] = [];
  const trim: THREE.BufferGeometry[] = [];
  const chrome: THREE.BufferGeometry[] = [];
  const head: THREE.BufferGeometry[] = [];
  const tail: THREE.BufferGeometry[] = [];

  /* Rounded body shell, 11.6 m long and 2.55 m wide. */
  paint.push(
    loft(
      [
        { z: -5.80, hw: 1.16, yb: 0.46, yt: 2.94, n: 5 },
        { z: -5.62, hw: 1.275, yb: 0.36, yt: 3.12, n: 7 },
        { z: -3.60, hw: 1.275, yb: 0.34, yt: 3.14, n: 8 },
        { z: 0.0, hw: 1.275, yb: 0.34, yt: 3.14, n: 8 },
        { z: 3.60, hw: 1.275, yb: 0.34, yt: 3.14, n: 8 },
        { z: 5.62, hw: 1.275, yb: 0.36, yt: 3.12, n: 7 },
        { z: 5.80, hw: 1.16, yb: 0.48, yt: 2.92, n: 5 },
      ],
      24,
    ),
  );

  /* Azure waist band, slightly proud of the body sides. */
  const band = loft(
    [
      { z: -5.60, hw: 1.284, yb: 0.94, yt: 1.41, n: 9 },
      { z: 0.0, hw: 1.284, yb: 0.93, yt: 1.41, n: 9 },
      { z: 5.60, hw: 1.284, yb: 0.94, yt: 1.41, n: 9 },
    ],
    24,
    'none',
  );

  /* Glazing: seven side panes per side, windscreen and rear window. */
  const paneZ = [-4.86, -3.42, -1.98, -0.54, 0.9, 2.34, 3.78];
  for (const z of paneZ) {
    glass.push(box(0.03, 1.0, 1.2, { x: 1.282, y: 2.13, z }));
    glass.push(box(0.03, 1.0, 1.2, { x: -1.282, y: 2.13, z }));
  }
  glass.push(panel([[-1.02, 1.68, 5.80], [1.02, 1.68, 5.80], [1.02, 2.8, 5.72], [-1.02, 2.8, 5.72]], [0, 0.15, 1], 0.03));
  glass.push(panel([[0.95, 2.02, -5.80], [-0.95, 2.02, -5.80], [-0.95, 2.7, -5.8], [0.95, 2.7, -5.8]], [0, 0, -1], 0.03));

  /* Destination sign over the windscreen. */
  const sign = box(1.56, 0.28, 0.05, { x: 0, y: 2.985, z: 5.795 });

  /* Trim: bumpers, skirts, roof units, door frames, mirror arms, wheel arches. */
  trim.push(box(2.36, 0.26, 0.2, { x: 0, y: 0.5, z: 5.74 }));
  trim.push(box(2.36, 0.24, 0.2, { x: 0, y: 0.52, z: -5.74 }));
  for (const s of [-1, 1]) {
    trim.push(box(0.04, 0.2, 8.8, { x: s * 1.268, y: 0.48, z: 0 }));
    for (const zw of [3.5, -3.3]) {
      const arch = new THREE.TorusGeometry(0.59, 0.035, 5, 12, Math.PI);
      arch.rotateY(Math.PI / 2);
      arch.translate(s * 1.264, 0.48, zw);
      trim.push(arch);
      const well = new THREE.CircleGeometry(0.6, 18);
      well.rotateY((s * Math.PI) / 2);
      well.translate(s * 1.26, 0.48, zw);
      trim.push(well);
    }
    /* Mirror arm and pod. */
    trim.push(box(0.26, 0.04, 0.05, { x: s * 1.4, y: 2.32, z: 5.6 }));
    trim.push(box(0.07, 0.36, 0.2, { x: s * 1.54, y: 2.16, z: 5.6 }));
  }
  /* Flat roof with air-conditioning pack, hatches and vents. */
  trim.push(box(1.55, 0.22, 3.0, { x: 0, y: 3.25, z: -1.0 }));
  trim.push(box(1.24, 0.1, 2.3, { x: 0, y: 3.4, z: -1.0 }));
  trim.push(box(0.78, 0.045, 0.78, { x: 0, y: 3.15, z: 2.2 }));
  trim.push(box(0.78, 0.045, 0.78, { x: 0, y: 3.15, z: 3.35 }));
  /* Door surrounds on the kerb side (right, +X). */
  for (const z of [4.18, 4.98, 5.38]) trim.push(box(0.035, 2.3, 0.06, { x: 1.282, y: 1.52, z }));
  trim.push(box(0.035, 0.06, 1.24, { x: 1.282, y: 2.67, z: 4.78 }));
  trim.push(box(0.035, 0.06, 1.24, { x: 1.282, y: 0.42, z: 4.78 }));
  /* Wipers. */
  trim.push(box(0.7, 0.02, 0.03, { x: 0.36, y: 1.7, z: 5.84, rz: 0.24 }));
  trim.push(box(0.7, 0.02, 0.03, { x: -0.36, y: 1.7, z: 5.84, rz: 0.24 }));
  /* Rear engine grille slats. */
  for (let k = 0; k < 5; k += 1) trim.push(box(1.5, 0.035, 0.04, { x: 0, y: 0.78 + k * 0.11, z: -5.82 }));

  /* Chrome: front roundel, bumper strip, roof-edge grab rails. */
  chrome.push(xf(new THREE.TorusGeometry(0.115, 0.02, 5, 16), { x: 0, y: 1.48, z: 5.845 }));
  chrome.push(box(2.1, 0.045, 0.24, { x: 0, y: 0.64, z: 5.72 }));
  for (const s of [-1, 1]) chrome.push(box(0.03, 0.03, 3.4, { x: s * 0.9, y: 3.165, z: 0.8 }));

  /* Round headlamps and slim vertical tail lamps. */
  for (const s of [-1, 1]) {
    head.push(pod(0.095, 1, 1, 0.45, { x: s * 0.93, y: 0.84, z: 5.8 }));
    head.push(pod(0.06, 1, 1, 0.45, { x: s * 0.63, y: 0.84, z: 5.8 }));
    tail.push(box(0.1, 0.44, 0.05, { x: s * 1.07, y: 1.18, z: -5.795 }));
    tail.push(box(0.16, 0.08, 0.05, { x: s * 1.07, y: 1.72, z: -5.795 }));
  }

  const wheel = makeWheelGeometries(0.48, 0.32, 0.275, 20);
  return {
    paint: merge(paint, 'bus paint'),
    band: flat(band),
    glass: merge(glass, 'bus glass'),
    sign,
    trim: merge(trim, 'bus trim'),
    chrome: merge(chrome, 'bus chrome'),
    head: merge(head, 'bus headlights'),
    tail: merge(tail, 'bus taillights'),
    tire: wheel.tire,
    rim: wheel.rim,
    wheels: [
      [-1.13, 0.48, 3.5],
      [1.13, 0.48, 3.5],
      [-1.13, 0.48, -3.3],
      [1.13, 0.48, -3.3],
    ],
  };
}

/* -------------------------------------------------------------------------- */
/* Delivery box truck                                                         */
/* -------------------------------------------------------------------------- */

export function buildTruckKit(): TruckKit {
  const cargo: THREE.BufferGeometry[] = [];
  const cab: THREE.BufferGeometry[] = [];
  const trim: THREE.BufferGeometry[] = [];
  const glass: THREE.BufferGeometry[] = [];
  const chrome: THREE.BufferGeometry[] = [];
  const head: THREE.BufferGeometry[] = [];
  const tail: THREE.BufferGeometry[] = [];

  /* Rounded cargo box. */
  cargo.push(
    loft(
      [
        { z: -3.42, hw: 1.12, yb: 0.98, yt: 3.36, n: 5 },
        { z: -3.3, hw: 1.2, yb: 0.9, yt: 3.46, n: 6 },
        { z: -2.7, hw: 1.2, yb: 0.9, yt: 3.48, n: 7 },
        { z: 1.45, hw: 1.2, yb: 0.9, yt: 3.48, n: 7 },
        { z: 1.84, hw: 1.13, yb: 0.94, yt: 3.42, n: 5 },
      ],
      20,
    ),
  );

  /* Cab and bonnet lofts. */
  cab.push(
    loft(
      [
        { z: 1.86, hw: 1.02, yb: 0.64, yt: 2.4, n: 5 },
        { z: 2.4, hw: 1.08, yb: 0.6, yt: 2.46, n: 6 },
        { z: 3.1, hw: 1.06, yb: 0.6, yt: 2.42, n: 6 },
        { z: 3.46, hw: 1.0, yb: 0.66, yt: 2.2, n: 5 },
      ],
      18,
    ),
  );
  cab.push(
    loft(
      [
        { z: 3.38, hw: 1.0, yb: 0.8, yt: 1.7, n: 4.5 },
        { z: 3.9, hw: 0.98, yb: 0.78, yt: 1.6, n: 4.5 },
        { z: 4.46, hw: 0.86, yb: 0.84, yt: 1.4, n: 4 },
      ],
      16,
    ),
  );

  /* Wind deflector on the cab roof. */
  cab.push(box(1.86, 0.42, 1.05, { x: 0, y: 2.62, z: 2.3, rx: 0.16 }));

  /* Glazing. */
  glass.push(panel([[-0.88, 1.74, 3.475], [0.88, 1.74, 3.475], [0.86, 2.15, 3.45], [-0.86, 2.15, 3.45]], [0, 0.25, 1], 0.025));
  for (const s of [-1, 1]) {
    glass.push(panel([[s * 1.078, 1.7, 3.3], [s * 1.078, 1.7, 2.8], [s * 1.078, 2.22, 2.8], [s * 1.078, 2.22, 3.06]], [s, 0, 0], 0.012));
  }

  /* Trim: roll-up door with slats, bumpers, wheel arches, mirrors, mud flaps, tank straps. */
  trim.push(box(2.06, 2.22, 0.06, { x: 0, y: 2.08, z: -3.43 }));
  for (let k = 0; k < 6; k += 1) trim.push(box(1.96, 0.025, 0.03, { x: 0, y: 1.08 + k * 0.4, z: -3.47 }));
  trim.push(box(2.1, 0.2, 0.18, { x: 0, y: 0.64, z: 4.5 }));
  trim.push(box(2.2, 0.2, 0.18, { x: 0, y: 0.64, z: -3.48 }));
  trim.push(box(0.95, 0.34, 0.06, { x: 0, y: 1.2, z: 4.47 }));
  for (const s of [-1, 1]) {
    for (const zw of [2.9, -2.1]) {
      const arch = new THREE.TorusGeometry(0.55, 0.035, 5, 12, Math.PI);
      arch.rotateY(Math.PI / 2);
      arch.translate(s * 1.205, 0.46, zw);
      trim.push(arch);
    }
    /* Mirror arm and pod. */
    trim.push(box(0.24, 0.035, 0.045, { x: s * 1.14, y: 2.0, z: 3.28 }));
    trim.push(box(0.08, 0.36, 0.19, { x: s * 1.27, y: 1.82, z: 3.28 }));
    /* Mud flaps behind the rear wheels. */
    trim.push(box(0.44, 0.5, 0.04, { x: s * 0.92, y: 0.45, z: -2.72 }));
    /* Side locker handles and marker lamps. */
    trim.push(box(0.03, 0.06, 0.3, { x: s * 1.205, y: 0.96, z: -2.95 }));
    trim.push(box(0.03, 0.08, 0.14, { x: s * 1.2, y: 3.04, z: 1.2 }));
  }

  /* Chrome: grille bars, bumper, exhaust stack, fuel tank, hubs trim. */
  for (const y of [1.06, 1.16, 1.26, 1.36]) chrome.push(box(0.9, 0.03, 0.025, { x: 0, y, z: 4.505 }));
  chrome.push(box(2.14, 0.05, 0.22, { x: 0, y: 0.78, z: 4.52 }));
  chrome.push(cyl(0.055, 0.055, 2.3, 12, { x: -1.14, y: 2.0, z: 1.96 }));
  chrome.push(cyl(0.07, 0.055, 0.14, 12, { x: -1.14, y: 3.2, z: 1.96 }));
  chrome.push(cyl(0.25, 0.25, 1.05, 16, { rx: Math.PI / 2, x: 0.94, y: 0.58, z: 1.45 }));

  /* Lamps. */
  for (const s of [-1, 1]) {
    head.push(pod(0.1, 1, 0.9, 0.5, { x: s * 0.76, y: 1.03, z: 4.43 }));
    tail.push(box(0.28, 0.1, 0.05, { x: s * 0.86, y: 0.64, z: -3.58 }));
    /* Amber roof marker lamps. */
  }

  const wheel = makeWheelGeometries(0.46, 0.3, 0.26, 18);
  return {
    cargo: merge(cargo, 'truck cargo'),
    cab: merge(cab, 'truck cab'),
    trim: merge(trim, 'truck trim'),
    glass: merge(glass, 'truck glass'),
    chrome: merge(chrome, 'truck chrome'),
    head: merge(head, 'truck headlights'),
    tail: merge(tail, 'truck taillights'),
    tire: wheel.tire,
    rim: wheel.rim,
    wheels: [
      [-1.02, 0.46, 2.9],
      [1.02, 0.46, 2.9],
      [-1.04, 0.46, -2.1],
      [1.04, 0.46, -2.1],
      [-0.74, 0.46, -2.1],
      [0.74, 0.46, -2.1],
    ],
  };
}
