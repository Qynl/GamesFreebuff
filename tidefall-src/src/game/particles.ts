import { Shader } from '../gl/glutil';
import { clamp, lerp, mulberry32, smoothstep } from './noise';
import { Ride } from './physics';
import { WAVE, curlAt, facePoint, localProfile } from './wave';

type RGB = [number, number, number];

interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  age: number;
  life: number;
  s0: number;
  s1: number;
  a0: number;
  r: number;
  g: number;
  b: number;
  drag: number;
  grav: number;
  fadeIn: number;
  fadePow: number;
}

export interface SpawnOpts {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  s0: number;
  s1: number;
  a0?: number;
  color?: RGB;
  drag?: number;
  grav?: number;
  fadeIn?: number;
  fadePow?: number;
}

/** Pool of soft point sprites rendered either as mist (alpha) or sparkle (additive). */
export class ParticlePool {
  readonly vao: WebGLVertexArrayObject;
  private readonly vbo: WebGLBuffer;
  private readonly data: Float32Array;
  private items: Particle[] = [];
  private recycled: Particle[] = [];
  count = 0;

  constructor(
    private gl: WebGL2RenderingContext,
    readonly max: number,
    readonly additive: boolean,
  ) {
    this.data = new Float32Array(max * 8);
    const vao = gl.createVertexArray();
    const vbo = gl.createBuffer();
    if (!vao || !vbo) throw new Error('Could not create particle buffers');
    this.vao = vao;
    this.vbo = vbo;
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, this.data.byteLength, gl.DYNAMIC_DRAW);
    const stride = 8 * 4;
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, stride, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 1, gl.FLOAT, false, stride, 12);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 1, gl.FLOAT, false, stride, 16);
    gl.enableVertexAttribArray(3);
    gl.vertexAttribPointer(3, 3, gl.FLOAT, false, stride, 20);
    gl.bindVertexArray(null);
  }

  clear(): void {
    for (let i = 0; i < this.items.length; i++) this.recycled.push(this.items[i]);
    this.items.length = 0;
    this.count = 0;
  }

  spawn(o: SpawnOpts): void {
    if (this.items.length >= this.max) {
      // Steal a random-ish existing slot so bursts never silently fail.
      const idx = (Math.random() * this.items.length) | 0;
      this.recycled.push(this.items[idx]);
      this.items[idx] = this.recycled.pop() as Particle;
      this.init(this.items[idx], o);
      return;
    }
    const p = this.recycled.pop() ?? ({} as Particle);
    this.init(p, o);
    this.items.push(p);
  }

  private init(p: Particle, o: SpawnOpts): void {
    p.x = o.x;
    p.y = o.y;
    p.z = o.z;
    p.vx = o.vx;
    p.vy = o.vy;
    p.vz = o.vz;
    p.age = 0;
    p.life = o.life;
    p.s0 = o.s0;
    p.s1 = o.s1;
    p.a0 = o.a0 ?? 0.6;
    const c = o.color ?? [0.82, 0.92, 0.95];
    p.r = c[0];
    p.g = c[1];
    p.b = c[2];
    p.drag = o.drag ?? 0.8;
    p.grav = o.grav ?? -1.4;
    p.fadeIn = o.fadeIn ?? 0.12;
    p.fadePow = o.fadePow ?? 1.0;
  }

  /** Shifts every live particle along z (used when the z reference changes). */
  rebaseZ(dz: number): void {
    for (let i = 0; i < this.items.length; i++) this.items[i].z += dz;
  }

  update(dt: number): void {
    let n = 0;
    for (let i = 0; i < this.items.length; i++) {
      const p = this.items[i];
      p.age += dt;
      if (p.age >= p.life) {
        this.recycled.push(p);
        continue;
      }
      const d = Math.exp(-p.drag * dt);
      p.vx *= d;
      p.vy = p.vy * d + p.grav * dt;
      p.vz *= d;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      this.items[n++] = p;
    }
    this.items.length = n;
    this.count = n;
  }

  /** Packs live particles into the GPU buffer, shifting z by zOff for world placement. */
  fill(zOff = 0): void {
    const arr = this.data;
    let k = 0;
    for (let i = 0; i < this.items.length; i++) {
      const p = this.items[i];
      const t = p.age / p.life;
      const grow = Math.pow(t, 0.62);
      const size = lerp(p.s0, p.s1, grow);
      let alpha = p.a0;
      if (this.additive) {
        alpha *= (1 - t) * (1 - t * 0.3);
      } else {
        alpha *= smoothstep(0, p.fadeIn, t) * (1 - Math.pow(t, p.fadePow));
      }
      arr[k++] = p.x;
      arr[k++] = p.y;
      arr[k++] = p.z + zOff;
      arr[k++] = size;
      arr[k++] = alpha;
      arr[k++] = p.r;
      arr[k++] = p.g;
      arr[k++] = p.b;
    }
    this.count = this.items.length;
    if (this.count > 0) {
      this.gl.bindBuffer(this.gl.ARRAY_BUFFER, this.vbo);
      this.gl.bufferSubData(this.gl.ARRAY_BUFFER, 0, arr, 0, k);
    }
  }

  draw(shader: Shader): void {
    if (this.count <= 0) return;
    const gl = this.gl;
    if (this.additive) {
      gl.blendFunc(gl.ONE, gl.ONE);
      shader.f('uSoft', 0.35);
    } else {
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      shader.f('uSoft', 1.0);
    }
    gl.bindVertexArray(this.vao);
    gl.drawArrays(gl.POINTS, 0, this.count);
  }
}

