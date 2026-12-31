import * as THREE from 'three';

/**
 * Streamed, full-size shop interiors (halls) seen through the storefront
 * windows. Every building that has a glazed bay near the viewer gets one
 * continuous hall spanning its frontage: a deep room with a real floor,
 * ceiling, lamps, counters, shelves, furniture, plants and people for its
 * theme. Geometry is merged per rebuild into one vertex-coloured mesh with
 * warm lighting baked per vertex (lamp pools + ambient falloff).
 *
 * Local frame (same as the storefront bays): +X runs along the wall, +Y is up,
 * +Z points out to the street. The hall covers x in [xa, xb], z in [zb, 0].
 */

export type RGB = [number, number, number];

const colorCache = new Map<string, RGB>();

export function rgb(hex: string, mul = 1): RGB {
  let c = colorCache.get(hex);
  if (!c) {
    const t = new THREE.Color(hex);
    c = [t.r, t.g, t.b];
    colorCache.set(hex, c);
  }
  return [c[0] * mul, c[1] * mul, c[2] * mul];
}

export function shade(c: RGB, f: number): RGB {
  return [c[0] * f, c[1] * f, c[2] * f];
}

export function mixc(a: RGB, b: RGB, t: number): RGB {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}

function clampN(v: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, v));
}

export function rngFrom(seed: number): () => number {
  let a = (Math.floor(seed * 1_000_000) ^ 0x9e3779b9) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Vertex-coloured, self-lit geometry for all streamed shop interiors (one draw call). */
export class LitAccum {
  readonly pos: number[] = [];
  readonly col: number[] = [];
  readonly idx: number[] = [];
  private count = 0;

  quad(p: Array<[number, number, number]>, c: RGB[] | RGB): void {
    const per = typeof c[0] === 'number' ? null : (c as RGB[]);
    const one = per ? null : (c as RGB);
    for (let k = 0; k < 4; k++) {
      this.pos.push(p[k][0], p[k][1], p[k][2]);
      const col = per ? per[k] : (one as RGB);
      this.col.push(col[0], col[1], col[2]);
    }
    const b = this.count;
    this.idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
    this.count += 4;
  }

  tri(p: Array<[number, number, number]>, c: RGB[] | RGB): void {
    const per = typeof c[0] === 'number' ? null : (c as RGB[]);
    const one = per ? null : (c as RGB);
    for (let k = 0; k < 3; k++) {
      this.pos.push(p[k][0], p[k][1], p[k][2]);
      const col = per ? per[k] : (one as RGB);
      this.col.push(col[0], col[1], col[2]);
    }
    const b = this.count;
    this.idx.push(b, b + 1, b + 2);
    this.count += 3;
  }

  get triangles(): number {
    return this.idx.length / 3;
  }

  clear(): void {
    this.pos.length = 0;
    this.col.length = 0;
    this.idx.length = 0;
    this.count = 0;
  }

  toGeometry(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.pos), 3));
    g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(this.col), 3));
    g.setIndex(this.idx);
    g.computeBoundingSphere();
    return g;
  }
}

export interface HallSpec {
  building: number;
  /** Display theme 0..11, or 12 for a grand cinema (lobby + auditorium). */
  theme: number;
  ax: number;
  az: number;
  c: number;
  s: number;
  xa: number;
  xb: number;
  depth: number;
  height: number;
  seed: number;
}

const HALL_DEPTH = [8.0, 8.6, 7.6, 7.2, 8.2, 8.0, 7.6, 6.8, 7.2, 10.0, 11.5, 6.2, 20.0];
const HALL_HEIGHT = [3.5, 3.55, 3.65, 3.65, 3.55, 3.45, 3.55, 3.6, 3.55, 4.05, 4.25, 3.25, 4.6];

export function hallDepthFor(theme: number): number {
  return HALL_DEPTH[theme] ?? 7.5;
}

export function hallHeightFor(theme: number): number {
  return HALL_HEIGHT[theme] ?? 3.5;
}

interface Look {
  floor: 'wood' | 'tile' | 'checker' | 'carpet' | 'marble';
  floorA: RGB;
  floorB: RGB;
  wall: RGB;
  wallLow: RGB;
  trim: RGB;
  ceil: RGB;
  waist?: number;
  tile?: number;
}

interface PendantPlan {
  kind: 'pendant';
  x: number;
  z: number;
  drop: number;
  style: 'cone' | 'globe' | 'drum' | 'rim';
  shade?: RGB;
  col?: RGB;
}

interface ChandelierPlan {
  kind: 'chandelier';
  x: number;
  z: number;
  y: number;
  r: number;
}

interface SconcePlan {
  kind: 'sconce';
  x: number;
  y: number;
  z: number;
  face: 'back' | 'left' | 'right';
}

type Fixture = PendantPlan | ChandelierPlan | SconcePlan;

/**
 * Builds one hall into a LitAccum. Light plan first (lamps), then the room
 * shell and furniture (shaded with those lamps), then the visible fixtures.
 */
export class Hall {
  readonly xa: number;
  readonly xb: number;
  readonly zb: number;
  readonly W: number;
  readonly D: number;
  readonly CH: number;
  readonly FY = 0.12;
  readonly theme: number;
  readonly rng: () => number;
  private readonly ax: number;
  private readonly az: number;
  private readonly c: number;
  private readonly s: number;
  private readonly out: LitAccum;
  private lamps: Array<{ x: number; y: number; z: number; r: number; i: number; c: RGB }> = [];
  private fixtures: Fixture[] = [];
  private amb: RGB = [0.33, 0.32, 0.31];

  constructor(spec: HallSpec, out: LitAccum) {
    this.ax = spec.ax;
    this.az = spec.az;
    this.c = spec.c;
    this.s = spec.s;
    this.xa = spec.xa;
    this.xb = spec.xb;
    this.zb = -spec.depth;
    this.W = spec.xb - spec.xa;
    this.D = spec.depth;
    this.CH = spec.height;
    this.theme = spec.theme;
    this.out = out;
    this.rng = rngFrom(spec.seed * 7919 + 13.7);
  }

  setAmbient(r: number, g: number, b: number): void {
    this.amb = [r, g, b];
  }

  /* --------------------------- Lighting (baked) --------------------------- */

  private addLamp(x: number, y: number, z: number, r: number, i: number, c: RGB): void {
    this.lamps.push({ x, y, z, r, i, c });
  }

  private light(x: number, y: number, z: number): RGB {
    const hh = clampN(y / this.CH, 0, 1);
    const up = 0.7 + 0.3 * hh;
    // Lower ambient with stronger lamp pools: more contrast between light and shadow.
    let r = this.amb[0] * up * 0.82;
    let g = this.amb[1] * up * 0.82;
    let b = this.amb[2] * up * 0.82;
    for (const L of this.lamps) {
      const dx = x - L.x;
      const dy = (y - L.y) * 1.08;
      const dz = z - L.z;
      const d2 = dx * dx + dy * dy + dz * dz;
      const r2 = L.r * L.r;
      if (d2 < r2) {
        const t = 1 - Math.sqrt(d2) / L.r;
        const k = L.i * t * t * (1.15 + 0.5 * t);
        r += L.c[0] * k;
        g += L.c[1] * k;
        b += L.c[2] * k;
      }
    }
    return [r, g, b];
  }

  private P(lx: number, y: number, lz: number): [number, number, number] {
    return [this.ax + lx * this.c + lz * this.s, y, this.az - lx * this.s + lz * this.c];
  }

  /* ------------------------------- Quads ---------------------------------- */

  /** Lit local-space quad. */
  quad(p: Array<[number, number, number]>, base: RGB, f = 1): void {
    const cols: RGB[] = p.map((q) => {
      const l = this.light(q[0], q[1], q[2]);
      return [base[0] * l[0] * f, base[1] * l[1] * f, base[2] * l[2] * f];
    });
    this.out.quad(p.map((q) => this.P(q[0], q[1], q[2])), cols);
  }

  /** Emissive (unlit) local-space quad. */
  ego(p: Array<[number, number, number]>, c: RGB): void {
    this.out.quad(p.map((q) => this.P(q[0], q[1], q[2])), c);
  }

