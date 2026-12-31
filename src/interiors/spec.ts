import type { BuildingData } from '../world/types';
import { classifyBuilding, type BuildingArchetype, type BuildingClassification, type BuildingPurpose } from '../world/classify';
import { storeyConfig, storeysFor } from './layout';

export type InteriorLandmark = 'grand-central' | 'nypl' | 'observatory';

export interface InteriorPalette {
  wall: string;
  wallDark: string;
  floor: string;
  accent: string;
  ceiling: string;
  light: string;
  wood: string;
  metal: string;
}

export type InteriorFloorMaterial = 'wood' | 'marble' | 'tile' | 'carpet';
export type InteriorWallMaterial = 'brick' | 'stone' | 'wood' | 'marble' | 'tile' | 'plaster';

/** Furnishing template for an enclosed upper-floor room. */
export type RoomUse =
  | 'meeting'
  | 'executive'
  | 'studio'
  | 'lounge'
  | 'archive'
  | 'bedroom'
  | 'study'
  | 'dining'
  | 'nursery'
  | 'atelier'
  | 'storage';

/** One house's own enclosed room plan (dimensions before the footprint fit). */
export interface InteriorRoomPlan {
  use: RoomUse;
  /** Short room name shown in the floor label. */
  label: string;
  /** Room width in metres, clamped to the fitted floor. */
  width: number;
  /** Room depth in metres, clamped to the fitted floor. */
  depth: number;
  /** Doorway centre, metres from the room's inner wall. */
  doorInset: number;
  /** 0..1 colour picker for soft furnishings. */
  variant: number;
}

/** One walkable storey of a house. */
export interface StoreyPlan {
  /** Label announced when the walker arrives on this floor. */
  label: string;
  /** Floor and unit part of the label, e.g. "Floor 2 · Flat 2K14". */
  prefix: string;
  /** Label suffix used when the floor is open (no room fits or none was planned). */
  openLabel: string;
  /** 0..1 picker for furniture colours, counts and decor on this floor. */
  variant: number;
  /** Enclosed corner room, or null for an open floor. */
  room: InteriorRoomPlan | null;
}

/** Ground-floor furnishing template for a house. */
export interface GroundPlan {
  style:
    | 'lobby'
    | 'shop'
    | 'walkup'
    | 'bank'
    | 'hotel'
    | 'theatre'
    | 'cinema'
    | 'sacred'
    | 'library'
    | 'civic'
    | 'gallery'
    | 'school'
    | 'clinic'
    | 'dining'
    | 'mall'
    | 'cafe'
    | 'deli'
    | 'books'
    | 'boutique'
    | 'pizzeria'
    | 'bar'
    | 'bakery'
    | 'florist'
    | 'produce';
  /** Mirror fixtures left/right of the front door. */
  flip: boolean;
  variant: number;
}

export interface InteriorSpec {
  id: string;
  buildingId: string;
  index: number;
  seed: number;
  title: string;
  subtitle: string;
  kind: string;
  archetype: string;
  /** Real use of the building (bank, hotel, theatre, home, office, ...). */
  purpose: BuildingPurpose;
  floorCount: number;
  floorLabel: string;
  palette: InteriorPalette;
  floorMaterial: InteriorFloorMaterial;
  wallMaterial: InteriorWallMaterial;
  width: number;
  depth: number;
  height: number;
  landmark?: InteriorLandmark;
  footprintArea: number;
  heightM: number;
  year?: number;
  floors: number;
  /** Walkable storeys modelled inside the footprint (ground floor included). */
  storeys: number;
  /** Floor-to-floor height of the upper storeys, in metres (0 for landmarks). */
  upperHeight: number;
  /** Ground-floor layout chosen for this house. */
  ground: GroundPlan;
  /** One plan per walkable storey, ground floor first. */
  plans: StoreyPlan[];
  /** Shop bay openings in the room-local frame: the street wall opens here instead of windows. */
  bays?: Array<{ x0: number; x1: number; y0: number; y1: number }>;
}

