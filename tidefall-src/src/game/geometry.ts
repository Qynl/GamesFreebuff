import { hexToLinear } from '../gl/glutil';
import { clamp, smoothstep } from './noise';

export interface MeshData {
  positions: Float32Array;
  normals: Float32Array;
  colors: Float32Array;
  indices: Uint32Array;
  indexCount: number;
}

export type Tri = [number, number, number];

export function lin(hex: string): Tri {
  return hexToLinear(hex);
}

export class MeshBuilder {
  positions: number[] = [];
  normals: number[] = [];
  colors: number[] = [];
  indices: number[] = [];

  vertex(p: Tri, n: Tri, c: Tri): number {
    const i = this.positions.length / 3;
    this.positions.push(p[0], p[1], p[2]);
    this.normals.push(n[0], n[1], n[2]);
    this.colors.push(c[0], c[1], c[2]);
    return i;
  }

  tri(a: Tri, b: Tri, c: Tri, color: Tri, normal?: Tri): void {
    const n = normal ?? faceNormal(a, b, c);
    const i0 = this.vertex(a, n, color);
    const i1 = this.vertex(b, n, color);
    const i2 = this.vertex(c, n, color);
    this.indices.push(i0, i1, i2);
  }

  quad(a: Tri, b: Tri, c: Tri, d: Tri, color: Tri, normal?: Tri): void {
    const n = normal ?? faceNormal(a, b, c);
    const i0 = this.vertex(a, n, color);
    const i1 = this.vertex(b, n, color);
    const i2 = this.vertex(c, n, color);
    const i3 = this.vertex(d, n, color);
    this.indices.push(i0, i1, i2, i0, i2, i3);
  }

  build(): MeshData {
    return {
      positions: new Float32Array(this.positions),
      normals: new Float32Array(this.normals),
      colors: new Float32Array(this.colors),
      indices: new Uint32Array(this.indices),
      indexCount: this.indices.length,
    };
  }
}

export function faceNormal(a: Tri, b: Tri, c: Tri): Tri {
  const ux = b[0] - a[0];
  const uy = b[1] - a[1];
  const uz = b[2] - a[2];
  const vx = c[0] - a[0];
  const vy = c[1] - a[1];
  const vz = c[2] - a[2];
  let nx = uy * vz - uz * vy;
  let ny = uz * vx - ux * vz;
  let nz = ux * vy - uy * vx;
  const l = Math.hypot(nx, ny, nz) || 1;
  nx /= l;
  ny /= l;
  nz /= l;
  return [nx, ny, nz];
}

/** Unit-radius ellipsoid mesh; tint is applied per draw with a uniform. */
export function buildUnitEllipsoid(lon = 16, lat = 10): MeshData {
  const positions: number[] = [];
  const normals: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];
  const cols = lon + 1;
  for (let iy = 0; iy <= lat; iy++) {
    const fy = iy / lat;
    const theta = fy * Math.PI;
    const sy = Math.cos(theta);
    const sr = Math.sin(theta);
    for (let ix = 0; ix <= lon; ix++) {
      const fx = ix / lon;
      const phi = fx * Math.PI * 2;
      const x = Math.cos(phi) * sr;
      const y = sy;
      const z = Math.sin(phi) * sr;
      positions.push(x, y, z);
      normals.push(x, y, z);
      colors.push(1, 1, 1);
    }
  }
  for (let iy = 0; iy < lat; iy++) {
    for (let ix = 0; ix < lon; ix++) {
      const a = iy * cols + ix;
      const b = a + 1;
      const c = a + cols;
      const d = c + 1;
      // Rows run from top to bottom; (a, b, c) winds CCW from outside.
      indices.push(a, b, c, b, d, c);
    }
  }
  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    colors: new Float32Array(colors),
    indices: new Uint32Array(indices),
    indexCount: indices.length,
  };
}

/**
 * Lofted shortboard: cream deck, ember rails and underside, three fins.
 * Local frame: +x nose, +y deck normal, +z rail. Length 2.42 m.
 */