  /** Lit box: front (+Z), top, left and right faces, lit per vertex. */
  box(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, base: RGB, f = 1): void {
    x0 = Math.max(x0, this.xa + 0.02);
    x1 = Math.min(x1, this.xb - 0.02);
    y0 = Math.max(y0, this.FY);
    y1 = Math.min(y1, this.CH - 0.02);
    z0 = Math.max(z0, this.zb + 0.02);
    z1 = Math.min(z1, 0.02);
    const dx = x1 - x0;
    const dy = y1 - y0;
    const dz = z1 - z0;
    if (dx < 0.012 || dy < 0.012 || dz < 0.006) return;
    const nx = Math.max(1, Math.min(14, Math.ceil(dx / 1.1)));
    for (let i = 0; i < nx; i++) {
      const a = x0 + (dx * i) / nx;
      const b = x0 + (dx * (i + 1)) / nx;
      this.quad([[a, y0, z1], [b, y0, z1], [b, y1, z1], [a, y1, z1]], base, f);
    }
    if (y1 < this.CH - 0.04) {
      const nz = Math.max(1, Math.min(12, Math.ceil(dz / 1.2)));
      for (let i = 0; i < nx; i++) {
        for (let j = 0; j < nz; j++) {
          const a = x0 + (dx * i) / nx;
          const b = x0 + (dx * (i + 1)) / nx;
          const c0 = z0 + (dz * j) / nz;
          const c1 = z0 + (dz * (j + 1)) / nz;
          this.quad([[a, y1, c1], [b, y1, c1], [b, y1, c0], [a, y1, c0]], base, f * 1.05);
        }
      }
    }
    if (dz > 0.1 && dx > 0.035) {
      this.quad([[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], base, f * 0.96);
      this.quad([[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], base, f * 0.96);
    }
  }

  /** Emissive box (bulbs, lit panels, screens): exact colours, no shading. */
  boxE(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, c: RGB): void {
    x0 = Math.max(x0, this.xa + 0.02);
    x1 = Math.min(x1, this.xb - 0.02);
    z0 = Math.max(z0, this.zb + 0.02);
    if (x1 - x0 < 0.006 || y1 - y0 < 0.006) return;
    this.ego([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], c);
    if (y1 < this.CH - 0.04) this.ego([[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]], c);
    if (z1 - z0 > 0.05) {
      this.ego([[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], c);
      this.ego([[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], c);
    }
  }

  /** Vertical cylinder (lamps, columns, pots, stools, cups, bottles). */
  cyl(lx: number, lz: number, y0: number, y1: number, r: number, base: RGB, o?: { seg?: number; rTop?: number; cap?: boolean; f?: number; emis?: boolean }): void {
    y0 = Math.max(y0, this.FY);
    y1 = Math.min(y1, this.CH - 0.02);
    if (y1 - y0 < 0.015 || r < 0.008) return;
    const cx = clampN(lx, this.xa + r + 0.02, this.xb - r - 0.02);
    const rTop = o?.rTop ?? r;
    const seg = o?.seg ?? 8;
    const f = o?.f ?? 1;
    for (let i = 0; i < seg; i++) {
      const a0 = (i / seg) * Math.PI * 2;
      const a1 = ((i + 1) / seg) * Math.PI * 2;
      const p: Array<[number, number, number]> = [
        [cx + Math.cos(a0) * r, y0, lz + Math.sin(a0) * r],
        [cx + Math.cos(a1) * r, y0, lz + Math.sin(a1) * r],
        [cx + Math.cos(a1) * rTop, y1, lz + Math.sin(a1) * rTop],
        [cx + Math.cos(a0) * rTop, y1, lz + Math.sin(a0) * rTop],
      ];
      if (o?.emis) this.ego(p, base);
      else this.quad(p, base, f);
    }
    if (o?.cap !== false) {
      for (let i = 0; i < seg; i++) {
        const a0 = (i / seg) * Math.PI * 2;
        const a1 = ((i + 1) / seg) * Math.PI * 2;
        const p: Array<[number, number, number]> = [
          [cx, y1, lz],
          [cx + Math.cos(a0) * rTop, y1, lz + Math.sin(a0) * rTop],
          [cx + Math.cos(a1) * rTop, y1, lz + Math.sin(a1) * rTop],
        ];
        if (o?.emis) this.out.tri(p.map((q) => this.P(q[0], q[1], q[2])), base);
        else {
          const cols: RGB[] = p.map((q) => {
            const l = this.light(q[0], q[1], q[2]);
            return [base[0] * l[0] * f, base[1] * l[1] * f, base[2] * l[2] * f];
          });
          this.out.tri(p.map((q) => this.P(q[0], q[1], q[2])), cols);
        }
      }
    }
  }

  /** Low-poly sphere (lamp globes, fruit, heads, blooms). */
  ball(lx: number, lz: number, y: number, r: number, base: RGB, o?: { seg?: number; rings?: number; f?: number; emis?: boolean }): void {
    const seg = o?.seg ?? 7;
    const rings = o?.rings ?? 4;
    const cx = clampN(lx, this.xa + r + 0.02, this.xb - r - 0.02);
    const f = o?.f ?? 1;
    const pts: Array<[number, number, number]> = [];
    for (let j = 0; j <= rings; j++) {
      const phi = -Math.PI / 2 + (j / rings) * Math.PI;
      const cr = Math.cos(phi) * r;
      const sy = Math.sin(phi) * r;
      for (let i = 0; i < seg; i++) {
        const th = (i / seg) * Math.PI * 2;
        pts.push([cx + Math.cos(th) * cr, y + sy, lz + Math.sin(th) * cr]);
      }
    }
    for (let j = 0; j < rings; j++) {
      for (let i = 0; i < seg; i++) {
        const a = pts[j * seg + i];
        const b = pts[j * seg + ((i + 1) % seg)];
        const c = pts[(j + 1) * seg + ((i + 1) % seg)];
        const d = pts[(j + 1) * seg + i];
        if (o?.emis) this.ego([a, b, c, d], base);
        else this.quad([a, b, c, d], base, f);
      }
    }
  }

  /* ------------------------------ Surfaces -------------------------------- */

  /** Plank floor: staggered boards running into the shop. */
  woodFloor(a: RGB, b: RGB, plank = 0.3): void {
    const { xa, xb, zb, FY } = this;
    const n = Math.max(1, Math.round(this.W / plank));
    const pw = this.W / n;
    for (let i = 0; i < n; i++) {
      const x0 = xa + i * pw;
      let z = zb;
      while (z < 0.01) {
        const len = Math.min(0.01 - z, 1.4 + this.rng() * 1.9);
        const c = mixc(a, b, this.rng());
        this.quad([[x0, FY, z + len], [x0 + pw, FY, z + len], [x0 + pw, FY, z], [x0, FY, z]], c);
        z += len;
      }
    }
  }

  tileFloor(a: RGB, b: RGB, tile: number, checker: boolean): void {
    const { xa, zb, FY } = this;
    const nx = Math.max(1, Math.round(this.W / tile));
    const nz = Math.max(1, Math.round(this.D / tile));
    const tw = this.W / nx;
    const td = this.D / nz;
    for (let i = 0; i < nx; i++) {
      for (let j = 0; j < nz; j++) {
        const x0 = xa + i * tw;
        const c0 = zb + j * td;
        const c = checker ? ((i + j) % 2 ? b : a) : shade(a, 0.94 + 0.12 * this.rng());
        this.quad([[x0, FY, c0 + td], [x0 + tw, FY, c0 + td], [x0 + tw, FY, c0], [x0, FY, c0]], c);
      }
    }
  }

  marbleFloor(a: RGB, b: RGB): void {
    const { xa, xb, zb, FY, W, D } = this;
    this.tileFloor(a, a, 1.6, false);
    // Dark border band and a centre medallion.
    this.quad([[xa, FY + 0.002, -0.35], [xb, FY + 0.002, -0.35], [xb, FY + 0.002, -0.52], [xa, FY + 0.002, -0.52]], b);
    this.quad([[xa, FY + 0.002, zb + 0.52], [xb, FY + 0.002, zb + 0.52], [xb, FY + 0.002, zb + 0.35], [xa, FY + 0.002, zb + 0.35]], b);
    const cx = (xa + xb) / 2;
    const cz = -D * 0.5;
    const rx = Math.min(W * 0.24, 2.2);
    for (let k = 0; k < 12; k++) {
      const a0 = (k / 12) * Math.PI * 2;
      const a1 = ((k + 1) / 12) * Math.PI * 2;
      this.out.tri(
        [this.P(cx, FY + 0.003, cz), this.P(cx + Math.cos(a0) * rx, FY + 0.003, cz + Math.sin(a0) * rx * 0.8), this.P(cx + Math.cos(a1) * rx, FY + 0.003, cz + Math.sin(a1) * rx * 0.8)],
        k % 2 ? b : a,
      );
    }
  }

  carpetFloor(a: RGB, pattern: RGB): void {
    const { xa, xb, zb, FY, D } = this;
    this.quad([[xa, FY, 0.01], [xb, FY, 0.01], [xb, FY, zb], [xa, FY, zb]], a);
    // Diamond lattice + border.
    const mid = (xa + xb) / 2;
    for (let z = zb + 1.0; z < -0.6; z += 1.5) {
      for (let x = xa + 0.9 + ((Math.round(z) & 1) ? 0.6 : 0); x < xb - 0.5; x += 1.8) {
        this.quad([[x - 0.22, FY + 0.002, z], [x, FY + 0.002, z - 0.22], [x + 0.22, FY + 0.002, z], [x, FY + 0.002, z + 0.22]], pattern);
      }
    }
    this.quad([[xa, FY + 0.003, -0.3], [xb, FY + 0.003, -0.3], [xb, FY + 0.003, -0.42], [xa, FY + 0.003, -0.42]], pattern);
    this.quad([[xa, FY + 0.003, zb + 0.9], [xb, FY + 0.003, zb + 0.9], [xb, FY + 0.003, zb + 0.78], [xa, FY + 0.003, zb + 0.78]], pattern);
    void mid;
  }

  ceilGrid(x0: number, x1: number, z0: number, z1: number, base: RGB, f = 1, cell = 1.7): void {
    const nx = Math.max(1, Math.min(24, Math.ceil((x1 - x0) / cell)));
    const nz = Math.max(1, Math.min(12, Math.ceil((z1 - z0) / cell)));
    for (let i = 0; i < nx; i++) {
      for (let j = 0; j < nz; j++) {
        const a = x0 + ((x1 - x0) * i) / nx;
        const b = x0 + ((x1 - x0) * (i + 1)) / nx;
        const c0 = z0 + ((z1 - z0) * j) / nz;
        const c1 = z0 + ((z1 - z0) * (j + 1)) / nz;
        this.quad([[a, this.CH, c0], [a, this.CH, c1], [b, this.CH, c1], [b, this.CH, c0]], base, f);
      }
    }
  }

  wallZ(x0: number, x1: number, y0: number, y1: number, z: number, base: RGB, f = 1, cell = 1.25): void {
    const nx = Math.max(1, Math.min(24, Math.ceil((x1 - x0) / cell)));
    const ny = Math.max(1, Math.min(8, Math.ceil((y1 - y0) / cell)));
    for (let i = 0; i < nx; i++) {
      for (let j = 0; j < ny; j++) {
        const a = x0 + ((x1 - x0) * i) / nx;
        const b = x0 + ((x1 - x0) * (i + 1)) / nx;
        const c0 = y0 + ((y1 - y0) * j) / ny;
        const c1 = y0 + ((y1 - y0) * (j + 1)) / ny;
        this.quad([[a, c0, z], [b, c0, z], [b, c1, z], [a, c1, z]], base, f);
      }
    }
  }

  wallX(z0: number, z1: number, y0: number, y1: number, x: number, base: RGB, f = 1, cell = 1.25): void {
    const nz = Math.max(1, Math.min(12, Math.ceil((z1 - z0) / cell)));
    const ny = Math.max(1, Math.min(8, Math.ceil((y1 - y0) / cell)));
    for (let i = 0; i < nz; i++) {
      for (let j = 0; j < ny; j++) {
        const a = z0 + ((z1 - z0) * i) / nz;
        const b = z0 + ((z1 - z0) * (i + 1)) / nz;
        const c0 = y0 + ((y1 - y0) * j) / ny;
        const c1 = y0 + ((y1 - y0) * (j + 1)) / ny;
        this.quad([[x, c0, a], [x, c0, b], [x, c1, b], [x, c1, a]], base, f);
      }
    }
  }

  /** Room shell: floor, ceiling with cove, back wall with dado, side walls. */
  shell(look: Look): void {
    const { xa, xb, zb, CH, FY } = this;
    if (look.floor === 'wood') this.woodFloor(look.floorA, look.floorB, 0.3);
    else if (look.floor === 'checker') this.tileFloor(look.floorA, look.floorB, look.tile ?? 0.55, true);
    else if (look.floor === 'tile') this.tileFloor(look.floorA, look.floorB, look.tile ?? 0.8, false);
    else if (look.floor === 'marble') this.marbleFloor(look.floorA, look.floorB);
    else this.carpetFloor(look.floorA, look.floorB);
    // Ceiling.
    this.ceilGrid(xa, xb, zb, 0, look.ceil);
    this.box(xa, xb, CH - 0.16, CH - 0.02, zb, zb + 0.16, look.trim);
    this.box(xa, xb, CH - 0.16, CH - 0.02, -0.16, 0, look.trim);
    this.box(xa, xa + 0.16, CH - 0.16, CH - 0.02, zb, 0, look.trim);
    this.box(xb - 0.16, xb, CH - 0.16, CH - 0.02, zb, 0, look.trim);
    // Back wall: dado + field + rail + skirting.
    const wh = look.waist ?? 1.0;
    const zFace = zb + 0.04;
    this.wallZ(xa, xb, FY, FY + wh, zFace, look.wallLow);
    this.wallZ(xa, xb, FY + wh, CH, zFace, look.wall);
    this.box(xa, xb, FY + wh - 0.05, FY + wh + 0.045, zFace, zFace + 0.06, look.trim);
    this.box(xa, xb, FY, FY + 0.16, zFace, zFace + 0.05, look.trim);
    // Picture rail, cornice and pilasters give the back wall depth.
    this.box(xa, xb, FY + wh + 0.045, FY + wh + 0.11, zFace, zFace + 0.04, look.trim);
    this.box(xa, xb, CH - 0.32, CH - 0.16, zFace, zFace + 0.2, look.trim);
    const nPil = Math.max(2, Math.round((xb - xa) / 2.6));
    for (let i = 0; i <= nPil; i++) {
      const px = xa + 0.2 + ((xb - xa - 0.4) * i) / nPil;
      this.box(px - 0.09, px + 0.09, FY + 0.16, CH - 0.32, zFace, zFace + 0.07, look.wallLow);
      this.box(px - 0.13, px + 0.13, FY + 0.16, FY + 0.3, zFace, zFace + 0.1, look.trim);
      this.box(px - 0.13, px + 0.13, CH - 0.46, CH - 0.32, zFace, zFace + 0.1, look.trim);
    }
    // Side walls: dado, rail, skirting, cornice and slim pilasters at regular bays.
    this.wallX(zb, 0, FY, FY + wh, xa + 0.05, look.wallLow);
    this.wallX(zb, 0, FY + wh, CH, xa + 0.05, look.wall);
    this.wallX(zb, 0, FY, FY + wh, xb - 0.05, look.wallLow);
    this.wallX(zb, 0, FY + wh, CH, xb - 0.05, look.wall);
    this.box(xa, xa + 0.07, FY + wh - 0.05, FY + wh + 0.04, zb, 0, look.trim);
    this.box(xb - 0.07, xb, FY + wh - 0.05, FY + wh + 0.04, zb, 0, look.trim);
    this.box(xa, xa + 0.09, FY, FY + 0.16, zb, 0, look.trim);
    this.box(xb - 0.09, xb, FY, FY + 0.16, zb, 0, look.trim);
    this.box(xa, xa + 0.18, CH - 0.32, CH - 0.16, zb, 0, look.trim);
    this.box(xb - 0.18, xb, CH - 0.32, CH - 0.16, zb, 0, look.trim);
    const nBay = Math.max(1, Math.round(-zb / 2.4));
    for (let i = 1; i < nBay; i++) {
      const pz = (zb * i) / nBay;
      this.box(xa + 0.05, xa + 0.14, FY + 0.16, CH - 0.32, pz - 0.09, pz + 0.09, look.wallLow);
      this.box(xb - 0.14, xb - 0.05, FY + 0.16, CH - 0.32, pz - 0.09, pz + 0.09, look.wallLow);
      this.box(xa + 0.05, xa + 0.17, FY + 0.16, FY + 0.28, pz - 0.12, pz + 0.12, look.trim);
      this.box(xb - 0.17, xb - 0.05, FY + 0.16, FY + 0.28, pz - 0.12, pz + 0.12, look.trim);
    }
  }

  /** Ceiling beams along Z (exposed joists). */
  beams(col: RGB, spacing = 1.8, depth = 0.22): void {
    for (let x = this.xa + spacing; x < this.xb - 0.4; x += spacing) {
      this.box(x - 0.09, x + 0.09, this.CH - depth, this.CH - 0.02, this.zb, 0, col);
    }
  }

  /* ------------------------------ Light plan ------------------------------ */

  lampPendant(
    x: number,
    z: number,
    drop: number,
    style: PendantPlan['style'] = 'cone',
    power = 0.75,
    radius = 4.2,
    col: RGB = [1, 0.84, 0.6],
    shade?: RGB,
  ): void {
    x = clampN(x, this.xa + 0.35, this.xb - 0.35);
    z = clampN(z, this.zb + 0.6, -0.35);
    this.fixtures.push({ kind: 'pendant', x, z, drop, style, shade, col });
    this.addLamp(x, this.CH - drop - 0.22, z, radius, power, col);
  }

  lampChandelier(x: number, z: number, y: number, r: number, power = 1.0): void {
    this.fixtures.push({ kind: 'chandelier', x, z, y, r });
    this.addLamp(x, y - 0.1, z, r * 4.2, power, [1, 0.85, 0.62]);
  }

  lampSconce(x: number, y: number, z: number, face: SconcePlan['face'], power = 0.4, radius = 2.8): void {
    this.fixtures.push({ kind: 'sconce', x, y, z, face });
    const px = face === 'left' ? x + 0.3 : face === 'right' ? x - 0.3 : x;
    const pz = face === 'back' ? z + 0.3 : z;
    this.addLamp(px, y + 0.05, pz, radius, power, [1, 0.82, 0.58]);
  }

  /** Soft light without a fixture (screen glow, neon wash, daylight from the shop windows). */
  lampArea(x: number, y: number, z: number, r: number, power: number, col: RGB): void {
    this.addLamp(x, y, z, r, power, col);
  }

  /** Daylight spilling in through the window wall (cool, soft). */
  dayLight(power = 0.42): void {
    for (let x = this.xa + 1.2; x < this.xb; x += 2.8) this.addLamp(x, this.CH * 0.62, -0.5, 5.2, power, [0.86, 0.9, 1.0]);
  }

  /** Draw the visible lamp fixtures planned above. */
  drawFixtures(): void {
    for (const f of this.fixtures) {
      if (f.kind === 'pendant') {
        const yTop = this.CH - 0.04;
        const yS = this.CH - f.drop;
        this.box(f.x - 0.014, f.x + 0.014, yS, yTop, f.z - 0.014, f.z + 0.014, [0.06, 0.05, 0.045]);
        if (f.style === 'globe') {
          this.cyl(f.x, f.z, yS - 0.05, yS + 0.04, 0.085, rgb('#2a221c'), { seg: 10 });
          this.ball(f.x, f.z, yS - 0.2, 0.17, [1.0, 0.9, 0.7], { emis: true, seg: 8, rings: 4 });
        } else if (f.style === 'drum') {
          this.cyl(f.x, f.z, yS - 0.02, yS + 0.03, 0.22, rgb('#26201b'), { seg: 12 });
          this.cyl(f.x, f.z, yS - 0.27, yS - 0.02, 0.2, [1.0, 0.9, 0.72], { seg: 12, emis: true });
        } else if (f.style === 'rim') {
          this.cyl(f.x, f.z, yS - 0.06, yS + 0.02, 0.31, rgb('#1e1a16'), { seg: 14 });
          this.cyl(f.x, f.z, yS - 0.075, yS - 0.06, 0.27, [1.0, 0.88, 0.68], { seg: 14, emis: true });
        } else {
          const sc = f.shade ?? rgb('#231c16');
          this.cyl(f.x, f.z, yS - 0.03, yS + 0.03, 0.06, rgb('#3a2f24'), { seg: 8 });
          this.cyl(f.x, f.z, yS - 0.2, yS - 0.02, 0.22, sc, { seg: 12, rTop: 0.07 });
          this.cyl(f.x, f.z, yS - 0.215, yS - 0.2, 0.125, [1.0, 0.9, 0.68], { seg: 10, emis: true });
          this.ball(f.x, f.z, yS - 0.25, 0.07, [1.0, 0.92, 0.72], { emis: true, seg: 6, rings: 3 });
        }
      } else if (f.kind === 'chandelier') {
        const brass = rgb('#c9a45a');
        this.cyl(f.x, f.z, f.y + 0.12, this.CH - 0.04, 0.03, brass, { seg: 6 });
        this.cyl(f.x, f.z, f.y + 0.2, f.y + 0.3, 0.09, brass, { seg: 10, rTop: 0.16 });
        this.cyl(f.x, f.z, f.y, f.y + 0.1, f.r, brass, { seg: 16, cap: false });
        this.cyl(f.x, f.z, f.y + 0.04, f.y + 0.1, f.r * 0.62, brass, { seg: 14, cap: false });
        const n = Math.max(8, Math.round(f.r * 9));
        for (let i = 0; i < n; i++) {
          const a = (i / n) * Math.PI * 2;
          const bx = f.x + Math.cos(a) * f.r;
          const bz = f.z + Math.sin(a) * f.r;
          this.cyl(bx, bz, f.y - 0.08, f.y + 0.05, 0.035, brass, { seg: 5 });
          this.ball(bx, bz, f.y - 0.12, 0.075, [1.0, 0.9, 0.7], { emis: true, seg: 6, rings: 3 });
          this.box(bx - 0.012, bx + 0.012, f.y - 0.42, f.y - 0.08, bz - 0.012, bz + 0.012, [0.95, 0.85, 0.66], 1);
        }
        this.cyl(f.x, f.z, f.y - 0.18, f.y + 0.06, f.r * 0.2, [1.0, 0.88, 0.66], { seg: 10, emis: true });
      } else {
        const brass = rgb('#c9a45a');
        if (f.face === 'back') {
          const z = this.zb + 0.07;
          this.box(f.x - 0.08, f.x + 0.08, f.y - 0.22, f.y + 0.05, z, z + 0.03, brass);
          this.cyl(f.x, z + 0.1, f.y + 0.02, f.y + 0.17, 0.06, [1.0, 0.88, 0.68], { seg: 8, rTop: 0.11, emis: true });
        } else {
          const dir = f.face === 'left' ? 1 : -1;
          const x = f.face === 'left' ? this.xa + 0.07 : this.xb - 0.07;
          this.box(Math.min(x, x + dir * 0.03), Math.max(x, x + dir * 0.03), f.y - 0.22, f.y + 0.05, f.z - 0.08, f.z + 0.08, brass);
          this.cyl(x + dir * 0.12, f.z, f.y + 0.02, f.y + 0.17, 0.06, [1.0, 0.88, 0.68], { seg: 8, rTop: 0.11, emis: true });
        }
      }
    }
    this.fixtures.length = 0;
  }

  /* --------------------------- Furniture builders ------------------------- */

  stool(x: number, z: number, seatH = 0.74, col: RGB = rgb('#8a2a2c'), metal: RGB = rgb('#2a2622')): void {
    const y = this.FY;
    this.cyl(x, z, y, y + 0.04, 0.2, metal, { seg: 10 });
    this.cyl(x, z, y + 0.04, y + seatH - 0.08, 0.035, metal, { seg: 6 });
    this.cyl(x, z, y + seatH - 0.08, y + seatH, 0.19, col, { seg: 12 });
  }

  chair(x: number, z: number, facing: 'n' | 's' | 'e' | 'w', col: RGB, seat: RGB = rgb('#3a2c20'), leg: RGB = rgb('#1e1814')): void {
    const fx = facing === 'e' ? 1 : facing === 'w' ? -1 : 0;
    const fz = facing === 's' ? 1 : facing === 'n' ? -1 : 0;
    const y = this.FY;
    this.box(x - 0.21, x + 0.21, y + 0.42, y + 0.48, z - 0.21, z + 0.21, seat);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        this.box(x + sx * 0.18 - 0.025, x + sx * 0.18 + 0.025, y, y + 0.42, z + sz * 0.18 - 0.025, z + sz * 0.18 + 0.025, leg);
      }
    }
    const bx = x - fx * 0.2;
    const bz = z - fz * 0.2;
    if (fx !== 0) this.box(Math.min(bx, bx - fx * 0.05), Math.max(bx, bx - fx * 0.05), y + 0.48, y + 0.96, bz - 0.2, bz + 0.2, col);
    else this.box(bx - 0.2, bx + 0.2, y + 0.48, y + 0.96, Math.min(bz, bz - fz * 0.05), Math.max(bz, bz - fz * 0.05), col);
  }

  /** Table with chairs around it and mugs / plates / a book on top. */
  tableSet(x: number, z: number, r: number, top: RGB, leg: RGB, chairs: Array<'n' | 's' | 'e' | 'w'>, chairCol: RGB, items = true, round = true): void {
    const y = this.FY;
    this.cyl(x, z, y, y + 0.03, r * 0.62, leg, { seg: 12 });
    this.cyl(x, z, y + 0.03, y + 0.7, 0.045, leg, { seg: 8 });
    if (round) this.cyl(x, z, y + 0.7, y + 0.75, r, top, { seg: 18 });
    else this.box(x - r, x + r, y + 0.7, y + 0.75, z - r * 0.8, z + r * 0.8, top);
    for (const c of chairs) {
      const dx = c === 'e' ? r + 0.32 : c === 'w' ? -(r + 0.32) : 0;
      const dz = c === 's' ? r * 0.8 + 0.32 : c === 'n' ? -(r * 0.8 + 0.32) : 0;
      const face: 'n' | 's' | 'e' | 'w' = c === 'e' ? 'w' : c === 'w' ? 'e' : c === 's' ? 'n' : 's';
      this.chair(x + dx, z + dz, face, chairCol);
    }
    if (items) {
      this.cyl(x + r * 0.28, z + 0.06, y + 0.75, y + 0.87, 0.04, rgb('#ece6da'), { seg: 8, rTop: 0.05 });
      this.cyl(x - r * 0.32, z - 0.08, y + 0.75, y + 0.765, 0.13, rgb('#e4ddd0'), { seg: 12 });
      this.box(x - r * 0.25, x + r * 0.25, y + 0.75, y + 0.78, z - r * 0.52 - 0.01, z - r * 0.52 + 0.17, rgb('#8a3a32'));
    }
  }

  /** Shelving unit with goods: boxes, bottles, stacked or folded items. */
  shelf(
    x0: number,
    x1: number,
    y0: number,
    y1: number,
    zBack: number,
    goods: RGB[],
    o?: { levels?: number; depth?: number; back?: RGB; board?: RGB; kind?: 'box' | 'bottle' | 'stack' | 'folded'; glass?: boolean },
  ): void {
    if (x1 - x0 < 0.35) return;
    y1 = Math.min(y1, this.CH - 0.12);
    const depth = o?.depth ?? 0.34;
    const levels = Math.max(1, o?.levels ?? 4);
    const board = o?.board ?? rgb('#5a3c26');
    const back = o?.back ?? shade(board, 0.55);
    const kind = o?.kind ?? 'box';
    if (o?.glass) {
      this.boxE(x0 + 0.08, x1 - 0.08, y0 + 0.06, y1 - 0.06, zBack + 0.03, zBack + 0.045, [0.3, 0.26, 0.2]);
    } else {
      this.box(x0, x1, y0, y1, zBack, zBack + 0.05, back);
    }
    this.box(x0, x0 + 0.05, y0, y1, zBack, zBack + depth, board);
    this.box(x1 - 0.05, x1, y0, y1, zBack, zBack + depth, board);
    this.box(x0, x1, y1 - 0.04, y1, zBack, zBack + depth + 0.03, board, 1.08);
    const lh = (y1 - y0 - 0.04) / levels;
    for (let l = 0; l < levels; l++) {
      const yb = y0 + l * lh;
      if (l > 0) this.box(x0, x1, yb, yb + 0.035, zBack + 0.05, zBack + depth, board);
      const gy = yb + (l > 0 ? 0.035 : 0.0);
      const room = lh - 0.07;
      let gx = x0 + 0.1;
      const end = x1 - 0.1;
      let guard = 80;
      while (gx < end - 0.06 && guard-- > 0) {
        const col = goods[Math.floor(this.rng() * goods.length) % goods.length];
        if (kind === 'bottle') {
          const gw = 0.075;
          if (gx + gw > end) break;
          const bh = room * (0.6 + this.rng() * 0.3);
          const bx = gx + gw / 2;
          this.cyl(bx, zBack + depth - 0.13, gy, gy + bh * 0.64, gw * 0.42, col, { seg: 6 });
          this.cyl(bx, zBack + depth - 0.13, gy + bh * 0.64, gy + bh, gw * 0.2, shade(col, 0.8), { seg: 5, cap: false });
          gx += gw + 0.02;
        } else if (kind === 'folded') {
          const gw = 0.24 + this.rng() * 0.08;
          if (gx + gw > end) break;
          const n = 2 + Math.floor(this.rng() * 3);
          for (let k = 0; k < n; k++) {
            this.box(gx, gx + gw, gy + k * 0.055, gy + k * 0.055 + 0.052, zBack + depth - 0.42, zBack + depth - 0.08, k === n - 1 ? col : shade(col, 0.86 + 0.1 * (k % 2)));
          }
          gx += gw + 0.04;
        } else if (kind === 'stack') {
          const gw = 0.19 + this.rng() * 0.08;
          if (gx + gw > end) break;
          let yy = gy;
          const n = 2 + Math.floor(this.rng() * 3);
          for (let k = 0; k < n; k++) {
            this.box(gx + k * 0.01, gx + gw - k * 0.012, yy, yy + 0.05, zBack + depth - 0.3, zBack + depth - 0.06, k % 2 ? col : shade(col, 0.82));
            yy += 0.052;
          }
          gx += gw + 0.03;
        } else {
          const gw = 0.09 + this.rng() * 0.11;
          if (gx + gw > end) break;
          const gh = room * (0.36 + this.rng() * 0.5);
          const gd = depth * (0.6 + this.rng() * 0.3);
          this.box(gx, gx + gw, gy, gy + gh, zBack + depth - gd, zBack + depth - 0.03, col);
          gx += gw + 0.022;
        }
      }
    }
  }

  /** Glass-door refrigerator bank with glowing interior shelves. */
  fridge(x0: number, x1: number, y0: number, y1: number, zBack: number, doors: number, glow: RGB, body: RGB = rgb('#2c3438')): void {
    if (x1 - x0 < 0.5) return;
    y1 = Math.min(y1, this.CH - 0.12);
    const depth = 0.62;
    const dw = (x1 - x0) / doors;
    this.box(x0, x1, y0, y0 + 0.12, zBack, zBack + depth, body);
    this.box(x0, x1, y1 - 0.14, y1, zBack, zBack + depth, body);
    this.box(x0, x0 + 0.07, y0, y1, zBack, zBack + depth, body);
    this.box(x1 - 0.07, x1, y0, y1, zBack, zBack + depth, body);
    for (let d = 1; d < doors; d++) {
      const px = x0 + d * dw;
      this.box(px - 0.045, px + 0.045, y0 + 0.12, y1 - 0.14, zBack + depth - 0.1, zBack + depth, body);
    }
    const cols = [rgb('#e8c05a'), rgb('#d65a4a'), rgb('#6ab07a'), rgb('#7ab0d8'), rgb('#f0ead8'), rgb('#d88a4a')];
    for (let d = 0; d < doors; d++) {
      const gx0 = x0 + d * dw + 0.09;
      const gx1 = x0 + (d + 1) * dw - 0.09;
      // glowing interior back
      this.ego(
        [[gx0, y0 + 0.16, zBack + 0.07], [gx1, y0 + 0.16, zBack + 0.07], [gx1, y1 - 0.16, zBack + 0.07], [gx0, y1 - 0.16, zBack + 0.07]],
        shade(glow, 0.62),
      );
      const levels = Math.max(2, Math.round((y1 - y0 - 0.3) / 0.46));
      for (let l = 0; l < levels; l++) {
        const yb = y0 + 0.14 + ((y1 - y0 - 0.3) * l) / levels;
        this.box(gx0, gx1, yb, yb + 0.03, zBack + 0.1, zBack + depth - 0.12, body);
        const nb = Math.max(2, Math.min(7, Math.floor((gx1 - gx0) / 0.14)));
        for (let i = 0; i < nb; i++) {
          const bx = gx0 + 0.05 + (i * (gx1 - gx0 - 0.12)) / Math.max(1, nb - 1);
          this.cyl(bx, zBack + depth - 0.28, yb + 0.03, yb + 0.27, 0.038, cols[(i + l + d) % cols.length], { seg: 6 });
        }
      }
      // door glass edge highlights and handle
      const zf = zBack + depth + 0.02;
      this.ego([[gx0 + 0.03, y0 + 0.2, zf], [gx0 + 0.09, y0 + 0.2, zf], [gx0 + 0.14, y1 - 0.2, zf], [gx0 + 0.08, y1 - 0.2, zf]], [0.62, 0.72, 0.76]);
      this.box(gx1 - 0.06, gx1 - 0.025, (y0 + y1) / 2 - 0.38, (y0 + y1) / 2 + 0.24, zBack + depth, zBack + depth + 0.05, rgb('#c8ccd0'));
    }
  }

  /** Shop counter with decorated front, toe kick and overhanging top. */
  counter(
    x0: number,
    x1: number,
    zFront: number,
    o: { d?: number; h?: number; body: RGB; top: RGB; style?: 'panel' | 'wood' | 'tile' | 'checker' | 'brick' | 'plain'; toe?: RGB; topT?: number },
  ): void {
    if (x1 - x0 < 0.25) return;
    const d = o.d ?? 0.62;
    const h = o.h ?? 0.95;
    const y = this.FY;
    const z0 = zFront - d;
    const body = o.body;
    const style = o.style ?? 'panel';
    const toe = o.toe ?? rgb('#1a1410');
    this.box(x0 + 0.03, x1 - 0.03, y, y + 0.1, z0 + 0.05, zFront - 0.04, toe);
    this.box(x0, x1, y + 0.1, y + h, z0, zFront, body);
    this.box(x0 - 0.03, x1 + 0.03, y + h, y + h + (o.topT ?? 0.055), z0 - 0.03, zFront + 0.05, o.top, 1.05);
    const zf = zFront + 0.012;
    if (style === 'panel') {
      const bays = Math.max(1, Math.round((x1 - x0) / 1.1));
      const bw = (x1 - x0) / bays;
      for (let i = 0; i < bays; i++) {
        const a = x0 + i * bw + 0.09;
        const b = x0 + (i + 1) * bw - 0.09;
        this.box(a, b, y + 0.2, y + h - 0.07, zf, zf + 0.018, shade(body, 0.72));
        this.box(a + 0.04, b - 0.04, y + 0.25, y + h - 0.12, zf + 0.018, zf + 0.028, shade(body, 1.12));
      }
    } else if (style === 'tile' || style === 'checker') {
      const nx = Math.max(2, Math.round((x1 - x0) / 0.3));
      const ny = Math.max(2, Math.round((h - 0.1) / 0.3));
      for (let i = 0; i < nx; i++) {
        for (let j = 0; j < ny; j++) {
          const a = x0 + ((x1 - x0) * i) / nx;
          const b = x0 + ((x1 - x0) * (i + 1)) / nx;
          const c0 = y + 0.1 + ((h - 0.1) * j) / ny;
          const c1 = y + 0.1 + ((h - 0.1) * (j + 1)) / ny;
          const cc = style === 'checker' ? ((i + j) % 2 ? o.body : o.top) : shade(o.body, (i + j) % 2 ? 1.0 : 0.88);
          this.quad([[a + 0.012, c0 + 0.012, zf], [b - 0.012, c0 + 0.012, zf], [b - 0.012, c1 - 0.012, zf], [a + 0.012, c1 - 0.012, zf]], cc);
        }
      }
    } else if (style === 'brick') {
      const rows = Math.max(3, Math.round((h - 0.1) / 0.2));
      for (let j = 0; j < rows; j++) {
        const c0 = y + 0.1 + ((h - 0.1) * j) / rows;
        const c1 = y + 0.1 + ((h - 0.1) * (j + 1)) / rows;
        const off = j % 2 ? 0.34 : 0;
        for (let a = x0 + 0.02 - off; a < x1 - 0.02; a += 0.68) {
          const aa = Math.max(x0 + 0.02, a);
          const bb = Math.min(x1 - 0.02, a + 0.64);
          if (bb - aa < 0.05) continue;
          this.quad([[aa, c0 + 0.012, zf], [bb, c0 + 0.012, zf], [bb, c1 - 0.012, zf], [aa, c1 - 0.012, zf]], shade(o.body, 0.82 + 0.3 * this.rng()));
        }
      }
    } else if (style === 'wood') {
      const strips = Math.max(3, Math.round((x1 - x0) / 0.34));
      for (let i = 0; i < strips; i++) {
        const a = x0 + ((x1 - x0) * i) / strips;
        const b = x0 + ((x1 - x0) * (i + 1)) / strips;
        this.quad([[a + 0.01, y + 0.12, zf], [b - 0.01, y + 0.12, zf], [b - 0.01, y + h - 0.02, zf], [a + 0.01, y + h - 0.02, zf]], shade(o.body, 0.86 + 0.26 * this.rng()));
      }
    }
  }

  /** Back-lit glass display case (pastries, cakes, deli, pizza slices). */
  displayCase(
    x0: number, x1: number, yBase: number, yTop: number, z0: number, z1: number,
    items: RGB[],
    o?: { levels?: number; glow?: RGB; frame?: RGB; kind?: 'box' | 'cake' | 'bottle' },
  ): void {
    if (x1 - x0 < 0.3 || yTop - yBase < 0.2) return;
    const frame = o?.frame ?? rgb('#b08a4c');
    const glow = o?.glow ?? [1.0, 0.86, 0.62];
    const levels = Math.max(1, o?.levels ?? 2);
    const kind = o?.kind ?? 'box';
    const yb = yBase + 0.04;
    // glowing back panel
    this.ego([[x0 + 0.04, yb, z0 + 0.015], [x1 - 0.04, yb, z0 + 0.015], [x1 - 0.04, yTop - 0.04, z0 + 0.015], [x0 + 0.04, yTop - 0.04, z0 + 0.015]], shade(glow, 0.5));
    this.box(x0, x1, yBase, yb, z0, z1, frame);
    this.box(x0, x1, yTop - 0.035, yTop, z0, z1, frame, 1.05);
    for (const px of [x0, x1 - 0.035]) this.box(px, px + 0.035, yb, yTop - 0.035, z1 - 0.035, z1 + 0.005, frame);
    for (const px of [x0, x0 + 0.035]) this.box(px, px + 0.035, yb, yTop - 0.035, z0, z0 + 0.035, frame);
    for (const px of [x1 - 0.035, x1]) this.box(px - 0.035, px, yb, yTop - 0.035, z0, z0 + 0.035, frame);
    const lh = (yTop - 0.05 - yb) / levels;
    for (let l = 0; l < levels; l++) {
      const ys = yb + l * lh;
      if (l > 0) this.box(x0 + 0.035, x1 - 0.035, ys, ys + 0.022, z0 + 0.04, z1 - 0.045, [0.72, 0.69, 0.63], 0.9);
      const gy = ys + (l > 0 ? 0.022 : 0);
      let gx = x0 + 0.1;
      const zc = (z0 + z1) / 2;
      let guard = 60;
      while (gx < x1 - 0.12 && guard-- > 0) {
        const col = items[Math.floor(this.rng() * items.length) % items.length];
        if (kind === 'cake') {
          const rr = 0.085 + this.rng() * 0.035;
          if (gx + rr * 2 > x1 - 0.06) break;
          this.cyl(gx + rr, zc, gy, gy + 0.06, rr, rgb('#e9e2d2'), { seg: 10 });
          this.cyl(gx + rr, zc, gy + 0.06, gy + 0.12, rr, col, { seg: 10 });
          this.cyl(gx + rr, zc, gy + 0.12, gy + 0.14, rr * 0.94, rgb('#f4eee2'), { seg: 10 });
          this.ball(gx + rr, zc, gy + 0.16, 0.028, rgb('#d64a4a'), { emis: true, seg: 5, rings: 3 });
          gx += rr * 2 + 0.05;
        } else if (kind === 'bottle') {
          if (gx + 0.07 > x1 - 0.06) break;
          const bh = Math.min(lh * 0.7, 0.26 + this.rng() * 0.08);
          this.cyl(gx + 0.035, zc, gy, gy + bh * 0.65, 0.032, col, { seg: 6 });
          this.cyl(gx + 0.035, zc, gy + bh * 0.65, gy + bh, 0.014, shade(col, 0.85), { seg: 5, cap: false });
          gx += 0.1;
        } else {
          const gw = 0.13 + this.rng() * 0.08;
          if (gx + gw > x1 - 0.06) break;
          const gh = Math.min(lh * 0.66, 0.07 + this.rng() * 0.07);
          this.box(gx, gx + gw, gy, gy + gh, zc - 0.085, zc + 0.085, col);
          gx += gw + 0.04;
        }
      }
    }
    // glass sheen bands on the front
    const zf = z1 + 0.008;
    const sheen: RGB = [0.58, 0.66, 0.7];
    this.ego([[x0 + 0.07, yTop - 0.06, zf], [x0 + 0.17, yTop - 0.06, zf], [x0 + 0.32, yb + 0.02, zf], [x0 + 0.22, yb + 0.02, zf]], sheen);
    this.ego([[x1 - 0.36, yTop - 0.06, zf], [x1 - 0.32, yTop - 0.06, zf], [x1 - 0.18, yb + 0.02, zf], [x1 - 0.22, yb + 0.02, zf]], shade(sheen, 0.8));
  }

  /** Potted plant with a spread of leaf clumps. */
  plant(x: number, z: number, s = 1, pot: RGB = rgb('#8a5a3c'), leaf: RGB = rgb('#3d7346'), leaf2: RGB = rgb('#5a9056')): void {
    const y = this.FY;
    const cx = clampN(x, this.xa + 0.3 * s, this.xb - 0.3 * s);
    this.cyl(cx, z, y, y + 0.42 * s, 0.17 * s, pot, { seg: 10, rTop: 0.21 * s });
    this.cyl(cx, z, y + 0.42 * s, y + 0.92 * s, 0.035 * s, rgb('#4a3826'), { seg: 6 });
    const n = 6;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + 0.4;
      const rr = 0.22 * s * (0.75 + 0.35 * this.rng());
      this.ball(cx + Math.cos(a) * rr, z + Math.sin(a) * rr * 0.75, y + (1.0 + 0.14 * (i % 2)) * s + rr * 0.4, 0.23 * s * (0.8 + 0.3 * this.rng()), i % 2 ? leaf : leaf2, { seg: 6, rings: 4 });
    }
    this.ball(cx, z, y + 1.36 * s, 0.26 * s, leaf2, { seg: 6, rings: 4 });
  }

  /** Person (legs, torso, arms, neck, head, hair, optional dress and long hair). */
  person(x: number, z: number, o?: { h?: number; coat?: RGB; pants?: RGB; skin?: RGB; hair?: RGB; dress?: boolean; hairLong?: boolean }): void {
    const H = (o?.h ?? 1.7) * (0.95 + 0.08 * this.rng());
    const y = this.FY;
    const coat = o?.coat ?? rgb(['#2c3e55', '#5a2c2c', '#3d4a3a', '#1f2228', '#7a5a3a', '#5a3a5c', '#8a6a4a'][Math.floor(this.rng() * 7) % 7]);
    const pants = o?.pants ?? rgb(['#1f222a', '#2a2c36', '#3a3228', '#20242c'][Math.floor(this.rng() * 4) % 4]);
    const skin = o?.skin ?? rgb(['#d6a57c', '#b9835c', '#8a5a3a', '#e2b48e', '#6a452e'][Math.floor(this.rng() * 5) % 5]);
    const hair = o?.hair ?? rgb(['#2a1e18', '#4a3626', '#141210', '#6a5a4a', '#8a6a3a'][Math.floor(this.rng() * 5) % 5]);
    const cx = clampN(x, this.xa + 0.32, this.xb - 0.32);
    const dress = o?.dress ?? false;
    const hip = y + H * 0.48;
    if (dress) {
      for (const sx of [-0.08, 0.08]) {
        this.cyl(cx + sx, z, y, y + H * 0.5, 0.045, pants, { seg: 6 });
        this.box(cx + sx - 0.05, cx + sx + 0.05, y, y + 0.07, z - 0.05, z + 0.14, rgb('#15120f'));
      }
      this.cyl(cx, z, y + H * 0.46, y + H * 0.84, 0.2, coat, { seg: 9, rTop: 0.13 });
    } else {
      for (const sx of [-0.09, 0.09]) {
        this.cyl(cx + sx, z, y, hip, 0.068, pants, { seg: 6 });
        this.box(cx + sx - 0.06, cx + sx + 0.06, y, y + 0.08, z - 0.05, z + 0.14, rgb('#15120f'));
      }
      this.box(cx - 0.21, cx + 0.21, hip, y + H * 0.82, z - 0.12, z + 0.12, coat);
    }
    for (const sx of [-1, 1]) this.box(cx + sx * 0.25 - 0.05, cx + sx * 0.25 + 0.05, y + H * 0.5, y + H * 0.8, z - 0.08, z + 0.08, coat);
    this.cyl(cx, z, y + H * 0.82, y + H * 0.87, 0.055, skin, { seg: 6 });
    this.ball(cx, z, y + H * 0.925, 0.105, skin, { seg: 8, rings: 5 });
    this.ball(cx, z - 0.02, y + H * 0.95, 0.112, hair, { seg: 8, rings: 4 });
    if (o?.hairLong) this.box(cx - 0.13, cx + 0.13, y + H * 0.74, y + H * 0.97, z - 0.15, z - 0.05, hair);
  }

  /** Pleated curtain / velvet drape. */
  drape(x0: number, x1: number, y0: number, y1: number, z: number, a: RGB, b: RGB, folds?: number): void {
    if (x1 - x0 < 0.3) return;
    const n = folds ?? Math.max(3, Math.round((x1 - x0) / 0.3));
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const xa2 = x0 + i * w;
      const xb2 = xa2 + w * 0.8;
      const zf = z + 0.05 + 0.04 * (i % 2 ? 1 : -1);
      this.box(xa2, xb2, y0, y1, z, Math.min(0.02, zf), i % 2 ? a : b);
    }
    this.box(x0 - 0.05, x1 + 0.05, y1, y1 + 0.09, z, Math.min(0.02, z + 0.12), rgb('#b08a4c'));
  }