const PALETTES: Record<string, InteriorPalette> = {
  brick: {
    wall: '#c8b18d', wallDark: '#7e6148', floor: '#8b5d38', accent: '#8f3b2f',
    ceiling: '#e9dfcc', light: '#ffd29a', wood: '#6b4229', metal: '#b5955a',
  },
  glass: {
    wall: '#c7d0d8', wallDark: '#3c4856', floor: '#d7d5cf', accent: '#1a8995',
    ceiling: '#e7e9ea', light: '#ffe0b4', wood: '#8a6a4b', metal: '#b8c1c9',
  },
  deco: {
    wall: '#cbb795', wallDark: '#6c5840', floor: '#d3c8b4', accent: '#b28438',
    ceiling: '#eee5d2', light: '#ffd89d', wood: '#5d3c28', metal: '#c7a050',
  },
  stone: {
    wall: '#d5cdbd', wallDark: '#756b5e', floor: '#c9bfab', accent: '#315b67',
    ceiling: '#f0eadd', light: '#ffdca9', wood: '#71513a', metal: '#b3a078',
  },
  concrete: {
    wall: '#b8b7b2', wallDark: '#55565a', floor: '#8f8373', accent: '#d1663d',
    ceiling: '#dddcd6', light: '#ffe1ba', wood: '#78563a', metal: '#959ba0',
  },
  shop: {
    wall: '#d9c8ae', wallDark: '#564638', floor: '#7a5639', accent: '#d64f47',
    ceiling: '#efe6d6', light: '#ffd39b', wood: '#7b4c31', metal: '#c6a35f',
  },
};

const ARCHETYPE_COPY: Record<BuildingArchetype, { kind: string; floorLabel: string; floor: InteriorFloorMaterial; wall: InteriorWallMaterial; palette: keyof typeof PALETTES }> = {
  'glass-tower': { kind: 'Glass tower lobby', floorLabel: 'Ground floor · lobby', floor: 'marble', wall: 'marble', palette: 'glass' },
  'deco-tower': { kind: 'Art Deco lobby', floorLabel: 'Ground floor · lobby', floor: 'marble', wall: 'stone', palette: 'deco' },
  'concrete-office': { kind: 'Office lobby', floorLabel: 'Ground floor · lobby', floor: 'tile', wall: 'plaster', palette: 'concrete' },
  'stone-office': { kind: 'Stone office lobby', floorLabel: 'Ground floor · lobby', floor: 'marble', wall: 'stone', palette: 'stone' },
  'brick-walkup': { kind: 'Walk-up lobby', floorLabel: 'Ground floor · entry hall', floor: 'wood', wall: 'brick', palette: 'brick' },
  shopfront: { kind: 'Corner shop', floorLabel: 'Ground floor · shop', floor: 'wood', wall: 'plaster', palette: 'shop' },
  loft: { kind: 'Masonry loft lobby', floorLabel: 'Ground floor · hall', floor: 'wood', wall: 'brick', palette: 'brick' },
};

/** Real building uses get their own ground-floor hall and label; offices and homes keep the archetype copy. */
const PURPOSE_HALLS: Partial<Record<BuildingPurpose, { style: GroundPlan['style']; kind: string; floorLabel: string }>> = {
  bank: { style: 'bank', kind: 'Bank hall', floorLabel: 'Ground floor · bank hall' },
  hotel: { style: 'hotel', kind: 'Hotel lobby', floorLabel: 'Ground floor · hotel lobby' },
  theatre: { style: 'theatre', kind: 'Theatre foyer', floorLabel: 'Ground floor · theatre foyer' },
  church: { style: 'sacred', kind: 'Church narthex', floorLabel: 'Ground floor · narthex' },
  library: { style: 'library', kind: 'Reading room', floorLabel: 'Ground floor · reading room' },
  post: { style: 'civic', kind: 'Post office hall', floorLabel: 'Ground floor · service hall' },
  station: { style: 'civic', kind: 'Station concourse', floorLabel: 'Ground floor · concourse' },
  government: { style: 'civic', kind: 'Public service hall', floorLabel: 'Ground floor · service hall' },
  museum: { style: 'gallery', kind: 'Museum gallery', floorLabel: 'Ground floor · gallery' },
  school: { style: 'school', kind: 'School hall', floorLabel: 'Ground floor · school hall' },
  hospital: { style: 'clinic', kind: 'Clinic reception', floorLabel: 'Ground floor · clinic reception' },
  mall: { style: 'mall', kind: 'Shopping mall', floorLabel: 'Ground floor · mall concourse' },
  retail: { style: 'shop', kind: 'Store floor', floorLabel: 'Ground floor · store floor' },
  dining: { style: 'dining', kind: 'Restaurant', floorLabel: 'Ground floor · dining room' },
  residential: { style: 'walkup', kind: 'Walk-up entry hall', floorLabel: 'Ground floor · entry hall' },
};

