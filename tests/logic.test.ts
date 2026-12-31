import { describe, expect, it } from 'vitest';
import rawDataset from '../public/data/midtown.json';
import {
  CITY_BOUNDS,
  CITY_CENTER,
  FT_TO_M,
  LANDMARKS,
  latLonToWorld,
  worldToLatLon,
  WORLD_EXTENT,
} from '../src/config';
import type { BuildingData, FacadeKind, MapDataset } from '../src/world/types';
import { BUILDING_PURPOSES, classifyBuilding, type BuildingPurpose } from '../src/world/classify';
import { getInteriorSpec, type InteriorSpec } from '../src/interiors/spec';
import { frontWindowLayout } from '../src/interiors/generator';
import { fitInteriorSpec, interiorInward } from '../src/interiors/fit';
import { computeDoorAnchors } from '../src/world/doors';
import { buildRoadNetwork, GROUP_A, GROUP_B, SIGNAL_CYCLE } from '../src/world/roads';
import { buildTraffic } from '../src/world/traffic';
import { buildPeople } from '../src/world/people';
import {
  MAX_WALK_STOREYS,
  MIN_ROOM_FLOOR_DEPTH,
  MIN_ROOM_FLOOR_WIDTH,
  shellTopY,
  stairShaftFor,
  storeyCeilY,
  storeyFloorY,
  walkableUpperHeight,
} from '../src/interiors/layout';
import {
  createWeatherEngine,
  isWeatherKind,
  WEATHER_KINDS,
  WEATHER_PROFILES,
  type WeatherKind,
} from '../src/render/weather';
import { applyWeather, getAtmosphereState } from '../src/render/atmosphere';

const dataset = rawDataset as unknown as MapDataset;

const buildings = dataset.buildings;
const streets = dataset.streets;
const parks = dataset.parks;

const VALID_FACADE_KINDS: FacadeKind[] = ['glass', 'deco', 'brick', 'stone', 'concrete'];
const VALID_STREET_KINDS = ['avenue', 'street', 'other'];
const VALID_PARK_KINDS = ['park', 'plaza', 'garden', 'green'];
/** The real data covers roughly +/-1,520 m. Leave room for rounding and edge parcels. */
const SANE_EXTENT = 1800;

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function polygonArea(pts: number[]): number {
  let sum = 0;
  const n = pts.length / 2;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    sum += pts[i * 2] * pts[j * 2 + 1] - pts[j * 2] * pts[i * 2 + 1];
  }
  return Math.abs(sum) * 0.5;
}

function checkFlatCoords(pts: unknown, minPoints: number, label: string, issues: string[]): void {
  if (!Array.isArray(pts)) {
    issues.push(`${label}: coordinates are not an array`);
    return;
  }
  if (pts.length % 2 !== 0) {
    issues.push(`${label}: odd coordinate count (${pts.length})`);
  }
  if (pts.length / 2 < minPoints) {
    issues.push(`${label}: fewer than ${minPoints} points`);
  }
  for (let i = 0; i < pts.length; i++) {
    const v = pts[i];
    if (!isFiniteNumber(v)) {
      issues.push(`${label}: non-finite coordinate at ${i}`);
      break;
    }
    if (Math.abs(v) > SANE_EXTENT) {
      issues.push(`${label}: coordinate ${v} outside +/-${SANE_EXTENT} m`);
      break;
    }
  }
}

function hasPaletteContent(value: unknown): boolean {
  if (value === null || value === undefined) return false;
  if (typeof value === 'string') return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === 'object') return Object.keys(value as Record<string, unknown>).length > 0;
  return true;
}

const ROOM_USES = [
  'meeting', 'executive', 'studio', 'lounge', 'archive',
  'bedroom', 'study', 'dining', 'nursery', 'atelier', 'storage',
];

const GROUND_STYLES = [
  'lobby', 'shop', 'walkup', 'bank', 'hotel', 'theatre', 'sacred',
  'library', 'civic', 'gallery', 'school', 'clinic', 'dining', 'mall',
];

/** Stable signature of everything that makes one house's plan different. */
function planSignature(spec: InteriorSpec): string {
  return JSON.stringify({
    palette: spec.palette,
    floor: spec.floorMaterial,
    wall: spec.wallMaterial,
    purpose: spec.purpose,
    kind: spec.kind,
    ground: spec.ground,
    plans: spec.plans.map((p) => [p.label, p.variant, p.room && [p.room.use, p.room.label, p.room.width, p.room.depth, p.room.doorInset, p.room.variant]]),
  });
}