  /** Flat disc in the XY plane at fixed z (signs, picture motifs, clocks). */
  discXY(x: number, y: number, z: number, r: number, c: RGB, f = 1, emis = false, seg = 12): void {
    for (let i = 0; i < seg; i++) {
      const a0 = (i / seg) * Math.PI * 2;
      const a1 = ((i + 1) / seg) * Math.PI * 2;
      const p: Array<[number, number, number]> = [
        [x, y, z],
        [x + Math.cos(a0) * r, y + Math.sin(a0) * r, z],
        [x + Math.cos(a1) * r, y + Math.sin(a1) * r, z],
      ];
      if (emis) this.out.tri(p.map((q) => this.P(q[0], q[1], q[2])), c);
      else {
        const cols: RGB[] = p.map((q) => {
          const l = this.light(q[0], q[1], q[2]);
          return [c[0] * l[0] * f, c[1] * l[1] * f, c[2] * l[2] * f];
        });
        this.out.tri(p.map((q) => this.P(q[0], q[1], q[2])), cols);
      }
    }
  }

  /** Framed wall art / back-lit poster with an abstract composition. */
  art(x: number, y: number, z: number, w: number, h: number, cols: RGB[], o?: { frame?: RGB; style?: number; glow?: boolean }): void {
    const fr = o?.frame ?? rgb('#2a2118');
    const style = o?.style ?? 0;
    const zf = z + 0.035;
    this.box(x - w / 2 - 0.06, x - w / 2, y - h / 2 - 0.06, y + h / 2 + 0.06, z, zf + 0.03, fr);
    this.box(x + w / 2, x + w / 2 + 0.06, y - h / 2 - 0.06, y + h / 2 + 0.06, z, zf + 0.03, fr);
    this.box(x - w / 2, x + w / 2, y + h / 2, y + h / 2 + 0.06, z, zf + 0.03, fr);
    this.box(x - w / 2, x + w / 2, y - h / 2 - 0.06, y - h / 2, z, zf + 0.03, fr);
    const zq = zf + 0.012;
    const f = o?.glow ? 1.5 : 1.2;
    this.quad([[x - w / 2, y - h / 2, zq], [x + w / 2, y - h / 2, zq], [x + w / 2, y + h / 2, zq], [x - w / 2, y + h / 2, zq]], cols[0], f);
    const zs = zq - 0.008;
    if (style === 0) {
      this.discXY(x + w * 0.14, y + h * 0.12, zs, Math.min(w, h) * 0.22, cols[1], f * 1.15);
      this.quad([[x - w / 2, y - h / 2, zs], [x + w / 2, y - h / 2, zs], [x + w / 2, y - h * 0.16, zs], [x - w / 2, y - h * 0.04, zs]], cols[2], f);
    } else if (style === 1) {
      this.quad([[x - w * 0.32, y - h * 0.4, zs], [x - w * 0.04, y - h * 0.42, zs], [x - w * 0.01, y + h * 0.12, zs], [x - w * 0.34, y + h * 0.16, zs]], cols[1], f * 1.1);
      this.quad([[x + w * 0.06, y - h * 0.38, zs], [x + w * 0.33, y - h * 0.36, zs], [x + w * 0.3, y + h * 0.18, zs], [x + w * 0.05, y + h * 0.14, zs]], cols[2], f * 1.1);
    } else {
      this.quad([[x - w * 0.35, y + h * 0.12, zs], [x + w * 0.35, y + h * 0.12, zs], [x + w * 0.35, y + h * 0.26, zs], [x - w * 0.35, y + h * 0.26, zs]], cols[1], f * 1.3);
      this.quad([[x - w * 0.27, y - h * 0.26, zs], [x + w * 0.27, y - h * 0.26, zs], [x + w * 0.27, y - h * 0.2, zs], [x - w * 0.27, y - h * 0.2, zs]], cols[2], f * 1.3);
      this.quad([[x - w * 0.2, y - h * 0.34, zs], [x + w * 0.2, y - h * 0.34, zs], [x + w * 0.2, y - h * 0.31, zs], [x - w * 0.2, y - h * 0.31, zs]], cols[2], f * 1.15);
    }
  }

  /** Glowing neon tube sign (frame + abstract lettering bars). */
  neon(x: number, y: number, z: number, w: number, h: number, c: RGB, kind = 0): void {
    const t = 0.035;
    const zf = z + 0.05;
    const bars: Array<[number, number, number, number]> = kind === 0
      ? [[-0.42, 0.0, 0.36, t], [0.0, 0.16, 0.3, t], [0.0, -0.16, 0.3, t], [0.0, 0.0, t, 0.22]]
      : kind === 1
        ? [[-0.3, 0.14, 0.5, t], [-0.3, 0.0, 0.4, t], [-0.3, -0.14, 0.5, t], [0.3, 0.0, t, 0.26]]
        : [[0, 0.24, 0.6, t], [0, -0.24, 0.6, t], [-0.28, 0, t, 0.44], [0.28, 0, t, 0.44]];
    for (const [bx, by, bw, bh] of bars) {
      const cx = x + bx * w;
      const cy = y + by * h;
      this.ego(
        [[cx - bw * w * 0.5, cy - bh * h * 0.5, zf], [cx + bw * w * 0.5, cy - bh * h * 0.5, zf], [cx + bw * w * 0.5, cy + bh * h * 0.5, zf], [cx - bw * w * 0.5, cy + bh * h * 0.5, zf]],
        c,
      );
    }
  }

  /** Wide staircase rising toward the back wall with a red runner and brass rail. */
  stairsUp(x0: number, x1: number, zFront: number, steps: number, rise: number, run: number, tread: RGB, runner: RGB, rail = true): void {
    const y = this.FY;
    const n = Math.max(1, Math.min(steps, Math.floor((this.CH - 0.5 - y) / rise)));
    for (let i = 0; i < n; i++) {
      const top = y + (i + 1) * rise;
      this.box(x0, x1, y, top, zFront - (i + 1) * run, zFront - i * run, tread, 0.96);
      const rw = Math.min(0.9, (x1 - x0) * 0.34);
      const xm = (x0 + x1) / 2;
      this.quad([[xm - rw, top + 0.004, zFront - i * run], [xm + rw, top + 0.004, zFront - i * run], [xm + rw, top + 0.004, zFront - (i + 1) * run], [xm - rw, top + 0.004, zFront - (i + 1) * run]], runner, 1.05);
      if (rail) {
        for (const px of [x0 + 0.06, x1 - 0.06]) {
          this.cyl(px, zFront - i * run - run * 0.5, top, top + 0.82, 0.03, rgb('#c9a45a'), { seg: 6 });
        }
      }
    }
    if (rail) {
      for (const px of [x0 + 0.06, x1 - 0.06]) {
        const yA = y + rise + 0.84;
        const yB = y + n * rise + 0.84;
        this.quad([[px - 0.035, yA, zFront], [px + 0.035, yA, zFront], [px + 0.035, yB, zFront - n * run], [px - 0.035, yB, zFront - n * run]], rgb('#c9a45a'), 1.1);
      }
    }
  }
}

/* ------------------------------ Theme halls ------------------------------ */