/** Shop and place themes (same numbers as the streamed halls in shopHalls.ts). */
const THEME_HALLS: Record<number, { style: GroundPlan['style']; kind: string; floorLabel: string }> = {
  0: { style: 'cafe', kind: 'Café', floorLabel: 'Ground floor · café' },
  1: { style: 'deli', kind: 'Deli & grocery', floorLabel: 'Ground floor · deli' },
  2: { style: 'books', kind: 'Bookshop', floorLabel: 'Ground floor · bookshop' },
  3: { style: 'boutique', kind: 'Boutique', floorLabel: 'Ground floor · boutique' },
  4: { style: 'pizzeria', kind: 'Pizzeria', floorLabel: 'Ground floor · pizzeria' },
  5: { style: 'bar', kind: 'Bar & grill', floorLabel: 'Ground floor · bar' },
  6: { style: 'bakery', kind: 'Bakery', floorLabel: 'Ground floor · bakery' },
  7: { style: 'florist', kind: 'Flower shop', floorLabel: 'Ground floor · flower shop' },
  8: { style: 'produce', kind: 'Produce market', floorLabel: 'Ground floor · market' },
  10: { style: 'theatre', kind: 'Theatre foyer', floorLabel: 'Ground floor · theatre foyer' },
  11: { style: 'walkup', kind: 'Walk-up entry hall', floorLabel: 'Ground floor · entry hall' },
  12: { style: 'cinema', kind: 'Cinema lobby', floorLabel: 'Ground floor · cinema lobby' },
};

/**
 * Ground-room finishes that fit each place: the same walls, floors, wainscot
 * and trim the streamed hall behind its shop windows shows. Keyed by ground
 * style, so themed fronts, real banks, hotels and picture houses all match.
 */
export interface GroundFinish {
  floor: InteriorFloorMaterial;
  wall: InteriorWallMaterial;
  /** Floor and upper-wall colours. */
  floorCol: string;
  wallCol: string;
  /** Wainscot panelling material, colour and height in metres. */
  wainscot: 'wood' | 'tile' | 'plaster' | 'stone' | 'marble';
  wainscotCol: string;
  wainscotH: number;
  /** Trim colour for rails, cornice, pilasters and floor inlay. */
  trimCol: string;
  /** Floor pattern drawn over the base floor. */
  pattern: 'planks' | 'checker' | 'tiles' | 'marble' | 'carpet';
  patternA?: string;
  patternB?: string;
  /** Dark ceiling for bars and picture houses. */
  ceilCol?: string;
  /** Exposed ceiling beams over the shop floor. */
  beams?: boolean;
  woodCol?: string;
  accent?: string;
}

