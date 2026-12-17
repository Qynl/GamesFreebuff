import { describe, expect, it } from 'vitest';
import { PointerLookGuard } from '../src/game/lookGuard';

describe('PointerLookGuard', () => {
  it('drops the ghost events that arrive right after pointer lock', () => {
    const g = new PointerLookGuard();
    g.setLocked(true, 1000);
    // Chrome can report a huge synthetic jump on the first event after lock.
    expect(g.push(1200, -800, 1010, true)).toBe(false);
    expect(g.push(40, 0, 1050, true)).toBe(false);
    expect(g.buffered).toEqual({ x: 0, y: 0 });
    expect(g.rejectedCount).toBe(2);
    // Normal motion after the grace window is accepted.
    expect(g.push(12, -6, 1100, true)).toBe(true);
    expect(g.buffered.x).toBe(12);
    expect(g.buffered.y).toBe(-6);
  });

  it('rejects hard spikes and clamps extreme single steps', () => {
    const g = new PointerLookGuard();
    g.setLocked(true, 0);
    expect(g.push(900, 0, 1000, true)).toBe(false);
    expect(g.push(0, -500, 1000, true)).toBe(false);
    expect(g.push(300, 400, 1000, true)).toBe(false);
    expect(g.push(200, 200, 1000, true)).toBe(true);
    const b = g.buffered;
    expect(Math.hypot(b.x, b.y)).toBeCloseTo(220, 1);
  });

  it('rejects non-finite and zero events safely', () => {
    const g = new PointerLookGuard();
    g.setLocked(true, 0);
    expect(g.push(Number.NaN, 5, 1000, true)).toBe(false);
    expect(g.push(5, Infinity, 1000, true)).toBe(false);
    expect(g.push(0, 0, 1000, true)).toBe(true);
    expect(g.buffered).toEqual({ x: 0, y: 0 });
  });

  it('spreads queued motion across frames without overshoot', () => {
    const g = new PointerLookGuard();
    g.setLocked(true, 0);
    g.push(60, -30, 1000, true);
    const first = g.consume(1 / 60);
    expect(first.x).toBeGreaterThan(10);
    expect(first.x).toBeLessThan(40);
    let totalX = first.x;
    let totalY = first.y;
    for (let i = 0; i < 40; i++) {
      const d = g.consume(1 / 60);
      totalX += d.x;
      totalY += d.y;
    }
    // Tiny sub-pixel leftovers are snapped to zero, so allow a fraction of a pixel.
    expect(totalX).toBeGreaterThan(59.5);
    expect(totalX).toBeLessThanOrEqual(60);
    expect(totalY).toBeLessThan(-29.7);
    expect(totalY).toBeGreaterThanOrEqual(-30);
    expect(g.buffered.x).toBe(0);
    expect(g.buffered.y).toBe(0);
  });

  it('clears queued look on lock change, blur-style clear, and ignores stale input', () => {
    const g = new PointerLookGuard();
    g.setLocked(true, 0);
    g.push(80, 40, 1000, true);
    g.clear();
    expect(g.consume(1 / 60)).toEqual({ x: 0, y: 0 });
    g.push(80, 40, 1000, true);
    g.setLocked(false, 1100);
    expect(g.consume(1 / 60)).toEqual({ x: 0, y: 0 });
    g.setLocked(true, 2000);
    g.push(500, 0, 2010, true);
    expect(g.buffered).toEqual({ x: 0, y: 0 });
  });

  it('does not apply the pointer-lock spike rules to drag or touch input', () => {
    const g = new PointerLookGuard();
    g.setLocked(false, 0);
    expect(g.push(30, 10, 5, false)).toBe(true);
    expect(g.buffered.x).toBe(30);
  });
});
