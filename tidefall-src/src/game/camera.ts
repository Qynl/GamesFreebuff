import { mat4, vec3 } from 'gl-matrix';
import { clamp, damp, lerp } from './noise';
import { Ride } from './physics';
import { WAVE, faceHeight, facePoint } from './wave';

export type CameraMode = 'title' | 'explore';

/** Open-water rider state the explore and title cameras follow. */
export interface FreeView {
  x: number;
  y: number;
  z: number;
  heading: number;
  speed: number;
  boostK: number;
  steer: number;
  /** 0..1: eases the lens down to the tube mouth while the rider is barrelled. */
  tube?: number;
  /** Lowest world x the lens may take (keeps it clear of the whitewater heap). */
  minX?: number;
}

/**
 * One rig for the whole odyssey:
 * - explore: a chase camera behind the board that pulls back with speed. The
 *   same rig follows the rider onto a wave (the caller feeds it the wave
 *   position), so catching a set never cuts the camera. When the rider climbs
 *   into the barrel it eases down to the tube mouth (free.tube).
 * - title: a slow cinematic tracking shot off the rider's quarter.
 */
export class CameraRig {
  pos = vec3.fromValues(30, 16, 2);
  target = vec3.fromValues(50, 12, -12);
  fov = 58;
  roll = 0;
  trauma = 0;
  mode: CameraMode = 'explore';
  private shakeClock = 0;
  private desiredPos = vec3.create();
  private desiredTarget = vec3.create();
  private desiredRoll = 0;
  private desiredFov = 58;

  private rollM = mat4.create();
  private tubePos = vec3.create();
  private tubeTarget = vec3.create();

  /** Dev-only fixed camera override (used for framing diagnostics). */
  debugPos: vec3 | null = null;
  debugTarget: vec3 | null = null;
  debugFov: number | null = null;

  readonly view = mat4.create();
  readonly proj = mat4.create();
  readonly viewProj = mat4.create();
  readonly invViewProj = mat4.create();

  addTrauma(amount: number): void {
    this.trauma = Math.min(1, this.trauma + amount);
  }

