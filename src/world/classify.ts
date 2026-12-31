import type { BuildingData, FacadeKind } from './types';

export type BuildingArchetype =
  | 'glass-tower'
  | 'deco-tower'
  | 'concrete-office'
  | 'stone-office'
  | 'brick-walkup'
  | 'shopfront'
  | 'loft';

/** What a real New York building is used for, read from its real name. */
export type BuildingPurpose =
  | 'bank'
  | 'hotel'
  | 'theatre'
  | 'church'
  | 'library'
  | 'post'
  | 'station'
  | 'museum'
  | 'school'
  | 'hospital'
  | 'government'
  | 'mall'
  | 'retail'
  | 'dining'
  | 'office'
  | 'residential';

export const BUILDING_PURPOSES: BuildingPurpose[] = [
  'bank', 'hotel', 'theatre', 'church', 'library', 'post', 'station', 'museum',
  'school', 'hospital', 'government', 'mall', 'retail', 'dining', 'office', 'residential',
];

export interface BuildingClassification {
  kind: FacadeKind;
  floors: number;
  archetype: BuildingArchetype;
  purpose: BuildingPurpose;
  seed: number;
  floorHeight: number;
  label: string;
}

/** Name rules for real Midtown building uses; first match wins. */
const PURPOSE_RULES: Array<[BuildingPurpose, RegExp]> = [
  ['library', /\blibrary\b/i],
  ['post', /post office|\bpost$|\bpost\b/i],
  ['station', /terminal|penn station|port authority|\bdepot\b|(?<!comfort )\bstation\b/i],
  ['church', /cathedral|\bchurch\b|synagogue|\bchapel\b|parish|roman catholic|holy cross/i],
  ['theatre', /theat(?:re|er)|opera|music hall|carnegie hall|playhouse|concert hall/i],
  ['bank', /\bbank\b|bankers|savings bank|trust co|guaranty|federal reserve|\bmortgage\b/i],
  ['hotel', /\bhotel\b|\binn\b|hostel|\bsuites\b|resort|motel|waldorf astoria|ritz.carlton/i],
  ['hospital', /\bhospital\b|\bmedical\b|\bclinic\b|polyclinic/i],
  ['school', /\bschool\b|\bcollege\b|university|\bacademy\b|\bacadamy\b|institute of|seminary|\bhigh\b/i],
  ['museum', /\bmuseum\b|\bgallery\b|galleries/i],
  ['government', /consulate|embassy|mission to|\bmission\b|\bgovernment\b|\bgovern\b|dept\. of|department of|state offices|courthouse|court house|\bfederal\b|united nations|\bu\.n\.\b|city hall|public restroom|recreation center|comfort station|\bcomfort\b/i],
  ['dining', /restaurant|\bdiner\b|\bdeli\b|\bcafe\b|\bcoffee\b|pizzeria|\bbakery\b|tavern|\bgrill\b/i],
  ['mall', /\bmall\b|\bgalleria\b|shopping cent(?:er|re)|marketplace/i],
  ['retail', /department store|\bstore\b|macy's|\bsaks\b|old navy|\bshop\b|\bmarket\b|supermarket|\bpharmacy\b|\bfoods?\b|\bbooks\b|florist/i],
  ['residential', /\bapts\b|apts\.|\bapartments?\b|\bcondominiums?\b|\bcondos\b|\bresidences?\b|\bhouse\b|\barms\b|\bmanor\b|\bgardens\b|co-op|\bcoop\b/i],
];

function purposeFromName(name: string): BuildingPurpose | null {
  if (!name) return null;
  for (const [purpose, rule] of PURPOSE_RULES) {
    if (rule.test(name)) return purpose;
  }
  return null;
}

/** Unnamed houses keep the use that fits their real massing. */
function purposeFromArchetype(archetype: BuildingArchetype): BuildingPurpose {
  if (archetype === 'brick-walkup') return 'residential';
  if (archetype === 'shopfront') return 'retail';
  return 'office';
}

const NAMED_FACADE: Record<string, FacadeKind> = {
  'Empire State Building': 'deco',
  'Chrysler Building': 'deco',
  'Grand Central Terminal': 'stone',
  'New York Public Library': 'stone',
  'Rockefeller Plaza': 'deco',
  'RCA Building': 'deco',
  'Bank of America Tower': 'glass',
  'New York Times Building': 'glass',
  'Citigroup Center': 'glass',
  'Time Warner Center': 'glass',
  'Exxon Building': 'glass',
  'MetLife Building': 'concrete',
  'Waldorf Astoria': 'deco',
  'City Spire': 'concrete',
  'Metropolitan Tower': 'glass',
  'One Penn Plaza': 'concrete',
  'Solow Building': 'glass',
  'General Motors Building': 'stone',
};

const ARCHETYPE_LABEL: Record<BuildingArchetype, string> = {
  'glass-tower': 'Glass tower',
  'deco-tower': 'Art Deco tower',
  'concrete-office': 'Concrete office',
  'stone-office': 'Stone office',
  'brick-walkup': 'Brick walk-up',
  shopfront: 'Storefront building',
  loft: 'Masonry loft',
};

function hashString(text: string): number {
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

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Deterministic style, floor count and interior archetype for one footprint. */
export function classifyBuilding(building: BuildingData, index = 0): BuildingClassification {
  const hash = hashString(`${building.id}:${building.name ?? ''}`);
  const seed = ((hash % 100000) / 100000 + (index % 17) * 0.0037) % 1;
  const height = building.height;
  const year = building.year ?? (height > 120 ? 1968 : height > 40 ? 1926 : 1910);
  const area = building.area;
  const name = building.name ?? '';

  const floorHeight = height > 260 ? 3.9 : height > 100 ? 3.7 : 3.25;
  let floors = Math.max(1, Math.round(height / floorHeight));
  // Keep floor counts physically plausible for very tall towers with mechanical floors.
  floors = clamp(floors, 1, 140);

  let kind: FacadeKind;
  if (NAMED_FACADE[name]) {
    kind = NAMED_FACADE[name];
  } else if (height >= 150) {
    if (year <= 1942) kind = 'deco';
    else if (seed < 0.56) kind = 'glass';
    else if (seed < 0.8) kind = 'concrete';
    else kind = 'stone';
  } else if (height >= 55) {
    if (year <= 1940 && seed < 0.6) kind = 'deco';
    else if (year >= 1958 && seed < 0.66) kind = 'glass';
    else if (seed < 0.55) kind = 'stone';
    else if (seed < 0.7) kind = 'concrete';
    else kind = 'deco';
  } else if (height >= 24) {
    if (year <= 1948) kind = seed < 0.68 ? 'brick' : 'stone';
    else if (seed < 0.32) kind = 'glass';
    else if (seed < 0.62) kind = 'stone';
    else if (seed < 0.82) kind = 'concrete';
    else kind = 'brick';
  } else {
    if (year <= 1955) kind = seed < 0.72 ? 'brick' : 'stone';
    else kind = seed < 0.4 ? 'concrete' : seed < 0.62 ? 'stone' : 'brick';
  }

  let archetype: BuildingArchetype;
  if (kind === 'glass' && height >= 70) archetype = 'glass-tower';
  else if (kind === 'deco' && height >= 55) archetype = 'deco-tower';
  else if (kind === 'concrete' && height >= 55) archetype = 'concrete-office';
  else if (kind === 'stone' && height >= 38) archetype = 'stone-office';
  else if (height < 22 && area < 950) archetype = 'shopfront';
  else if (height < 42) archetype = 'brick-walkup';
  else archetype = 'loft';

  if (name === 'Grand Central Terminal' || name === 'New York Public Library') {
    archetype = 'stone-office';
  }
  if (name === 'Empire State Building' || name === 'Chrysler Building' || name === 'Rockefeller Plaza' || name === 'RCA Building') {
    archetype = 'deco-tower';
  }

  const purpose = purposeFromName(name) ?? purposeFromArchetype(archetype);

  return {
    kind,
    floors,
    archetype,
    purpose,
    seed,
    floorHeight,
    label: ARCHETYPE_LABEL[archetype],
  };
}

/** A friendly descriptor for the selected-building card. */
export function describeBuilding(building: BuildingData, classification: BuildingClassification): string {
  const era = building.year ? `Built ${building.year}` : 'Historic footprint';
  return `${era} · ${classification.label} · generated interior`;
}