/** Deterministic spray, spindrift and burst direction for TIDEFALL. */
export class SprayFX {
  readonly mist: ParticlePool;
  readonly glint: ParticlePool;
  /** World-space z shift for every particle (set per frame by the renderer). */
  zOffset = 0;
  private rng = mulberry32(0x71de);

  constructor(gl: WebGL2RenderingContext) {
    this.mist = new ParticlePool(gl, 3200, false);
    this.glint = new ParticlePool(gl, 620, true);
  }

  clear(): void {
    this.mist.clear();
    this.glint.clear();
    this.rng = mulberry32(0x71de);
  }

  resetRng(): void {
    this.rng = mulberry32(0x71de);
  }

  update(dt: number): void {
    this.mist.update(dt);
    this.glint.update(dt);
  }

  fill(): void {
    this.mist.fill(this.zOffset);
    this.glint.fill(this.zOffset);
  }

  /** Keeps live particles where they are in the world when zOffset changes. */
  rebaseZ(dz: number): void {
    this.mist.rebaseZ(dz);
    this.glint.rebaseZ(dz);
  }

  private rand(): number {
    return this.rng();
  }

  private emitGlint(x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number, size: number, bright = 1): void {
    this.glint.spawn({
      x,
      y,
      z,
      vx,
      vy,
      vz,
      life,
      s0: size,
      s1: size * 0.3,
      a0: 0.62 * bright,
      color: [1.7, 1.15, 0.66],
      drag: 0.5,
      grav: -3.6,
      fadePow: 1.2,
    });
  }

