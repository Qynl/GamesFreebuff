/** First-person controller: keyboard/touch movement, pointer-lock look, collision, head bob and hiding. */

import * as THREE from 'three';
import { TILE, Tile, tileAt } from './generator';
import type { World } from './world';
import type { Settings } from './save';
import { clamp } from './rng';
import { PointerLookGuard } from './lookGuard';

const PLAYER_RADIUS = 0.34;
const EYE_STAND = 1.68;
const EYE_CROUCH = 1.08;
const EYE_HIDDEN = 1.3;

export class Player {
  readonly camera: THREE.PerspectiveCamera;
  readonly canvas: HTMLCanvasElement;
  x: number;
  z: number;
  yaw: number;
  pitch = 0;
  vx = 0;
  vz = 0;
  readonly keys = new Set<string>();
  crouchToggle = false;
  hidden = false;
  sprinting = false;
  crouching = false;
  moving = false;
  speed = 0;
  bobPhase = 0;
  bobAmount = 0;
  stepAccum = 0;
  trauma = 0;
  sensitivity = 1;
  invertY = false;
  reducedMotion = false;
  mouseLocked = false;
  dragging = false;
  lastMouseX = 0;
  lastMouseY = 0;
  fov = 68;
  private readonly touchMove = { x: 0, y: 0 };
  private touchSprint = false;
  private touchActive = false;
  private hidingYaw = 0;
  private hidingPitch = 0;
  private readonly baseFov = 68;
  private readonly tmpF = new THREE.Vector3();
  private readonly lookGuard = new PointerLookGuard();
  onFootstep: ((sprinting: boolean, crouching: boolean) => void) | null = null;
  onPointerLock: ((locked: boolean) => void) | null = null;
  private readonly listeners: Array<() => void> = [];

  constructor(camera: THREE.PerspectiveCamera, canvas: HTMLCanvasElement, spawnX: number, spawnZ: number, spawnYaw: number, settings: Settings) {
    this.camera = camera;
    this.canvas = canvas;
    this.x = spawnX;
    this.z = spawnZ;
    this.yaw = spawnYaw;
    camera.rotation.order = 'YXZ';
    this.applySettings(settings);
    this.attach();
    this.applyCamera(0, 0);
  }

