/**
 * Mouse-look input filter and smoother.
 *
 * Raw pointer-lock deltas are not trustworthy on every browser: the first event after a lock
 * can carry a huge synthetic jump, and fast USB polling can deliver a single corrupt spike.
 * This guard drops post-lock ghost events and absurd spikes, clamps extreme single steps,
 * then spreads queued motion across a few frames so the view never snaps.
 */

import { clamp } from './rng';

export interface LookDelta {
  x: number;
  y: number;
}

export interface LookGuardOptions {
  /** Events within this many milliseconds after locking are dropped (lock-jump guard). */
  graceMs?: number;
  /** For this long after locking, unusually large single events are dropped. */
  settleMs?: number;
  /** Any single event larger than this (pixels) is treated as a browser glitch. */
  hardSpike?: number;
  /** During the settle window, events larger than this (pixels) are ignored. */
  earlySpike?: number;
  /** Accepted single events are clamped to this magnitude (pixels). */
  maxStep?: number;
  /** Maximum queued look per axis (pixels); excess is discarded. */
  bufferCap?: number;
}

const DEFAULTS: Required<LookGuardOptions> = {
  graceMs: 70,
  settleMs: 260,
  hardSpike: 420,
  earlySpike: 130,
  maxStep: 220,
  bufferCap: 360,
};

export class PointerLookGuard {
  private readonly opt: Required<LookGuardOptions>;
  private locked = false;
  private lockedAt = -Infinity;
  private pendingX = 0;
  private pendingY = 0;
  private accepted = 0;
  private rejected = 0;

  constructor(options: LookGuardOptions = {}) {
    this.opt = { ...DEFAULTS, ...options };
  }

  /** Call on every pointer-lock state change. Clearing on lock prevents a stale delta. */
  setLocked(locked: boolean, now: number): void {
    this.locked = locked;
    this.lockedAt = now;
    this.pendingX = 0;
    this.pendingY = 0;
  }

  clear(): void {
    this.pendingX = 0;
    this.pendingY = 0;
  }

  /** True when a pointer-lock "ghost" or spike has been filtered out (debug / tests). */
  get rejectedCount(): number {
    return this.rejected;
  }

  get acceptedCount(): number {
    return this.accepted;
  }

  get buffered(): LookDelta {
    return { x: this.pendingX, y: this.pendingY };
  }

  /**
   * Queue one mouse delta (in pixels). `raw` is true for pointer-lock movement events,
   * false for drag-look or touch where positions come from client coordinates.
   * Returns false when the event was rejected as a glitch.
   */
  push(dx: number, dy: number, now: number, raw = true): boolean {
    if (!Number.isFinite(dx) || !Number.isFinite(dy)) {
      this.rejected++;
      return false;
    }
    if (dx === 0 && dy === 0) return true;
    if (raw && this.locked) {
      const sinceLock = now - this.lockedAt;
      if (sinceLock >= 0 && sinceLock < this.opt.graceMs) {
        this.rejected++;
        return false;
      }
      const mag = Math.hypot(dx, dy);
      if (mag > this.opt.hardSpike) {
        this.rejected++;
        return false;
      }
      if (sinceLock >= 0 && sinceLock < this.opt.settleMs && mag > this.opt.earlySpike) {
        this.rejected++;
        return false;
      }
    }
    let ax = dx;
    let ay = dy;
    const mag = Math.hypot(ax, ay);
    if (mag > this.opt.maxStep) {
      const s = this.opt.maxStep / mag;
      ax *= s;
      ay *= s;
    }
    this.pendingX = clamp(this.pendingX + ax, -this.opt.bufferCap, this.opt.bufferCap);
    this.pendingY = clamp(this.pendingY + ay, -this.opt.bufferCap, this.opt.bufferCap);
    this.accepted++;
    return true;
  }

  /**
   * Take the delta for this frame. Exponential smoothing keeps a constant feel at any frame
   * rate and drains queued motion within a few frames. `rate` is the response speed (1/s).
   */
  consume(dt: number, rate = 28): LookDelta {
    if (this.pendingX === 0 && this.pendingY === 0) return { x: 0, y: 0 };
    const step = Math.min(Math.max(dt, 0), 0.05);
    const k = 1 - Math.exp(-step * rate);
    const x = this.pendingX * k;
    const y = this.pendingY * k;
    this.pendingX -= x;
    this.pendingY -= y;
    if (Math.abs(this.pendingX) < 0.015) this.pendingX = 0;
    if (Math.abs(this.pendingY) < 0.015) this.pendingY = 0;
    return { x, y };
  }
}
