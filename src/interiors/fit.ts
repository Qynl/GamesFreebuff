import type { BuildingData } from '../world/types';
import {
  MIN_ROOM_FLOOR_DEPTH,
  MIN_ROOM_FLOOR_WIDTH,
  storeyConfig,
  storeysFor,
  walkableUpperHeight,
} from './layout';
import type { InteriorSpec } from './spec';

/**
 * Fit a generated interior plan inside the real footprint, glued behind the
 * street door. Big footprints keep the full plan; small or narrow houses get
 * a compact single-storey room that still fits inside their own walls.
 */

export interface DoorFrame {
  /** Door centre on the facade plane. */
  x: number;
  z: number;
  /** Outward facade normal (unit). */
  nx: number;
  nz: number;
}

/** Door anchor: the frame plus the width of the facade edge it sits on. */
export interface FitAnchor extends DoorFrame {
  edgeLen: number;
}

/** Deepest point of the footprint measured straight in from the door. */
export function interiorInward(building: BuildingData, anchor: DoorFrame): number {
  const pts = building.pts;
  let inward = 0;
  for (let k = 0; k + 1 < pts.length; k += 2) {
    const depth = -((pts[k] - anchor.x) * anchor.nx + (pts[k + 1] - anchor.z) * anchor.nz);
    if (depth > inward) inward = depth;
  }
  return inward;
}

/** Point-in-footprint test with a minimum distance to the footprint outline. */
function insideFootprint(pts: number[], x: number, z: number, margin: number): boolean {
  const n = Math.floor(pts.length / 2);
  let inside = false;
  let minDist = Number.POSITIVE_INFINITY;
  for (let i = 0, j = n - 1; i < n; j = i++) {
    const xi = pts[i * 2];
    const zi = pts[i * 2 + 1];
    const xj = pts[j * 2];
    const zj = pts[j * 2 + 1];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
    const dx = xj - xi;
    const dz = zj - zi;
    const len2 = dx * dx + dz * dz;
    const t = len2 < 1e-9 ? 0 : Math.min(1, Math.max(0, ((x - xi) * dx + (z - zi) * dz) / len2));
    const d = Math.hypot(x - (xi + dx * t), z - (zi + dz * t));
    if (d < minDist) minDist = d;
  }
  return inside && minDist >= margin;
}

/**
 * True when the fitted rectangular room sits inside the real footprint.
 * Local room coordinates: lx across the frontage, lz straight in (-lz is inward).
 */
function roomInsideFootprint(pts: number[], anchor: FitAnchor, width: number, depth: number): boolean {
  const tx = anchor.nz;
  const tz = -anchor.nx;
  const half = width / 2;
  const near = -Math.min(depth / 2, 0.5, depth * 0.25);
  const checks: Array<[number, number]> = [
    [-half, near], [half, near],
    [-half, -depth / 4], [half, -depth / 4],
    [-half, -depth / 2], [half, -depth / 2], [0, -depth / 2],
  ];
  for (const [lx, lz] of checks) {
    const wx = anchor.x + tx * lx + anchor.nx * lz;
    const wz = anchor.z + tz * lx + anchor.nz * lz;
    if (!insideFootprint(pts, wx, wz, 0.04)) return false;
  }
  return true;
}

export function fitInteriorSpec(
  base: InteriorSpec,
  building: BuildingData,
  anchor: FitAnchor | number,
  inward: number,
): InteriorSpec {
  if (base.landmark) return base;
  const edgeLen = typeof anchor === 'number' ? anchor : anchor.edgeLen;
  let width = Math.min(base.width, edgeLen - 0.9);
  let depth = Math.min(base.depth, inward - 0.45);
  const frame = typeof anchor === 'number' ? null : anchor;
  if (frame && building.pts.length >= 6) {
    // Pull the room back from tapering or irregular footprint walls first, and
    // only then trim the frontage, so odd shapes never leave the real building.
    let guard = 80;
    while (depth > 2.0 + 0.01 && !roomInsideFootprint(building.pts, frame, Math.max(width, 2.1), depth) && guard-- > 0) {
      depth = Math.max(2.0, depth - 0.35);
    }
    guard = 80;
    while (width > 2.1 + 0.01 && !roomInsideFootprint(building.pts, frame, width, Math.max(depth, 2.0)) && guard-- > 0) {
      width = Math.max(2.1, width - 0.2);
    }
  }
  width = Number(clamp(width, 2.1, 20).toFixed(2));
  depth = Number(clamp(depth, 2.0, 16).toFixed(2));
  // A church keeps its tall single hall; no stacked flats above the altar.
  let storeys = base.purpose === 'church' ? 1 : base.storeys;
  let upperHeight = base.upperHeight;
  if (storeys > 1) {
    // Narrow fitted footprints get lower storeys so the stair flight stays walkable.
    upperHeight = walkableUpperHeight(width, upperHeight);
    storeys = storeysFor(base.storeys, building.height, base.height, upperHeight);
  }
  const config = storeyConfig(storeys, upperHeight, width, depth);
  const roomFits = width >= MIN_ROOM_FLOOR_WIDTH && depth >= MIN_ROOM_FLOOR_DEPTH;
  // The plans are the single source of truth: drop rooms the fitted floor cannot hold.
  const plans = base.plans.slice(0, config.storeys).map((plan) => {
    if (!plan.room || roomFits) return plan;
    return { ...plan, room: null, label: `${plan.prefix} · ${plan.openLabel}` };
  });
  return {
    ...base,
    width,
    depth,
    storeys: config.storeys,
    upperHeight: config.upperHeight,
    plans,
  };
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