  update(
    dt: number,
    ride: Ride,
    mode: CameraMode,
    time: number,
    aspect: number,
    reducedMotion = false,
    snap = false,
    zBase = 0,
    free?: FreeView,
  ): void {
    this.mode = mode;
    // On narrow (portrait) frames, aim closer to the rider so the surfer and
    // the wave stay inside the cropped horizontal field of view.
    const narrow = clamp(aspect / 1.3, 0.42, 1);

    if ((mode === 'explore' || mode === 'title') && free) {
      const fx = Math.cos(free.heading);
      const fz = Math.sin(free.heading);
      if (mode === 'explore') {
        const sk = clamp(free.speed / 30, 0, 1);
        const ahead = lerp(15, 19, sk) * (0.6 + 0.4 * narrow);
        const dist = (10.6 + sk * 3.0 + free.boostK * 1.6) * (0.86 + 0.14 * narrow);
        const camY = 4.5 + sk * 0.7 + free.boostK * 0.4 + (1 - narrow) * 1.8;
        vec3.set(this.desiredPos, free.x - fx * dist, free.y + camY, free.z - fz * dist);
        vec3.set(this.desiredTarget, free.x + fx * ahead, free.y + 1.5 + (1 - narrow) * 2.2, free.z + fz * ahead);
        this.desiredFov = 56 + sk * 7 + free.boostK * 7;
        this.desiredRoll = -free.steer * 0.045;
        if (free.minX !== undefined && this.desiredPos[0] < free.minX) this.desiredPos[0] = free.minX;

        // Deep in the tube the lens eases from the chase view down to the
        // mouth of the barrel, so the rider stays in view under the pitching
        // lip. The blend follows the barrel factor: it moves only as the
        // rider climbs into the pocket, never as a cut.
        const tube = free.tube ?? 0;
        if (tube > 0.001) {
          const pp = facePoint(ride.xb, ride.d, ride.p);
          const px = pp[0];
          const py = pp[1];
          const pz = pp[2];
          const hs = WAVE.H0 / 21;
          const tb = ride.barrel;
          const carve = clamp(ride.vp / 0.42, -1, 1);
          const speedK = clamp((ride.vx - 14.5) * 0.05, -0.45, 0.95);
          const back = lerp(10.2, 7.4, tb) + speedK * 0.55;
          const tubeY = lerp(2.8 + 1.4 * hs + ride.p * 2.5, 2.2 + 0.5 * hs, tb);
          const tubeZ = Math.max(pz + lerp(17.6, 19.2, tb) - carve * 0.9, 3.0);
          vec3.set(this.tubePos, Math.max(px - back, ride.xb - 1.2 + 2.2 * tb), tubeY, tubeZ);
          const aheadT = lerp(6.6, 1.8, tb) * (0.55 + 0.45 * narrow);
          const ty = lerp(2.0 + py * 0.64 + ride.p * 1.15, py * 0.88 + 0.3, tb) + ride.airY * 0.12;
          const tz = pz + lerp(7.6, 5.6, tb) * narrow + carve * 0.28;
          vec3.set(this.tubeTarget, px + aheadT, ty, tz);
          // The tube camera is built in wave-local space, then moved to the break.
          this.groundClamp(this.tubePos, ride, 1.35);
          this.tubePos[2] += zBase;
          this.tubeTarget[2] += zBase;
          if (free.minX !== undefined && this.tubePos[0] < free.minX) this.tubePos[0] = free.minX;
          const tubeFov = 55 + clamp((ride.vx - 14.5) * 0.5, -3.5, 7.0) + tb * 5.4;
          vec3.lerp(this.desiredPos, this.desiredPos, this.tubePos, tube);
          vec3.lerp(this.desiredTarget, this.desiredTarget, this.tubeTarget, tube);
          this.desiredFov = lerp(this.desiredFov, tubeFov, tube);
          this.desiredRoll = lerp(this.desiredRoll, -carve * 0.02, tube);
        }

        if (snap) {
          vec3.copy(this.pos, this.desiredPos);
          vec3.copy(this.target, this.desiredTarget);
          this.fov = this.desiredFov;
          this.roll = this.desiredRoll;
        } else {
          vec3.lerp(this.pos, this.pos, this.desiredPos, 1 - Math.exp(-4.6 * dt));
          vec3.lerp(this.target, this.target, this.desiredTarget, 1 - Math.exp(-6.5 * dt));
          this.fov = damp(this.fov, this.desiredFov, 3.0, dt);
          this.roll = damp(this.roll, this.desiredRoll, 4.0, dt);
          if (free.minX !== undefined && this.pos[0] < free.minX) this.pos[0] = free.minX;
        }
      } else {
        // Title: slow drift off the rider's left quarter, looking down the line.
        const sway = reducedMotion ? 0 : 1;
        const rx = -fz;
        const rz = fx;
        const side = -4.8 + Math.sin(time * 0.07) * 1.6 * sway;
        const back = 8.4 + Math.sin(time * 0.09 + 1.1) * 0.9 * sway;
        const camY = free.y + 2.45 + Math.sin(time * 0.12 + 0.4) * 0.3 * sway + (1 - narrow) * 1.4;
        vec3.set(this.desiredPos, free.x - fx * back + rx * side, camY, free.z - fz * back + rz * side);
        const ahead = 15 * (0.55 + 0.45 * narrow);
        vec3.set(
          this.desiredTarget,
          free.x + fx * ahead + rx * 1.4,
          free.y + 2.9,
          free.z + fz * ahead + rz * 1.4,
        );
        this.desiredFov = 51;
        this.desiredRoll = Math.sin(time * 0.1) * 0.006 * sway;
        if (snap) {
          vec3.copy(this.pos, this.desiredPos);
          vec3.copy(this.target, this.desiredTarget);
          this.fov = this.desiredFov;
          this.roll = this.desiredRoll;
        } else {
          vec3.lerp(this.pos, this.pos, this.desiredPos, 1 - Math.exp(-2.4 * dt));
          vec3.lerp(this.target, this.target, this.desiredTarget, 1 - Math.exp(-3.2 * dt));
          this.fov = damp(this.fov, this.desiredFov, 1.8, dt);
          this.roll = damp(this.roll, this.desiredRoll, 2.0, dt);
        }
      }
    }

    // Trauma-based shake.
    this.shakeClock += dt;
    if (!reducedMotion) {
      if (this.trauma > 0.001) {
        const s = this.trauma * this.trauma;
        const t = this.shakeClock;
        this.pos[0] += (Math.sin(t * 41.3) + Math.sin(t * 27.1 + 1.3) * 0.6) * 0.32 * s;
        this.pos[1] += (Math.sin(t * 37.7 + 0.4) + Math.sin(t * 23.3 + 2.1) * 0.5) * 0.36 * s;
        this.pos[2] += Math.sin(t * 31.9 + 1.7) * 0.22 * s;
        this.roll += (Math.sin(t * 33.1 + 0.9) + Math.sin(t * 19.3) * 0.5) * 0.03 * s;
      }
      this.trauma = Math.max(0, this.trauma - dt * 1.55);
    } else {
      this.trauma = 0;
    }

    if (this.debugPos && this.debugTarget) {
      vec3.copy(this.pos, this.debugPos);
      vec3.copy(this.target, this.debugTarget);
      if (this.debugFov) this.fov = this.debugFov;
      this.roll = 0;
      this.trauma = 0;
    }

    const upW = vec3.fromValues(0, 1, 0);
    mat4.lookAt(this.view, this.pos, this.target, upW);
    if (Math.abs(this.roll) > 1e-5) {
      // Roll the lens around its own view axis (pre-multiply in camera space).
      // Post-multiplying would orbit the camera around the world Z axis instead.
      mat4.fromZRotation(this.rollM, this.roll);
      mat4.multiply(this.view, this.rollM, this.view);
    }
    // Keep a wide horizontal view on portrait phones by opening the vertical FOV.
    let vfov = this.fov;
    if (aspect < 1.3) {
      const half = Math.tan((this.fov * Math.PI) / 360) * (1.3 / Math.max(0.35, aspect));
      vfov = Math.min(86, (Math.atan(half) * 360) / Math.PI);
    }
    mat4.perspective(this.proj, (vfov * Math.PI) / 180, Math.max(aspect, 0.2), 0.12, 5200);
    mat4.multiply(this.viewProj, this.proj, this.view);
    mat4.invert(this.invViewProj, this.viewProj);
  }

  private groundClamp(pos: vec3, ride: Ride, clearance: number): void {
    // Stay clear of the clean face if the lens ever swings over the trough line.
    const pCam = -pos[2] / WAVE.ZC;
    if (pCam > 0 && pCam < 1.02) {
      const dCam = pos[0] - ride.xb;
      const pc = clamp(pCam, 0, 1);
      const h = faceHeight(Math.max(0.5, dCam), pc);
      const minY = h + clearance;
      if (pos[1] < minY) pos[1] = minY;
    }
    if (pos[1] < 1.6) pos[1] = 1.6;
    // Never move inside the whitewater heap toward the wave's crest.
    if (pos[0] < ride.xb + 5.0 && pos[0] > ride.xb - 90 && pos[1] < 2.2) pos[1] = 2.2;
  }
}