  applySettings(s: Settings): void {
    this.sensitivity = s.sensitivity;
    this.invertY = s.invertY;
    this.reducedMotion = s.reducedMotion;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private on(target: EventTarget, type: string, fn: (ev: any) => void, opts?: AddEventListenerOptions): void {
    target.addEventListener(type, fn as EventListener, opts);
    this.listeners.push(() => target.removeEventListener(type, fn as EventListener, opts));
  }

  private attach(): void {
    this.on(window, 'keydown', (e) => {
      if (e.repeat && e.code === 'KeyC') return;
      this.keys.add(e.code);
      if (e.code === 'KeyC' && !this.hidden) this.crouchToggle = !this.crouchToggle;
    });
    this.on(window, 'keyup', (e) => {
      this.keys.delete(e.code);
    });
    this.on(window, 'blur', () => this.releaseKeys());
    this.on(document, 'visibilitychange', () => {
      if (document.hidden) this.releaseKeys();
    });
    this.on(document, 'mousemove', (e) => {
      if (this.mouseLocked) {
        // Queue raw pointer-lock deltas; the guard drops post-lock jumps and spikes.
        this.lookGuard.push(e.movementX || 0, e.movementY || 0, performance.now(), true);
      } else if (this.dragging) {
        const dx = e.clientX - this.lastMouseX;
        const dy = e.clientY - this.lastMouseY;
        this.lastMouseX = e.clientX;
        this.lastMouseY = e.clientY;
        this.lookGuard.push(dx * 1.15, dy * 1.15, performance.now(), false);
      }
    });
    this.on(this.canvas, 'mousedown', (e) => {
      if (e.button !== 0) return;
      this.dragging = true;
      this.lastMouseX = e.clientX;
      this.lastMouseY = e.clientY;
    });
    this.on(window, 'mouseup', () => {
      this.dragging = false;
    });
    this.on(this.canvas, 'contextmenu', (e) => e.preventDefault());
    this.on(document, 'pointerlockchange', () => {
      const locked = document.pointerLockElement === this.canvas;
      if (locked !== this.mouseLocked) {
        this.mouseLocked = locked;
        // Reset queued motion and ignore the first ghost events after lock engages.
        this.lookGuard.setLocked(locked, performance.now());
        this.onPointerLock?.(locked);
      }
    });
  }

  detach(): void {
    for (const off of this.listeners) off();
    this.listeners.length = 0;
  }

  releaseKeys(): void {
    this.keys.clear();
    this.touchMove.x = 0;
    this.touchMove.y = 0;
    this.touchActive = false;
    this.dragging = false;
    this.lookGuard.clear();
  }

  /** Pointer-lock diagnostics (QA): accepted/rejected events and queued pixels. */
  get lookStats(): { accepted: number; rejected: number; buffered: number } {
    const b = this.lookGuard.buffered;
    return { accepted: this.lookGuard.acceptedCount, rejected: this.lookGuard.rejectedCount, buffered: Math.hypot(b.x, b.y) };
  }

  requestLock(): void {
    const el = this.canvas as HTMLCanvasElement & {
      requestPointerLock?: (options?: { unadjustedMovement?: boolean }) => Promise<void> | void;
    };
    if (!el.requestPointerLock) return;
    const plain = (): void => {
      try {
        const res = el.requestPointerLock!() as unknown as Promise<void> | undefined;
        if (res && typeof res.catch === 'function') res.catch(() => {});
      } catch {
        // Keyboard and drag-look fallback still work.
      }
    };
    try {
      // Ask for raw, unaccelerated mouse input so fast turns stay linear. Browsers that do
      // not support the option reject the promise (or throw); fall back to a plain request.
      const res = el.requestPointerLock({ unadjustedMovement: true }) as unknown as Promise<void> | undefined;
      if (res && typeof res.catch === 'function') {
        res.catch(() => plain());
      }
    } catch {
      plain();
    }
  }

  exitLock(): void {
    if (document.pointerLockElement === this.canvas) {
      try {
        document.exitPointerLock();
      } catch {
        // ignore
      }
    }
  }

  addLook(dx: number, dy: number): void {
    const sens = 0.0021 * this.sensitivity;
    const mx = dx * sens;
    const my = dy * sens * (this.invertY ? -1 : 1);
    if (this.hidden) {
      this.yaw = clamp(this.yaw - mx, this.hidingYaw - 0.62, this.hidingYaw + 0.62);
      this.pitch = clamp(this.pitch - my, this.hidingPitch - 0.28, this.hidingPitch + 0.24);
    } else {
      this.yaw -= mx;
      this.pitch = clamp(this.pitch - my, -1.46, 1.46);
    }
  }

  /** Consume queued, smoothed pointer-lock movement for this frame. */
  private drainLook(dt: number): void {
    const d = this.lookGuard.consume(dt, 28);
    if (d.x !== 0 || d.y !== 0) this.addLook(d.x, d.y);
  }

  setTouchMove(x: number, y: number): void {
    this.touchMove.x = clamp(x, -1, 1);
    this.touchMove.y = clamp(y, -1, 1);
    this.touchActive = Math.hypot(x, y) > 0.05;
  }

  setTouchSprint(on: boolean): void {
    this.touchSprint = on;
  }

  addTouchLook(dx: number, dy: number): void {
    this.lookGuard.push(dx * 1.25, dy * 1.25, performance.now(), false);
  }

  addTrauma(amount: number): void {
    this.trauma = clamp(this.trauma + amount, 0, 1);
  }

  teleport(x: number, z: number, yaw?: number): void {
    this.lookGuard.clear();
    this.x = x;
    this.z = z;
    this.vx = 0;
    this.vz = 0;
    if (yaw !== undefined) this.yaw = yaw;
    this.pitch = 0;
    this.stepAccum = 0;
    this.trauma = 0;
  }

  enterLocker(x: number, z: number, yaw: number): void {
    this.hidden = true;
    this.x = x;
    this.z = z;
    this.vx = 0;
    this.vz = 0;
    this.lookGuard.clear();
    this.hidingYaw = yaw;
    this.hidingPitch = 0;
    this.yaw = yaw;
    this.pitch = 0;
    this.crouchToggle = false;
    this.setTouchMove(0, 0);
  }

  exitLocker(x: number, z: number, yaw = this.hidingYaw): void {
    this.lookGuard.clear();
    this.hidden = false;
    this.x = x;
    this.z = z;
    this.yaw = yaw;
    this.pitch = 0;
    this.vx = 0;
    this.vz = 0;
  }

  /** Checks both the tile grid and prop AABBs for a free standing position. */
  canStand(world: World, x: number, z: number): boolean {
    const samples = 8;
    for (let i = 0; i < samples; i++) {
      const a = (i / samples) * Math.PI * 2;
      const px = x + Math.cos(a) * PLAYER_RADIUS;
      const pz = z + Math.sin(a) * PLAYER_RADIUS;
      const t = tileAt(world.grid, Math.floor(px / TILE), Math.floor(pz / TILE));
      if (t !== Tile.Room && t !== Tile.Corridor) return false;
    }
    for (const c of world.colliders) {
      if (x > c.minX - PLAYER_RADIUS && x < c.maxX + PLAYER_RADIUS && z > c.minZ - PLAYER_RADIUS && z < c.maxZ + PLAYER_RADIUS) return false;
    }
    return true;
  }

  update(dt: number, world: World, time: number): void {
    // Smooth queued mouse-look first so this frame's movement uses the new heading.
    this.drainLook(dt);
    const k = this.keys;
    let ix = 0;
    let iz = 0;
    this.sprinting = false;
    this.moving = false;

    if (this.hidden) {
      this.vx = 0;
      this.vz = 0;
      this.crouching = true;
      this.bobAmount += (0 - this.bobAmount) * Math.min(1, dt * 6);
    } else {
      if (k.has('KeyW') || k.has('ArrowUp')) iz += 1;
      if (k.has('KeyS') || k.has('ArrowDown')) iz -= 1;
      if (k.has('KeyD') || k.has('ArrowRight')) ix += 1;
      if (k.has('KeyA') || k.has('ArrowLeft')) ix -= 1;
      if (this.touchActive) {
        ix += this.touchMove.x;
        iz += -this.touchMove.y;
      }
      let mag = Math.hypot(ix, iz);
      if (mag > 1) {
        ix /= mag;
        iz /= mag;
        mag = 1;
      }
      const holdCrouch = k.has('ControlLeft') || k.has('ControlRight');
      const wantCrouch = holdCrouch || this.crouchToggle;
      this.crouching = wantCrouch;
      const wantSprint = (k.has('ShiftLeft') || k.has('ShiftRight') || this.touchSprint) && iz > 0.25 && !wantCrouch && mag > 0.1;
      this.sprinting = wantSprint;
      const maxSpeed = wantCrouch ? 1.72 : wantSprint ? 5.3 : 3.3;
      const fx = -Math.sin(this.yaw);
      const fz = -Math.cos(this.yaw);
      const rx = Math.cos(this.yaw);
      const rz = -Math.sin(this.yaw);
      const tvx = (fx * iz + rx * ix) * maxSpeed;
      const tvz = (fz * iz + rz * ix) * maxSpeed;
      const accel = mag > 0.05 ? 13 : 16;
      const a = 1 - Math.exp(-accel * dt);
      this.vx += (tvx - this.vx) * a;
      this.vz += (tvz - this.vz) * a;

      const dx = this.vx * dt;
      const dz = this.vz * dt;
      const ox = this.x;
      const oz = this.z;
      if (Math.abs(dx) > 1e-6) {
        if (this.canStand(world, this.x + dx, this.z)) this.x += dx;
        else this.vx = 0;
      }
      if (Math.abs(dz) > 1e-6) {
        if (this.canStand(world, this.x, this.z + dz)) this.z += dz;
        else this.vz = 0;
      }
      const moved = Math.hypot(this.x - ox, this.z - oz);
      this.speed = dt > 0 ? moved / dt : 0;
      this.moving = moved > 0.002;
      if (!this.moving) {
        // never let a repeated collision build up phantom speed
        this.vx *= Math.max(0, 1 - dt * 8);
        this.vz *= Math.max(0, 1 - dt * 8);
      }
      this.bobPhase += moved * (wantSprint ? 2.35 : wantCrouch ? 2.7 : 2.25);
      const targetBob = this.moving ? (wantSprint ? 1.0 : wantCrouch ? 0.34 : 0.62) : 0;
      this.bobAmount += (targetBob - this.bobAmount) * Math.min(1, dt * 7);
      this.stepAccum += moved;
      const stride = wantSprint ? 2.5 : wantCrouch ? 1.55 : 2.0;
      if (this.stepAccum >= stride) {
        this.stepAccum -= stride;
        this.onFootstep?.(wantSprint, wantCrouch);
      }
    }

    this.trauma = Math.max(0, this.trauma - dt * 1.35);
    const targetFov = this.hidden ? 60 : this.sprinting ? 74 : this.crouching ? 64 : this.baseFov;
    this.fov += (targetFov - this.fov) * Math.min(1, dt * 4.5);
    this.applyCamera(dt, time);
  }

  applyCamera(_dt: number, time: number): void {
    const cam = this.camera;
    const motion = this.reducedMotion ? 0.25 : 1;
    const bob = this.bobAmount * motion;
    const eye = this.hidden ? EYE_HIDDEN : this.crouching ? EYE_CROUCH : EYE_STAND;
    // Subtle chest breathing: slow vertical lift and a slight side-to-side sway at rest.
    const breathY = Math.sin(time * 1.35) * 0.008 + Math.sin(time * 0.62 + 1.3) * 0.004;
    const bobY = Math.sin(this.bobPhase * 2) * 0.032 * bob + breathY * motion;
    const bobX = Math.cos(this.bobPhase) * 0.026 * bob + Math.sin(time * 0.67) * 0.004 * motion;
    const rx = Math.cos(this.yaw);
    const rz = -Math.sin(this.yaw);
    const t = time;
    const sh = this.trauma * this.trauma;
    const sx = sh * (Math.sin(t * 37.1) + Math.sin(t * 61.7) * 0.5) * 0.045;
    const sy = sh * (Math.sin(t * 43.3 + 1.2) + Math.sin(t * 71.1) * 0.5) * 0.045;
    const sr = sh * Math.sin(t * 29.1 + 0.4) * 0.035;
    cam.position.set(this.x + rx * bobX + Math.cos(this.yaw) * sx, eye + bobY + sy, this.z + rz * bobX + Math.sin(this.yaw) * sx);
    const roll = Math.cos(this.bobPhase) * 0.006 * bob + sr + Math.sin(t * 0.7 + 0.3) * 0.0024 * motion;
    cam.rotation.set(this.pitch + sy * 0.35, this.yaw, roll);
    if (Math.abs(cam.fov - this.fov) > 0.01) {
      cam.fov = this.fov;
      cam.updateProjectionMatrix();
    }
    // Keep a reusable world forward vector available for callers that need it.
    this.tmpF.set(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
  }

  get forward(): THREE.Vector3 {
    return this.tmpF.set(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
  }

  get eyeY(): number {
    return this.hidden ? EYE_HIDDEN : this.crouching ? EYE_CROUCH : EYE_STAND;
  }
}