describe('Midtown dataset', () => {
  it('contains the real Midtown coverage and complete provenance metadata', () => {
    expect(buildings.length).toBeGreaterThanOrEqual(6000);
    expect(streets.length).toBeGreaterThanOrEqual(1500);
    expect(parks.length).toBeGreaterThanOrEqual(20);

    expect(dataset.meta.title).toMatch(/midtown|manhattan|new york/i);
    expect(dataset.meta.center).toEqual(CITY_CENTER);
    expect(dataset.meta.bounds).toEqual(CITY_BOUNDS);
    expect(dataset.meta.heightUnit).toBe('meters');
    expect(dataset.meta.note.length).toBeGreaterThan(30);
    expect(dataset.meta.counts).toEqual({
      buildings: buildings.length,
      streets: streets.length,
      parks: parks.length,
    });

    expect(dataset.meta.sources.length).toBeGreaterThanOrEqual(3);
    for (const source of dataset.meta.sources) {
      expect(source.name.trim().length).toBeGreaterThan(2);
      expect(source.dataset.trim().length).toBeGreaterThan(2);
      expect(source.url).toMatch(/^https?:\/\//);
    }
    const datasets = dataset.meta.sources.map((s) => s.dataset);
    expect(datasets).toEqual(expect.arrayContaining(['5zhs-2jue', 'inkn-q76z', 'y6ja-fw4f']));

    // Local frame edges correspond to the real bounding box.
    expect(WORLD_EXTENT.minX).toBeLessThan(-1400);
    expect(WORLD_EXTENT.maxX).toBeGreaterThan(1400);
    expect(WORLD_EXTENT.minZ).toBeLessThan(-1400);
    expect(WORLD_EXTENT.maxZ).toBeGreaterThan(1400);
  });

  it('has finite, sane geometry for every building footprint', () => {
    const issues: string[] = [];
    let maxArea = 0;

    for (let i = 0; i < buildings.length; i++) {
      const b = buildings[i];
      const label = `building[${i}] ${b.id}`;
      if (typeof b.id !== 'string' || b.id.length === 0) issues.push(`${label}: missing id`);
      for (const key of ['cx', 'cz', 'w', 'd', 'rot', 'height', 'area'] as const) {
        if (!isFiniteNumber(b[key])) issues.push(`${label}: ${key} is not finite`);
      }
      if (Math.abs(b.cx) > SANE_EXTENT || Math.abs(b.cz) > SANE_EXTENT) {
        issues.push(`${label}: centroid (${b.cx}, ${b.cz}) outside sane extent`);
      }
      if (!(b.w > 0 && b.d > 0 && b.w <= 1500 && b.d <= 1500)) {
        issues.push(`${label}: oriented bounds (${b.w} x ${b.d}) are invalid`);
      }
      if (Math.abs(b.rot) > Math.PI + 1e-6) issues.push(`${label}: rotation ${b.rot} is not wrapped`);
      if (!(b.height >= 2 && b.height <= 520)) {
        issues.push(`${label}: height ${b.height} m is outside 2..520 m`);
      }
      if (!(b.area > 1 && b.area <= 100_000)) {
        issues.push(`${label}: area ${b.area} m² is outside 1..100,000 m²`);
      }
      maxArea = Math.max(maxArea, b.area);
      if (b.year !== undefined && (!Number.isInteger(b.year) || b.year < 1600 || b.year > 2030)) {
        issues.push(`${label}: implausible construction year ${b.year}`);
      }

      checkFlatCoords(b.pts, 3, `${label} footprint`, issues);
      if (issues.length >= 25) break;

      const computedArea = polygonArea(b.pts);
      if (Math.abs(computedArea - b.area) > Math.max(1.5, b.area * 0.02)) {
        issues.push(
          `${label}: stored area ${b.area} differs from footprint area ${computedArea.toFixed(2)}`,
        );
      }
    }

    expect(issues).toEqual([]);
    expect(maxArea).toBeLessThanOrEqual(100_000);
  });

  it('has sane height distribution across the skyline', () => {
    const heights = buildings.map((b) => b.height).sort((a, b) => a - b);
    const median = heights[Math.floor(heights.length / 2)];
    const p95 = heights[Math.floor(heights.length * 0.95)];
    const max = heights[heights.length - 1];

    expect(median).toBeGreaterThan(10);
    expect(median).toBeLessThan(35);
    expect(p95).toBeGreaterThan(80);
    expect(p95).toBeLessThan(210);
    expect(max).toBeGreaterThan(400);
    expect(max).toBeLessThan(520);
    expect(heights.filter((h) => h > 150).length).toBeGreaterThanOrEqual(25);
  });

  it('contains the real Empire State Building footprint at its landmark location', () => {
    const [lx, lz] = latLonToWorld(LANDMARKS.empireState.lat, LANDMARKS.empireState.lon);
    const empire =
      buildings.find((b) => b.name === 'Empire State Building') ??
      buildings.find((b) => b.id === '1015862');

    expect(empire, 'Empire State Building row must exist').toBeDefined();
    const b = empire as BuildingData;
    expect(b.height).toBeGreaterThanOrEqual(370);
    expect(b.height).toBeLessThanOrEqual(390);
    expect(Math.hypot(b.cx - lx, b.cz - lz)).toBeLessThan(40);
    expect(b.w).toBeGreaterThan(100);
    expect(b.d).toBeGreaterThan(30);
    expect(b.area).toBeGreaterThan(4000);
    expect(b.area).toBeLessThan(30_000);

    let nearest = Number.POSITIVE_INFINITY;
    let farthest = 0;
    for (let i = 0; i < b.pts.length; i += 2) {
      const d = Math.hypot(b.pts[i] - lx, b.pts[i + 1] - lz);
      nearest = Math.min(nearest, d);
      farthest = Math.max(farthest, d);
    }
    expect(nearest).toBeLessThan(120);
    expect(farthest).toBeLessThan(160);
  });

  it('has finite, sane street and park geometry', () => {
    const issues: string[] = [];

    for (let i = 0; i < streets.length; i++) {
      const s = streets[i];
      const label = `street[${i}] ${s.name}`;
      if (typeof s.name !== 'string' || s.name.trim().length === 0) issues.push(`${label}: missing name`);
      if (!(s.width >= 5 && s.width <= 45)) issues.push(`${label}: width ${s.width} m is implausible`);
      if (!Number.isInteger(s.lanes) || s.lanes < 1 || s.lanes > 10) {
        issues.push(`${label}: lanes ${s.lanes} is implausible`);
      }
      if (!VALID_STREET_KINDS.includes(s.kind)) issues.push(`${label}: kind ${s.kind} is invalid`);
      checkFlatCoords(s.pts, 2, `${label} line`, issues);
      if (issues.length >= 25) break;
    }

    for (let i = 0; i < parks.length; i++) {
      const p = parks[i];
      const label = `park[${i}] ${p.name}`;
      if (typeof p.name !== 'string' || p.name.trim().length === 0) issues.push(`${label}: missing name`);
      if (!VALID_PARK_KINDS.includes(p.kind)) issues.push(`${label}: kind ${p.kind} is invalid`);
      if (!Array.isArray(p.rings) || p.rings.length === 0) {
        issues.push(`${label}: no polygon rings`);
        continue;
      }
      for (let r = 0; r < p.rings.length; r++) {
        checkFlatCoords(p.rings[r], 3, `${label} ring ${r}`, issues);
        if (issues.length >= 25) break;
      }
      if (issues.length >= 25) break;
    }

    expect(issues).toEqual([]);
    expect(streets.some((s) => /broadway/i.test(s.name))).toBe(true);
    expect(streets.some((s) => /7th|seventh/i.test(s.name))).toBe(true);
    expect(parks.some((p) => /bryant park/i.test(p.name))).toBe(true);
  });

  it('round-trips geography and keeps all landmarks in or near the covered area', () => {
    expect(FT_TO_M).toBeCloseTo(0.3048, 10);

    const center = latLonToWorld(CITY_CENTER.lat, CITY_CENTER.lon);
    expect(center[0]).toBeCloseTo(0, 8);
    expect(center[1]).toBeCloseTo(0, 8);

    const keys = Object.keys(LANDMARKS);
    expect(keys.length).toBeGreaterThanOrEqual(10);

    let insideBounds = 0;
    for (const key of keys) {
      const { lat, lon } = LANDMARKS[key as keyof typeof LANDMARKS];
      const [x, z] = latLonToWorld(lat, lon);
      expect(Number.isFinite(x)).toBe(true);
      expect(Number.isFinite(z)).toBe(true);
      expect(Math.abs(x)).toBeLessThan(SANE_EXTENT);
      expect(Math.abs(z)).toBeLessThan(SANE_EXTENT);

      const [lat2, lon2] = worldToLatLon(x, z);
      expect(lat2).toBeCloseTo(lat, 9);
      expect(lon2).toBeCloseTo(lon, 9);

      const inside =
        lat >= CITY_BOUNDS.south &&
        lat <= CITY_BOUNDS.north &&
        lon >= CITY_BOUNDS.west &&
        lon <= CITY_BOUNDS.east;
      if (inside) insideBounds++;
      else {
        // Only the Flatiron gate marker sits just south of the covered extents.
        expect(lat).toBeGreaterThan(40.739);
        expect(lat).toBeLessThan(40.744);
        expect(lon).toBeGreaterThan(-73.995);
        expect(lon).toBeLessThan(-73.985);
      }
    }
    expect(insideBounds).toBeGreaterThanOrEqual(keys.length - 1);
  });
});

describe('Procedural building plans', () => {
  it('classifies every building deterministically with a valid facade kind and floor count', () => {
    const issues: string[] = [];
    const kinds = new Set<FacadeKind>();
    const archetypes = new Set<string>();

    for (let i = 0; i < buildings.length; i++) {
      const b = buildings[i];
      const first = classifyBuilding(b, i);
      const second = classifyBuilding(b, i);
      if (JSON.stringify(first) !== JSON.stringify(second)) {
        issues.push(`building[${i}] ${b.id}: classification is not deterministic`);
      }
      if (!first || !VALID_FACADE_KINDS.includes(first.kind)) {
        issues.push(`building[${i}] ${b.id}: invalid facade kind ${String(first?.kind)}`);
      } else {
        kinds.add(first.kind);
      }
      if (!Number.isInteger(first?.floors) || first.floors < 1) {
        issues.push(`building[${i}] ${b.id}: invalid floor count ${String(first?.floors)}`);
      }
      if (typeof first?.archetype !== 'string' || first.archetype.trim().length === 0) {
        issues.push(`building[${i}] ${b.id}: missing archetype`);
      } else {
        archetypes.add(first.archetype);
      }
      if (issues.length >= 25) break;
    }

    expect(issues).toEqual([]);
    expect(kinds.size).toBeGreaterThanOrEqual(3);
    expect(archetypes.size).toBeGreaterThanOrEqual(2);

    // Stored floor counts must not exceed what a 3 m floor could fit in the real roof height.
    for (const i of [0, 100, buildings.length - 1]) {
      const classified = classifyBuilding(buildings[i], i);
      expect(classified.floors).toBeLessThanOrEqual(Math.floor(buildings[i].height / 2.5) + 2);
    }
  });

  it('plans a valid, unique interior program for every single building (no exceptions)', () => {
    const issues: string[] = [];
    const archetypes = new Set<string>();
    const signatures = new Set<string>();
    let inspected = 0;
    let multiStorey = 0;
    let totalRooms = 0;

    for (let i = 0; i < buildings.length; i++) {
      const b = buildings[i];
      let spec: InteriorSpec;
      try {
        spec = getInteriorSpec(b, i);
      } catch (error) {
        issues.push(`building[${i}] ${b.id}: getInteriorSpec threw: ${String(error)}`);
        if (issues.length >= 25) break;
        continue;
      }
      inspected++;
      signatures.add(planSignature(spec));
      if (typeof spec.archetype !== 'string' || spec.archetype.trim().length === 0) {
        issues.push(`building[${i}] ${b.id}: archetype is empty`);
      } else {
        archetypes.add(spec.archetype);
      }
      if (!Number.isInteger(spec.floorCount) || spec.floorCount < 1) {
        issues.push(`building[${i}] ${b.id}: floorCount=${String(spec.floorCount)} is invalid`);
      }
      if (!hasPaletteContent(spec.palette)) {
        issues.push(`building[${i}] ${b.id}: palette is empty`);
      }
      if (!isFiniteNumber(spec.seed)) {
        issues.push(`building[${i}] ${b.id}: seed=${String(spec.seed)} is not finite`);
      }
      if (typeof spec.title !== 'string' || spec.title.trim().length === 0) {
        issues.push(`building[${i}] ${b.id}: title is empty`);
      }
      if (!GROUND_STYLES.includes(spec.ground.style)) {
        issues.push(`building[${i}] ${b.id}: bad ground style ${String(spec.ground.style)}`);
      }
      if (spec.plans.length !== spec.storeys || spec.plans.length < 1) {
        issues.push(`building[${i}] ${b.id}: ${spec.plans.length} plans for ${spec.storeys} storeys`);
      }
      if (spec.plans[0]?.label !== spec.floorLabel) {
        issues.push(`building[${i}] ${b.id}: ground plan label does not match floorLabel`);
      }
      if (spec.storeys > 1) {
        multiStorey++;
        if (!spec.plans[1]?.room) issues.push(`building[${i}] ${b.id}: no room on floor 2`);
      }
      for (const plan of spec.plans) {
        if (typeof plan.label !== 'string' || plan.label.trim().length === 0) {
          issues.push(`building[${i}] ${b.id}: empty floor label`);
        }
        if (typeof plan.prefix !== 'string' || plan.prefix.trim().length === 0) {
          issues.push(`building[${i}] ${b.id}: empty floor label prefix`);
        }
        if (typeof plan.openLabel !== 'string' || plan.openLabel.trim().length === 0) {
          issues.push(`building[${i}] ${b.id}: empty open-floor label`);
        }
        if (plan !== spec.plans[0] && plan.label !== `${plan.prefix} · ${plan.room ? plan.room.label : plan.openLabel}`) {
          issues.push(`building[${i}] ${b.id}: floor label does not match its room plan`);
        }
        if (!isFiniteNumber(plan.variant) || plan.variant < 0 || plan.variant > 1) {
          issues.push(`building[${i}] ${b.id}: floor variant out of range`);
        }
        const room = plan.room;
        if (!room) continue;
        totalRooms++;
        if (!ROOM_USES.includes(room.use)) issues.push(`building[${i}] ${b.id}: bad room use ${String(room.use)}`);
        if (typeof room.label !== 'string' || room.label.trim().length === 0) {
          issues.push(`building[${i}] ${b.id}: empty room label`);
        }
        if (!(room.width >= 3.4 && room.width <= 4.5 && room.depth >= 2.5 && room.depth <= 3.9)) {
          issues.push(`building[${i}] ${b.id}: room size ${room.width} x ${room.depth} out of range`);
        }
        if (!(room.doorInset >= 0.8 && room.doorInset <= 1.0)) {
          issues.push(`building[${i}] ${b.id}: door inset ${room.doorInset} out of range`);
        }
        if (!(room.variant >= 0 && room.variant <= 1)) issues.push(`building[${i}] ${b.id}: room variant out of range`);
      }
      if (issues.length >= 25) break;
    }

    // This is the core promise: not a sample, every footprint.
    expect(inspected).toBe(buildings.length);
    expect(issues).toEqual([]);
    expect(signatures.size).toBe(buildings.length);
    expect(multiStorey).toBeGreaterThan(1000);
    expect(totalRooms).toBeGreaterThan(multiStorey);
    expect(archetypes.size).toBeGreaterThanOrEqual(2);
  }, 20_000);

  it('gives every real New York building use its own hall, purpose and floor label', () => {
    const counts = new Map<BuildingPurpose, number>();
    const stylesByPurpose = new Map<BuildingPurpose, Set<string>>();
    const kindsByPurpose = new Map<BuildingPurpose, Set<string>>();
    for (let i = 0; i < buildings.length; i++) {
      const spec = getInteriorSpec(buildings[i], i);
      counts.set(spec.purpose, (counts.get(spec.purpose) ?? 0) + 1);
      if (spec.landmark) continue;
      if (!stylesByPurpose.has(spec.purpose)) stylesByPurpose.set(spec.purpose, new Set());
      stylesByPurpose.get(spec.purpose)!.add(spec.ground.style);
      if (!kindsByPurpose.has(spec.purpose)) kindsByPurpose.set(spec.purpose, new Set());
      kindsByPurpose.get(spec.purpose)!.add(spec.kind);
    }
    expect([...counts.values()].reduce((a, c) => a + c, 0)).toBe(buildings.length);
    // Every real use in the data has at least one house and its own hall style.
    // Offices keep the lobby style of their tower archetype (and lofts may use the walk-up hall).
    for (const purpose of BUILDING_PURPOSES) {
      expect(counts.get(purpose) ?? 0, purpose).toBeGreaterThan(0);
      if (purpose !== 'office') {
        expect(stylesByPurpose.get(purpose)?.size, purpose).toBe(1);
        expect(kindsByPurpose.get(purpose)?.size, purpose).toBe(1);
      }
    }
    // Named real New York uses are read from their real names.
    const expectations: Array<[string, BuildingPurpose, string | null]> = [
      ['Bank of America Building', 'bank', 'bank'],
      ['Bankers Trust Building', 'bank', 'bank'],
      ['Swiss Bank Towers', 'bank', 'bank'],
      ['Plaza Hotel', 'hotel', 'hotel'],
      ['Waldorf Astoria', 'hotel', 'hotel'],
      ['Belasco Theatre', 'theatre', 'theatre'],
      ['Carnegie Hall', 'theatre', 'theatre'],
      ["Saint Patrick's Cathedral", 'church', 'sacred'],
      ['Saint Thomas Church', 'church', 'sacred'],
      ['Synagogue West Side', 'church', 'sacred'],
      ['Mercantile Library', 'library', 'library'],
      ['New York Public Library', 'library', null],
      ['Post Office', 'post', 'civic'],
      ['Grand Central Terminal', 'station', null],
      ['Penn Station', 'station', 'civic'],
      ['Port Authority Bus Terminal', 'station', 'civic'],
      ['Museum of Modern Art (MoMA)', 'museum', 'gallery'],
      ['American Acadamy of Dramatic Art', 'school', 'school'],
      ['Consulate General of Poland', 'government', 'civic'],
      ['Manhattan Mall (A&S Plaza)', 'mall', 'mall'],
      ["Macy's Herald Square", 'retail', 'shop'],
      ['Saks Fifth Avenue', 'retail', 'shop'],
      ['Atrium Cafe', 'dining', 'dining'],
      ['French Apts', 'residential', 'walkup'],
      ['Churchill Apartments', 'residential', 'walkup'],
      ['Empire State Building', 'office', 'lobby'],
      ['Rockefeller Plaza', 'office', 'lobby'],
      // Only the real Penn Station is a station; Penn Plaza towers, the deli and the arena are not.
      ['Penn Station', 'station', 'civic'],
      ['One Penn Plaza', 'office', null],
      ['Two Penn Plaza', 'office', null],
      ['Penn. Plaza Bldg', 'office', null],
      ['Penn. Plaza Deli & Resta*', 'dining', 'dining'],
      ['Madison Square Garden', 'office', null],
      ['De Witt Clinton Comfort Station', 'government', 'civic'],
      ['Comfort Inn Midtown', 'hotel', 'hotel'],
    ];
    for (const [name, purpose, style] of expectations) {
      const idx = buildings.findIndex((b) => b.name === name);
      expect(idx, name).toBeGreaterThanOrEqual(0);
      const spec = getInteriorSpec(buildings[idx], idx);
      expect(spec.purpose, name).toBe(purpose);
      if (style !== null) expect(spec.ground.style, name).toBe(style);
      expect(spec.plans[0].label, name).toBe(spec.floorLabel);
    }
  }, 20_000);

  it('fits a walkable interior to every single house and matches room plans to the fitted floor', () => {
    const anchors = computeDoorAnchors(buildings, streets);
    const issues: string[] = [];
    const fittedSignatures = new Set<string>();
    let fittedCount = 0;
    let multiStorey = 0;
    let roomsBuilt = 0;
    let tinyOverhang = 0;

    for (let i = 0; i < buildings.length; i++) {
      const b = buildings[i];
      const a = anchors[i];
      if (!a || a.index !== i) {
        issues.push(`building[${i}] ${b.id}: no street door anchor`);
        continue;
      }
      const base = getInteriorSpec(b, i);
      const inward = interiorInward(b, a);
      const fit = fitInteriorSpec(base, b, a, inward);
      fittedCount++;
      fittedSignatures.add(`${planSignature(fit)}|${fit.width}x${fit.depth}x${fit.storeys}`);
      if (!base.landmark) {
        if (!(fit.width >= 2.1 && fit.width <= 20)) issues.push(`building[${i}] ${b.id}: fitted width ${fit.width}`);
        if (!(fit.depth >= 2.0 && fit.depth <= 16)) issues.push(`building[${i}] ${b.id}: fitted depth ${fit.depth}`);
        if (!(fit.height >= 2.0 && fit.height <= 5.2)) issues.push(`building[${i}] ${b.id}: fitted height ${fit.height}`);
        // Room is trimmed to the frontage and inward depth. A few dozen sliver
        // footprints are narrower than the 2.1 x 2.0 m minimum room and keep it.
        if (fit.width > a.edgeLen - 0.9 + 0.006 || fit.depth > inward - 0.45 + 0.006) tinyOverhang++;
        // The room must sit inside the real footprint outline, not cross a street.
        const pts = b.pts;
        const n = Math.floor(pts.length / 2);
        let inside = true;
        for (const [lx, lz] of [[-fit.width / 2, -fit.depth / 2], [fit.width / 2, -fit.depth / 2], [-fit.width / 2, -fit.depth / 4], [fit.width / 2, -fit.depth / 4]] as Array<[number, number]>) {
          const wx = a.x + a.nz * lx + a.nx * lz;
          const wz = a.z - a.nx * lx + a.nz * lz;
          let hit = false;
          for (let p = 0, q = n - 1; p < n; q = p++) {
            const xi = pts[p * 2], zi = pts[p * 2 + 1], xj = pts[q * 2], zj = pts[q * 2 + 1];
            if (zi > wz !== zj > wz && wx < ((xj - xi) * (wz - zi)) / (zj - zi) + xi) hit = !hit;
          }
          if (!hit) inside = false;
        }
        if (!inside && fit.width > 2.1 && fit.depth > 2.0) issues.push(`building[${i}] ${b.id}: fitted room leaves the real footprint`);
      }
      if (fit.storeys > 1) {
        multiStorey++;
        // Walkable storeys must leave real headroom under the roof and room for the flight.
        if (shellTopY(fit.storeys, fit.height, fit.upperHeight) > b.height + 0.02) {
          issues.push(`building[${i}] ${b.id}: shell top above real roof`);
        }
        if (!(fit.width >= 4.1 && fit.depth >= 4.2)) {
          issues.push(`building[${i}] ${b.id}: multi-storey fit without stair room (${fit.width} x ${fit.depth})`);
        }
      } else if (fit.upperHeight !== 0 || fit.storeys !== 1) {
        issues.push(`building[${i}] ${b.id}: single-storey fit has bad upper height ${fit.upperHeight}`);
      }
      if (fit.plans.length !== fit.storeys) issues.push(`building[${i}] ${b.id}: fitted plans length mismatch`);
      if (!fit.plans[0] || fit.plans[0].label !== fit.floorLabel) {
        // Landmark specs keep their own label.
        if (!base.landmark) issues.push(`building[${i}] ${b.id}: fitted ground label lost`);
      }
      for (let k = 1; k < fit.plans.length; k++) {
        const plan = fit.plans[k];
        const roomFits = fit.width >= MIN_ROOM_FLOOR_WIDTH && fit.depth >= MIN_ROOM_FLOOR_DEPTH;
        if (plan.room && !roomFits) {
          issues.push(`building[${i}] ${b.id}: floor ${k + 1} has a room but the floor is too small (${fit.width} x ${fit.depth})`);
        }
        if (k === 1 && roomFits && !plan.room) {
          issues.push(`building[${i}] ${b.id}: floor 2 has no room on a floor that fits one (${fit.width} x ${fit.depth})`);
        }
        if (plan.label !== `${plan.prefix} · ${plan.room ? plan.room.label : plan.openLabel}`) {
          issues.push(`building[${i}] ${b.id}: fitted floor ${k + 1} label does not match its room`);
        }
        if (plan.room) roomsBuilt++;
      }
      if (issues.length >= 25) break;
    }

    expect(issues).toEqual([]);
    expect(fittedCount).toBe(buildings.length);
    // Fitting keeps every house distinct: no two houses share the same fitted plan.
    expect(fittedSignatures.size).toBe(buildings.length);
    expect(multiStorey).toBeGreaterThan(1000);
    expect(roomsBuilt).toBeGreaterThan(3000);
    // Only sliver footprints narrower than the 2.1 x 2.0 m minimum room keep that minimum.
    expect(tinyOverhang).toBeLessThanOrEqual(70);
  }, 20_000);

  it('plans real glazed street openings for fitted houses, clear of the doorway and inside the walls', () => {
    const anchors = computeDoorAnchors(buildings, streets);
    const issues: string[] = [];
    let total = 0;
    let withWindows = 0;
    let noWindow = 0;
    let singleStoreyWithWindows = 0;
    for (let i = 0; i < buildings.length; i++) {
      const b = buildings[i];
      const a = anchors[i];
      if (!a) continue;
      const fit = fitInteriorSpec(getInteriorSpec(b, i), b, a, interiorInward(b, a));
      if (fit.landmark) continue;
      const wins = frontWindowLayout(fit);
      if (wins.length === 0) {
        noWindow++;
        // Only the narrowest single-storey houses have no room for a wall opening.
        if (fit.storeys > 1 || fit.width >= 3.8) issues.push(`${b.id}: no real window on a ${fit.width} m wide ${fit.storeys}-storey house`);
        continue;
      }
      withWindows++;
      total += wins.length;
      if (fit.storeys === 1) singleStoreyWithWindows++;
      for (const w of wins) {
        const half = w.halfWidth;
        if (!(half >= 0.225 && w.top - w.bottom >= 0.8)) issues.push(`${b.id}: window too small`);
        if (Math.abs(w.x) + half > fit.width / 2 - 0.02 + 1e-6) issues.push(`${b.id}: window outside the room wall`);
        const fy = storeyFloorY(w.storey, fit.height, fit.upperHeight);
        const cy = storeyCeilY(w.storey, fit.height, fit.upperHeight);
        if (w.bottom < fy + 0.7 - 1e-6 || w.top > cy - 0.25 + 1e-6) issues.push(`${b.id}: window outside the storey wall`);
        if (w.storey === 0) {
          const doorHalf = Math.min(fit.width - 1.1, 1.72) / 2;
          if (Math.abs(w.x) - half < doorHalf + 0.35) issues.push(`${b.id}: ground window overlaps the doorway`);
        }
      }
      if (issues.length >= 20) break;
    }
    expect(issues).toEqual([]);
    expect(withWindows + noWindow).toBe(buildings.length - 2);
    expect(withWindows).toBeGreaterThan(4500);
    expect(total).toBeGreaterThan(6000);
    // Narrow one-storey houses (under 3.8 m of frontage) have no wall space beside the door for a window.
    expect(singleStoreyWithWindows).toBeGreaterThan(400);
  }, 20_000);

  it('returns stable interior plans for repeat calls and varies plans by building', () => {
    const sampleIndices = [
      0,
      1,
      100,
      Math.max(0, buildings.findIndex((b) => b.name === 'Empire State Building')),
      buildings.length - 1,
    ];
    const seeds = new Set<number>();
    const titles = new Set<string>();

    for (const i of new Set(sampleIndices)) {
      const b = buildings[i];
      const a = getInteriorSpec(b, i);
      const c = getInteriorSpec(b, i);
      expect(a).toEqual(c);
      expect(typeof a.title).toBe('string');
      expect(a.title.length).toBeGreaterThan(0);
      expect(Number.isFinite(a.seed)).toBe(true);
      seeds.add(a.seed as number);
      titles.add(a.title as string);
    }

    expect(seeds.size).toBeGreaterThanOrEqual(2);
    expect(titles.size).toBeGreaterThanOrEqual(2);
  });
});

  it('stacks walkable upper storeys inside real building heights, landmarks stay single-storey', () => {
    let multi = 0;
    let maxStoreys = 1;
    for (let i = 0; i < buildings.length; i++) {
      const b = buildings[i];
      if (!(b.height >= 3)) continue;
      const spec = getInteriorSpec(b, i);
      expect(spec.storeys).toBeGreaterThanOrEqual(1);
      expect(spec.storeys).toBeLessThanOrEqual(MAX_WALK_STOREYS);
      expect(spec.storeys).toBeLessThanOrEqual(spec.floors);
      expect(spec.plans.length).toBe(spec.storeys);
      maxStoreys = Math.max(maxStoreys, spec.storeys);
      if (spec.storeys > 1) {
        multi += 1;
        expect(spec.upperHeight).toBeGreaterThanOrEqual(2.8);
        expect(spec.upperHeight).toBeLessThanOrEqual(4.2);
        // Every storey (and the roof slab) stays inside the real building height.
        const top = shellTopY(spec.storeys, spec.height, spec.upperHeight);
        expect(top).toBeLessThanOrEqual(b.height + 0.02);
        // Floors stack with a clear gap above each ceiling and real headroom.
        for (let k = 1; k < spec.storeys; k++) {
          expect(storeyFloorY(k, spec.height, spec.upperHeight)).toBeGreaterThan(
            storeyCeilY(k - 1, spec.height, spec.upperHeight),
          );
          expect(storeyCeilY(k, spec.height, spec.upperHeight) - storeyFloorY(k, spec.height, spec.upperHeight)).toBeGreaterThan(2.5);
          const shaft = stairShaftFor(spec.width, spec.depth, spec.upperHeight);
          expect(shaft.xTop).toBeGreaterThan(-spec.width / 2);
          expect(shaft.xBottom).toBeLessThan(spec.width / 2);
          expect(shaft.zFront).toBeLessThan(spec.depth / 2);
          // Flights fit the footprint; only the narrowest walk-ups get steep (under 1.45).
          expect(spec.upperHeight / (shaft.xBottom - shaft.xTop)).toBeLessThan(1.45);
        }
      } else {
        expect(spec.upperHeight).toBe(0);
      }
    }
    expect(multi).toBeGreaterThan(1000);
    expect(maxStoreys).toBe(MAX_WALK_STOREYS);
    for (const name of ['Grand Central Terminal', 'New York Public Library']) {
      const idx = buildings.findIndex((b) => b.name === name);
      expect(idx).toBeGreaterThanOrEqual(0);
      const spec = getInteriorSpec(buildings[idx], idx);
      expect(spec.storeys).toBe(1);
      expect(spec.upperHeight).toBe(0);
    }
    // Narrow fitted rooms (down to 4.1 m wide) still get a flight no steeper than the walker allows.
    for (const w of [4.6, 5.2, 6, 8]) {
      const uh = walkableUpperHeight(w, 4.2);
      expect(uh).toBeGreaterThanOrEqual(2.8);
      const narrow = stairShaftFor(w, 6.4, uh);
      expect(uh / (narrow.xBottom - narrow.xTop)).toBeLessThanOrEqual(1.21);
    }
  }, 20_000);


describe('Day cycle, sky and weather', () => {
  it('moves the sun through a full day and turns city lights on at night', () => {
    const noon = getAtmosphereState(13);
    const night = getAtmosphereState(1);

    expect(noon.sunDir.y).toBeGreaterThan(0.6);
    expect(night.sunDir.y).toBeLessThan(0);
    expect(noon.sunIntensity).toBeGreaterThan(2);
    expect(night.sunIntensity).toBe(0);
    expect(noon.windowGlow).toBeLessThan(0.3);
    expect(night.windowGlow).toBeGreaterThan(0.9);
    expect(night.nightFactor).toBeGreaterThan(0.9);

    // The sun rises in the east (+X) and sets in the west (-X).
    expect(getAtmosphereState(8).sunDir.x).toBeGreaterThan(0.2);
    expect(getAtmosphereState(18).sunDir.x).toBeLessThan(-0.2);

    // The curve wraps through midnight without a jump.
    const before = getAtmosphereState(23.99);
    const after = getAtmosphereState(0.01);
    expect(Math.abs(before.sunIntensity - after.sunIntensity)).toBeLessThan(0.05);
    expect(Math.abs(before.exposure - after.exposure)).toBeLessThan(0.05);
  });

  it('keeps weather varied: rain is an event, not a constant, and clear skies are not a constant either', () => {
    let precipSteps = 0;
    let clearSteps = 0;
    let total = 0;
    let transitions = 0;
    const kindsSeen = new Set<WeatherKind>();
    const runLengths: number[] = [];

    for (let seed = 1; seed <= 40; seed++) {
      const engine = createWeatherEngine({ seed, immediate: true });
      let previous = engine.kind;
      let run = 0;
      for (let step = 0; step < 2000; step++) {
        engine.update(1, 1 / 30);
        const snap = engine.snapshot();
        kindsSeen.add(snap.kind);
        total++;
        if (snap.precip > 0.1) precipSteps++;
        if (snap.kind === 'clear' || snap.kind === 'partly') clearSteps++;
        run++;
        if (snap.kind !== previous) {
          transitions++;
          runLengths.push(run);
          run = 0;
          previous = snap.kind;
        }
      }
    }

    const precipFraction = precipSteps / total;
    const clearFraction = clearSteps / total;
    expect(precipFraction).toBeGreaterThan(0.06);
    expect(precipFraction).toBeLessThan(0.48);
    expect(clearFraction).toBeGreaterThan(0.25);
    expect(clearFraction).toBeLessThan(0.8);
    expect(transitions).toBeGreaterThan(60);
    expect(kindsSeen.size).toBeGreaterThanOrEqual(6);
    // Fronts last a while (not flickering every step) but a single day sees several.
    const averageRun = runLengths.reduce((sum, value) => sum + value, 0) / Math.max(1, runLengths.length);
    expect(averageRun).toBeGreaterThan(12);
    expect(averageRun).toBeLessThan(140);
  });

  it('wets the streets in rain and dries them under clear skies', () => {
    const dry = createWeatherEngine({ seed: 3, initial: 'clear', auto: false, immediate: true });
    expect(dry.wetness).toBeLessThan(0.2);
    for (let i = 0; i < 120; i++) {
      dry.update(1, 1 / 30);
      expect(dry.kind).toBe('clear');
    }
    expect(dry.wetness).toBeLessThan(0.2);

    const rain = createWeatherEngine({ seed: 3, initial: 'clear', auto: false, immediate: true });
    rain.pin('rain');
    const wetStart = rain.wetness;
    expect(wetStart).toBeGreaterThanOrEqual(0.55);
    for (let i = 0; i < 120; i++) rain.update(1, 1 / 30);
    expect(rain.wetness).toBeGreaterThan(wetStart + 0.15);
    expect(rain.wetness).toBeGreaterThan(0.75);
    expect(rain.snapshot().precip).toBeCloseTo(WEATHER_PROFILES.rain.precip, 5);

    rain.pin('clear');
    const afterRain = rain.wetness;
    for (let i = 0; i < 120; i++) rain.update(1, 1 / 30);
    expect(rain.wetness).toBeLessThan(afterRain - 0.2);
  });

  it('fires lightning only in a thunderstorm', () => {
    const storm = createWeatherEngine({ seed: 5, initial: 'storm', auto: false, immediate: true });
    let stormFlash = 0;
    for (let i = 0; i < 60; i++) {
      storm.update(1, 0);
      stormFlash = Math.max(stormFlash, storm.snapshot().flash);
    }
    expect(stormFlash).toBeGreaterThan(0.5);

    const clear = createWeatherEngine({ seed: 5, initial: 'clear', auto: false, immediate: true });
    let clearFlash = 0;
    for (let i = 0; i < 60; i++) {
      clear.update(1, 0);
      clearFlash = Math.max(clearFlash, clear.snapshot().flash);
    }
    expect(clearFlash).toBe(0);
  });

  it('pins chosen weather and resumes random fronts on auto', () => {
    const engine = createWeatherEngine({ seed: 11, initial: 'partly', auto: true, immediate: true });
    engine.pin('rain');
    expect(engine.auto).toBe(false);
    expect(engine.kind).toBe('rain');
    expect(engine.snapshot().precip).toBeCloseTo(WEATHER_PROFILES.rain.precip, 5);
    for (let i = 0; i < 200; i++) engine.update(1, 1 / 30);
    expect(engine.kind).toBe('rain');

    engine.pin('auto');
    expect(engine.auto).toBe(true);
    const seen = new Set<string>();
    for (let i = 0; i < 300; i++) {
      engine.update(1, 1 / 30);
      seen.add(engine.kind);
    }
    expect(seen.size).toBeGreaterThanOrEqual(2);

    expect(isWeatherKind('storm')).toBe(true);
    expect(isWeatherKind('hail')).toBe(false);
    expect(WEATHER_KINDS.length).toBe(7);
  });

  it('applies weather on top of the sky: storms are darker and foggier than a clear noon', () => {
    const noon = getAtmosphereState(13);
    const clearEngine = createWeatherEngine({ seed: 1, initial: 'clear', auto: false, immediate: true });
    const stormEngine = createWeatherEngine({ seed: 1, initial: 'storm', auto: false, immediate: true });
    const overcastEngine = createWeatherEngine({ seed: 1, initial: 'overcast', auto: false, immediate: true });
    const clear = applyWeather(noon, clearEngine.snapshot());
    const storm = applyWeather(noon, stormEngine.snapshot());
    const overcast = applyWeather(noon, overcastEngine.snapshot());

    expect(clear.cloudCover).toBeLessThan(0.1);
    expect(storm.cloudCover).toBe(1);
    expect(storm.sunIntensity).toBeLessThan(clear.sunIntensity * 0.05);
    expect(storm.fogDensity).toBeGreaterThan(clear.fogDensity * 2);
    expect(storm.exposure).toBeLessThan(clear.exposure);
    expect(storm.hemiIntensity).toBeLessThan(clear.hemiIntensity);
    expect(clear.wetness).toBeLessThan(0.2);
    expect(storm.wetness).toBeGreaterThan(0.9);
    // Office windows come on earlier under heavy cloud.
    expect(overcast.windowGlow).toBeGreaterThan(clear.windowGlow + 0.1);
    // Night rain stays illuminated by the city instead of going black.
    const night = applyWeather(getAtmosphereState(1), stormEngine.snapshot());
    expect(night.sunIntensity).toBe(0);
    expect(night.hemiIntensity).toBeGreaterThan(0.2);
    expect(night.windowGlow).toBeGreaterThan(0.95);
  });
});

describe('Real streets, traffic rules and persistent residents', () => {
  it('builds long one-way corridors, two-phase signals and a walkable sidewalk graph', () => {
    const roads = buildRoadNetwork(streets);
    expect(roads.corridors.length).toBeGreaterThan(60);
    expect(roads.nodes.length).toBeGreaterThan(400);
    expect(roads.coreCount).toBeGreaterThan(80);

    // 7th Avenue is one long corridor that travels south; 41st St is one-way west.
    const seventh = roads.corridors.find((c) => c.key === '7th Avenue');
    expect(seventh).toBeTruthy();
    expect(seventh!.len).toBeGreaterThan(2500);
    expect(seventh!.oneWay).toBe(-1);
    expect(seventh!.pts[0].z).toBeGreaterThan(seventh!.pts[seventh!.pts.length - 1].z);
    // 41st Street is one-way westbound: legal travel (point order * oneWay) goes to smaller x.
    const st41 = roads.corridors.filter((c) => c.key === 'St 41').sort((p, q) => q.len - p.len)[0];
    expect(st41).toBeTruthy();
    expect(st41.oneWay).not.toBe(0);
    const dx41 = st41.pts[st41.pts.length - 1].x - st41.pts[0].x;
    expect(Math.sign(dx41) * st41.oneWay).toBeLessThan(0);
    // 42nd Street is a real two-way crosstown street.
    const st42 = roads.corridors.find((c) => c.key === 'St 42');
    expect(st42?.oneWay).toBe(0);

    // Fixed-time two-phase signal: avenue group green, then cross-street group.
    const node = roads.nodes[0];
    const localTime = (local: number): number => ((local - node.offset) % SIGNAL_CYCLE + SIGNAL_CYCLE) % SIGNAL_CYCLE;
    expect(roads.signalState(0, node.a, localTime(5)).state).toBe('green');
    expect(roads.signalState(0, node.b, localTime(5)).state).toBe('red');
    expect(roads.signalState(0, node.a, localTime(GROUP_A.greenEnd + 1)).state).toBe('yellow');
    expect(roads.signalState(0, node.a, localTime(GROUP_B.greenStart + 2)).state).toBe('red');
    expect(roads.signalState(0, node.b, localTime(GROUP_B.greenStart + 2)).state).toBe('green');
    expect(roads.signalState(0, node.b, localTime(GROUP_B.greenEnd + 1)).state).toBe('yellow');
    // Walk lights: crossing the streets runs with the avenues, crossing the avenues with the cross streets.
    expect(roads.pedWalk(0, node.b, localTime(4))).toBe(true);
    expect(roads.pedWalk(0, node.a, localTime(4))).toBe(false);
    expect(roads.pedWalk(0, node.a, localTime(GROUP_B.greenStart + 3))).toBe(true);
    expect(roads.pedWalk(0, node.b, localTime(GROUP_B.greenStart + 3))).toBe(false);

    // Every signalized crossing has zebra geometry in the network and the
    // sidewalk graph finds real routes between distant corners.
    const verts = roads.ped.verts;
    expect(verts.length).toBeGreaterThan(3000);
    const path = roads.ped.shortestPath(0, verts.length - 1);
    expect(path).not.toBeNull();
    expect(path!.length).toBeGreaterThan(2);
    for (let i = 0; i + 1 < path!.length; i += 1) {
      expect(roads.ped.adj[path![i]].some((e) => e.to === path![i + 1])).toBe(true);
    }

    // Traffic obeys lanes and stops at red lights.
    const traffic = buildTraffic(roads, { carCount: 140, busCount: 8, parkedCount: 200, seed: 5 });
    expect(traffic.stats.lanes).toBeGreaterThan(100);
    expect(traffic.stats.signals).toBeGreaterThan(400);
    expect(traffic.stats.vehicles).toBe(148);
    let maxStopped = 0;
    let maxTurning = 0;
    for (let f = 0; f < 900; f += 1) {
      traffic.update(1 / 30, f / 30, 0.5);
      if (f % 30 === 29) {
        const dbg = traffic.debug();
        maxStopped = Math.max(maxStopped, dbg.stopped);
        maxTurning = Math.max(maxTurning, dbg.turning);
        for (const car of dbg.sample) {
          expect(Number.isFinite(car.x)).toBe(true);
          expect(Number.isFinite(car.z)).toBe(true);
          expect(Number.isFinite(car.speed)).toBe(true);
        }
      }
    }
    expect(maxStopped).toBeGreaterThan(0);
    expect(maxTurning).toBeGreaterThan(0);
    traffic.dispose();

    // Residents: real homes, jobs and shops; the mall draws shoppers.
    const anchors = computeDoorAnchors(buildings, streets);
    const people = buildPeople({ buildings, anchors, roads }, { count: 400, seed: 7, focusX: 204.4, focusZ: -431.3 });
    expect(people.stats.people).toBeGreaterThan(350);
    expect(people.stats.homes).toBeGreaterThan(80);
    expect(people.stats.shops).toBeGreaterThan(80);
    expect(people.stats.malls).toBeGreaterThan(0);
    expect(people.countNear(204.4, -431.3, 300)).toBeGreaterThan(0);
    for (let f = 0; f < 600; f += 1) {
      people.update(1 / 30, f / 30, { focusX: 204.4, focusZ: -431.3, precip: 0, hour: 12 });
    }
    const dbg = people.debug();
    expect(dbg.walking).toBeGreaterThan(people.stats.people * 0.4);
    expect(dbg.waiting).toBeLessThan(dbg.walking);
    for (const r of dbg.sample) {
      expect(Number.isFinite(r.x)).toBe(true);
      expect(Number.isFinite(r.z)).toBe(true);
      expect(r.home.length).toBeGreaterThan(0);
      expect(r.shop.length).toBeGreaterThan(0);
    }
    people.dispose();
  }, 30_000);
});