export function buildBoardMesh(): MeshData {
  const NS = 34;
  const NR = 14;
  const positions: number[] = [];
  const normals: number[] = [];
  const colors: number[] = [];

  const deck = lin('#f6efdf');
  const rail = lin('#ff6a3d');
  const bottom = lin('#e6d8bc');
  const pinstripe = lin('#143a46');
  const stringer = lin('#e2d5bc');

  // Gun outline: wide point just behind centre, pointed nose, small squash tail.
  const halfWidth = (t: number): number => {
    const tt = clamp(t, 0, 1);
    const body = Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow(tt, 0.84))), 0.60);
    return 0.252 * body + 0.016 * Math.pow(1 - tt, 5) + 0.003;
  };
  const rocker = (t: number): number => {
    return 0.17 * smoothstep(0.55, 1.0, t) + 0.05 * Math.pow(1 - t, 3);
  };
  const thickness = (t: number): number => {
    const tt = clamp(t, 0, 1);
    return 0.009 + 0.058 * Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow(tt, 0.9))), 0.36);
  };

  const cols = NR + 1;
  for (let i = 0; i <= NS; i++) {
    const t = i / NS;
    const x = -1.28 + 2.55 * t;
    const w = halfWidth(t);
    const rk = rocker(t);
    const th = thickness(t);
    for (let k = 0; k <= NR; k++) {
      const ang = (k / NR) * Math.PI * 2;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const z = w * ca;
      // Slightly pinched rails and a flatter deck.
      const y = rk + (th * 0.5) * sa * (0.72 + 0.28 * Math.abs(sa));
      positions.push(x, y, z);
      // Approximate normal of an elliptic section, tilted for deck flatness.
      let ny = sa >= 0 ? 0.82 + 0.3 * Math.abs(sa) : sa * 0.95 - 0.12;
      const nz = ca * 0.82;
      const nx = (t - 0.5) * 0.22;
      const nl = Math.hypot(nx, ny, nz) || 1;
      normals.push(nx / nl, ny / nl, nz / nl);

      // Clean cream deck with a charcoal tail pad and stringer, coral rail,
      // navy pinline, warm cream underside.
      let c: Tri;
      if (sa > 0.74) c = Math.abs(z) < 0.016 ? stringer : deck;
      else if (sa > 0.34) c = rail;
      else if (sa > 0.20) c = pinstripe;
      else c = bottom;
      colors.push(c[0], c[1], c[2]);
    }
  }

  const indices: number[] = [];
  for (let i = 0; i < NS; i++) {
    for (let k = 0; k < NR; k++) {
      const a = i * cols + k;
      const b = (i + 1) * cols + k;
      const c = i * cols + k + 1;
      const d = (i + 1) * cols + k + 1;
      // Normals were authored outward; (a, b, c) is CCW from outside.
      indices.push(a, b, c, b, d, c);
    }
  }

  // Three fins under the tail.
  const finCol = lin('#102a33');
  const finBuilder = new MeshBuilder();
  const addFin = (x: number, zOff: number, tilt: number, depth: number, len: number) => {
    const topF: Tri = [x + len * 0.5, -0.01, zOff];
    const topB: Tri = [x - len * 0.5, -0.01 - 0.01, zOff];
    const tip: Tri = [x - len * 0.34, -depth, zOff + tilt];
    finBuilder.tri(topF, topB, tip, finCol);
    finBuilder.tri(topB, topF, tip, finCol);
  };
  addFin(-0.86, 0.0, 0.0, 0.20, 0.22);
  addFin(-0.78, 0.185, 0.085, 0.14, 0.19);
  addFin(-0.78, -0.185, -0.085, 0.14, 0.19);
  const fins = finBuilder.build();

  const posArr = new Float32Array(positions.length + fins.positions.length);
  posArr.set(positions);
  posArr.set(fins.positions, positions.length);
  const norArr = new Float32Array(normals.length + fins.normals.length);
  norArr.set(normals);
  norArr.set(fins.normals, normals.length);
  const colArr = new Float32Array(colors.length + fins.colors.length);
  colArr.set(colors);
  colArr.set(fins.colors, colors.length);
  const idxArr = new Uint32Array(indices.length + fins.indices.length);
  idxArr.set(indices);
  const baseVertex = positions.length / 3;
  for (let i = 0; i < fins.indices.length; i++) idxArr[indices.length + i] = fins.indices[i] + baseVertex;

  return { positions: posArr, normals: norArr, colors: colArr, indices: idxArr, indexCount: idxArr.length };
}