function buildCafe(h: Hall): void {
  const { xa, xb, zb, W, FY } = h;
  const barX0 = xa + 0.35;
  const barX1 = xa + Math.max(3.0, Math.min(W - 0.5, W * 0.56));
  const barZ = Math.max(zb + 2.0, -5.2);
  h.dayLight(0.4);
  const nBar = Math.max(2, Math.round((barX1 - barX0) / 1.6));
  for (let i = 0; i < nBar; i++) h.lampPendant(barX0 + ((i + 0.5) * (barX1 - barX0)) / nBar, barZ - 0.1, 0.82, 'cone', 0.62, 3.8, [1, 0.82, 0.56], rgb('#7a2f22'));
  const tables: Array<[number, number]> = [];
  const tx0 = Math.min(xb - 0.9, barX1 + 1.35);
  for (let row = 0; row < 2; row++) {
    const z = -3.0 - row * 2.2;
    if (z < zb + 1.7) continue;
    for (let x = tx0 + (row ? 0.9 : 0); x < xb - 0.6; x += 2.35) tables.push([x, z]);
  }
  for (const [tx, tz] of tables) h.lampPendant(tx, tz, 1.05, 'globe', 0.5, 3.1);
  const nW = Math.max(2, Math.round(W / 3.4));
  for (let i = 0; i < nW; i++) h.lampPendant(xa + ((i + 0.5) * W) / nW, -1.35, 0.62, 'drum', 0.36, 2.7, [1, 0.84, 0.6]);
  h.shell({ floor: 'wood', floorA: rgb('#7c5330'), floorB: rgb('#6a4526'), wall: rgb('#c9996a'), wallLow: rgb('#5c3c26'), trim: rgb('#3a2618'), ceil: rgb('#e9dcc4'), waist: 1.05 });
  // Back bar: shelves, menu, counter, espresso machine, grinder, pastry case.
  h.shelf(barX0 + 0.1, barX1 - 0.1, FY + 1.45, h.CH - 0.45, zb + 0.08, [rgb('#efe4cc'), rgb('#d8b48a'), rgb('#8aa86a'), rgb('#c98a5a'), rgb('#e6c05a'), rgb('#6a8aa8')], { levels: 3, depth: 0.3, kind: 'box', board: rgb('#4a2f1e'), back: rgb('#2c1c12') });
  h.counter(barX0, barX1, barZ, { d: 0.72, h: 0.96, body: rgb('#4a2f1e'), top: rgb('#dcc6a2'), style: 'panel', toe: rgb('#1e1612') });
  const ctop = FY + 0.96 + 0.055;
  const mx = barX0 + 0.5;
  h.box(mx, mx + 0.9, ctop, ctop + 0.5, barZ - 0.58, barZ - 0.2, rgb('#8a8f96'));
  h.boxE(mx + 0.07, mx + 0.25, ctop + 0.2, ctop + 0.4, barZ - 0.2, barZ - 0.17, rgb('#ffd28a', 1.3));
  h.boxE(mx + 0.65, mx + 0.83, ctop + 0.2, ctop + 0.4, barZ - 0.2, barZ - 0.17, rgb('#ffd28a', 1.3));
  h.box(mx + 0.28, mx + 0.32, ctop, ctop + 0.12, barZ - 0.17, barZ - 0.07, rgb('#2a2622'));
  h.box(mx + 0.56, mx + 0.6, ctop, ctop + 0.12, barZ - 0.17, barZ - 0.07, rgb('#2a2622'));
  for (const dx of [0.16, 0.34, 0.52]) h.cyl(mx + dx, barZ - 0.3, ctop + 0.5, ctop + 0.56, 0.05, rgb('#e8e2d6'), { seg: 8 });
  h.box(mx + 1.04, mx + 1.3, ctop, ctop + 0.42, barZ - 0.56, barZ - 0.3, rgb('#1e1c1a'));
  h.cyl(mx + 1.17, barZ - 0.43, ctop + 0.42, ctop + 0.64, 0.09, rgb('#3a2a1e'), { seg: 8, rTop: 0.12 });
  const pcX0 = Math.min(mx + 1.5, barX1 - 1.35);
  if (barX1 - 1.3 - pcX0 > 0.6) {
    h.displayCase(pcX0, barX1 - 0.18, ctop, ctop + 0.56, barZ - 0.62, barZ - 0.12, [rgb('#e8b25e'), rgb('#c97a3a'), rgb('#f0d8a8'), rgb('#d64a3a'), rgb('#7a4a2a'), rgb('#f2e6c8')], { levels: 2, frame: rgb('#b08a4c'), kind: 'cake' });
  }
  h.box(barX1 - 0.88, barX1 - 0.24, ctop, ctop + 0.14, barZ - 0.52, barZ - 0.22, rgb('#22201e'));
  h.boxE(barX1 - 0.84, barX1 - 0.58, ctop + 0.14, ctop + 0.34, barZ - 0.5, barZ - 0.24, rgb('#ffcf8a', 1.2));
  // Back wall right of the bar: menu board, retail shelves, small fridge.
  const rx0 = barX1 + 0.45;
  const rx1 = xb - 0.35;
  if (rx1 - rx0 > 1.2) {
    h.art((rx0 + rx1) / 2, 2.95, zb + 0.06, Math.min(2.2, (rx1 - rx0) * 0.6), 0.8, [rgb('#1d1a16'), rgb('#d9c7a2'), rgb('#c9855a')], { frame: rgb('#2a1c12'), style: 2, glow: true });
    h.shelf(rx0, Math.min(rx1, rx0 + (rx1 - rx0) * 0.54), FY + 0.1, FY + 1.9, zb + 0.08, [rgb('#e9dcc2'), rgb('#caa36a'), rgb('#d67b52'), rgb('#3a2c22')], { levels: 3, depth: 0.42, kind: 'stack', board: rgb('#4a2f1e'), back: rgb('#2c1c12') });
    h.fridge(rx0 + (rx1 - rx0) * 0.54 + 0.15, rx1, FY, FY + 1.95, zb + 0.1, 2, [1.0, 0.9, 0.72], rgb('#2a2622'));
  }
  // Window bar along the glass with stools and cups.
  const wbX0 = xa + 0.4;
  const wbX1 = xb - 0.4;
  h.counter(wbX0, wbX1, -0.85, { d: 0.36, h: 1.02, body: rgb('#6a4526'), top: rgb('#dcc6a2'), style: 'wood', toe: rgb('#3a2618') });
  const wtop = FY + 1.02 + 0.055;
  const nS = Math.max(2, Math.floor((wbX1 - wbX0) / 0.85));
  for (let i = 0; i < nS; i++) {
    const sx = wbX0 + ((i + 0.5) * (wbX1 - wbX0)) / nS;
    h.stool(sx, -0.48, 0.76, i % 2 ? rgb('#7a2f22') : rgb('#2f4a3a'));
    if (i % 2 === 0) h.cyl(sx + 0.24, -0.68, wtop, wtop + 0.11, 0.04, rgb('#ece6da'), { seg: 8, rTop: 0.05 });
  }
  h.plant(barX1 + 0.55, -1.0, 0.8, rgb('#3a2c22'), rgb('#3d7346'), rgb('#5a9056'));
  h.plant(xb - 0.55, zb + 0.6, 1.0, rgb('#8a5a3c'), rgb('#3d7346'), rgb('#5a9056'));
  for (const [tx, tz] of tables) h.tableSet(tx, tz, 0.38, rgb('#d6b98c'), rgb('#1e1814'), tz > -4 ? ['w', 'e'] : ['n', 's'], rgb('#4a2f1e'));
  h.person(barX0 + (barX1 - barX0) * 0.62, barZ - 1.02, { coat: rgb('#3a2620'), h: 1.68 });
  if (tables.length) h.person(tables[0][0] + 0.66, tables[0][1] + 0.05, { h: 1.62, coat: rgb('#31465c'), hairLong: true, dress: true });
  if (tables.length > 1) h.person(tables[1][0] - 0.64, tables[1][1], { h: 1.72, coat: rgb('#5a2c2c') });
  h.person(xa + W * 0.34, -0.42, { h: 1.66, coat: rgb('#3d4a3a') });
  h.drawFixtures();
}

function buildDeli(h: Hall): void {
  const { xa, xb, zb, W, D, FY } = h;
  h.dayLight(0.36);
  const rows = D > 8.4 ? 3 : 2;
  for (let r = 0; r < rows; r++) {
    const z = -1.4 - (r * (D - 2.4)) / Math.max(1, rows - 1);
    const n = Math.max(2, Math.round(W / 3.0));
    for (let i = 0; i < n; i++) h.lampPendant(xa + ((i + 0.5) * W) / n, z, 0.3, 'drum', 0.5, 4.0, [1, 0.9, 0.74]);
  }
  h.shell({ floor: 'checker', floorA: rgb('#d9cdb2'), floorB: rgb('#6e5a42'), tile: 0.55, wall: rgb('#d8c79c'), wallLow: rgb('#4f6a3c'), trim: rgb('#2c3324'), ceil: rgb('#eee8d6'), waist: 1.1 });
  const goods = [rgb('#d64c3c'), rgb('#e8b84a'), rgb('#4d9c5a'), rgb('#3f79a8'), rgb('#e07a3e'), rgb('#efe2c4'), rgb('#8e5aa8'), rgb('#c44a7a'), rgb('#2f8a6a')];
  const doorW = 1.1;
  const dx0 = xb - 0.55 - doorW;
  h.shelf(xa + 0.3, dx0 - 0.25, FY + 0.1, FY + 2.95, zb + 0.08, goods, { levels: 5, depth: 0.42, kind: 'box', board: rgb('#6a5a44'), back: rgb('#3a3228') });
  // Stockroom door.
  h.box(dx0, dx0 + doorW, FY, FY + 2.25, zb + 0.06, zb + 0.13, rgb('#4a3a2a'));
  h.box(dx0 + 0.1, dx0 + doorW - 0.1, FY + 0.1, FY + 1.0, zb + 0.13, zb + 0.16, rgb('#3a2c20'));
  h.boxE(dx0 + 0.2, dx0 + doorW - 0.2, FY + 1.4, FY + 1.9, zb + 0.13, zb + 0.17, [0.72, 0.62, 0.42]);
  // Produce table with crates near the front-left.
  const px0 = xa + 0.45;
  const px1 = Math.min(xa + 2.9, xa + W * 0.34);
  const fruit = [rgb('#e8933a'), rgb('#d6483a'), rgb('#86b64a'), rgb('#f0cf4a'), rgb('#7a3f8c'), rgb('#9ab54a'), rgb('#e05a7a')];
  if (px1 - px0 > 0.8) {
    h.counter(px0, px1, -1.25, { d: 0.85, h: 0.72, body: rgb('#7a5a34'), top: rgb('#8a6a40'), style: 'wood' });
    const crates = Math.max(2, Math.round((px1 - px0) / 0.62));
    for (let i = 0; i < crates; i++) {
      const cx0 = px0 + 0.06 + (i * (px1 - px0 - 0.12)) / crates;
      const cx1 = cx0 + (px1 - px0 - 0.12) / crates - 0.06;
      h.box(cx0, cx1, FY + 0.775, FY + 1.0, -1.95, -1.3, rgb('#9a7a4a'));
      h.box(cx0 + 0.04, cx1 - 0.04, FY + 1.0, FY + 1.09, -1.9, -1.36, fruit[(i * 2 + 1) % fruit.length]);
    }
  }
  // Mid-floor gondola shelves (front faces toward the street).
  const gx0 = xa + W * 0.38;
  const gx1 = Math.min(xb - 0.5, xa + W * 0.68);
  for (const gzz of [-3.3, -5.5]) {
    if (gzz - 0.45 < zb + 1.0 || gx1 - gx0 < 1.2) continue;
    h.shelf(gx0, gx1, FY + 0.1, FY + 1.55, gzz - 0.36, goods, { levels: 4, depth: 0.36, kind: 'box', board: rgb('#6a5a44'), back: rgb('#3a3228') });
    h.box(gx0, gx1, FY + 1.55, FY + 1.62, gzz - 0.38, gzz + 0.02, rgb('#565044'));
  }
  // Checkout counter with belt, register and cashier (front-right).
  const ckX0 = Math.max(xb - 2.6, xb - W * 0.3);
  const ckX1 = xb - 0.45;
  if (ckX1 - ckX0 > 1.0) {
    h.counter(ckX0, ckX1, -2.2, { d: 0.7, h: 0.92, body: rgb('#4a5a48'), top: rgb('#c8ccd0'), style: 'panel' });
    const ctop = FY + 0.92 + 0.055;
    h.box(ckX0 + 0.15, ckX0 + 1.0, ctop, ctop + 0.028, -2.66, -2.18, rgb('#26282a'));
    h.box(ckX1 - 0.46, ckX1 - 0.12, ctop, ctop + 0.36, -2.56, -2.3, rgb('#2a2c30'));
    h.boxE(ckX1 - 0.43, ckX1 - 0.15, ctop + 0.2, ctop + 0.34, -2.3, -2.27, rgb('#9fe0c0', 1.2));
    h.box(ckX0 + 1.15, ckX0 + 1.45, ctop, ctop + 0.28, -2.56, -2.32, rgb('#d6503c'));
    h.person((ckX0 + ckX1) / 2 - 0.2, -3.2, { h: 1.66, coat: rgb('#27403a') });
  }
  // Basket stack near the windows.
  const bsX = xa + W * 0.52;
  if (bsX + 0.5 < xb - 0.4) {
    h.box(bsX, bsX + 0.5, FY, FY + 0.38, -1.05, -0.65, rgb('#b23a32'));
    h.box(bsX + 0.03, bsX + 0.47, FY + 0.38, FY + 0.42, -1.02, -0.68, rgb('#8a2a24'));
  }
  h.person(xa + W * 0.3, -3.4, { h: 1.7, coat: rgb('#3f4a5c') });
  h.person(gx1 + 0.6, -2.2, { h: 1.6, coat: rgb('#7a4a3a'), hairLong: true, dress: true });
  h.drawFixtures();
}

function buildBooks(h: Hall): void {
  const { xa, xb, zb, W, FY } = h;
  h.dayLight(0.26);
  const n = Math.max(2, Math.round(W / 3.0));
  for (let i = 0; i < n; i++) {
    h.lampPendant(xa + ((i + 0.5) * W) / n, -2.2, 0.55, 'rim', 0.55, 4.2, [1, 0.82, 0.58]);
    if (W > 0 && h.D > 7.0) h.lampPendant(xa + ((i + 0.5) * W) / n, -5.2, 0.65, 'rim', 0.5, 4.0, [1, 0.82, 0.58]);
  }
  const ax = xb - Math.min(1.4, W * 0.2);
  const az = -2.4;
  h.lampArea(ax - 0.85, FY + 1.6, az - 0.2, 2.8, 0.55, [1, 0.84, 0.6]);
  h.shell({ floor: 'wood', floorA: rgb('#7a4e2c'), floorB: rgb('#5e3c22'), wall: rgb('#42543a'), wallLow: rgb('#3a2a1e'), trim: rgb('#2a1c14'), ceil: rgb('#e6d9c0'), waist: 1.15 });
  h.beams(rgb('#3a2a1e'), 2.0, 0.2);
  const books = [rgb('#a83a32'), rgb('#d0a03e'), rgb('#2f5e7a'), rgb('#3f7a54'), rgb('#e4d6b8'), rgb('#7a4a8c'), rgb('#c46a3a'), rgb('#25334f'), rgb('#8a2a3a'), rgb('#e8dcc2'), rgb('#3a8a8a'), rgb('#d67a5a')];
  // Floor-to-ceiling bookcases along the back wall.
  const bays = Math.max(2, Math.floor((W - 0.6) / 1.25));
  const bw = (W - 0.6) / bays;
  const bx0 = xa + 0.3;
  for (let i = 0; i < bays; i++) {
    h.shelf(bx0 + i * bw + 0.03, bx0 + (i + 1) * bw - 0.03, FY, h.CH - 0.44, zb + 0.08, books, { levels: 5, depth: 0.38, kind: 'box', board: rgb('#4a2f1c'), back: rgb('#2a1a10') });
  }
  // Rolling ladder against the cases.
  const ladderX = bx0 + bw * (0.5 + Math.floor(h.rng() * Math.max(1, bays - 1)));
  if (bw > 0.9) {
    for (const sx of [-0.2, 0.2]) {
      h.quad([[ladderX + sx - 0.022, FY, zb + 1.62], [ladderX + sx + 0.022, FY, zb + 1.62], [ladderX + sx + 0.022, FY + h.CH - 0.62, zb + 0.5], [ladderX + sx - 0.022, FY + h.CH - 0.62, zb + 0.46]], rgb('#8a5a30'));
    }
    for (let k = 1; k < 9; k++) {
      const yy = FY + (k * (h.CH - 0.8)) / 9;
      const zz = zb + 1.58 - (k / 9) * 1.08;
      h.box(ladderX - 0.2, ladderX + 0.2, yy, yy + 0.035, zz - 0.025, zz + 0.025, rgb('#8a5a30'));
    }
  }
  // Book display tables (square, stacks of books on top).
  const nT = Math.max(1, Math.min(3, Math.floor((W - 2.6) / 2.6)));
  for (let i = 0; i < nT; i++) {
    const tx = xa + 1.9 + (i + 0.5) * Math.min(2.9, (W - 3.2) / Math.max(1, nT));
    const tz = -3.4;
    h.tableSet(tx, tz, 0.72, rgb('#5a3c26'), rgb('#2a1c12'), [], rgb('#3a2a1e'), false, false);
    h.shelf(tx - 0.56, tx + 0.56, FY + 0.75, FY + 1.1, tz - 0.3, books, { levels: 1, depth: 0.34, kind: 'stack', board: rgb('#3a281a'), back: rgb('#241710') });
    h.lampPendant(tx, tz, 1.15, 'cone', 0.35, 2.8, [1, 0.82, 0.58], rgb('#2f4a3a'));
    if (tz - 2.0 > zb + 1.4) {
      const tz2 = tz - 2.05;
      h.tableSet(tx + 0.4, tz2, 0.72, rgb('#5a3c26'), rgb('#2a1c12'), [], rgb('#3a2a1e'), false, false);
      h.shelf(tx - 0.16, tx + 0.96, FY + 0.75, FY + 1.1, tz2 - 0.3, books, { levels: 1, depth: 0.34, kind: 'stack', board: rgb('#3a281a'), back: rgb('#241710') });
    }
  }
  // Reading corner: rug, armchair, floor lamp.
  if (W > 6.2) {
    h.quad([[ax - 1.15, FY + 0.004, az + 0.95], [ax + 0.95, FY + 0.004, az + 0.95], [ax + 0.95, FY + 0.004, az - 1.05], [ax - 1.15, FY + 0.004, az - 1.05]], rgb('#7a2f2c'));
    const ch = rgb('#5a3a2a');
    h.box(ax - 0.45, ax + 0.45, FY + 0.05, FY + 0.48, az - 0.42, az + 0.35, ch);
    h.box(ax - 0.45, ax + 0.45, FY + 0.48, FY + 1.05, az - 0.48, az - 0.25, ch);
    h.box(ax - 0.55, ax - 0.42, FY + 0.05, FY + 0.72, az - 0.42, az + 0.35, shade(ch, 0.85));
    h.box(ax + 0.42, ax + 0.55, FY + 0.05, FY + 0.72, az - 0.42, az + 0.35, shade(ch, 0.85));
    h.box(ax - 0.36, ax + 0.36, FY + 0.48, FY + 0.56, az - 0.12, az + 0.33, rgb('#c9855a'));
    h.cyl(ax - 0.85, az - 0.2, FY, FY + 1.5, 0.03, rgb('#b08a4c'), { seg: 6 });
    h.cyl(ax - 0.85, az - 0.2, FY + 1.5, FY + 1.78, 0.19, rgb('#ffe2ac'), { seg: 12, rTop: 0.12, emis: true });
  }
  // Front window table with featured books.
  if (W > 5.0) {
    const fx = xa + Math.min(1.7, W * 0.22);
    h.tableSet(fx, -1.3, 0.55, rgb('#5a3c26'), rgb('#2a1c12'), [], rgb('#3a2a1e'), false, false);
    h.shelf(fx - 0.42, fx + 0.42, FY + 0.75, FY + 1.02, -1.6, books, { levels: 1, depth: 0.3, kind: 'stack', board: rgb('#3a281a'), back: rgb('#241710') });
  }
  h.person(xa + W * 0.36, -2.6, { h: 1.68, coat: rgb('#3c2c22') });
  h.person(bx0 + W * 0.4, zb + 1.2, { h: 1.62, coat: rgb('#42506a'), hairLong: true });
  h.drawFixtures();
}