  /** Streaming spindrift off the lip and the breaking crest. */
  emitCrest(ride: Ride, dt: number): void {
    const b = ride.inBarrel ? ride.barrel : 0;
    const lipCount = Math.round(dt * (195 + 60 * b) + this.rand());
    for (let i = 0; i < lipCount; i++) {
      const d = 2.5 + Math.pow(this.rand(), 1.65) * 28;
      const c = curlAt(d, ride.time);
      if (c < 0.32) continue;
      const l = 0.64 + this.rand() * 0.34;
      const v = WAVE.V_FACE_END + l * (1 - WAVE.V_FACE_END);
      const lp = localProfile(d, v, ride.time);
      const jx = (this.rand() - 0.5) * 1.8;
      const jy = (this.rand() - 0.5) * 1.2;
      const jz = (this.rand() - 0.5) * 1.4;
      const x = ride.xb + d + jx;
      const y = lp.y + jy + 0.2;
      const z = lp.z + jz;
      this.mist.spawn({
        x,
        y,
        z,
        vx: 0.4 + this.rand() * 3.4,
        vy: 1.4 + this.rand() * 4.2,
        vz: 1.0 + this.rand() * 3.8,
        life: 0.8 + this.rand() * 0.7,
        s0: 0.035 + this.rand() * 0.045,
        s1: 0.16 + this.rand() * 0.18,
        a0: 0.10 + this.rand() * 0.08,
        color: [0.78 + this.rand() * 0.12, 0.9, 0.94],
        drag: 0.75,
        grav: -1.15,
        fadePow: 1.35,
      });
      if (this.rand() < 0.18) {
        this.emitGlint(x, y, z, 0.5 + this.rand() * 3.2, 2.0 + this.rand() * 4.0, 0.8 + this.rand() * 3.0, 0.6 + this.rand() * 0.9, 0.020 + this.rand() * 0.018, 1.0);
      }
    }

    // Spindrift torn off the lip's trailing edge and streaming back into the tube.
    const plumeCount = Math.round(dt * (280 + 60 * b) + this.rand());
    for (let i = 0; i < plumeCount; i++) {
      const d = 2.0 + Math.pow(this.rand(), 1.35) * 29;
      const c = curlAt(d, ride.time);
      if (c < 0.38) continue;
      const l = 0.94 + this.rand() * 0.07;
      const v = WAVE.V_FACE_END + l * (1 - WAVE.V_FACE_END);
      const lp = localProfile(d, v, ride.time);
      this.mist.spawn({
        x: ride.xb + d + (this.rand() - 0.5) * 2.0,
        y: lp.y + 0.02 + this.rand() * 0.4,
        z: lp.z - 0.1 + (this.rand() - 0.5) * 0.5,
        vx: -0.4 + this.rand() * 2.4,
        vy: 0.0 + this.rand() * 1.0,
        vz: -1.4 - this.rand() * 1.8,
        life: 0.45 + this.rand() * 0.40,
        s0: 0.030 + this.rand() * 0.022,
        s1: 0.10 + this.rand() * 0.09,
        a0: 0.20 + this.rand() * 0.12,
        color: [0.96, 0.93, 0.86],
        drag: 0.45,
        grav: -1.2,
        fadeIn: 0.16,
        fadePow: 1.25,
      });
    }

    // Dense fine mist peeling straight off the lip edge into the barrel.
    const dripCount = Math.round(dt * (140 + 40 * b) + this.rand());
    for (let i = 0; i < dripCount; i++) {
      const d = 3.5 + Math.pow(this.rand(), 1.3) * 24;
      const c = curlAt(d, ride.time);
      if (c < 0.35) continue;
      const lp = localProfile(d, 1.0, ride.time);
      this.mist.spawn({
        x: ride.xb + d + (this.rand() - 0.5) * 1.6,
        y: lp.y + 0.05 - this.rand() * 0.25,
        z: lp.z + (this.rand() - 0.5) * 0.45,
        vx: 0.3 + this.rand() * 2.0,
        vy: -0.5 - this.rand() * 1.4,
        vz: -0.8 - this.rand() * 2.0,
        life: 0.40 + this.rand() * 0.40,
        s0: 0.024 + this.rand() * 0.020,
        s1: 0.06 + this.rand() * 0.07,
        a0: 0.16 + this.rand() * 0.10,
        color: [0.90, 0.96, 0.94],
        drag: 0.5,
        grav: -2.6,
        fadeIn: 0.10,
        fadePow: 1.2,
      });
    }

    // Violent spume where the lip lands at the break front.
    const frontCount = Math.round(dt * (72 + 32 * smoothstep(30, 8, ride.d)) + this.rand() * 0.6);
    for (let i = 0; i < frontCount; i++) {
      const d = -3 + this.rand() * 6.5;
      const p = 0.28 + this.rand() * 0.62;
      const pt = facePoint(ride.xb, Math.max(0.5, d), p);
      this.mist.spawn({
        x: pt[0] + (this.rand() - 0.5) * 3.0,
        y: pt[1] + 1.0 + this.rand() * 2.2,
        z: pt[2] + 1.2 + this.rand() * 2.2,
        vx: 1.2 + this.rand() * 4.8,
        vy: 2.0 + this.rand() * 4.8,
        vz: 1.4 + this.rand() * 4.2,
        life: 1.5 + this.rand() * 1.4,
        s0: 0.10 + this.rand() * 0.12,
        s1: 0.5 + this.rand() * 0.62,
        a0: 0.16 + this.rand() * 0.18,
        color: [0.82, 0.92, 0.94],
        drag: 0.6,
        grav: -1.6,
        fadePow: 1.3,
      });
      if (this.rand() < 0.11) {
        this.emitGlint(pt[0], pt[1] + 2.0, pt[2] + 2.0, 1.5 + this.rand() * 4, 2.5 + this.rand() * 4.5, 1.2 + this.rand() * 3.5, 0.7 + this.rand() * 0.9, 0.022 + this.rand() * 0.020, 0.8);
      }
    }
  }