/** Unit quad in the XZ plane [-1,1], used for the rider's contact shadow. */
export function buildShadowQuad(): { vertices: Float32Array; indices: Uint16Array } {
  const vertices = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);
  const indices = new Uint16Array([0, 1, 2, 2, 1, 3]);
  return { vertices, indices };
}

/** 2D grid in [-1,1] for the open-ocean plane. */
export function buildOceanGrid(n = 72): { grid: Float32Array; indices: Uint16Array } {
  const cols = n + 1;
  const grid = new Float32Array(cols * cols * 2);
  for (let iz = 0; iz <= n; iz++) {
    for (let ix = 0; ix <= n; ix++) {
      const k = (iz * cols + ix) * 2;
      grid[k] = (ix / n) * 2 - 1;
      grid[k + 1] = (iz / n) * 2 - 1;
    }
  }
  const indices = new Uint16Array(n * n * 6);
  let p = 0;
  for (let iz = 0; iz < n; iz++) {
    for (let ix = 0; ix < n; ix++) {
      const a = iz * cols + ix;
      const b = a + 1;
      const c = a + cols;
      const d = c + 1;
      indices[p++] = a;
      indices[p++] = c;
      indices[p++] = b;
      indices[p++] = b;
      indices[p++] = c;
      indices[p++] = d;
    }
  }
  return { grid, indices };
}