function buildBoutique(h: Hall): void {
  const { xa, xb, zb, W, FY } = h;
  h.dayLight(0.34);
  const n = Math.max(2, Math.round(W / 2.6));
  for (let i = 0; i < n; i++) {
    h.lampPendant(xa + ((i + 0.5) * W) / n, -1.6, 0.28, 'rim', 0.42, 3.6, [1, 0.9, 0.76]);
    if (h.D > 7) h.lampPendant(xa + ((i + 0.5) * W) / n, -4.4, 0.34, 'rim', 0.42, 3.8, [1, 0.9, 0.76]);
  }
  h.shell({ floor: 'wood', floorA: rgb('#c9b08c'), floorB: rgb('#b89e78'), wall: rgb('#e3dacb'), wallLow: rgb('#cfc3b0'), trim: rgb('#8a7a64'), ceil: rgb('#f3eee4'), waist: 1.0 });
  const outfits = [rgb('#b53a44'), rgb('#2f536f'), rgb('#d9b45c'), rgb('#3d6a52'), rgb('#e4ded2'), rgb('#6a3f6e'), rgb('#e88aa8'), rgb('#2a2c34'), rgb('#c9855a'), rgb('#7aa8b8')];
  const isGallery = h.rng() < 0.32;
  if (isGallery) {
    const nA = Math.max(2, Math.round(W / 2.8));
    for (let i = 0; i < nA; i++) {
      const cx = xa + ((i + 0.5) * W) / nA;
      const c1 = outfits[Math.floor(h.rng() * outfits.length) % outfits.length];
      const c2 = outfits[(Math.floor(h.rng() * outfits.length) + 3) % outfits.length];
      h.art(cx, 2.1, zb + 0.08, Math.min(1.8, W / nA - 0.6), 1.35, [rgb('#ece6da'), c1, c2], { frame: rgb('#1c1a18'), style: i % 3, glow: true });
    }
    const nP = Math.max(2, Math.round(W / 3.2));
    for (let i = 0; i < nP; i++) {
      const px = xa + ((i + 0.5) * W) / nP;
      const pz = -3.3 - (i % 2) * 1.5;
      h.box(px - 0.35, px + 0.35, FY, FY + 0.95, pz - 0.35, pz + 0.35, rgb('#efe9de'));
      h.ball(px, pz, FY + 1.2, 0.24, outfits[(i * 2 + 1) % outfits.length], { seg: 8, rings: 5 });
      h.cyl(px, pz, FY + 0.95, FY + 1.08, 0.12, rgb('#d9c7a2'), { seg: 8 });
    }
  } else {
    const sx1 = xa + W * 0.38;
    h.shelf(xa + 0.35, sx1, FY + 0.2, FY + 2.55, zb + 0.08, outfits, { levels: 5, depth: 0.42, kind: 'folded', board: rgb('#e9e2d6'), back: rgb('#cfc5b6') });
    const px = sx1 + 0.9;
    for (let i = 0; i < 2; i++) {
      const xx = px + i * 1.0;
      if (xx + 0.4 > xb - 0.4) break;
      h.box(xx - 0.32, xx + 0.32, FY, FY + 0.8, zb + 0.35, zb + 0.95, rgb('#efe9de'));
      h.box(xx - 0.22, xx + 0.22, FY + 0.8, FY + 1.08, zb + 0.5, zb + 0.8, outfits[(i * 3 + 1) % outfits.length]);
      h.box(xx - 0.06, xx + 0.06, FY + 1.08, FY + 1.18, zb + 0.62, zb + 0.68, rgb('#d9b45c'));
    }
    const mx = xb - 0.75;
    const mz = zb + 0.1;
    if (mx - 0.45 > px + 1.6) {
      h.box(mx - 0.42, mx + 0.42, FY + 0.25, FY + 2.3, mz, mz + 0.05, rgb('#b8c4cc'));
      h.quad([[mx - 0.36, FY + 0.32, mz + 0.06], [mx + 0.36, FY + 0.32, mz + 0.06], [mx + 0.36, FY + 2.22, mz + 0.06], [mx - 0.36, FY + 2.22, mz + 0.06]], rgb('#dfe9ee'), 1.25);
      for (let k = 0; k < 6; k++) h.ball(mx - 0.3 + k * 0.12, mz + 0.08, FY + 2.4, 0.035, [1.0, 0.9, 0.72], { emis: true, seg: 5, rings: 3 });
    }
  }
  // Mannequins on plinths.
  const nMan = Math.max(2, Math.min(5, Math.round(W / 2.6)));
  const manCols = [outfits[0], outfits[1], outfits[2], outfits[3], outfits[7]];
  for (let i = 0; i < nMan; i++) {
    const px = xa + ((i + 0.5) * W) / nMan + (h.rng() - 0.5) * 0.3;
    const pz = -2.0 - (i % 2) * 0.9;
    const y = FY;
    const oc = manCols[(i + 1) % manCols.length];
    h.box(px - 0.38, px + 0.38, y, y + 0.16, pz - 0.38, pz + 0.38, rgb('#efe9de'));
    h.cyl(px, pz, y + 0.16, y + 0.62, 0.03, rgb('#b8bcc0'), { seg: 6 });
    h.cyl(px + 0.09, pz, y + 0.6, y + 1.42, 0.075, rgb('#e4dccd'), { seg: 6 });
    h.cyl(px - 0.09, pz, y + 0.6, y + 1.42, 0.075, rgb('#e4dccd'), { seg: 6 });
    h.box(px - 0.2, px + 0.2, y + 1.12, y + 1.62, pz - 0.12, pz + 0.12, oc);
    h.cyl(px, pz, y + 0.78, y + 1.14, 0.22, oc, { seg: 10, rTop: 0.15 });
    for (const sx of [-1, 1]) h.box(px + sx * 0.25 - 0.045, px + sx * 0.25 + 0.045, y + 1.15, y + 1.6, pz - 0.07, pz + 0.07, oc);
    h.cyl(px, pz, y + 1.62, y + 1.68, 0.05, rgb('#d8cfc0'), { seg: 6 });
    h.ball(px, pz, y + 1.78, 0.1, rgb('#e4dccd'), { seg: 7, rings: 4 });
  }
  // Clothing racks parallel to the windows.
  const rackZ = [-3.9, -5.4];
  for (let r = 0; r < rackZ.length; r++) {
    const rz = rackZ[r];
    if (rz - 0.4 < zb + 1.0) continue;
    const rx0 = isGallery ? xa + 0.6 + (r % 2) * 0.9 : xa + 0.5;
    const rx1 = rx0 + Math.min(4.2, W * 0.4);
    if (rx1 > xb - 0.6) continue;
    h.cyl(rx0, rz, FY, FY + 1.65, 0.03, rgb('#b8bcc0'), { seg: 6 });
    h.cyl(rx1, rz, FY, FY + 1.65, 0.03, rgb('#b8bcc0'), { seg: 6 });
    h.box(rx0, rx1, FY + 1.62, FY + 1.67, rz - 0.025, rz + 0.025, rgb('#b8bcc0'));
    for (let gx = rx0 + 0.12; gx < rx1 - 0.14; gx += 0.15) {
      const gc = outfits[Math.floor(h.rng() * outfits.length) % outfits.length];
      const len = 0.75 + h.rng() * 0.45;
      h.box(gx, gx + 0.12, FY + 1.62 - len, FY + 1.6, rz - 0.1, rz + 0.1, gc);
    }
  }
  // Display tables with folded stacks.
  const nt = Math.max(1, Math.round(W / 4.0));
  for (let i = 0; i < nt; i++) {
    const tx = xa + ((i + 0.5) * W) / nt;
    const tz = -1.35;
    h.box(tx - 0.7, tx + 0.7, FY, FY + 0.72, tz - 0.4, tz + 0.4, rgb('#efe9de'));
    h.box(tx - 0.74, tx + 0.74, FY + 0.72, FY + 0.76, tz - 0.44, tz + 0.44, rgb('#d6c7ac'));
    for (let k = 0; k < 3; k++) {
      if (tx - 0.5 + k * 0.38 + 0.3 > tx + 0.62) break;
      const cc = outfits[(i * 3 + k + 2) % outfits.length];
      for (let s = 0; s < 3; s++) h.box(tx - 0.5 + k * 0.38, tx - 0.2 + k * 0.38, FY + 0.76 + s * 0.055, FY + 0.81 + s * 0.055, tz - 0.25, tz + 0.2, s === 2 ? cc : shade(cc, 0.86 + 0.1 * (s % 2)));
    }
  }
  const cx0 = xb - Math.min(2.4, W * 0.3);
  const cx1 = xb - 0.7;
  if (cx1 - cx0 > 1.0) {
    h.counter(cx0, cx1, -3.1, { d: 0.62, h: 0.95, body: rgb('#e9e2d6'), top: rgb('#c9b08c'), style: 'panel' });
    h.box(cx1 - 0.5, cx1 - 0.22, FY + 1.0, FY + 1.2, -3.62, -3.4, rgb('#26282a'));
    h.person((cx0 + cx1) / 2, -4.04, { h: 1.68, coat: rgb('#2a2c34') });
  }
  h.person(xa + W * 0.32, -3.9, { h: 1.68, coat: rgb('#3d4a5a'), hairLong: true, dress: true });
  h.person(xa + W * 0.72, -2.4, { h: 1.62, coat: rgb('#e4ded2') });
  h.drawFixtures();
}

function buildPizzeria(h: Hall): void {
  const { xa, xb, zb, W, FY } = h;
  h.dayLight(0.28);
  const n = Math.max(2, Math.round(W / 3.0));
  for (let i = 0; i < n; i++) h.lampPendant(xa + ((i + 0.5) * W) / n, -2.0, 0.8, 'globe', 0.52, 3.8, [1, 0.84, 0.6]);
  if (h.D > 7.4) for (let i = 0; i < n; i++) h.lampPendant(xa + ((i + 0.5) * W) / n, -4.9, 0.7, 'cone', 0.46, 3.6, [1, 0.82, 0.58], rgb('#7a2f22'));
  h.shell({ floor: 'checker', floorA: rgb('#dccfb6'), floorB: rgb('#3f3328'), tile: 0.5, wall: rgb('#d8c7a4'), wallLow: rgb('#8a4a34'), trim: rgb('#3a2a1e'), ceil: rgb('#ece2cc'), waist: 1.1 });
  const kx0 = xa + 0.35;
  const kx1 = xa + Math.max(3.0, Math.min(W - 0.5, W * 0.52));
  // Brick oven with a glowing mouth and pizza.
  const ovX = (kx0 + kx1) / 2;
  h.lampArea(ovX, FY + 1.0, zb + 1.8, 4.2, 0.48, [1.0, 0.55, 0.25]);
  h.box(ovX - 1.05, ovX + 1.05, FY, FY + 2.0, zb + 0.08, zb + 1.05, rgb('#9a5a3e'));
  for (let r = 1; r < 8; r++) h.box(ovX - 1.03, ovX + 1.03, FY + r * 0.25, FY + r * 0.25 + 0.02, zb + 1.05, zb + 1.08, rgb('#6a3a28'));
  h.discXY(ovX, FY + 0.72, zb + 1.1, 0.5, [0.4, 0.13, 0.05], 1, true, 12);
  h.ego([[ovX - 0.36, FY + 0.5, zb + 1.11], [ovX + 0.36, FY + 0.5, zb + 1.11], [ovX + 0.3, FY + 0.78, zb + 1.11], [ovX - 0.3, FY + 0.78, zb + 1.11]], [1.0, 0.48, 0.12]);
  h.ego([[ovX - 0.26, FY + 0.52, zb + 1.12], [ovX + 0.26, FY + 0.52, zb + 1.12], [ovX + 0.22, FY + 0.72, zb + 1.12], [ovX - 0.22, FY + 0.72, zb + 1.12]], [1.0, 0.74, 0.28]);
  h.ball(ovX - 0.06, zb + 1.15, FY + 0.6, 0.12, rgb('#e8b24a'), { emis: true, seg: 8, rings: 4 });
  h.ball(ovX - 0.06, zb + 1.2, FY + 0.6, 0.05, rgb('#c43a2a'), { emis: true, seg: 6, rings: 3 });
  h.box(ovX - 1.15, ovX + 1.15, FY + 2.35, FY + 2.65, zb + 0.08, zb + 1.15, rgb('#8a8f94'));
  // Prep counter beside the oven with flour, dough and stacks of boxes.
  if (kx1 - (ovX + 1.3) > 0.6) {
    h.counter(ovX + 1.3, kx1, zb + 1.9, { d: 0.62, h: 0.92, body: rgb('#e2d8c4'), top: rgb('#e9e2d4'), style: 'panel' });
    const pt = FY + 0.92 + 0.055;
    for (let i = 0; i < 3; i++) h.ball(ovX + 1.55 + i * 0.22, zb + 1.55, pt + 0.06, 0.085, rgb('#f0e6d0'), { seg: 7, rings: 4 });
    h.box(ovX + 1.45, ovX + 1.75, pt, pt + 0.24, zb + 1.25, zb + 1.5, rgb('#c97a3a'));
  }
  // Shelf of tomato cans above the prep counter.
  if (kx1 - (ovX + 1.3) > 0.7) h.shelf(ovX + 1.35, kx1, FY + 1.45, FY + 2.1, zb + 0.08, [rgb('#c43a2a'), rgb('#e0a24a'), rgb('#f0e6d0'), rgb('#4a8a4a')], { levels: 2, depth: 0.3, kind: 'box', board: rgb('#6a4a34'), back: rgb('#3a2a20') });
  // Glass pizza display counter in front of the kitchen.
  const dcZ = Math.max(zb + 3.4, -4.4);
  h.counter(kx0 + 0.25, kx1 - 0.2, dcZ, { d: 0.72, h: 0.95, body: rgb('#8a4a34'), top: rgb('#e6dcc8'), style: 'brick', toe: rgb('#2a1c14') });
  const dct = FY + 0.95 + 0.055;
  h.displayCase(kx0 + 0.4, kx1 - 0.35, dct, dct + 0.5, dcZ - 0.64, dcZ - 0.1, [rgb('#e8b24a'), rgb('#d64a3a'), rgb('#f0d8a0'), rgb('#c9855a')], { levels: 2, frame: rgb('#b08a4c'), kind: 'cake', glow: [1.0, 0.82, 0.55] });
  // Pizza box stack on a side stand + register.
  const bsX = kx1 - 0.55;
  for (let i = 0; i < 5; i++) h.box(bsX - 0.22 + i * 0.008, bsX + 0.22 - i * 0.008, dct + 0.5 + i * 0.05, dct + 0.55 + i * 0.05, dcZ - 0.56, dcZ - 0.14, i % 2 ? rgb('#e9dcc2') : rgb('#d6c39f'));
  h.box(kx0 + 0.35, kx0 + 0.68, dct + 0.5, dct + 0.66, dcZ - 0.55, dcZ - 0.3, rgb('#22201e'));
  // Drinks fridge on the back-right + neon sign.
  const fx1 = xb - 0.35;
  const fx0 = fx1 - 1.5;
  if (fx0 > kx1 + 0.5) {
    h.fridge(fx0, fx1, FY, FY + 2.05, zb + 0.1, 2, [1.0, 0.92, 0.74], rgb('#3a2a24'));
    if (fx0 - kx1 > 0.9) h.neon((fx0 + kx1) / 2, FY + 2.4, zb + 0.1, 1.1, 0.36, [1.0, 0.45, 0.3], 1);
  }
  // Dining tables on the right with red-checkered tops.
  const tx = fx0 > kx1 + 0.7 ? Math.min(xb - 0.9, Math.max(kx1 + 0.9, xb - 1.5)) : NaN;
  const diners: Array<[number, number]> = [];
  if (!Number.isNaN(tx)) {
    for (const tz of [-2.4, -4.5]) {
      if (tz - 0.9 < zb + 1.2) continue;
      h.tableSet(tx, tz, 0.42, rgb('#e9e2d6'), rgb('#2a1c12'), ['w', 'e'], rgb('#6a2a24'), true, false);
      h.quad([[tx - 0.4, FY + 0.755, tz + 0.3], [tx + 0.4, FY + 0.755, tz + 0.3], [tx + 0.4, FY + 0.755, tz - 0.3], [tx - 0.4, FY + 0.755, tz - 0.3]], rgb('#b83a32'));
      diners.push([tx, tz]);
    }
  }
  // Small waiting bench and plant by the window.
  if (W > 5.0) {
    h.box(xa + 0.45, xa + 1.55, FY, FY + 0.45, -1.25, -0.8, rgb('#6a3a24'));
    h.box(xa + 0.45, xa + 1.55, FY + 0.45, FY + 0.95, -0.86, -0.78, rgb('#6a3a24'));
  }
  h.person(kx0 + 0.5, dcZ - 0.72 - 0.3, { h: 1.66, coat: rgb('#e6e0d2') });
  if (diners.length) h.person(diners[0][0] - 0.7, diners[0][1] + 0.05, { h: 1.68, coat: rgb('#31465c') });
  h.person(kx0 + 1.1, dcZ + 1.1, { h: 1.6, coat: rgb('#7a4a3a'), hairLong: true, dress: true });
  h.drawFixtures();
}

function buildBar(h: Hall): void {
  const { xa, xb, zb, W, FY } = h;
  h.setAmbient(0.25, 0.21, 0.21);
  h.dayLight(0.2);
  const n = Math.max(2, Math.round(W / 2.8));
  for (let i = 0; i < n; i++) h.lampPendant(xa + ((i + 0.5) * W) / n, -1.9, 0.95, 'cone', 0.5, 3.4, [1, 0.78, 0.5], rgb('#241a16'));
  h.lampArea(xa + W * 0.3, 1.9, zb + 0.7, 4.6, 0.42, [1.0, 0.45, 0.55]);
  h.lampArea(xb - W * 0.25, 1.95, zb + 0.7, 4.2, 0.34, [0.35, 0.75, 1.0]);
  h.shell({ floor: 'wood', floorA: rgb('#3a2a20'), floorB: rgb('#2c1e16'), wall: rgb('#3a2430'), wallLow: rgb('#241820'), trim: rgb('#120e0e'), ceil: rgb('#1e1618'), waist: 1.25 });
  h.beams(rgb('#141012'), 1.9, 0.2);
  const bottles = [rgb('#e0a24a'), rgb('#a8423a'), rgb('#4a8a5a'), rgb('#d6e4ea'), rgb('#c47a3a'), rgb('#7a4a9c'), rgb('#e8c05a'), rgb('#3a7ab0')];
  const bx0 = xa + 0.4;
  const bx1 = xb - 0.4;
  // Back-lit bottle wall with three tiers.
  h.boxE(bx0, bx1, FY + 1.1, FY + 2.36, zb + 0.07, zb + 0.1, [0.32, 0.19, 0.28]);
  h.box(bx0, bx1, FY + 2.36, FY + 2.44, zb + 0.08, zb + 0.44, rgb('#1a1214'));
  for (let t = 0; t < 3; t++) {
    const y = FY + 1.16 + t * 0.38;
    h.box(bx0, bx1, y, y + 0.035, zb + 0.08, zb + 0.42, rgb('#2a1c18'));
    let gx = bx0 + 0.14;
    while (gx < bx1 - 0.16) {
      const bc = bottles[Math.floor(h.rng() * bottles.length) % bottles.length];
      const bh = 0.24 + h.rng() * 0.07;
      h.cyl(gx + 0.035, zb + 0.26, y + 0.035, y + 0.035 + bh * 0.64, 0.033, bc, { seg: 6 });
      h.cyl(gx + 0.035, zb + 0.26, y + 0.035 + bh * 0.64, y + 0.035 + bh, 0.014, shade(bc, 0.8), { seg: 5, cap: false });
      gx += 0.1;
    }
  }
  if (W > 5.5) {
    h.neon(xa + W * 0.3, FY + 2.88, zb + 0.1, 1.4, 0.36, [1.0, 0.35, 0.5], 1);
    h.neon(xb - W * 0.26, FY + 2.88, zb + 0.1, 1.2, 0.36, [0.4, 0.85, 1.0], 0);
  }
  // Long bar counter with brass rail.
  const barX0 = xa + 0.45;
  const barX1 = Math.min(xb - 0.45, xa + W * 0.72);
  const barZ = zb + 2.65;
  h.counter(barX0, barX1, barZ, { d: 0.68, h: 1.05, body: rgb('#2a1a16'), top: rgb('#c9965a'), style: 'panel', toe: rgb('#120c0a') });
  const btop = FY + 1.05 + 0.055;
  h.box(barX0 + 0.15, barX1 - 0.15, FY + 0.17, FY + 0.225, barZ + 0.05, barZ + 0.09, rgb('#c9a45a'));
  for (let i = 0; i < 3; i++) {
    const tx = barX0 + (barX1 - barX0) * 0.3 + i * 0.24;
    h.cyl(tx, barZ - 0.3, btop, btop + 0.42, 0.03, rgb('#c9a45a'), { seg: 6 });
    h.box(tx - 0.02, tx + 0.02, btop + 0.36, btop + 0.4, barZ - 0.42, barZ - 0.3, rgb('#1c1a18'));
  }
  for (let i = 0; i < 4; i++) h.cyl(barX0 + 0.4 + i * 0.5, barZ - 0.4, btop, btop + 0.16, 0.035, rgb('#d6e0e4'), { seg: 6, rTop: 0.05 });
  const ns = Math.max(3, Math.floor((barX1 - barX0) / 0.8));
  for (let i = 0; i < ns; i++) h.stool(xa + 0.75 + ((i + 0.5) * (barX1 - barX0 - 0.3)) / ns, barZ + 0.5, 0.78, i % 2 ? rgb('#7a2a2c') : rgb('#2a2c30'));
  // High tables with stools on the right.
  const rightX0 = barX1 + 0.9;
  if (xb - 0.45 - rightX0 > 1.4) {
    const tx = (rightX0 + xb) / 2;
    for (const tz of [-2.1, -4.3]) {
      if (tz - 0.6 < zb + 1.1) continue;
      h.box(tx - 0.42, tx + 0.42, FY + 0.98, FY + 1.03, tz - 0.42, tz + 0.42, rgb('#4a2f1e'));
      h.box(tx - 0.36, tx + 0.36, FY + 1.03, FY + 1.04, tz - 0.36, tz + 0.36, rgb('#c9965a'));
      h.cyl(tx, tz, FY, FY + 0.98, 0.05, rgb('#1a1412'), { seg: 6 });
      h.cyl(tx, tz, FY, FY + 0.04, 0.26, rgb('#1a1412'), { seg: 10 });
      h.stool(tx - 0.62, tz, 0.76, rgb('#7a2a2c'));
      h.stool(tx + 0.62, tz, 0.76, rgb('#2a2c30'));
      h.cyl(tx + 0.1, tz - 0.05, FY + 1.04, FY + 1.11, 0.035, rgb('#e8dcc2'), { seg: 6 });
      h.ball(tx + 0.1, tz - 0.05, FY + 1.15, 0.025, [1.0, 0.8, 0.4], { emis: true, seg: 5, rings: 3 });
    }
  }
  // Window ledge.
  h.box(xa + 0.45, xb - 0.45, FY + 0.96, FY + 1.01, -0.9, -0.56, rgb('#c9965a'));
  h.person(barX0 + (barX1 - barX0) * 0.5, barZ - 0.68 - 0.3, { h: 1.7, coat: rgb('#1f1a22') });
  h.person(barX0 + (barX1 - barX0) * 0.32, barZ + 0.55, { h: 1.66, coat: rgb('#3a2c30') });
  h.person(barX1 - 0.5, barZ + 0.95, { h: 1.62, coat: rgb('#5a3a4a'), hairLong: true, dress: true });
  if (xb - 0.45 - rightX0 > 1.4) h.person((rightX0 + xb) / 2 + 0.3, -1.6, { h: 1.72, coat: rgb('#2a323c') });
  h.drawFixtures();
}