  /** Rail spray and a soft wake thrown off the board's edge. */
  emitRail(ride: Ride, dt: number, carve: number): void {
    if (ride.mode === 'air' || ride.mode === 'wipe') return;
    const speedT = clamp((ride.vx - 7) / 18, 0, 1);
    const b = ride.inBarrel ? ride.barrel : 0;
    const rate = 52 + speedT * 85 + Math.abs(carve) * 180 + b * 45;
    let count = Math.round(dt * rate + this.rand() * 0.7);
    const pp = facePoint(ride.xb, ride.d, ride.p);

    // Soft trailing wake hugging the face behind the board.
    const wakeCount = Math.round(dt * (30 + speedT * 50) + this.rand() * 0.6);
    for (let i = 0; i < wakeCount; i++) {
      const back = -0.9 - this.rand() * 1.4;
      const lateral = (this.rand() - 0.5) * 0.5 + 0.12;
      this.mist.spawn({
        x: pp[0] + back,
        y: pp[1] + 0.05 + this.rand() * 0.1,
        z: pp[2] + lateral,
        vx: -1.0 - this.rand() * 1.4,
        vy: 0.25 + this.rand() * 0.5,
        vz: 0.15 + this.rand() * 0.4,
        life: 1.1 + this.rand() * 0.9,
        s0: 0.06 + this.rand() * 0.06,
        s1: 0.38 + this.rand() * 0.42,
        a0: 0.028 + this.rand() * 0.030,
        color: [0.82, 0.93, 0.95],
        drag: 1.1,
        grav: -0.2,
        fadeIn: 0.16,
        fadePow: 1.35,
      });
    }

    if (count <= 0) return;
    count = Math.min(count, 9);
    for (let i = 0; i < count; i++) {
      const back = -0.45 - this.rand() * 0.85;
      const lateral = (carve >= 0 ? -1 : 1) * (0.1 + this.rand() * 0.45) + 0.2;
      const x = pp[0] + back + (this.rand() - 0.5) * 0.35;
      const y = pp[1] + 0.12 + this.rand() * 0.25;
      const z = pp[2] + lateral + (this.rand() - 0.5) * 0.25;
      const power = 0.55 + Math.abs(carve) * 0.9 + speedT * 0.5;
      this.mist.spawn({
        x,
        y,
        z,
        vx: -2.2 - this.rand() * 3.4 * power,
        vy: 1.0 + this.rand() * 2.8 * power,
        vz: 1.1 + this.rand() * 2.6 * power,
        life: 0.5 + this.rand() * 0.65,
        s0: 0.02 + this.rand() * 0.025,
        s1: 0.07 + this.rand() * 0.11,
        a0: 0.12 + this.rand() * 0.12,
        color: [0.84, 0.93, 0.95],
        drag: 0.65,
        grav: -2.2,
        fadeIn: 0.08,
        fadePow: 1.1,
      });
      if (this.rand() < 0.10 + Math.abs(carve) * 0.20) {
        this.emitGlint(x, y + 0.1, z, -1.8 - this.rand() * 3.2, 1.6 + this.rand() * 3.4 * power, 1.0 + this.rand() * 2.6, 0.45 + this.rand() * 0.55, 0.012 + this.rand() * 0.012, 0.9);
      }
    }
  }

  /** Foam wake and bow spray trailing the jet board in free roam (world coords). */
  emitWake(x: number, y: number, z: number, fx: number, fz: number, speed: number, dt: number, boostK: number): void {
    const sk = clamp(speed / 32, 0, 1);
    const rate = 36 + sk * 150 + boostK * 110;
    let n = Math.round(dt * rate + this.rand() * 0.6);
    if (n <= 0) return;
    n = Math.min(n, 9);
    const rx = -fz;
    const rz = fx;
    for (let i = 0; i < n; i++) {
      const back = 1.0 + this.rand() * 0.7;
      const lat = (this.rand() - 0.5) * (0.5 + sk * 1.3);
      const px = x - fx * back + rx * lat;
      const pz = z - fz * back + rz * lat;
      this.mist.spawn({
        x: px,
        y: y + 0.06 + this.rand() * 0.14,
        z: pz,
        vx: -fx * (0.6 + this.rand() * 1.6 + sk) + rx * lat * 1.5,
        vy: 0.25 + this.rand() * (0.7 + sk * 0.9),
        vz: -fz * (0.6 + this.rand() * 1.6 + sk) + rz * lat * 1.5,
        life: 0.45 + this.rand() * 0.7,
        s0: 0.04 + this.rand() * 0.05,
        s1: 0.09 + this.rand() * 0.14 + boostK * 0.11,
        a0: 0.13 + this.rand() * 0.13 + boostK * 0.07,
        color: [0.9, 0.97, 0.98],
        drag: 1.3,
        grav: -0.15,
        fadeIn: 0.14,
        fadePow: 1.4,
      });
      if (this.rand() < 0.08 + boostK * 0.22) {
        this.emitGlint(
          px,
          y + 0.14,
          pz,
          -fx * 1.2 + (this.rand() - 0.5) * 1.8,
          0.9 + this.rand() * 1.9,
          -fz * 1.2 + (this.rand() - 0.5) * 1.8,
          0.35 + this.rand() * 0.45,
          0.014 + this.rand() * 0.012,
          0.9,
        );
      }
    }
  }