/** A small gaff-rigged sailboat, merged into one vertex-coloured mesh. */
export function buildBoatMesh(): MeshData {
  const b = new MeshBuilder();
  const hullDark = lin('#4a231b');
  const hullLight = lin('#dac9a8');
  const hullStripe = lin('#e8683c');
  const deckCol = lin('#cdb48a');
  const mastCol = lin('#b8a98f');
  const sail = lin('#f5f0e2');
  const sailWarm = lin('#f0dfc2');
  const sailStripe = lin('#ff8a57');

  // Hull stations along x: stern -5.2 → bow 5.6.
  const hull: Array<{ x: number; hw: number; top: number; bot: number }> = [
    { x: -5.2, hw: 1.05, top: 0.95, bot: -0.2 },
    { x: -3.4, hw: 1.28, top: 0.86, bot: -0.55 },
    { x: -0.8, hw: 1.38, top: 0.8, bot: -0.72 },
    { x: 1.8, hw: 1.22, top: 0.86, bot: -0.68 },
    { x: 3.9, hw: 0.78, top: 1.0, bot: -0.42 },
    { x: 5.8, hw: 0.06, top: 1.32, bot: 0.25 },
  ];
  const hullSide = (side: number, topHalf: boolean) => {
    for (let i = 0; i < hull.length - 1; i++) {
      const a = hull[i];
      const c = hull[i + 1];
      const yA = topHalf ? a.top : a.bot + 0.22;
      const yC = topHalf ? c.top : c.bot + 0.22;
      const yA2 = topHalf ? a.bot + 0.22 : a.bot;
      const yC2 = topHalf ? c.bot + 0.22 : c.bot;
      const col = topHalf ? hullLight : hullDark;
      b.quad(
        [a.x, yA2, side * a.hw],
        [c.x, yC2, side * c.hw],
        [c.x, yC, side * c.hw * 0.98],
        [a.x, yA, side * a.hw * 0.98],
        col,
      );
    }
  };
  hullSide(1, true);
  hullSide(-1, true);
  hullSide(1, false);
  hullSide(-1, false);
  // Ember stripe along each rail.
  for (let i = 0; i < hull.length - 1; i++) {
    const a = hull[i];
    const c = hull[i + 1];
    for (const side of [1, -1]) {
      b.quad(
        [a.x, a.top - 0.02, side * (a.hw + 0.015)],
        [c.x, c.top - 0.02, side * (c.hw + 0.015)],
        [c.x, c.top - 0.16, side * (c.hw + 0.012)],
        [a.x, a.top - 0.16, side * (a.hw + 0.012)],
        hullStripe,
      );
    }
  }
  // Deck.
  for (let i = 0; i < hull.length - 1; i++) {
    const a = hull[i];
    const c = hull[i + 1];
    b.quad(
      [a.x, a.top, -a.hw * 0.94],
      [c.x, c.top, -c.hw * 0.94],
      [c.x, c.top, c.hw * 0.94],
      [a.x, a.top, a.hw * 0.94],
      deckCol,
      [0, 1, 0],
    );
  }
  // Transom.
  b.quad(
    [-5.2, -0.2, -1.05],
    [-5.2, -0.2, 1.05],
    [-5.2, 0.95, 1.05],
    [-5.2, 0.95, -1.05],
    hullDark,
    [-1, 0, 0],
  );
  // Low cabin.
  b.quad([-2.4, 1.55, -0.55], [0.2, 1.55, -0.55], [0.2, 1.55, 0.55], [-2.4, 1.55, 0.55], hullLight, [0, 1, 0]);
  b.quad([-2.4, 0.82, 0.55], [0.2, 0.82, 0.55], [0.2, 1.55, 0.55], [-2.4, 1.55, 0.55], hullLight, [0, 0, 1]);
  b.quad([-2.4, 0.82, -0.55], [0.2, 0.82, -0.55], [0.2, 1.55, -0.55], [-2.4, 1.55, -0.55], hullLight, [0, 0, -1]);

  // Mast and boom.
  const mw = 0.11;
  b.quad([-0.35, 0.8, -mw], [-0.35, 16.5, -mw * 0.6], [-0.35, 16.5, mw * 0.6], [-0.35, 0.8, mw], mastCol, [0, 0, 1]);
  b.quad([-0.35, 0.8, -mw], [-0.35, 16.5, -mw * 0.6], [-0.35, 16.5, mw * 0.6], [-0.35, 0.8, mw], mastCol, [0, 0, -1]);
  b.quad([-0.35, 3.2, -0.09], [-6.4, 3.55, -0.05], [-6.4, 3.55, 0.05], [-0.35, 3.2, 0.09], mastCol, [0, 0, 1]);

  // Mainsail: three vertical panels with a belly and a warm panel band.
  const sailPts: Array<{ y: number; back: number; belly: number; panel: Tri }> = [
    { y: 1.0, back: 9.3, belly: 0.35, panel: sail },
    { y: 4.4, back: 7.9, belly: 0.8, panel: sail },
    { y: 8.6, back: 5.6, belly: 0.68, panel: sailStripe },
    { y: 12.1, back: 3.2, belly: 0.42, panel: sailWarm },
    { y: 15.2, back: 0.9, belly: 0.1, panel: sail },
  ];
  for (let i = 0; i < sailPts.length - 1; i++) {
    const a = sailPts[i];
    const c = sailPts[i + 1];
    const luffA: Tri = [-0.35, 3.25 + (a.y - 1.0) * (16.3 - 3.25) / 15.5, 0.06];
    const luffC: Tri = [-0.35, 3.25 + (c.y - 1.0) * (16.3 - 3.25) / 15.5, 0.06];
    const leechA: Tri = [-0.35 - a.back, 3.55 + (a.y - 1.0) * 0.78, 0.06 + a.belly * 0.15];
    const leechC: Tri = [-0.35 - c.back, 3.55 + (c.y - 1.0) * 0.78, 0.06 + c.belly * 0.15];
    // Belly point bulging toward the viewer.
    const midA: Tri = [-0.35 - a.back * 0.5, (luffA[1] + leechA[1]) * 0.5 + 0.1, a.belly];
    const midC: Tri = [-0.35 - c.back * 0.5, (luffC[1] + leechC[1]) * 0.5 + 0.1, c.belly];
    b.quad(luffA, luffC, midC, midA, a.panel);
    b.quad(midA, midC, leechC, leechA, a.panel);
  }
  // Jib.
  b.tri([-0.2, 15.9, 0.05], [-0.2, 3.6, 0.07], [5.2, 2.2, 0.12], sail);
  b.tri([-0.2, 11.0, 0.08], [-0.2, 3.6, 0.07], [3.0, 2.75, 0.42], sailWarm);

  // Scale whole boat to a realistic ~12 m sloop.
  const raw = b.build();
  const s = 0.76;
  for (let i = 0; i < raw.positions.length; i++) raw.positions[i] *= s;
  return raw;
}