export const GROUND_FINISH: Partial<Record<GroundPlan['style'], GroundFinish>> = {
  cafe: { floor: 'wood', wall: 'plaster', floorCol: '#7c5330', wallCol: '#c9996a', wainscot: 'wood', wainscotCol: '#5c3c26', wainscotH: 1.05, trimCol: '#3a2618', pattern: 'planks', patternA: '#7c5330', patternB: '#654224', woodCol: '#6b4229', accent: '#b5563a', beams: true },
  deli: { floor: 'tile', wall: 'plaster', floorCol: '#d9cdb2', wallCol: '#d8c79c', wainscot: 'tile', wainscotCol: '#4f6a3c', wainscotH: 1.1, trimCol: '#2c3324', pattern: 'checker', patternA: '#d9cdb2', patternB: '#6e5a42', accent: '#3f7a54' },
  books: { floor: 'wood', wall: 'plaster', floorCol: '#7a4e2c', wallCol: '#42543a', wainscot: 'wood', wainscotCol: '#3a2a1e', wainscotH: 1.15, trimCol: '#2a1c14', pattern: 'planks', patternA: '#7a4e2c', patternB: '#5e3c22', woodCol: '#5a3a22', accent: '#8a3a2c', beams: true },
  boutique: { floor: 'wood', wall: 'plaster', floorCol: '#c9b08c', wallCol: '#e3dacb', wainscot: 'plaster', wainscotCol: '#cfc3b0', wainscotH: 1.0, trimCol: '#8a7a64', pattern: 'planks', patternA: '#c9b08c', patternB: '#b89e78', accent: '#b85a7a' },
  pizzeria: { floor: 'tile', wall: 'plaster', floorCol: '#dccfb6', wallCol: '#d8c7a4', wainscot: 'wood', wainscotCol: '#8a4a34', wainscotH: 1.1, trimCol: '#3a2a1e', pattern: 'checker', patternA: '#dccfb6', patternB: '#3f3328', accent: '#b8392f', beams: true },
  bar: { floor: 'wood', wall: 'plaster', floorCol: '#3a2a20', wallCol: '#3a2430', wainscot: 'wood', wainscotCol: '#241820', wainscotH: 1.25, trimCol: '#120e0e', pattern: 'planks', patternA: '#3a2a20', patternB: '#2a1c14', woodCol: '#4e3020', accent: '#c9853a', ceilCol: '#1e1618', beams: true },
  bakery: { floor: 'wood', wall: 'plaster', floorCol: '#b08a5c', wallCol: '#e8d9bc', wainscot: 'wood', wainscotCol: '#8a6a4a', wainscotH: 1.05, trimCol: '#5a3f28', pattern: 'planks', patternA: '#b08a5c', patternB: '#96744a', accent: '#c98a45', beams: true },
  florist: { floor: 'tile', wall: 'plaster', floorCol: '#b8b2a2', wallCol: '#e6e2d2', wainscot: 'wood', wainscotCol: '#6a8a62', wainscotH: 1.0, trimCol: '#3a4a34', pattern: 'tiles', patternA: '#b8b2a2', patternB: '#8a8272', accent: '#d9534a' },
  produce: { floor: 'tile', wall: 'plaster', floorCol: '#b8b09a', wallCol: '#dfd4b6', wainscot: 'wood', wainscotCol: '#4a6a3c', wainscotH: 1.1, trimCol: '#2c3a24', pattern: 'tiles', patternA: '#b8b09a', patternB: '#8f8874', accent: '#e8962e' },
  theatre: { floor: 'carpet', wall: 'plaster', floorCol: '#6a1620', wallCol: '#7a1c26', wainscot: 'wood', wainscotCol: '#4a141c', wainscotH: 1.0, trimCol: '#c9a45a', pattern: 'carpet', patternA: '#6a1620', patternB: '#4e0f18', accent: '#d9b25a', ceilCol: '#3a1418' },
  cinema: { floor: 'carpet', wall: 'plaster', floorCol: '#5a1622', wallCol: '#6a1c28', wainscot: 'wood', wainscotCol: '#3a1018', wainscotH: 1.12, trimCol: '#c9a45a', pattern: 'carpet', patternA: '#5a1622', patternB: '#45101a', accent: '#c93a46', ceilCol: '#2a1a22' },
  bank: { floor: 'marble', wall: 'stone', floorCol: '#d9ccb4', wallCol: '#d8c9ae', wainscot: 'marble', wainscotCol: '#8a7458', wainscotH: 1.25, trimCol: '#c9a45a', pattern: 'marble', patternA: '#4a3a2a', patternB: '#c9a45a', accent: '#b28438' },
  hotel: { floor: 'marble', wall: 'stone', floorCol: '#d6c8ae', wallCol: '#d9c8ae', wainscot: 'wood', wainscotCol: '#7a614c', wainscotH: 1.15, trimCol: '#c9a45a', pattern: 'marble', patternA: '#4a3a2a', patternB: '#c9a45a', accent: '#b28438' },
  dining: { floor: 'wood', wall: 'plaster', floorCol: '#6a4a30', wallCol: '#8a3a30', wainscot: 'wood', wainscotCol: '#3e2418', wainscotH: 1.15, trimCol: '#2a1a12', pattern: 'planks', patternA: '#6a4a30', patternB: '#573a24', accent: '#c9853a', woodCol: '#4e3020', ceilCol: '#2a1c16', beams: true },
};