  burstJump(ride: Ride): void {
    const pp = facePoint(ride.xb, ride.d, ride.p);
    for (let i = 0; i < 14; i++) {
      const a = this.rand() * Math.PI * 2;
      const sp = 1.2 + this.rand() * 2.4;
      this.mist.spawn({
        x: pp[0] + Math.cos(a) * 0.3,
        y: pp[1] + 0.15,
        z: pp[2] + Math.sin(a) * 0.3,
        vx: Math.cos(a) * sp - 1.2,
        vy: 1.2 + this.rand() * 1.8,
        vz: Math.sin(a) * sp + 0.8,
        life: 0.5 + this.rand() * 0.4,
        s0: 0.08,
        s1: 0.42 + this.rand() * 0.25,
        a0: 0.32,
        color: [0.84, 0.93, 0.95],
        drag: 0.8,
        grav: -2.5,
      });
    }
  }

  burstLand(ride: Ride, airTime: number): void {
    const pp = facePoint(ride.xb, ride.d, ride.p);
    const n = 34 + Math.round(airTime * 34);
    for (let i = 0; i < n; i++) {
      const a = this.rand() * Math.PI * 2;
      const sp = 1.8 + this.rand() * 4.4;
      this.mist.spawn({
        x: pp[0] + Math.cos(a) * 0.4,
        y: pp[1] + 0.15 + this.rand() * 0.3,
        z: pp[2] + Math.sin(a) * 0.35,
        vx: Math.cos(a) * sp - 1.6,
        vy: 1.4 + this.rand() * 3.6,
        vz: Math.sin(a) * sp + 1.3,
        life: 0.6 + this.rand() * 0.7,
        s0: 0.10 + this.rand() * 0.08,
        s1: 0.5 + this.rand() * 0.5,
        a0: 0.28 + this.rand() * 0.22,
        color: [0.84, 0.93, 0.95],
        drag: 0.8,
        grav: -2.2,
        fadePow: 1.2,
      });
    }
    for (let i = 0; i < 20; i++) {
      const a = this.rand() * Math.PI * 2;
      const sp = 2.0 + this.rand() * 4.0;
      this.emitGlint(pp[0], pp[1] + 0.3, pp[2], Math.cos(a) * sp, 2.0 + this.rand() * 3.8, Math.sin(a) * sp + 1.2, 0.5 + this.rand() * 0.7, 0.020 + this.rand() * 0.018, 1.0);
    }
  }

  burstWipe(ride: Ride): void {
    const pp = facePoint(ride.xb, ride.d, ride.p);
    const cy = pp[1] + 0.7 + ride.airY;
    for (let i = 0; i < 150; i++) {
      const a = this.rand() * Math.PI * 2;
      const el = this.rand() * 1.1 - 0.12;
      const sp = 2.2 + Math.pow(this.rand(), 0.7) * 8.5;
      this.mist.spawn({
        x: pp[0] + (this.rand() - 0.5) * 1.6,
        y: cy + (this.rand() - 0.5) * 1.2,
        z: pp[2] + (this.rand() - 0.5) * 1.2,
        vx: Math.cos(a) * Math.cos(el) * sp - 2.0,
        vy: 1.5 + Math.abs(Math.sin(el)) * sp * 0.9,
        vz: Math.sin(a) * Math.cos(el) * sp * 0.8 + 1.8,
        life: 0.8 + this.rand() * 1.5,
        s0: 0.12 + this.rand() * 0.14,
        s1: 0.7 + this.rand() * 0.95,
        a0: 0.26 + this.rand() * 0.26,
        color: [0.83, 0.93, 0.95],
        drag: 0.75,
        grav: -2.0,
        fadePow: 1.15,
      });
    }
    for (let i = 0; i < 64; i++) {
      const a = this.rand() * Math.PI * 2;
      const sp = 3 + this.rand() * 7;
      this.emitGlint(pp[0], cy, pp[2], Math.cos(a) * sp - 1.5, 2.0 + this.rand() * 5.5, Math.sin(a) * sp + 1.0, 0.6 + this.rand() * 0.9, 0.020 + this.rand() * 0.022, 1.0);
    }
  }
}