/**
 * Lineup marker buoy: coral float with a cream band, a slim mast, a top light
 * and a pennant. About 5.6 m tall so it reads from across the bay.
 */
export function buildBuoyMesh(): MeshData {
  const b = new MeshBuilder();
  const coral = lin('#ff5a36');
  const coralDark = lin('#c63a22');
  const cream = lin('#f4ead4');
  const steel = lin('#26343c');

  const addSphere = (cx: number, cy: number, cz: number, r: number, seg: number, rings: number, col: Tri) => {
    const P = (t: number, p: number): Tri => [
      cx + r * Math.sin(t) * Math.cos(p),
      cy + r * Math.cos(t),
      cz + r * Math.sin(t) * Math.sin(p),
    ];
    for (let i = 0; i < rings; i++) {
      const t0 = (Math.PI * i) / rings;
      const t1 = (Math.PI * (i + 1)) / rings;
      for (let j = 0; j < seg; j++) {
        const p0 = (2 * Math.PI * j) / seg;
        const p1 = (2 * Math.PI * (j + 1)) / seg;
        const a = P(t0, p0);
        const bb = P(t0, p1);
        const c = P(t1, p0);
        const d = P(t1, p1);
        b.tri(a, bb, c, col);
        b.tri(bb, d, c, col);
      }
    }
  };

  // Float body with a darker keel underneath and a cream equator band.
  addSphere(0, 0, 0, 0.95, 12, 8, coral);
  addSphere(0, -0.45, 0, 0.72, 10, 5, coralDark);
  const bandR = 0.985;
  for (let j = 0; j < 14; j++) {
    const a0 = (2 * Math.PI * j) / 14;
    const a1 = (2 * Math.PI * (j + 1)) / 14;
    const p0: Tri = [Math.cos(a0) * bandR, -0.13, Math.sin(a0) * bandR];
    const p1: Tri = [Math.cos(a1) * bandR, -0.13, Math.sin(a1) * bandR];
    const p2: Tri = [Math.cos(a1) * bandR, 0.13, Math.sin(a1) * bandR];
    const p3: Tri = [Math.cos(a0) * bandR, 0.13, Math.sin(a0) * bandR];
    b.quad(p0, p1, p2, p3, cream, [Math.cos((a0 + a1) / 2), 0.15, Math.sin((a0 + a1) / 2)]);
  }

  // Mast: slim square column.
  const mw = 0.085;
  const yTop = 5.4;
  b.quad([-mw, 0.6, mw], [-mw, yTop, mw * 0.7], [mw, yTop, mw * 0.7], [mw, 0.6, mw], steel, [0, 0, 1]);
  b.quad([-mw, 0.6, -mw], [-mw, yTop, -mw * 0.7], [mw, yTop, -mw * 0.7], [mw, 0.6, -mw], steel, [0, 0, -1]);
  b.quad([-mw, 0.6, -mw], [-mw, yTop, -mw * 0.7], [-mw, yTop, mw * 0.7], [-mw, 0.6, mw], steel, [-1, 0, 0]);
  b.quad([mw, 0.6, -mw], [mw, yTop, -mw * 0.7], [mw, yTop, mw * 0.7], [mw, 0.6, mw], steel, [1, 0, 0]);

  // Top light.
  addSphere(0, yTop + 0.16, 0, 0.22, 8, 6, cream);

  // Pennant streaming back toward -x.
  const fl: Tri = [-0.03, yTop - 0.25, 0.03];
  const fb: Tri = [-0.03, yTop - 1.05, 0.03];
  const tip: Tri = [-1.55, yTop - 0.66, 0.16];
  b.tri(fl, fb, tip, coral);
  b.tri(fb, fl, tip, coral);

  return b.build();
}