/** Floor and wall finishes each archetype may use; the house's own hash picks one. */
const FLOOR_VARIANTS: Record<BuildingArchetype, InteriorFloorMaterial[]> = {
  'glass-tower': ['marble', 'tile', 'carpet'],
  'deco-tower': ['marble', 'wood', 'tile'],
  'concrete-office': ['tile', 'carpet', 'wood'],
  'stone-office': ['marble', 'wood', 'tile'],
  'brick-walkup': ['wood', 'tile', 'carpet'],
  shopfront: ['wood', 'tile', 'carpet'],
  loft: ['wood', 'tile', 'carpet'],
};

const WALL_VARIANTS: Record<BuildingArchetype, InteriorWallMaterial[]> = {
  'glass-tower': ['marble', 'tile', 'plaster'],
  'deco-tower': ['stone', 'plaster', 'wood'],
  'concrete-office': ['plaster', 'tile', 'brick'],
  'stone-office': ['stone', 'plaster', 'wood'],
  'brick-walkup': ['brick', 'plaster', 'wood'],
  shopfront: ['plaster', 'wood', 'brick'],
  loft: ['brick', 'plaster', 'wood'],
};

const OFFICE_ROOMS: Array<[RoomUse, string]> = [
  ['meeting', 'Meeting room'],
  ['executive', 'Executive office'],
  ['studio', 'Design studio'],
  ['lounge', 'Staff lounge'],
  ['archive', 'Archive'],
];

const HOME_ROOMS: Array<[RoomUse, string]> = [
  ['bedroom', 'Bedroom'],
  ['study', 'Study'],
  ['lounge', 'Living room'],
  ['dining', 'Dining room'],
  ['nursery', 'Nursery'],
  ['atelier', 'Art studio'],
  ['storage', 'Box room'],
];

const OFFICE_ARCHETYPES: BuildingArchetype[] = ['glass-tower', 'deco-tower', 'concrete-office', 'stone-office', 'loft'];

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Stable 0..1 roll for one house, independent of other buildings and call order. */
function roll(hash: number, salt: number): number {
  let x = (hash ^ Math.imul(salt + 1, 0x9e3779b1)) >>> 0;
  x = Math.imul(x ^ (x >>> 15), 0x85ebca6b) >>> 0;
  x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35) >>> 0;
  return ((x ^ (x >>> 16)) >>> 0) / 4294967296;
}

function hashBuilding(text: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  h ^= h >>> 13;
  h = Math.imul(h, 0x5bd1e995);
  h ^= h >>> 15;
  return h >>> 0;
}

function hexToHsl(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  const r = ((n >> 16) & 255) / 255;
  const g = ((n >> 8) & 255) / 255;
  const b = (n & 255) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h: number;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
  else if (max === g) h = ((b - r) / d + 2) / 6;
  else h = ((r - g) / d + 4) / 6;
  return [h, s, l];
}

function hslToHex(h: number, s: number, l: number): string {
  const hue = ((h % 1) + 1) % 1;
  const sat = clamp(s, 0.04, 0.86);
  const lig = clamp(l, 0.12, 0.92);
  const q = lig < 0.5 ? lig * (1 + sat) : lig + sat - lig * sat;
  const p = 2 * lig - q;
  const channel = (t: number): number => {
    let u = t;
    if (u < 0) u += 1;
    if (u > 1) u -= 1;
    if (u < 1 / 6) return p + (q - p) * 6 * u;
    if (u < 1 / 2) return q;
    if (u < 2 / 3) return p + (q - p) * (2 / 3 - u) * 6;
    return p;
  };
  const toHex = (v: number): string => Math.round(clamp(v, 0, 1) * 255).toString(16).padStart(2, '0');
  return `#${toHex(channel(hue + 1 / 3))}${toHex(channel(hue))}${toHex(channel(hue - 1 / 3))}`;
}

/** Shift one colour in HSL space: dh in full turns, ds/dl as fractions. */
function shiftColor(hex: string, dh: number, ds: number, dl: number): string {
  const [h, s, l] = hexToHsl(hex);
  return hslToHex(h + dh, s + ds, l + dl);
}