function buildBakery(h: Hall): void {
  const { xa, xb, zb, W, FY } = h;
  h.dayLight(0.32);
  const n = Math.max(2, Math.round(W / 2.8));
  for (let i = 0; i < n; i++) h.lampPendant(xa + ((i + 0.5) * W) / n, -1.7, 0.62, 'globe', 0.5, 3.8, [1, 0.86, 0.62]);
  if (h.D > 7.2) for (let i = 0; i < n; i++) h.lampPendant(xa + ((i + 0.5) * W) / n, -4.6, 0.55, 'drum', 0.45, 3.6, [1, 0.88, 0.66]);
  h.shell({ floor: 'wood', floorA: rgb('#b08a5c'), floorB: rgb('#9a764c'), wall: rgb('#e8d9bc'), wallLow: rgb('#8a6a4a'), trim: rgb('#5a3f28'), ceil: rgb('#f4ecdc'), waist: 1.05 });
  const breads = [rgb('#d9963e'), rgb('#c47a30'), rgb('#e8b262'), rgb('#edc37a'), rgb('#b06a2c'), rgb('#f0d29a')];
  // Bread racks along the back-left.
  const rx0 = xa + 0.35;
  const rx1 = xa + Math.max(2.4, W * 0.36);
  h.shelf(rx0, rx1, FY + 0.15, FY + 2.6, zb + 0.08, breads, { levels: 5, depth: 0.44, kind: 'box', board: rgb('#b8b2a6'), back: rgb('#8a8072') });
  // Deck oven with glowing mouth.
  const ox = Math.min(xb - 1.7, rx1 + 1.1);
  if (ox - 0.8 > rx1 + 0.3) {
    h.lampArea(ox, FY + 1.3, zb + 1.7, 3.4, 0.42, [1.0, 0.6, 0.3]);
    h.box(ox - 0.8, ox + 0.8, FY, FY + 2.15, zb + 0.08, zb + 0.95, rgb('#7a5a44'));
    h.box(ox - 0.6, ox + 0.6, FY + 0.95, FY + 1.5, zb + 0.95, zb + 1.0, rgb('#2a1e18'));
    h.boxE(ox - 0.54, ox + 0.54, FY + 1.0, FY + 1.44, zb + 1.0, zb + 1.03, [1.0, 0.55, 0.2]);
    h.box(ox - 0.86, ox + 0.86, FY + 2.15, FY + 2.45, zb + 0.08, zb + 1.05, rgb('#9a9a96'));
  }
  // Back wall right: bread shelves + menu board.
  const sx0 = Math.min(xb - 0.4, (ox - 0.8 > rx1 + 0.3 ? ox + 1.0 : rx1 + 0.4));
  if (xb - 0.35 - sx0 > 1.0) {
    h.shelf(sx0, xb - 0.35, FY + 0.15, FY + 2.25, zb + 0.08, breads, { levels: 4, depth: 0.4, kind: 'stack', board: rgb('#7a5a3a'), back: rgb('#4a3420') });
    h.art((sx0 + xb - 0.35) / 2, 2.95, zb + 0.06, Math.min(1.8, xb - sx0 - 0.9), 0.7, [rgb('#1d1a16'), rgb('#e8d9bc'), rgb('#c9855a')], { frame: rgb('#2a1c12'), style: 2, glow: true });
  }
  // Long glass pastry counter across the middle-left.
  const cx0 = xa + 0.4;
  const cx1 = Math.min(xb - 0.4, xa + W * 0.64);
  const cz = -3.0;
  h.counter(cx0, cx1, cz, { d: 0.7, h: 0.9, body: rgb('#5a3a22'), top: rgb('#d9b98a'), style: 'panel', toe: rgb('#2a1c12') });
  const ctop = FY + 0.9 + 0.055;
  h.displayCase(cx0 + 0.1, cx1 - 0.1, ctop, ctop + 0.62, cz - 0.64, cz - 0.08, [rgb('#e8b25e'), rgb('#d64a4a'), rgb('#7a4a2a'), rgb('#f2e6c8'), rgb('#e8ccf0'), rgb('#c97a3a')], { levels: 2, frame: rgb('#b08a4c'), kind: 'cake', glow: [1.0, 0.88, 0.66] });
  h.shelf(Math.max(cx0 + 0.2, cx1 - 1.8), cx1 - 0.15, ctop + 0.62, ctop + 0.84, cz - 0.62, breads, { levels: 1, depth: 0.4, kind: 'box', board: rgb('#9a7a4a'), back: rgb('#6a4a2c') });
  // Tiered cake stand by the windows.
  const wx = xa + Math.min(1.5, W * 0.2);
  h.box(wx - 0.5, wx + 0.5, FY, FY + 0.74, -1.55, -0.95, rgb('#efe9de'));
  h.cyl(wx, -1.25, FY + 0.74, FY + 0.77, 0.08, rgb('#d9b45c'), { seg: 8 });
  h.cyl(wx, -1.25, FY + 0.77, FY + 1.0, 0.25, rgb('#f4eee2'), { seg: 14 });
  h.cyl(wx, -1.25, FY + 1.0, FY + 1.24, 0.17, rgb('#e88aa8'), { seg: 14 });
  h.ball(wx, -1.25, FY + 1.28, 0.04, rgb('#d64a4a'), { emis: true, seg: 6, rings: 3 });
  // Café tables on the right.
  const tx = Math.max(cx1 + 1.3, xb - 1.7);
  const hasTables = tx < xb - 0.7;
  if (hasTables) {
    for (const tz of [-2.2, -4.3]) {
      if (tz - 0.9 < zb + 1.1) continue;
      h.tableSet(tx, tz, 0.42, rgb('#d9c4a2'), rgb('#2a1c12'), ['w', 'e'], rgb('#6a4526'));
    }
  }
  h.person((cx0 + cx1) / 2 + 0.4, cz - 0.7 - 0.32, { h: 1.65, coat: rgb('#4a3626') });
  h.person(xa + W * 0.3, -1.9, { h: 1.62, coat: rgb('#7a4a3a'), hairLong: true, dress: true });
  if (hasTables) h.person(tx + 0.72, -2.2, { h: 1.7, coat: rgb('#3d4a5a') });
  h.drawFixtures();
}

function buildFlorist(h: Hall): void {
  const { xa, xb, zb, W, FY } = h;
  h.dayLight(0.42);
  const n = Math.max(2, Math.round(W / 2.6));
  for (let i = 0; i < n; i++) h.lampPendant(xa + ((i + 0.5) * W) / n, -1.5, 0.35, 'drum', 0.4, 3.6, [1, 0.9, 0.74]);
  if (h.D > 6.6) for (let i = 0; i < n; i++) h.lampPendant(xa + ((i + 0.5) * W) / n, -4.0, 0.42, 'rim', 0.42, 3.8, [1, 0.9, 0.74]);
  h.shell({ floor: 'tile', floorA: rgb('#b8b2a2'), floorB: rgb('#8a8272'), tile: 0.7, wall: rgb('#e6e2d2'), wallLow: rgb('#6a8a62'), trim: rgb('#3a4a34'), ceil: rgb('#f0eee4'), waist: 1.0 });
  const petals = [rgb('#e05a6a'), rgb('#f2b84a'), rgb('#e88aa8'), rgb('#f4f0d8'), rgb('#c96ad6'), rgb('#e8753a'), rgb('#5a8ae0'), rgb('#f0e0e8')];
  const green = rgb('#3f7a46');
  const green2 = rgb('#5a965c');
  // Green wall with hanging plants.
  h.boxE(xa + 0.35, xb - 0.35, FY + 0.2, h.CH - 0.45, zb + 0.03, zb + 0.09, [0.16, 0.26, 0.15]);
  for (let x = xa + 0.8; x < xb - 0.6; x += 1.15) {
    const y = h.CH - 0.85 - (Math.round(x) % 2) * 0.35;
    h.cyl(x, zb + 0.3, y, y + 0.05, 0.13, rgb('#8a5a3c'), { seg: 8 });
    h.ball(x, zb + 0.3, y - 0.12, 0.17, green, { seg: 6, rings: 4 });
    h.ball(x + 0.08, zb + 0.34, y - 0.3, 0.12, green2, { seg: 6, rings: 4 });
  }
  // Tiered flower stand along the back wall: buckets with bouquets.
  const sx0 = xa + 0.4;
  const sx1 = xb - 0.4;
  h.shelf(sx0, sx1, FY, FY + 0.62, zb + 0.14, petals, { levels: 1, depth: 0.55, kind: 'box', board: rgb('#7a5f3c'), back: rgb('#4a3a26') });
  const nb = Math.max(3, Math.min(14, Math.floor((sx1 - sx0) / 0.42)));
  for (let i = 0; i < nb; i++) {
    const fx = sx0 + 0.25 + (i * (sx1 - sx0 - 0.5)) / Math.max(1, nb - 1);
    for (let tier = 0; tier < 2; tier++) {
      const zz = zb + 0.95 + tier * 0.55;
      const y0 = tier === 0 ? FY : FY + 0.65;
      if (tier === 0) h.box(fx - 0.16, fx + 0.16, FY, FY + 0.62, zz - 0.16, zz + 0.16, i % 2 ? rgb('#7a5f3c') : rgb('#8a6f4a'));
      else h.box(fx - 0.16, fx + 0.16, y0, y0 + 0.34, zz - 0.16, zz + 0.16, rgb('#8a6f4a'));
      h.cyl(fx, zz, y0 + 0.3, y0 + 0.62, 0.12, tier ? rgb('#4a6a8a') : rgb('#8a8f8c'), { seg: 8, rTop: 0.13 });
      h.ball(fx - 0.06, zz + 0.02, y0 + 0.74, 0.14, green, { seg: 6, rings: 4 });
      h.ball(fx + 0.08, zz - 0.03, y0 + 0.8, 0.11, petals[(i + tier * 3 + Math.floor(h.rng() * 4)) % petals.length], { seg: 6, rings: 4 });
      h.ball(fx, zz + 0.08, y0 + 0.9 + h.rng() * 0.08, 0.085, petals[(i * 2 + tier + 2) % petals.length], { seg: 6, rings: 4 });
    }
  }
  // Worktable (wrapping paper rolls, ribbon, vase).
  const wx = xa + Math.max(1.4, W * 0.3);
  const wz = -3.6;
  if (wz - 0.6 > zb + 1.4) {
    h.box(wx - 0.85, wx + 0.85, FY, FY + 0.86, wz - 0.5, wz + 0.5, rgb('#7a5f3c'));
    h.box(wx - 0.89, wx + 0.89, FY + 0.86, FY + 0.9, wz - 0.54, wz + 0.54, rgb('#9a7f56'));
    for (let k = 0; k < 3; k++) h.cyl(wx - 0.55 + k * 0.2, wz + 0.1, FY + 0.9, FY + 1.6, 0.04, [rgb('#c9a06a'), rgb('#b83a44'), rgb('#3f6a8a')][k], { seg: 6 });
    h.cyl(wx + 0.4, wz - 0.1, FY + 0.9, FY + 1.15, 0.07, rgb('#cfe2ea'), { seg: 8, rTop: 0.05 });
    h.ball(wx + 0.4, wz - 0.1, FY + 1.28, 0.13, petals[0], { seg: 6, rings: 4 });
  }
  // Tall plants and buckets near the windows.
  h.plant(xa + 0.55, -1.0, 1.05, rgb('#8a5a3c'), green, green2);
  h.plant(xb - 0.55, -1.1, 1.15, rgb('#7a5f4a'), green, green2);
  h.plant(xb - 0.6, zb + 0.8, 0.95, rgb('#8a5a3c'), green, green2);
  const nf = Math.max(3, Math.min(10, Math.floor(W / 0.9)));
  for (let i = 0; i < nf; i++) {
    const fx = xa + 1.3 + (i * (W - 2.4)) / Math.max(1, nf - 1);
    if (fx > xb - 0.9) continue;
    h.cyl(fx, -1.55, FY, FY + 0.5, 0.17, i % 2 ? rgb('#8a8f8c') : rgb('#4a6a8a'), { seg: 8, rTop: 0.2 });
    h.ball(fx, -1.55, FY + 0.68, 0.2, green, { seg: 6, rings: 4 });
    h.ball(fx + 0.06, -1.5, FY + 0.86, 0.15, petals[(i * 3 + 1) % petals.length], { seg: 6, rings: 4 });
  }
  h.person(wx - 0.2, wz + 0.95, { h: 1.66, coat: rgb('#4a5a3c') });
  h.person(xa + W * 0.6, -2.2, { h: 1.64, coat: rgb('#7a5a4a'), hairLong: true, dress: true });
  h.drawFixtures();
}

function buildProduce(h: Hall): void {
  const { xa, xb, zb, W, FY } = h;
  h.dayLight(0.4);
  const n = Math.max(2, Math.round(W / 2.8));
  for (let i = 0; i < n; i++) h.lampPendant(xa + ((i + 0.5) * W) / n, -1.6, 0.3, 'drum', 0.5, 4.0, [1, 0.9, 0.74]);
  if (h.D > 6.4) for (let i = 0; i < n; i++) h.lampPendant(xa + ((i + 0.5) * W) / n, -4.6, 0.3, 'drum', 0.46, 3.8, [1, 0.9, 0.74]);
  h.shell({ floor: 'tile', floorA: rgb('#b8b09a'), floorB: rgb('#8f8874'), tile: 0.62, wall: rgb('#dfd4b6'), wallLow: rgb('#4a6a3c'), trim: rgb('#2c3a24'), ceil: rgb('#e9e6d4'), waist: 1.1 });
  const fruit = [rgb('#e8933a'), rgb('#d6483a'), rgb('#86b64a'), rgb('#f0cf4a'), rgb('#7a3f8c'), rgb('#3f7ab5'), rgb('#e05a7a'), rgb('#9ab54a'), rgb('#c9855a')];
  // Striped canopy under the ceiling.
  const stripes = Math.max(4, Math.min(30, Math.round(W / 0.55)));
  for (let i = 0; i < stripes; i++) h.box(xa + (i * W) / stripes, xa + ((i + 1) * W) / stripes, h.CH - 0.62, h.CH - 0.5, zb + 0.4, -0.55, i % 2 ? rgb('#e9dfc2') : rgb('#3f6a46'));
  // Back wall: three tiers of fruit and veg crates.
  const crates = Math.max(3, Math.min(26, Math.floor((W - 0.8) / 0.66)));
  const cw = (W - 0.8) / crates;
  for (let row = 0; row < 3; row++) {
    const y0 = FY + row * 0.52;
    const z0 = zb + 0.25 + row * 0.42;
    for (let i = 0; i < crates; i++) {
      const cx0 = xa + 0.4 + i * cw;
      const cx1 = cx0 + cw - 0.07;
      h.box(cx0, cx1, y0, y0 + 0.36, z0, z0 + 0.38, rgb('#8a6a3c'));
      const fc = fruit[(i + row * 3 + Math.floor(h.rng() * 5)) % fruit.length];
      const cols = Math.max(2, Math.min(4, Math.floor((cx1 - cx0) / 0.15)));
      for (let a = 0; a < cols; a++) for (let b = 0; b < 2; b++) {
        if (h.rng() < 0.2) continue;
        h.ball(cx0 + 0.1 + (a * (cx1 - cx0 - 0.16)) / Math.max(1, cols - 1), z0 + 0.12 + b * 0.15, y0 + 0.42 + (b === 1 ? 0.05 : 0), 0.062, fc, { seg: 5, rings: 3 });
      }
    }
  }
  h.art(xa + W * 0.5, h.CH - 1.05, zb + 0.07, Math.min(3.4, W * 0.4), 0.5, [rgb('#1d1a16'), rgb('#f0e8d2'), rgb('#d6483a')], { frame: rgb('#2a1c12'), style: 2, glow: true });
  // Two island crate tables with pyramids of fruit.
  const ix0 = xa + Math.max(1.0, W * 0.26);
  const ix1 = Math.min(xb - 0.8, xa + W * 0.7);
  for (const iz of [-3.3, -5.3]) {
    if (iz - 0.6 < zb + 1.2 || ix1 - ix0 < 1.4) continue;
    h.box(ix0, ix1, FY, FY + 0.8, iz - 0.55, iz + 0.55, rgb('#7a5a34'));
    h.box(ix0 - 0.04, ix1 + 0.04, FY + 0.8, FY + 0.86, iz - 0.6, iz + 0.6, rgb('#9a7a4a'));
    const ni = Math.max(2, Math.min(8, Math.round((ix1 - ix0) / 0.8)));
    for (let i = 0; i < ni; i++) {
      const cx = ix0 + 0.14 + ((i + 0.5) * (ix1 - ix0 - 0.28)) / ni;
      const fc = fruit[(i * 3 + Math.abs(Math.round(iz * 2)) + 9) % fruit.length];
      h.box(cx - 0.3, cx + 0.3, FY + 0.86, FY + 0.98, iz - 0.4, iz + 0.4, rgb('#8a6a3c'));
      for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) {
        for (let c2 = 0; c2 < 3 - b; c2++) h.ball(cx - 0.2 + c2 * 0.15 + b * 0.07, iz - 0.24 + b * 0.2, FY + 1.05 + a * 0.09, 0.072, fc, { seg: 5, rings: 3 });
      }
    }
  }
  // Hanging scale over the front crates.
  const hx = xa + Math.min(1.6, W * 0.22);
  h.cyl(hx, -1.1, FY + 0.85, FY + 1.9, 0.02, rgb('#3a3e42'), { seg: 5 });
  h.discXY(hx, FY + 1.72, -1.1, 0.17, rgb('#e8e2d2'), 1.15, false, 14);
  // Front crate table near the windows.
  const fx0 = xa + 0.45;
  const fx1 = Math.min(xb - 0.5, xa + W * 0.42);
  if (fx1 - fx0 > 1.2) {
    h.counter(fx0, fx1, -0.95, { d: 0.8, h: 0.74, body: rgb('#7a5a34'), top: rgb('#9a7a4a'), style: 'wood' });
    const nc = Math.max(2, Math.min(8, Math.round((fx1 - fx0) / 0.6)));
    for (let i = 0; i < nc; i++) {
      const cx0 = fx0 + 0.06 + (i * (fx1 - fx0 - 0.12)) / nc;
      const cx1 = cx0 + (fx1 - fx0 - 0.12) / nc - 0.06;
      const fc = fruit[(i * 2 + 4) % fruit.length];
      h.box(cx0, cx1, FY + 0.8, FY + 1.02, -1.62, -1.05, rgb('#8a6a3c'));
      h.box(cx0 + 0.04, cx1 - 0.04, FY + 1.02, FY + 1.12, -1.57, -1.1, fc);
    }
  }
  // Cash counter at front-right.
  const kx0 = xb - Math.min(2.4, W * 0.28);
  const kx1 = xb - 0.45;
  if (kx1 - kx0 > 1.0 && kx0 > fx1 + 0.5) {
    h.counter(kx0, kx1, -2.0, { d: 0.65, h: 0.9, body: rgb('#4a5a3c'), top: rgb('#c8ccd0'), style: 'panel' });
    h.box(kx1 - 0.44, kx1 - 0.14, FY + 0.96, FY + 1.3, -2.35, -2.12, rgb('#2a2c30'));
    h.cyl(kx0 + 0.3, -2.35, FY + 0.96, FY + 1.18, 0.09, rgb('#d6483a'), { seg: 8, rTop: 0.12 });
    h.person((kx0 + kx1) / 2 - 0.1, -2.98, { h: 1.66, coat: rgb('#4a5a3c') });
  }
  h.person(xa + W * 0.5, -1.7, { h: 1.68, coat: rgb('#7a4a3a') });
  h.person(xa + W * 0.72, -3.1, { h: 1.62, coat: rgb('#3f4a5c'), hairLong: true });
  h.drawFixtures();
}

function buildLobby(h: Hall): void {
  const { xa, xb, zb, W, D, FY } = h;
  h.dayLight(0.28);
  const nC = Math.max(1, Math.round(W / 8));
  for (let i = 0; i < nC; i++) h.lampChandelier(xa + ((i + 0.5) * W) / nC, -Math.min(4.0, D * 0.45), h.CH - 1.3, 0.75, 0.95);
  const sN = Math.max(2, Math.round(W / 4.5));
  for (let i = 0; i < sN; i++) h.lampSconce(xa + ((i + 0.5) * W) / sN, 2.55, zb + 0.08, 'back', 0.34, 3.0);
  h.shell({ floor: 'marble', floorA: rgb('#d9ccb4'), floorB: rgb('#4a3a2a'), wall: rgb('#d8c9ae'), wallLow: rgb('#8a7458'), trim: rgb('#c9a45a'), ceil: rgb('#ece3d0'), waist: 1.25 });
  // Elevator bank (brass doors) on the back wall, right part.
  const ew = Math.min(1.25, Math.max(0.85, W * 0.16));
  const ex1 = xb - 0.55;
  const elevators = Math.max(1, Math.min(3, Math.floor((W * 0.42) / (ew + 0.25))));
  const ex0 = ex1 - elevators * (ew + 0.25) + 0.25;
  for (let i = 0; i < elevators; i++) {
    const a = ex0 + i * (ew + 0.25);
    const b = a + ew;
    h.box(a - 0.1, b + 0.1, FY, FY + 2.65, zb + 0.08, zb + 0.22, rgb('#3a2c1e'));
    h.box(a, a + ew * 0.46, FY, FY + 2.5, zb + 0.22, zb + 0.27, rgb('#d2a85a'));
    h.box(a + ew * 0.54, b, FY, FY + 2.5, zb + 0.22, zb + 0.27, rgb('#e2bd74'));
    h.quad([[a, FY + 0.05, zb + 0.276], [a + ew * 0.46, FY + 0.05, zb + 0.276], [a + ew * 0.46, FY + 2.45, zb + 0.276], [a, FY + 2.45, zb + 0.276]], rgb('#e8c680'), 1.35);
    h.box(a - 0.05, b + 0.05, FY + 2.66, FY + 2.86, zb + 0.08, zb + 0.38, rgb('#b98f4e'), 1.1);
    h.boxE(a + ew * 0.42, a + ew * 0.58, FY + 2.93, FY + 3.08, zb + 0.24, zb + 0.29, [1.0, 0.7, 0.3]);
  }
  // Reception desk + key rack, left of the elevators.
  const rx0 = xa + 0.55;
  const rx1 = Math.max(rx0 + 1.6, ex0 - 0.9);
  const deskZ = -Math.max(2.0, Math.min(3.4, D * 0.32));
  if (rx1 - rx0 > 1.4) {
    h.art((rx0 + rx1) / 2, 3.1, zb + 0.06, Math.min(2.6, (rx1 - rx0) * 0.6), 0.8, [rgb('#2c2a26'), rgb('#d9c69a'), rgb('#c98a3a')], { frame: rgb('#b08a4c'), style: 0, glow: true });
    h.box(rx0 + 0.3, rx1 - 0.3, FY + 1.3, FY + 2.5, zb + 0.08, zb + 0.24, rgb('#3a2a1e'));
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) h.box(rx0 + 0.45 + i * ((rx1 - rx0 - 1.2) / 3.2), rx0 + 0.45 + i * ((rx1 - rx0 - 1.2) / 3.2) + 0.28, FY + 1.42 + j * 0.34, FY + 1.66 + j * 0.34, zb + 0.1, zb + 0.13, (i + j) % 2 ? rgb('#b89a6a') : rgb('#8a6a4a'));
    h.counter(rx0 + 0.15, rx1 - 0.15, deskZ, { d: 0.65, h: 1.05, body: rgb('#5a3a24'), top: rgb('#d8c5a0'), style: 'panel', toe: rgb('#2a1c12') });
    const rtop = FY + 1.05 + 0.055;
    h.box(rx1 - 0.62, rx1 - 0.28, rtop, rtop + 0.2, deskZ - 0.5, deskZ - 0.25, rgb('#1e1c1a'));
    h.cyl(rx0 + 0.5, deskZ - 0.3, rtop, rtop + 0.26, 0.05, rgb('#c9a45a'), { seg: 8, rTop: 0.09 });
    h.cyl(rx0 + 0.5, deskZ - 0.3, rtop + 0.26, rtop + 0.42, 0.12, rgb('#ffe6b4'), { seg: 10, emis: true });
    h.person((rx0 + rx1) / 2 + 0.25, deskZ - 0.65 - 0.3, { h: 1.7, coat: rgb('#26303c') });
  }
  // Centre table with a flower arrangement + velvet rope line.
  const cx = (xa + xb) / 2;
  const tz = -Math.max(2.6, Math.min(4.2, D * 0.42));
  h.box(cx - 0.55, cx + 0.55, FY, FY + 0.86, tz - 0.4, tz + 0.4, rgb('#5a3a24'));
  h.box(cx - 0.6, cx + 0.6, FY + 0.86, FY + 0.92, tz - 0.45, tz + 0.45, rgb('#d8c5a0'));
  h.cyl(cx, tz, FY + 0.92, FY + 1.2, 0.09, rgb('#cfe2ea'), { seg: 8, rTop: 0.14 });
  const bloom = [rgb('#e05a6a'), rgb('#f2b84a'), rgb('#e88aa8'), rgb('#3f7a46'), rgb('#f4f0d8')];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    h.ball(cx + Math.cos(a) * 0.22, tz + Math.sin(a) * 0.16, FY + 1.38 + (i % 2) * 0.1, 0.13, bloom[i % bloom.length], { seg: 6, rings: 4 });
  }
  const postZ = [-1.0, -2.0];
  for (const pz of postZ) {
    for (const sx of [-1.15, 1.15]) {
      if (cx + sx < xa + 0.5 || cx + sx > xb - 0.5) continue;
      h.cyl(cx + sx, pz, FY, FY + 0.95, 0.035, rgb('#c9a45a'), { seg: 6 });
      h.ball(cx + sx, pz, FY + 1.0, 0.06, rgb('#c9a45a'), { seg: 6, rings: 3 });
    }
    h.box(cx - 1.15, cx + 1.15, FY + 0.84, FY + 0.9, pz - 0.015, pz + 0.015, rgb('#8a1c28'));
  }
  // Seating group (sofa + armchairs) on a rug near one side.
  if (W > 6.4) {
    const gx = xb - 1.2;
    const gz = -1.65;
    h.quad([[gx - 1.6, FY + 0.004, gz + 0.7], [xb - 0.3, FY + 0.004, gz + 0.7], [xb - 0.3, FY + 0.004, gz - 1.2], [gx - 1.6, FY + 0.004, gz - 1.2]], rgb('#6a3a4a'));
    const sf = rgb('#5a3f52');
    h.box(xb - 1.7, xb - 0.35, FY, FY + 0.42, gz - 0.35, gz + 0.35, sf);
    h.box(xb - 1.7, xb - 0.35, FY + 0.42, FY + 0.92, gz - 0.42, gz - 0.2, sf);
    h.box(gx - 0.3, gx + 0.25, FY, FY + 0.45, gz - 0.3, gz + 0.3, rgb('#4a5a6a'));
    h.box(gx - 0.3, gx + 0.25, FY + 0.45, FY + 0.9, gz - 0.36, gz - 0.16, rgb('#4a5a6a'));
  }
  h.plant(xa + 0.55, -1.2, 0.95, rgb('#8a5a3c'), rgb('#3d7346'), rgb('#5a9056'));
  h.plant(xb - 0.55, zb + 0.7, 1.1, rgb('#7a5f4a'), rgb('#3d7346'), rgb('#5a9056'));
  h.person(cx + 0.9, -1.45, { h: 1.7, coat: rgb('#3a3a4a') });
  h.person(cx - 0.55, -2.9, { h: 1.62, coat: rgb('#7a3a44'), hairLong: true, dress: true });
  h.person(rx0 + 1.2, deskZ + 0.6, { h: 1.72, coat: rgb('#5a4a32') });
  h.drawFixtures();
}

