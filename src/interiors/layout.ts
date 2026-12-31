/**
 * Shared geometry of stacked interior storeys.
 *
 * Every multi-storey building gets the same open-well straight staircase shaft
 * cut through the slabs. The permanent shells, the detailed rooms and the
 * walker all use these helpers, so stair openings line up exactly and the
 * walker climbs real stairs inside the footprint.
 */

/** Most storeys modelled as walkable rooms (ground + 5 upper floors). */
export const MAX_WALK_STOREYS = 6;
/** Structural gap between a ground-storey ceiling and the first upper floor. */
export const UPPER_FLOOR_GAP = 0.1;
/** Half-width of the walker's collision footprint, shared by the placer and the walker. */
export const WALKER_RADIUS = 0.26;
/** Smallest footprint that fits a walkable flight, a top landing and floor in front of it. */
export const MIN_STAIR_WIDTH = 4.1;
export const MIN_STAIR_DEPTH = 4.2;
/** Smallest fitted floor that can carry an enclosed corner room. */
export const MIN_ROOM_FLOOR_WIDTH = 8.4;
export const MIN_ROOM_FLOOR_DEPTH = 6.4;
/** Landing offsets that keep the walker clear of the stair rails. */
export const STAIR_TOP_X_INSET = 0.42;
export const STAIR_BOTTOM_X_OFFSET = 0.55;
export const STAIR_FRONT_Z_CLEAR = 0.85;

export interface StairShaft {
  /** Local x of the top of the flight (arrival on the upper storey). */
  xTop: number;
  /** Local x of the bottom of the flight (entry on the lower storey). */
  xBottom: number;
  /** Local z of the shaft's back edge (against the back wall). */
  zBack: number;
  /** Local z of the shaft's front edge (railing side). */
  zFront: number;
}

export interface StoreyConfig {
  /** Walkable storeys modelled inside the footprint (1 = ground floor only). */
  storeys: number;
  /** Floor-to-floor height of the upper storeys, 0 for single-storey rooms. */
  upperHeight: number;
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, v));
}

/** Local floor elevation of storey k (k = 0 is the street-level room). */
export function storeyFloorY(k: number, groundHeight: number, upperHeight: number): number {
  if (k <= 0) return 0;
  return groundHeight + UPPER_FLOOR_GAP + (k - 1) * upperHeight;
}

/** Local ceiling elevation of storey k. A 10 cm structural gap sits above it. */
export function storeyCeilY(k: number, groundHeight: number, upperHeight: number): number {
  if (k <= 0) return groundHeight;
  return storeyFloorY(k, groundHeight, upperHeight) + upperHeight - UPPER_FLOOR_GAP;
}

/** Shell-frame elevation of the slab that is the floor of storey k. */
export function shellSlabY(k: number, groundHeight: number, upperHeight: number): number {
  if (k <= 0) return 0.006;
  return storeyFloorY(k, groundHeight, upperHeight) - 0.02;
}

/** Shell-frame elevation of the top slab (ceiling of the last storey). */
export function shellTopSlabY(storeys: number, groundHeight: number, upperHeight: number): number {
  if (storeys <= 1) return groundHeight + 0.12;
  return storeyCeilY(storeys - 1, groundHeight, upperHeight) + 0.08;
}

/** Top edge of the shell walls. */
export function shellTopY(storeys: number, groundHeight: number, upperHeight: number): number {
  if (storeys <= 1) return groundHeight + 0.12;
  return shellTopSlabY(storeys, groundHeight, upperHeight) + 0.12;
}

/** Landing depth at either end of the shaft. */
function stairLanding(width: number): number {
  return clamp(1.35 + width * 0.015, 1.35, 1.7);
}

/** Longest flight that fits the width beside its landings. */
function stairRunLimit(width: number): number {
  return Math.max(2.2, width - stairLanding(width) - 0.6);
}

/** A footprint can carry stairs only if the flight and the landing strip fit. */
export function stairsFit(width: number, depth: number): boolean {
  return width >= MIN_STAIR_WIDTH && depth >= MIN_STAIR_DEPTH;
}

/** Straight stair shaft along the back wall, bottom on the right, top on the left. */
export function stairShaftFor(width: number, depth: number, upperHeight: number): StairShaft {
  const stairW = clamp(1.14 + width * 0.008, 1.05, 1.3);
  const zBack = -depth / 2 + 0.5;
  const zFront = zBack + stairW;
  const xBottom = width / 2 - stairLanding(width);
  const ideal = Math.max(2.5, upperHeight * 1.55);
  const run = Math.min(ideal, stairRunLimit(width));
  return { xTop: xBottom - run, xBottom, zBack, zFront };
}

/**
 * Upper floor-to-floor height that still leaves a walkable flight in a footprint of
 * this width. Keeps rise / run at or under 1.2 for narrow fitted rooms.
 */
export function walkableUpperHeight(width: number, desired: number): number {
  return Math.max(2.8, Math.min(desired, Number((1.2 * stairRunLimit(width)).toFixed(2))));
}

/** Clamp a storey count and drop to one storey when the stairs cannot fit. */
export function storeyConfig(storeys: number, upperHeight: number, width: number, depth: number): StoreyConfig {
  const count = clamp(Math.floor(storeys) || 1, 1, MAX_WALK_STOREYS);
  if (count < 2 || !stairsFit(width, depth)) return { storeys: 1, upperHeight: 0 };
  return { storeys: count, upperHeight: Math.max(2.8, upperHeight || 3.25) };
}

/** Storeys that fit under the real roof height, before the footprint width check. */
export function storeysFor(floors: number, roofHeight: number, groundHeight: number, upperHeight: number): number {
  const fitAbove = 1 + Math.floor((roofHeight - groundHeight - 0.3) / upperHeight);
  return clamp(Math.min(floors, fitAbove), 1, MAX_WALK_STOREYS);
}

/** Progress up a flight at local x: 0 at the bottom step, 1 at the top landing. */
export function rampT(shaft: StairShaft, x: number): number {
  const run = Math.max(0.01, shaft.xBottom - shaft.xTop);
  return clamp((shaft.xBottom - x) / run, 0, 1);
}