/** Each house gets its own palette: same family as its archetype, different colours. */
function shiftPalette(base: InteriorPalette, hash: number): InteriorPalette {
  const turn = roll(hash, 1) * 2 - 1;
  const jitter = (salt: number, spread: number): number => (roll(hash, salt) * 2 - 1) * spread;
  return {
    wall: shiftColor(base.wall, turn * 0.05 + jitter(2, 0.02), jitter(3, 0.08), jitter(4, 0.06)),
    wallDark: shiftColor(base.wallDark, turn * 0.04 + jitter(5, 0.02), jitter(6, 0.08), jitter(7, 0.05)),
    floor: shiftColor(base.floor, turn * 0.06 + jitter(8, 0.025), jitter(9, 0.1), jitter(10, 0.06)),
    accent: shiftColor(base.accent, turn * 0.13 + jitter(11, 0.05), jitter(12, 0.1), jitter(13, 0.06)),
    ceiling: shiftColor(base.ceiling, turn * 0.025 + jitter(14, 0.012), jitter(15, 0.05), jitter(16, 0.04)),
    light: shiftColor(base.light, turn * 0.025 + jitter(17, 0.015), jitter(18, 0.05), jitter(19, 0.03)),
    wood: shiftColor(base.wood, turn * 0.045 + jitter(20, 0.02), jitter(21, 0.08), jitter(22, 0.05)),
    metal: shiftColor(base.metal, turn * 0.06 + jitter(23, 0.03), jitter(24, 0.08), jitter(25, 0.05)),
  };
}

/** One plan per house: its own ground layout, floor labels, room sizes and room uses. */
function makePlans(
  archetype: BuildingArchetype,
  storeys: number,
  hash: number,
  groundLabel: string,
  hallStyle: GroundPlan['style'] | null,
): { ground: GroundPlan; plans: StoreyPlan[] } {
  const office = OFFICE_ARCHETYPES.includes(archetype);
  const style: GroundPlan['style'] = hallStyle ?? (archetype === 'shopfront'
    ? 'shop'
    : archetype === 'brick-walkup'
      ? 'walkup'
      : archetype === 'loft'
        ? (roll(hash, 40) > 0.5 ? 'walkup' : 'lobby')
        : 'lobby');
  const ground: GroundPlan = { style, flip: roll(hash, 41) > 0.5, variant: roll(hash, 44) };
  const unit = `${10 + Math.floor(roll(hash, 42) * 90)}${'ABCDEFGH'[Math.floor(roll(hash, 43) * 8)]}`;
  const plans: StoreyPlan[] = [{ label: groundLabel, prefix: groundLabel, openLabel: groundLabel, variant: ground.variant, room: null }];
  for (let k = 1; k < storeys; k++) {
    const floor = k + 1;
    // Every house has a room above the ground floor; higher floors vary per house.
    const wantRoom = k === 1 || roll(hash, 51 + k * 7) > 0.28;
    const catalog = office ? OFFICE_ROOMS : HOME_ROOMS;
    const pick = catalog[Math.floor(roll(hash, 52 + k * 7) * catalog.length) % catalog.length];
    const room: InteriorRoomPlan | null = wantRoom
      ? {
          use: pick[0],
          label: pick[1],
          width: Number((3.4 + roll(hash, 53 + k * 7) * 1.0).toFixed(2)),
          depth: Number((2.5 + roll(hash, 54 + k * 7) * 1.3).toFixed(2)),
          doorInset: Number((0.82 + roll(hash, 55 + k * 7) * 0.14).toFixed(3)),
          variant: roll(hash, 56 + k * 7),
        }
      : null;
    const space = office ? `Suite ${floor}${unit}` : `Flat ${floor}${unit}`;
    const openLabel = office ? (floor % 2 === 0 ? 'Open office' : 'Desks & booths') : 'Living room & kitchen';
    const prefix = `Floor ${floor} · ${space}`;
    plans.push({
      label: `${prefix} · ${room ? room.label : openLabel}`,
      prefix,
      openLabel,
      variant: roll(hash, 50 + k * 7),
      room,
    });
  }
  return { ground, plans };
}

/**
 * Plan an interior for every single footprint. This function is total: it
 * never throws for a valid BuildingData and returns stable results per index.
 * Every house gets its own palette, finishes, floor labels and room program.
 */