function buildTheatre(h: Hall): void {
  const { xa, xb, zb, W, FY } = h;
  h.setAmbient(0.3, 0.26, 0.24);
  h.dayLight(0.2);
  const nC = Math.max(1, Math.round(W / 7));
  for (let i = 0; i < nC; i++) h.lampChandelier(xa + ((i + 0.5) * W) / nC, -Math.min(3.8, h.D * 0.35), h.CH - 1.3, 0.85, 1.0);
  const sN = Math.max(2, Math.round(W / 4.0));
  for (let i = 0; i < sN; i++) h.lampSconce(xa + ((i + 0.5) * W) / sN, 2.6, zb + 0.08, 'back', 0.36, 3.0);
  const boX0 = xa + 0.45;
  const boX1 = Math.min(xa + 2.25, xa + W * 0.3);
  h.lampArea((boX0 + boX1) / 2, FY + 1.7, zb + 1.6, 3.2, 0.4, [1.0, 0.76, 0.46]);
  h.shell({ floor: 'carpet', floorA: rgb('#6a1620'), floorB: rgb('#c9a45a'), wall: rgb('#7a1c26'), wallLow: rgb('#4a141c'), trim: rgb('#c9a45a'), ceil: rgb('#3a1418'), waist: 1.2 });
  // Gold pilasters on the back wall.
  const pilN = Math.max(2, Math.round(W / 3.4));
  for (let i = 0; i <= pilN; i++) {
    const px = xa + 0.25 + (i * (W - 0.5)) / pilN;
    h.box(px - 0.13, px + 0.13, FY, h.CH - 0.2, zb + 0.08, zb + 0.24, rgb('#c9a45a'), 1.05);
    h.box(px - 0.19, px + 0.19, FY, FY + 0.34, zb + 0.08, zb + 0.3, rgb('#b08a44'));
    h.box(px - 0.19, px + 0.19, h.CH - 0.44, h.CH - 0.2, zb + 0.08, zb + 0.3, rgb('#b08a44'));
  }
  // Velvet swags along the top of the back wall.
  h.drape(xa + 0.45, xb - 0.45, h.CH - 1.0, h.CH - 0.42, zb + 0.1, rgb('#8a1c28'), rgb('#a82632'), Math.max(6, Math.round(W / 0.42)));
  // Box office booth on the left.
  if (boX1 - boX0 > 1.0) {
    const bz0 = zb + 0.3;
    const bz1 = zb + 1.3;
    h.box(boX0, boX1, FY, FY + 1.05, bz0, bz1, rgb('#5a3a24'));
    h.box(boX0 - 0.05, boX1 + 0.05, FY + 1.05, FY + 1.12, bz0 - 0.04, bz1 + 0.08, rgb('#c9a45a'), 1.1);
    h.box(boX0 + 0.08, boX1 - 0.08, FY + 1.12, FY + 2.1, bz0, bz0 + 0.12, rgb('#2a1c14'));
    h.ego([[boX0 + 0.16, FY + 1.18, bz0 + 0.13], [boX1 - 0.16, FY + 1.18, bz0 + 0.13], [boX1 - 0.16, FY + 2.04, bz0 + 0.13], [boX0 + 0.16, FY + 2.04, bz0 + 0.13]], [1.0, 0.78, 0.46]);
    const bars = 5;
    for (let k = 0; k < bars; k++) {
      const bx = boX0 + 0.24 + k * ((boX1 - boX0 - 0.48) / (bars - 1));
      h.box(bx - 0.016, bx + 0.016, FY + 1.18, FY + 2.04, bz0 + 0.13, bz0 + 0.155, rgb('#8a6a34'));
    }
    h.box(boX0 + 0.08, boX1 - 0.08, FY + 2.1, FY + 2.24, bz0, bz1 + 0.04, rgb('#c9a45a'), 1.12);
    h.box(boX0 + 0.3, boX1 - 0.3, FY + 2.26, FY + 2.58, bz0 + 0.05, bz0 + 0.16, rgb('#ffe2b0'), 1.2);
    h.ego([[boX0 + 0.38, FY + 2.32, bz0 + 0.17], [boX1 - 0.38, FY + 2.32, bz0 + 0.17], [boX1 - 0.38, FY + 2.5, bz0 + 0.17], [boX0 + 0.38, FY + 2.5, bz0 + 0.17]], [0.24, 0.1, 0.06]);
    h.ego([[boX0 + 0.44, FY + 2.4, bz0 + 0.18], [boX1 - 0.44, FY + 2.4, bz0 + 0.18], [boX1 - 0.44, FY + 2.44, bz0 + 0.18], [boX0 + 0.44, FY + 2.44, bz0 + 0.18]], [1.0, 0.86, 0.62]);
    h.person((boX0 + boX1) / 2, bz1 - 0.32, { h: 1.64, coat: rgb('#3a1c24') });
  }
  // Grand staircase on the right with red runner and landings.
  const hasStairs = W >= 9.0;
  const stairW2 = 2.2;
  let featX1 = xb - 0.55;
  if (hasStairs) {
    const sX0 = xb - 0.6 - stairW2;
    const sX1 = xb - 0.6;
    h.box(sX0, sX1, FY, FY + 1.42, zb + 0.3, zb + 1.05, rgb('#3a2418'));
    h.stairsUp(sX0, sX1, zb + 3.45, 8, 0.17, 0.3, rgb('#3a2418'), rgb('#b8323c'));
    h.art((sX0 + sX1) / 2, FY + 2.55, zb + 0.24, 1.3, 1.35, [rgb('#141014'), rgb('#c9a45a'), rgb('#b8323c')], { frame: rgb('#c9a45a'), style: 1, glow: true });
    featX1 = sX0 - 0.5;
  }
  // Centre feature wall: glowing poster case flanked by auditorium doors.
  const c0 = Math.max(boX1 + 0.45, xa + 3.0);
  const cw = featX1 - c0;
  if (cw > 1.6) {
    const ccx = c0 + cw * 0.5;
    const doorsT = cw >= 4.0 ? 2 : 0;
    const pw = Math.min(1.5, cw - (doorsT ? 3.0 : 0.3));
    h.art(ccx, FY + 2.0, zb + 0.26, Math.max(0.6, pw), 2.0, [rgb('#1a1418'), rgb('#c9a45a'), rgb('#b8323c')], { frame: rgb('#c9a45a'), style: 1, glow: true });
    for (let d = 0; d < doorsT; d++) {
      const a = d === 0 ? c0 + 0.1 : c0 + cw - 1.24;
      for (const sx of [0, 1]) {
        h.box(a + sx * 0.58, a + sx * 0.58 + 0.54, FY, FY + 2.3, zb + 0.25, zb + 0.34, rgb('#3a2218'));
        h.box(a + sx * 0.58 + 0.19, a + sx * 0.58 + 0.35, FY + 1.45, FY + 1.85, zb + 0.34, zb + 0.37, rgb('#e6d2a8'), 1.3);
      }
      h.box(a - 0.07, a + 1.27, FY + 2.3, FY + 2.48, zb + 0.25, zb + 0.42, rgb('#c9a45a'), 1.12);
      h.boxE(a + 0.14, a + 1.06, FY + 2.56, FY + 2.78, zb + 0.27, zb + 0.32, [0.3, 0.1, 0.08]);
      h.boxE(a + 0.22, a + 0.98, FY + 2.6, FY + 2.66, zb + 0.32, zb + 0.35, [1.0, 0.38, 0.3]);
    }
  }
  // Red carpet runner with gold borders down the centre, velvet rope stanchions.
  const cx = (xa + xb) / 2;
  const rw = Math.min(1.1, W * 0.16);
  if (cx - rw > xa + 0.4 && cx + rw < xb - 0.4) {
    h.quad([[cx - rw, FY + 0.004, -0.4], [cx + rw, FY + 0.004, -0.4], [cx + rw, FY + 0.004, -4.4], [cx - rw, FY + 0.004, -4.4]], rgb('#a82632'));
    h.quad([[cx - rw - 0.09, FY + 0.004, -0.4], [cx - rw, FY + 0.004, -0.4], [cx - rw, FY + 0.004, -4.4], [cx - rw - 0.09, FY + 0.004, -4.4]], rgb('#d9b45c'));
    h.quad([[cx + rw, FY + 0.004, -0.4], [cx + rw + 0.09, FY + 0.004, -0.4], [cx + rw + 0.09, FY + 0.004, -4.4], [cx + rw, FY + 0.004, -4.4]], rgb('#d9b45c'));
    for (let pz = -1.0; pz > -4.2; pz -= 1.15) {
      for (const sx of [-1, 1]) {
        const px = cx + sx * (rw + 0.3);
        if (px < xa + 0.4 || px > xb - 0.4) continue;
        h.cyl(px, pz, FY, FY + 0.95, 0.035, rgb('#c9a45a'), { seg: 6 });
        h.ball(px, pz, FY + 1.0, 0.06, rgb('#c9a45a'), { seg: 6, rings: 3 });
      }
    }
  }
  // Plants flanking the frontage.
  h.plant(xa + 0.5, -1.0, 1.0, rgb('#8a5a3c'), rgb('#3d7346'), rgb('#5a9056'));
  h.plant(xb - 0.5, -1.0, 1.0, rgb('#7a5f4a'), rgb('#3d7346'), rgb('#5a9056'));
  // Usher, guests.
  h.person(c0 + cw * 0.5 + 1.2, -4.6, { h: 1.72, coat: rgb('#5a1620') });
  h.person(cx - 0.3, -2.2, { h: 1.74, coat: rgb('#1f1a24') });
  h.person(cx + 0.35, -2.3, { h: 1.64, coat: rgb('#3a2438'), hairLong: true, dress: true });
  h.person(boX0 + (boX1 - boX0) * 0.5, zb + 1.85, { h: 1.68, coat: rgb('#4a3626') });
  h.drawFixtures();
}

function buildResidential(h: Hall): void {
  const { xa, xb, zb, W, FY } = h;
  h.dayLight(0.32);
  const n = Math.max(2, Math.round(W / 3.2));
  for (let i = 0; i < n; i++) h.lampPendant(xa + ((i + 0.5) * W) / n, -2.4, 0.7, 'drum', 0.46, 4.0, [1, 0.86, 0.62]);
  const armX = xb - Math.min(1.6, W * 0.24);
  const armZ = -3.0;
  h.lampArea(armX + 0.78, FY + 1.6, armZ + 0.3, 3.0, 0.5, [1, 0.82, 0.56]);
  h.shell({ floor: 'wood', floorA: rgb('#8a5c38'), floorB: rgb('#74492a'), wall: rgb('#d9c8ae'), wallLow: rgb('#7a614c'), trim: rgb('#4a3628'), ceil: rgb('#efe6d4'), waist: 1.05 });
  // Rug.
  const rx0 = xa + 0.9;
  const rx1 = Math.min(armX - 0.75, xa + W * 0.64);
  if (rx1 - rx0 > 1.6) {
    h.quad([[rx0, FY + 0.004, -1.7], [rx1, FY + 0.004, -1.7], [rx1, FY + 0.004, -5.0], [rx0, FY + 0.004, -5.0]], rgb('#6a3a3c'));
    h.quad([[rx0 + 0.25, FY + 0.006, -1.95], [rx1 - 0.25, FY + 0.006, -1.95], [rx1 - 0.25, FY + 0.006, -4.75], [rx0 + 0.25, FY + 0.006, -4.75]], rgb('#8a4a4a'));
  }
  // Sofa against the back wall.
  const sW = Math.min(2.3, Math.max(1.4, W * 0.42));
  const sX = xa + 0.55 + sW / 2;
  const sz = Math.min(zb + 0.95, -4.6);
  const sofa = rgb('#5a3f4a');
  h.box(sX - sW / 2, sX + sW / 2, FY, FY + 0.42, sz - 0.42, sz + 0.4, sofa);
  h.box(sX - sW / 2, sX + sW / 2, FY + 0.42, FY + 0.95, sz - 0.48, sz - 0.22, sofa);
  h.box(sX - sW / 2, sX - sW / 2 + 0.2, FY, FY + 0.68, sz - 0.42, sz + 0.4, shade(sofa, 0.85));
  h.box(sX + sW / 2 - 0.2, sX + sW / 2, FY, FY + 0.68, sz - 0.42, sz + 0.4, shade(sofa, 0.85));
  h.box(sX - sW * 0.4, sX - sW * 0.04, FY + 0.42, FY + 0.62, sz - 0.15, sz + 0.34, rgb('#d9b98a'));
  h.box(sX + sW * 0.04, sX + sW * 0.4, FY + 0.42, FY + 0.62, sz - 0.15, sz + 0.34, rgb('#c9855a'));
  h.box(sX - sW * 0.3, sX - sW * 0.02, FY + 0.62, FY + 0.88, sz - 0.4, sz - 0.18, rgb('#4a6a5a'));
  h.box(sX + sW * 0.08, sX + sW * 0.34, FY + 0.62, FY + 0.88, sz - 0.4, sz - 0.18, rgb('#c9a45a'));
  h.art(sX, FY + 1.95, zb + 0.06, Math.min(1.5, sW * 0.7), 0.75, [rgb('#e8dcc6'), rgb('#3f6a7a'), rgb('#c97a4a')], { frame: rgb('#3a281a'), style: 0 });
  // Coffee table in front of the sofa.
  const tz = sz + 1.35;
  h.box(sX - 0.6, sX + 0.6, FY + 0.38, FY + 0.43, tz - 0.3, tz + 0.3, rgb('#6a4a30'));
  h.box(sX - 0.5, sX + 0.5, FY + 0.14, FY + 0.4, tz - 0.02, tz + 0.04, rgb('#3a2718'));
  h.box(sX - 0.45, sX - 0.15, FY + 0.43, FY + 0.46, tz - 0.2, tz + 0.1, rgb('#8a3a32'));
  h.box(sX - 0.42, sX - 0.18, FY + 0.46, FY + 0.475, tz - 0.17, tz + 0.07, rgb('#e8dcc2'));
  h.cyl(sX + 0.3, tz + 0.05, FY + 0.43, FY + 0.54, 0.04, rgb('#ece6da'), { seg: 8, rTop: 0.05 });
  // Tall bookcase right of the sofa.
  const bk0 = sX + sW / 2 + 0.45;
  const bk1 = Math.min(armX - 0.7, bk0 + 1.5);
  if (bk1 - bk0 > 0.8) h.shelf(bk0, bk1, FY + 0.1, Math.min(h.CH - 0.4, 2.6), zb + 0.08, [rgb('#a83a32'), rgb('#d0a03e'), rgb('#2f5e7a'), rgb('#3f7a54'), rgb('#e4d6b8'), rgb('#7a4a8c')], { levels: 4, depth: 0.36, kind: 'box', board: rgb('#4a2f1c'), back: rgb('#2a1a10') });
  // Armchair + floor lamp on the right, facing the sofa.
  const chC = rgb('#4a5a6a');
  h.box(armX - 0.45, armX + 0.45, FY, FY + 0.46, armZ - 0.42, armZ + 0.36, chC);
  h.box(armX - 0.45, armX + 0.45, FY + 0.46, FY + 1.02, armZ + 0.16, armZ + 0.4, chC);
  h.box(armX - 0.56, armX - 0.42, FY, FY + 0.7, armZ - 0.42, armZ + 0.36, shade(chC, 0.85));
  h.box(armX + 0.42, armX + 0.56, FY, FY + 0.7, armZ - 0.42, armZ + 0.36, shade(chC, 0.85));
  h.box(armX - 0.36, armX + 0.36, FY + 0.46, FY + 0.54, armZ - 0.34, armZ + 0.12, rgb('#c9a45a'));
  h.cyl(armX + 0.78, armZ + 0.3, FY, FY + 1.5, 0.03, rgb('#b08a4c'), { seg: 6 });
  h.cyl(armX + 0.78, armZ + 0.3, FY + 1.5, FY + 1.78, 0.19, rgb('#ffe2ac'), { seg: 12, rTop: 0.12, emis: true });
  // Curtains at the window edges, plants, dining nook.
  h.drape(xa + 0.05, xa + 0.55, FY, h.CH - 0.25, 0, rgb('#d9c7a8'), rgb('#c4b08e'), 3);
  h.drape(xb - 0.55, xb - 0.05, FY, h.CH - 0.25, 0, rgb('#d9c7a8'), rgb('#c4b08e'), 3);
  h.plant(xa + 0.5, -1.1, 0.9, rgb('#8a5a3c'), rgb('#3d7346'), rgb('#5a9056'));
  h.plant(xb - 0.5, -1.2, 1.05, rgb('#7a5f4a'), rgb('#3d7346'), rgb('#5a9056'));
  if (W > 4.6) h.tableSet(xa + 1.25, -1.25, 0.5, rgb('#7a5a3a'), rgb('#2a1c12'), ['n', 's'], rgb('#4a2f1e'), true, false);
  h.person(armX - 0.8, armZ + 0.15, { h: 1.62, coat: rgb('#6a4a3a'), hairLong: true });
  h.person(sX + 0.9, sz + 1.35, { h: 1.74, coat: rgb('#31465c') });
  h.drawFixtures();
}