export function getInteriorSpec(building: BuildingData, index = 0, hallTheme?: number): InteriorSpec {
  const classification: BuildingClassification = classifyBuilding(building, index);
  const hash = hashBuilding(`${building.id}:${building.name ?? ''}:interior:${index}`);
  const seed = Number((roll(hash, 0) % 1).toFixed(6));
  const name = building.name ?? '';

  // The three civic icons use their own hand-built rooms.
  if (name === 'Grand Central Terminal') return landmarkSpec('grand-central', building, index, classification, seed);
  if (name === 'New York Public Library') return landmarkSpec('nypl', building, index, classification, seed);
  // The Empire State Building's street door opens into its Art Deco lobby;
  // the 86th-floor observatory stays available through the public API.

  const copy = ARCHETYPE_COPY[classification.archetype];
  const hall = PURPOSE_HALLS[classification.purpose];
  // Cinemas read as theatres: a deep foyer behind the doors, then the screens.
  const isCinema = /cinema|movie|imax|picture house|film center/i.test(name);
  // The walk-in room is built from the theme the shop front shows (café, bookshop,
  // florist, theatre foyer, cinema lobby ...), so the door leads into that place.
  const themed = hallTheme !== undefined ? THEME_HALLS[hallTheme] : undefined;
  const kind = themed?.kind ?? (isCinema ? 'Cinema foyer' : hall?.kind ?? copy.kind);
  const floorLabel = themed?.floorLabel ?? (isCinema ? 'Ground floor · cinema foyer' : hall?.floorLabel ?? copy.floorLabel);
  // Shop, hall and venue rooms take the finishes of the place the door opens into.
  const groundStyle = themed?.style ?? (isCinema ? 'theatre' : hall?.style ?? null);
  const finish = groundStyle ? GROUND_FINISH[groundStyle] : undefined;
  const basePalette = shiftPalette(PALETTES[copy.palette], hash);
  const palette: InteriorPalette = finish
    ? {
        ...basePalette,
        wall: finish.wallCol,
        floor: finish.floorCol,
        wood: finish.woodCol ?? basePalette.wood,
        accent: finish.accent ?? basePalette.accent,
      }
    : basePalette;
  const floors = FLOOR_VARIANTS[classification.archetype];
  const walls = WALL_VARIANTS[classification.archetype];
  // A mall concourse is smooth cream plaster and polished marble, whatever the building above is clad in.
  const mallHall = classification.purpose === 'mall';
  const floorMaterial = mallHall ? 'marble' : finish?.floor ?? floors[Math.floor(roll(hash, 30) * floors.length) % floors.length];
  const wallMaterial = mallHall ? 'plaster' : finish?.wall ?? walls[Math.floor(roll(hash, 31) * walls.length) % walls.length];
  // Interiors are physically embedded inside the real footprint, so keep them
  // inside the oriented bounding box. The fit step trims them to the exact house.
  const width = clamp(building.w * 0.8, 5.4, 20);
  const depth = clamp(building.d * 0.8, 4.4, 16);
  const height = Number(clamp(Math.min(5.2, building.height - 0.3), 2.0, 5.2).toFixed(2));
  const title = name || `Building ${building.id}`;
  // Stack real upper storeys inside the roof: average floor-to-floor height,
  // the number of storeys that physically fit above the ground-floor room,
  // capped so every building stays walkable at a sane cost.
  const avgStorey = building.height / Math.max(1, classification.floors);
  const upperHeight = Number(clamp(avgStorey, 2.8, 4.2).toFixed(2));
  const storeys = storeysFor(classification.floors, building.height, height, upperHeight);
  const config = storeyConfig(storeys, storeys > 1 ? upperHeight : 0, width, depth);
  const planned = makePlans(classification.archetype, config.storeys, hash, floorLabel, groundStyle);
  const ground = planned.ground;
  const plans = planned.plans;

  return {
    id: `building:${building.id}`,
    buildingId: building.id,
    index,
    seed,
    title,
    subtitle: `Own floor plan and furnishings fitted to the real ${Math.round(building.w)} × ${Math.round(building.d)} m footprint.`,
    kind,
    archetype: classification.archetype,
    purpose: classification.purpose,
    floorCount: classification.floors,
    floorLabel,
    palette,
    floorMaterial,
    wallMaterial,
    width: Number(width.toFixed(2)),
    depth: Number(depth.toFixed(2)),
    height,
    footprintArea: building.area,
    heightM: building.height,
    year: building.year,
    floors: classification.floors,
    storeys: config.storeys,
    upperHeight: config.upperHeight,
    ground,
    plans,
  };
}