function buildCinema(h: Hall): void {
  const { xa, xb, zb, W, D, FY, CH } = h;
  const cx = (xa + xb) / 2;
  const rng = h.rng;
  const lobZ = -Math.max(3.4, Math.min(5.0, D * 0.26));
  const openHalf = Math.min(W * 0.26, 2.5);
  const openX0 = cx - openHalf;
  const openX1 = cx + openHalf;
  const openTop = Math.min(CH - 0.55, FY + 3.0);
  h.setAmbient(0.24, 0.22, 0.23);
  // ---------- light plan ----------
  h.dayLight(0.2);
  const nC = Math.max(1, Math.round(W / 8));
  for (let i = 0; i < nC; i++) h.lampChandelier(xa + ((i + 0.5) * W) / nC, lobZ * 0.5, CH - 1.35, 0.72, 0.8);
  for (const sx of [xa + 0.7, xb - 0.7]) h.lampSconce(sx, 2.7, -1.3, sx < cx ? 'left' : 'right', 0.34, 3.0);
  h.lampArea(cx, 2.9, lobZ + 0.5, 5.4, 0.44, [1.0, 0.72, 0.5]);
  // Concession lamps above the counter (left wing of the lobby).
  const conX0 = xa + 0.4;
  const conX1 = openX0 - 0.32;
  const conZ = lobZ + 0.82;
  if (conX1 - conX0 > 0.9) {
    const cn = Math.max(1, Math.round((conX1 - conX0) / 1.6));
    for (let i = 0; i < cn; i++) h.lampPendant(conX0 + ((i + 0.5) * (conX1 - conX0)) / cn, conZ - 0.15, 1.15, 'cone', 0.5, 3.0, [1.0, 0.82, 0.55], rgb('#8a2028'));
  }
  // Screen glow (cool) at the back of the auditorium.
  const sw = Math.min(W - 2.2, 11.5);
  const sh = Math.min(CH - 1.3, sw * 0.44, 3.9);
  const scr0x = cx - sw / 2;
  const scr1x = cx + sw / 2;
  const sy0 = FY + 1.2;
  const sy1 = sy0 + sh;
  h.lampArea(cx, sy0 + sh * 0.5, zb + 2.0, Math.max(10, sw * 1.35), 0.95, [0.58, 0.74, 1.0]);
  for (let k = 0; k < 3; k++) h.lampArea(cx, 0.9, lobZ - 1.4 - k * 2.4, 3.4, 0.2, [1.0, 0.62, 0.32]);
  // ---------- lobby shell + dark auditorium lining ----------
  h.shell({ floor: 'carpet', floorA: rgb('#5a1622'), floorB: rgb('#d9a646'), wall: rgb('#6a1c28'), wallLow: rgb('#3a1018'), trim: rgb('#c9a45a'), ceil: rgb('#2a1a22'), waist: 1.25 });
  h.quad([[xa + 0.03, FY + 0.006, lobZ], [xb - 0.03, FY + 0.006, lobZ], [xb - 0.03, FY + 0.006, zb + 0.03], [xa + 0.03, FY + 0.006, zb + 0.03]], rgb('#1d1a24'));
  const np = 6;
  for (let i = 0; i < np; i++) {
    const z0 = zb + ((lobZ - zb) * i) / np;
    const z1 = zb + ((lobZ - zb) * (i + 1)) / np;
    h.quad([[xa, CH - 0.035, z0], [xa, CH - 0.035, z1], [xb, CH - 0.035, z1], [xb, CH - 0.035, z0]], rgb('#100f14'));
  }
  h.wallX(zb + 0.03, lobZ, FY, CH, xa + 0.07, rgb('#221a26'));
  h.wallX(zb + 0.03, lobZ, FY, CH, xb - 0.07, rgb('#221a26'));
  // ---------- portal wall between lobby and auditorium ----------
  const pw = rgb('#6a1c28');
  h.wallZ(xa + 0.05, openX0, FY, CH, lobZ + 0.02, pw);
  h.wallZ(openX1, xb - 0.05, FY, CH, lobZ + 0.02, pw);
  h.wallZ(openX0, openX1, openTop, CH, lobZ + 0.02, pw);
  h.box(cx - openHalf, cx + openHalf, FY, FY + 0.05, lobZ - 0.02, lobZ + 0.06, rgb('#c9a45a'), 1.05);
  // Gold columns + marquee bulbs around the opening.
  const bulb: RGB = [1.0, 0.88, 0.58];
  for (const gx of [openX0, openX1]) {
    h.box(gx - 0.14, gx + 0.14, FY, openTop + 0.1, lobZ - 0.02, lobZ + 0.16, rgb('#c9a45a'), 1.05);
    h.box(gx - 0.2, gx + 0.2, FY, FY + 0.4, lobZ - 0.04, lobZ + 0.2, rgb('#b08a44'));
    h.box(gx - 0.2, gx + 0.2, openTop - 0.3, openTop + 0.1, lobZ - 0.04, lobZ + 0.2, rgb('#b08a44'));
  }
  const nb = Math.max(6, Math.round((openX1 - openX0) / 0.34));
  for (let i = 0; i <= nb; i++) {
    const bx = openX0 + 0.2 + ((openX1 - openX0 - 0.4) * i) / nb;
    h.boxE(bx - 0.055, bx + 0.055, openTop + 0.14, openTop + 0.3, lobZ + 0.06, lobZ + 0.12, bulb);
  }
  for (let y = FY + 0.62; y < openTop - 0.15; y += 0.38) {
    for (const gx of [openX0, openX1]) h.boxE(gx - 0.06, gx + 0.06, y - 0.06, y + 0.06, lobZ + 0.16, lobZ + 0.24, bulb);
  }
  // Heavy drapes framing the opening.
  h.drape(openX0 + 0.04, openX0 + 0.72, FY, openTop - 0.02, lobZ + 0.16, rgb('#8a1c28'), rgb('#a82632'), 4);
  h.drape(openX1 - 0.72, openX1 - 0.04, FY, openTop - 0.02, lobZ + 0.16, rgb('#8a1c28'), rgb('#a82632'), 4);
  // Neon CINEMA sign on the header.
  const nw = Math.min(2.6, openHalf * 1.5);
  h.box(cx - nw / 2 - 0.18, cx + nw / 2 + 0.18, openTop + 0.38, Math.min(CH - 0.25, openTop + 0.86), lobZ + 0.02, lobZ + 0.1, rgb('#17121a'));
  h.neon(cx, Math.min(CH - 0.25, openTop + 0.86 + openTop + 0.38) * 0.5, lobZ + 0.06, nw, 0.32, [0.42, 0.9, 1.0], 0);
  // ---------- ceiling bulb strips in the lobby ----------
  for (const bz of [-0.7, lobZ + 0.6]) {
    for (let bx = xa + 0.6; bx < xb - 0.4; bx += 0.5) h.boxE(bx - 0.05, bx + 0.05, CH - 0.11, CH - 0.07, bz - 0.05, bz + 0.05, [1.0, 0.84, 0.56]);
  }
  // ---------- concession counter (left wing, facing the street) ----------
  if (conX1 - conX0 > 0.9) {
    const navy = rgb('#22304e');
    const gold = rgb('#c9a45a');
    h.counter(conX0, conX1, conZ, { d: 0.62, h: 0.98, body: navy, top: rgb('#e8dfcc'), style: 'panel', toe: rgb('#12141c') });
    const ct = FY + 0.98 + 0.055;
    // lit menu board on the wall above
    h.box(conX0 + 0.1, conX1 - 0.1, 2.3, 2.95, lobZ + 0.06, lobZ + 0.12, rgb('#14121a'));
    const menuCols: RGB[] = [[1.0, 0.86, 0.56], [1.0, 0.62, 0.42], [0.62, 0.88, 1.0]];
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 5; c++) {
        const mx0 = conX0 + 0.24 + c * ((conX1 - conX0 - 0.48) / 5);
        const mw = (conX1 - conX0 - 0.48) / 5 - 0.1;
        h.boxE(mx0, mx0 + mw, 2.82 - r * 0.18, 2.88 - r * 0.18, lobZ + 0.12, lobZ + 0.14, menuCols[(c + r) % 3]);
      }
    }
    // popcorn machine
    const px0 = conX0 + 0.12;
    const px1 = Math.min(conX1 - 0.2, px0 + 0.92);
    if (px1 - px0 > 0.55) {
      const pm = (px0 + px1) / 2;
      h.box(px0, px1, ct, ct + 0.34, conZ - 0.55, conZ - 0.12, rgb('#b82a32'));
      h.box(px0 + 0.05, px1 - 0.05, ct + 0.34, ct + 0.38, conZ - 0.52, conZ - 0.15, rgb('#e8e2d6'));
      // glass case, warm from inside
      h.ego([[px0 + 0.06, ct + 0.38, conZ - 0.16], [px1 - 0.06, ct + 0.38, conZ - 0.16], [px1 - 0.06, ct + 0.9, conZ - 0.16], [px0 + 0.06, ct + 0.9, conZ - 0.16]], [0.72, 0.5, 0.24]);
      for (let i = 0; i < 5; i++) {
        for (let j = 0; j < 2; j++) {
          const bx = px0 + 0.16 + i * ((px1 - px0 - 0.32) / 4);
          h.ball(bx, conZ - 0.28 - j * 0.1, ct + 0.42 + j * 0.12 + (i % 2) * 0.06, 0.085, [1.0, 0.92, 0.68], { emis: true, seg: 6, rings: 3 });
        }
      }
      // glass edges + top lamp
      for (const gx of [px0 + 0.06, px1 - 0.09]) h.box(gx, gx + 0.03, ct + 0.38, ct + 0.92, conZ - 0.17, conZ - 0.13, rgb('#d8d2c6'));
      h.box(px0 + 0.04, px1 - 0.04, ct + 0.9, ct + 0.95, conZ - 0.55, conZ - 0.12, rgb('#b82a32'));
      h.boxE(px0 + 0.2, px1 - 0.2, ct + 0.42, ct + 0.46, conZ - 0.12, conZ - 0.09, [1.0, 0.85, 0.55]);
    }
    // candy display case
    const cx0 = px1 + 0.16;
    const cx1 = Math.min(conX1 - 0.16, cx0 + 1.15);
    if (cx1 - cx0 > 0.55) {
      h.displayCase(cx0, cx1, ct, ct + 0.62, conZ - 0.55, conZ - 0.12, [rgb('#e64a4a'), rgb('#f2c64a'), rgb('#4a9ae0'), rgb('#5ab86a'), rgb('#e08a3a'), rgb('#d65aa8'), rgb('#f4f0e2')], { levels: 2, frame: gold, glow: [1.0, 0.9, 0.72], kind: 'box' });
    }
    // soda fountain + cup stacks on the right end
    const sx0 = Math.max(cx1 + 0.14, conX1 - 0.5);
    if (conX1 - 0.16 - sx0 > 0.12) {
      h.box(sx0, conX1 - 0.14, ct, ct + 0.12, conZ - 0.5, conZ - 0.2, rgb('#3a3e46'));
      for (let i = 0; i < 3; i++) {
        const dx = sx0 + 0.02 + i * 0.095;
        h.box(dx, dx + 0.07, ct + 0.12, ct + 0.5, conZ - 0.48, conZ - 0.24, rgb('#c8ccd2'));
        const dispCol: RGB[] = [[0.8, 0.2, 0.16], [0.2, 0.5, 0.9], [0.9, 0.6, 0.2]];
        h.boxE(dx + 0.015, dx + 0.055, ct + 0.3, ct + 0.44, conZ - 0.24, conZ - 0.21, dispCol[i % 3]);
        h.boxE(dx + 0.02, dx + 0.05, ct + 0.16, ct + 0.2, conZ - 0.24, conZ - 0.21, [1, 1, 1]);
      }
    }
    for (const ux of [conX1 - 0.42, conX1 - 0.26]) {
      if (ux > conX0 + 0.1) {
        h.cyl(ux, conZ - 0.25, ct, ct + 0.34, 0.04, rgb('#e8e2d6'), { seg: 8, rTop: 0.056 });
        h.cyl(ux, conZ - 0.25, ct + 0.1, ct + 0.42, 0.036, rgb('#d64a4a'), { seg: 8, rTop: 0.05 });
      }
    }
    h.person((conX0 + conX1) / 2 + 0.4, lobZ + 0.24, { h: 1.7, coat: rgb('#22304e') });
  }
  // ---------- right wing: glowing poster cases + ticket kiosk ----------
  const posterCols: RGB[][] = [
    [rgb('#1a1420'), rgb('#d64a4a'), rgb('#f2c25a')],
    [rgb('#0e1a2c'), rgb('#4a9ad6'), rgb('#e8e2d6')],
    [rgb('#141414'), rgb('#d9a646'), rgb('#8a2a2c')],
    [rgb('#20102a'), rgb('#8a4ad6'), rgb('#f2a25a')],
  ];
  const rw0 = openX1 + 0.42;
  const rw1 = xb - 0.45;
  let pi = 0;
  if (rw1 - rw0 > 0.85) {
    const n = Math.min(3, Math.max(1, Math.floor((rw1 - rw0) / 1.05)));
    for (let i = 0; i < n; i++) {
      const px = rw0 + ((i + 0.5) * (rw1 - rw0)) / n;
      const pwid = Math.min(0.85, (rw1 - rw0) / n - 0.22);
      h.art(px, FY + 1.78, lobZ + 0.06, pwid, 1.22, posterCols[pi++ % 4], { frame: rgb('#c9a45a'), style: 1, glow: true });
    }
  }
  // Ticket kiosk on the right side of the lobby.
  const kx = Math.min(xb - 1.0, openX1 + 1.35);
  const kz = -1.65;
  if (kx > openX1 + 0.5) {
    h.box(kx - 0.5, kx + 0.5, FY, FY + 1.05, kz - 0.22, kz + 0.22, rgb('#22304e'));
    h.box(kx - 0.56, kx + 0.56, FY + 1.05, FY + 1.12, kz - 0.28, kz + 0.28, rgb('#c9a45a'), 1.08);
    h.box(kx - 0.34, kx + 0.34, FY + 1.12, FY + 1.4, kz - 0.12, kz + 0.06, rgb('#14121a'));
    h.boxE(kx - 0.3, kx + 0.3, FY + 1.15, FY + 1.37, kz + 0.06, kz + 0.09, [0.5, 0.82, 1.0]);
    h.box(kx - 0.5, kx + 0.5, FY + 2.15, FY + 2.5, kz - 0.1, kz + 0.06, rgb('#17121a'));
    h.neon(kx, FY + 2.32, kz - 0.06, 0.8, 0.22, [1.0, 0.72, 0.36], 1);
    h.person(kx + 0.05, kz - 0.5, { h: 1.66, coat: rgb('#8a1c28') });
  }
  // Velvet rope queue in the middle of the lobby.
  if (openHalf > 1.4) {
    for (const qz of [-1.0, -2.05]) {
      for (const sx of [-1, 1]) {
        const qx = cx + sx * Math.min(1.25, openHalf * 0.62);
        h.cyl(qx, qz, FY, FY + 0.95, 0.035, rgb('#c9a45a'), { seg: 6 });
        h.ball(qx, qz, FY + 1.0, 0.06, rgb('#c9a45a'), { seg: 6, rings: 3 });
      }
      h.box(cx - Math.min(1.25, openHalf * 0.62), cx + Math.min(1.25, openHalf * 0.62), FY + 0.84, FY + 0.9, qz - 0.015, qz + 0.015, rgb('#8a1c28'));
    }
  }
  h.plant(xa + 0.55, -0.85, 0.95, rgb('#8a5a3c'), rgb('#3d7346'), rgb('#5a9056'));
  h.plant(xb - 0.55, -0.85, 0.95, rgb('#7a5f4a'), rgb('#3d7346'), rgb('#5a9056'));
  // Guests in the lobby.
  h.person(cx - 0.9, -1.5, { h: 1.74, coat: rgb('#2c3e55') });
  h.person(cx - 0.3, -1.6, { h: 1.64, coat: rgb('#7a3a44'), hairLong: true, dress: true });
  h.person(cx + 0.85, -2.7, { h: 1.3, coat: rgb('#d9a646') });
  h.person(conX0 + (conX1 - conX0) * 0.5 - 0.3, conZ + 0.55, { h: 1.68, coat: rgb('#3d4a3a') });
  // ---------- auditorium ----------
  // Screen frame + glowing film image.
  h.box(scr0x - 0.3, scr1x + 0.3, sy0 - 0.32, sy1 + 0.32, zb + 0.05, zb + 0.16, rgb('#0c0b10'));
  const sz = zb + 0.2;
  h.ego([[scr0x, sy0, sz], [scr1x, sy0, sz], [scr1x, sy1, sz], [scr0x, sy1, sz]], [0.36, 0.52, 0.8]);
  h.ego([[scr0x, sy0 + sh * 0.4, sz + 0.025], [scr1x, sy0 + sh * 0.4, sz + 0.025], [scr1x, sy1, sz + 0.025], [scr0x, sy1, sz + 0.025]], [0.52, 0.7, 0.95]);
  h.ego([[scr0x, sy0 + sh * 0.68, sz + 0.05], [scr1x, sy0 + sh * 0.68, sz + 0.05], [scr1x, sy1, sz + 0.05], [scr0x, sy1, sz + 0.05]], [0.7, 0.84, 1.0]);
  h.discXY(cx + sw * 0.22, sy0 + sh * 0.6, sz + 0.075, sh * 0.25, [0.6, 0.76, 0.98], 1, true, 16);
  h.discXY(cx + sw * 0.22, sy0 + sh * 0.6, sz + 0.1, sh * 0.16, [1.0, 0.95, 0.82], 1, true, 16);
  // City skyline silhouette along the bottom.
  const sil: RGB = [0.1, 0.13, 0.24];
  const skyN = 9;
  for (let i = 0; i < skyN; i++) {
    const bx0 = scr0x + (i * sw) / skyN;
    const bw = sw / skyN - 0.06;
    const bh = sh * (0.16 + 0.26 * rng());
    h.ego([[bx0, sy0, sz + 0.13], [bx0 + bw, sy0, sz + 0.13], [bx0 + bw, sy0 + bh, sz + 0.13], [bx0, sy0 + bh, sz + 0.13]], sil);
  }
  h.ego([[cx - sw * 0.3, sy0 + sh * 0.05, sz + 0.16], [cx + sw * 0.3, sy0 + sh * 0.05, sz + 0.16], [cx + sw * 0.22, sy0 + sh * 0.13, sz + 0.16], [cx - sw * 0.24, sy0 + sh * 0.13, sz + 0.16]], [0.9, 0.86, 0.7]);
  // Low stage lip in front of the screen.
  h.box(scr0x - 0.5, scr1x + 0.5, FY, FY + 0.32, zb + 0.34, zb + 1.08, rgb('#14121a'));
  h.boxE(cx - sw / 2, cx + sw / 2, FY + 0.3, FY + 0.335, zb + 1.08, zb + 1.11, [0.55, 0.7, 0.95]);
  // Raked rows of seats.
  const zFirst = lobZ - 1.75;
  const zLast = zb + 3.0;
  const rowsN = Math.max(2, Math.min(11, Math.floor((zFirst - zLast) / 0.98) + 1));
  const seatA = rgb('#8a1f2c');
  const seatB = rgb('#a32a36');
  const deck = rgb('#15131a');
  const seatW = 0.6;
  const usable0 = xa + 0.55;
  const usable1 = xb - 0.55;
  const hasAisle = usable1 - usable0 >= 7.4;
  const aisleHalf = 0.62;
  for (let r = 0; r < rowsN; r++) {
    const zr = zFirst - r * 0.98;
    const yb = FY + (rowsN - 1 - r) * 0.065;
    h.box(xa + 0.22, xb - 0.22, FY, yb, zr - 0.3, zr + 0.5, deck, 0.9);
    const segs: Array<[number, number]> = hasAisle ? [[usable0, cx - aisleHalf], [cx + aisleHalf, usable1]] : [[usable0, usable1]];
    for (const [s0, s1] of segs) {
      const n = Math.min(17, Math.floor((s1 - s0) / seatW));
      if (n < 1) continue;
      const start = s0 + ((s1 - s0) - n * seatW) / 2 + seatW / 2;
      for (let i = 0; i < n; i++) {
        const sx = start + i * seatW;
        h.box(sx - 0.25, sx + 0.25, yb + 0.44, yb + 1.0, zr - 0.2, zr + 0.04, seatA);
        h.box(sx - 0.25, sx + 0.25, yb + 0.36, yb + 0.46, zr + 0.04, zr + 0.46, seatB);
        h.box(sx + 0.26, sx + 0.31, yb + 0.5, yb + 0.7, zr - 0.1, zr + 0.38, rgb('#17151a'));
        if (rng() < 0.055) {
          h.box(sx - 0.19, sx + 0.19, yb + 0.84, yb + 1.06, zr - 0.12, zr + 0.03, rgb('#1c1c24'));
          h.ball(sx, zr - 0.02, yb + 1.16, 0.11, rng() < 0.5 ? rgb('#2a1e18') : rgb('#5a3f2c'), { seg: 6, rings: 4 });
        }
      }
    }
    // aisle step lights
    if (r % 2 === 0) {
      const lxs = hasAisle ? [[cx - 0.12, cx + 0.12]] : [[xa + 0.32, xa + 0.5], [xb - 0.5, xb - 0.32]];
      for (const [lx0, lx1] of lxs) {
        h.boxE(lx0, lx1, yb + 0.02, yb + 0.06, zr + 0.36, zr + 0.44, [1.0, 0.68, 0.34]);
      }
    }
  }
  // Exit signs on the auditorium side walls near the screen.
  for (const ex of [xa + 0.1, xb - 0.1]) h.boxE(ex - 0.04, ex + 0.04, 2.72, 2.88, zb + 1.3, zb + 1.85, [0.2, 1.0, 0.45]);
  h.drawFixtures();
}

/* ------------------------------ Dispatcher ------------------------------- */

export function appendShopHall(spec: HallSpec, out: LitAccum): void {
  const h = new Hall(spec, out);
  switch (spec.theme) {
    case 0: buildCafe(h); break;
    case 1: buildDeli(h); break;
    case 2: buildBooks(h); break;
    case 3: buildBoutique(h); break;
    case 4: buildPizzeria(h); break;
    case 5: buildBar(h); break;
    case 6: buildBakery(h); break;
    case 7: buildFlorist(h); break;
    case 8: buildProduce(h); break;
    case 9: buildLobby(h); break;
    case 10: buildTheatre(h); break;
    case 12: buildCinema(h); break;
    default: buildResidential(h); break;
  }
}