/** Hand-authored landmark plans, keyed by a stable public id. */
export function getLandmarkSpec(landmark: InteriorLandmark): InteriorSpec {
  const base = landmark === 'grand-central'
    ? ({ id: '1035381', name: 'Grand Central Terminal', cx: 739.1, cz: 474.5, w: 91.4, d: 86.9, height: 45.8, area: 7823, year: 1913 } as BuildingData)
    : landmark === 'nypl'
      ? ({ id: '1034194', name: 'New York Public Library', cx: 316.7, cz: 422.2, w: 118.9, d: 88.4, height: 38.2, area: 9838, year: 1911 } as BuildingData)
      : ({ id: '1015862', name: 'Empire State Building', cx: 24.9, cz: 949.8, w: 148.9, d: 58.3, height: 377.6, area: 7937, year: 1931 } as BuildingData);
  const classification = classifyBuilding(base, 0);
  return landmarkSpec(landmark, base, 0, classification, 0.5);
}

function landmarkSpec(
  landmark: InteriorLandmark,
  building: BuildingData,
  index: number,
  classification: BuildingClassification,
  seed: number,
): InteriorSpec {
  const common = {
    buildingId: building.id,
    index,
    seed,
    archetype: `landmark-${landmark}`,
    purpose: (landmark === 'grand-central' ? 'station' : landmark === 'nypl' ? 'library' : 'office') as BuildingPurpose,
    floorCount: classification.floors,
    footprintArea: building.area,
    heightM: building.height,
    year: building.year,
    floors: classification.floors,
    storeys: 1,
    upperHeight: 0,
    ground: { style: 'lobby', flip: false, variant: 0.5 } as GroundPlan,
  };

  if (landmark === 'grand-central') {
    const palette: InteriorPalette = {
      wall: '#cdb995', wallDark: '#6e5c49', floor: '#cbbfa8', accent: '#c99a49',
      ceiling: '#2d6b67', light: '#ffd598', wood: '#5e3d26', metal: '#c9a35a',
    };
    const floorLabel = 'Main Concourse · 42nd Street';
    return {
      ...common,
      id: 'landmark:grand-central',
      title: 'Grand Central Terminal',
      subtitle: 'Main Concourse · celestial ceiling, marble floor and the information booth.',
      kind: 'Main Concourse',
      floorLabel,
      plans: [{ label: floorLabel, prefix: floorLabel, openLabel: floorLabel, variant: 0.5, room: null }],
      palette,
      floorMaterial: 'marble',
      wallMaterial: 'stone',
      width: 56,
      depth: 38,
      height: 21,
      landmark,
    };
  }

  if (landmark === 'nypl') {
    const palette: InteriorPalette = {
      wall: '#b78c5d', wallDark: '#5a3a24', floor: '#6f4a30', accent: '#1f6b4c',
      ceiling: '#d8c3a0', light: '#ffd89a', wood: '#5c3a23', metal: '#b8934e',
    };
    const floorLabel = 'Third floor · Reading Room';
    return {
      ...common,
      id: 'landmark:nypl',
      title: 'New York Public Library',
      subtitle: 'Rose Main Reading Room · green lamps, oak tables and miles of shelves.',
      kind: 'Rose Main Reading Room',
      floorLabel,
      plans: [{ label: floorLabel, prefix: floorLabel, openLabel: floorLabel, variant: 0.5, room: null }],
      palette,
      floorMaterial: 'wood',
      wallMaterial: 'wood',
      width: 23,
      depth: 46,
      height: 14.5,
      landmark,
    };
  }

  const palette: InteriorPalette = {
    wall: '#c9c2b5', wallDark: '#474d55', floor: '#89837b', accent: '#c8a252',
    ceiling: '#1b2433', light: '#ffd596', wood: '#5e422c', metal: '#bcc4ca',
  };
  const floorLabel = '86th floor · open-air deck';
  return {
    ...common,
    id: 'landmark:empire-observatory',
    title: 'Empire State Building',
    subtitle: '86th Floor Observatory · open-air deck, 320 m above 34th Street.',
    kind: '86th Floor Observatory',
    floorLabel,
    plans: [{ label: floorLabel, prefix: floorLabel, openLabel: floorLabel, variant: 0.5, room: null }],
    palette,
    floorMaterial: 'tile',
    wallMaterial: 'stone',
    width: 24,
    depth: 18,
    height: 4.2,
    landmark,
  };
}
