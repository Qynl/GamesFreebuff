import { describe, expect, it } from 'vitest';
import {
  GRID,
  Tile,
  archiveCodeNote,
  bfsGrid,
  findRoomOfNote,
} from './helpers';
import {
  doorClearanceCells,
  featureClaimCount,
  featureFeasible,
  generateLayout,
  hasLineOfSight,
  idx,
  isOpenWithDoors,
  isWalkableTile,
  planRoomProps,
  propPlanKey,
  ROOM_FEATURES,
  ROOM_SHAPES,
  tileAt,
  type Layout,
} from '../src/game/generator';
import { THEMES } from '../src/game/lore';

const INF = 65535;

/** Door clearances that props.ts keeps free, mirrored for the feasibility checks. */
function blockedFor(layout: Layout): Set<string> {
  return doorClearanceCells(layout.rooms);
}

/** Room cells left for props after anchors, door clearance and the centre cell are removed. */
function freeCellsFor(layout: Layout, room: Layout['rooms'][number]): number {
  const occupied = new Set(layout.reserved);
  const blocked = blockedFor(layout);
  let n = 0;
  for (let z = room.z; z < room.z + room.h; z++) {
    for (let x = room.x; x < room.x + room.w; x++) {
      if (tileAt(layout.grid, x, z) !== Tile.Room) continue;
      if (x === room.cx && z === room.cz) continue;
      const key = `${x},${z}`;
      if (occupied.has(key) || blocked.has(key)) continue;
      n++;
    }
  }
  return n;
}

/** Geometry signature of a room shell without its feature: footprint, shape, ceiling, carve. */
function baseShell(r: { w: number; h: number; shape: string; ceiling: number; carved: string[] }): string {
  return `${r.w}x${r.h}:${r.shape}:${r.ceiling.toFixed(2)}:${r.carved.slice().sort().join(';')}`;
}

function assertSpotInRoom(layout: Layout, spot: { x: number; z: number; roomId: number; cellX: number; cellZ: number }, label: string) {
  const r = layout.rooms[spot.roomId];
  expect(r, `${label} room`).toBeTruthy();
  expect(Number.isFinite(spot.x) && Number.isFinite(spot.z), `${label} finite`).toBe(true);
  expect(spot.cellX).toBeGreaterThanOrEqual(r.x);
  expect(spot.cellX).toBeLessThan(r.x + r.w);
  expect(spot.cellZ).toBeGreaterThanOrEqual(r.z);
  expect(spot.cellZ).toBeLessThan(r.z + r.h);
  expect(spot.x).toBeGreaterThanOrEqual(r.minX);
  expect(spot.x).toBeLessThanOrEqual(r.maxX);
  expect(spot.z).toBeGreaterThanOrEqual(r.minZ);
  expect(spot.z).toBeLessThanOrEqual(r.maxZ);
  const tile = tileAt(layout.grid, spot.cellX, spot.cellZ);
  expect(tile, `${label} on room floor`).toBe(Tile.Room);
}

function validate(layout: Layout) {
  const rooms = layout.rooms;
  expect(rooms.length).toBeGreaterThanOrEqual(9);
  expect(rooms.length).toBeLessThanOrEqual(9);

  // Distinct required rooms.
  const required = [layout.startRoomId, layout.breakerRoomId, ...layout.beaconRoomIds, layout.archiveRoomId];
  expect(new Set(required).size).toBe(6);
  expect(layout.beaconRoomIds.length).toBe(3);

  // Themes.
  const themes = new Set(rooms.map((r) => r.theme));
  expect(themes.size).toBeGreaterThanOrEqual(5);
  expect(themes.has('intake')).toBe(true);
  expect(themes.has('utility')).toBe(true);

  // Connectivity without archive and with archive unlocked.
  const start = rooms[layout.startRoomId];
  const sealedDist = bfsGrid(layout.grid, start.cx, start.cz, false);
  for (const r of rooms) {
    if (r.id === layout.archiveRoomId) {
      expect(sealedDist[idx(r.cx, r.cz)]).toBe(INF);
    } else {
      expect(sealedDist[idx(r.cx, r.cz)], `room ${r.name} reachable`).not.toBe(INF);
    }
  }
  const openDist = bfsGrid(layout.grid, start.cx, start.cz, true);
  for (const r of rooms) {
    expect(openDist[idx(r.cx, r.cz)], `room ${r.name} reachable when unlocked`).not.toBe(INF);
  }
  expect(layout.archive.doors.length).toBeGreaterThanOrEqual(1);
  for (const door of layout.archive.doors) {
    expect(tileAt(layout.grid, door.cx, door.cz)).toBe(Tile.ArchiveDoor);
    expect(sealedDist[idx(door.nx, door.nz)], 'corridor in front of archive door reachable').not.toBe(INF);
  }

  // Every room has a door and is connected via a door tile.
  for (const r of rooms) {
    expect(r.doors.length, `room ${r.name} doors`).toBeGreaterThanOrEqual(1);
    for (const d of r.doors) {
      expect(tileAt(layout.grid, d.x, d.z)).not.toBe(Tile.Void);
      expect(tileAt(layout.grid, d.nx, d.nz)).toBe(Tile.Corridor);
    }
  }

  // Beacons.
  expect(layout.beacons.length).toBe(3);
  layout.beacons.forEach((b, i) => {
    expect(b.roomId).toBe(layout.beaconRoomIds[i]);
    assertSpotInRoom(layout, b, `beacon ${i}`);
  });

  // Wall spots and floor interactables inside rooms and on room floor.
  assertSpotInRoom(layout, layout.lift, 'lift');
  assertSpotInRoom(layout, layout.breaker, 'breaker');
  assertSpotInRoom(layout, layout.archive.core, 'archive core');
  for (const e of layout.echoes) assertSpotInRoom(layout, e, `echo ${e.id}`);
  for (const n of layout.notes) assertSpotInRoom(layout, n, `note ${n.id}`);
  for (const c of layout.caches) assertSpotInRoom(layout, c, `cache ${c.id}`);
  for (const l of layout.lockers) assertSpotInRoom(layout, l, `locker ${l.id}`);

  // No two interactables occupy the same cell.
  const cellList: Array<[string, { cellX: number; cellZ: number }]> = [
    ['lift', layout.lift],
    ['breaker', layout.breaker],
    ['spawn', { cellX: Math.floor(layout.spawn.x / 3.2), cellZ: Math.floor(layout.spawn.z / 3.2) }],
    ['core', layout.archive.core],
    ...layout.beacons.map((b, i): [string, { cellX: number; cellZ: number }] => [`beacon-${i}`, b]),
    ...layout.echoes.map((e): [string, { cellX: number; cellZ: number }] => [`echo-${e.id}`, e]),
    ...layout.notes.map((n): [string, { cellX: number; cellZ: number }] => [`note-${n.id}`, n]),
    ...layout.caches.map((c): [string, { cellX: number; cellZ: number }] => [`cache-${c.id}`, c]),
    ...layout.lockers.map((l): [string, { cellX: number; cellZ: number }] => [`locker-${l.id}`, l]),
  ];
  const seen = new Set<string>();
  for (const [label, s] of cellList) {
    const key = `${s.cellX},${s.cellZ}`;
    expect(seen.has(key), `duplicate cell for ${label} at ${key}`).toBe(false);
    seen.add(key);
  }

  // Counts.
  expect(layout.echoes.length).toBeGreaterThanOrEqual(5);
  expect(layout.echoes.length).toBeLessThanOrEqual(6);
  expect(new Set(layout.echoes.map((e) => e.theme)).size).toBe(layout.echoes.length);
  expect(layout.notes.length).toBeGreaterThanOrEqual(7);
  expect(layout.notes.length).toBeLessThanOrEqual(8);
  expect(layout.caches.length).toBeGreaterThanOrEqual(3);
  expect(layout.caches.length).toBeLessThanOrEqual(4);
  expect(layout.lockers.length).toBeGreaterThanOrEqual(5);
  expect(layout.lockers.length).toBeLessThanOrEqual(8);

  // Archive code and notes.
  expect(layout.archive.code).toMatch(/^\d{4}$/);
  const codeNote = archiveCodeNote(layout);
  expect(codeNote).toBeTruthy();
  expect(codeNote!.body).toContain(layout.archive.code);
  expect(codeNote!.roomId).not.toBe(layout.archiveRoomId);
  const coreNote = findRoomOfNote(layout, 'archive_core');
  expect(coreNote).toBeTruthy();
  expect(coreNote!.roomId).toBe(layout.archiveRoomId);
  for (const n of layout.notes) {
    expect(n.title.length).toBeGreaterThan(2);
    expect(n.body.length).toBeGreaterThan(40);
    expect(n.kicker.length).toBeGreaterThan(3);
  }

  // Spawn is clear and faces the room interior.
  const spawnTile = tileAt(layout.grid, Math.floor(layout.spawn.x / 3.2), Math.floor(layout.spawn.z / 3.2));
  expect(isWalkableTile(spawnTile)).toBe(true);
  expect(Number.isFinite(layout.spawn.yaw)).toBe(true);

  // Door line of sight sanity.
  expect(hasLineOfSight(layout.grid, start.cx, start.cz, start.cx, start.cz)).toBe(true);
}

describe('procedural facility generator', () => {
  it('builds valid sites for 600 seeds, including daily and custom codes', () => {
    const layouts: Layout[] = [];
    for (let i = 0; i < 600; i++) {
      const seed = i === 0 ? 'DAILY-2026-12-15' : i === 1 ? 'hello world' : `SURVEY-${String(i).padStart(4, '0')}`;
      let layout: Layout;
      try {
        layout = generateLayout(seed);
      } catch (err) {
        throw new Error(`seed ${seed} failed: ${String(err)}`);
      }
      validate(layout);
      if (i < 30) layouts.push(layout);
    }
    expect(layouts.length).toBe(30);
  });

  it('is deterministic and seed-sensitive', () => {
    const a = generateLayout('BLACKWATER-01');
    const b = generateLayout('BLACKWATER-01');
    const c = generateLayout('BLACKWATER-02');
    expect(a.hash).toBe(b.hash);
    expect(a.archive.code).toBe(b.archive.code);
    expect(JSON.stringify(a.notes.map((n) => [n.id, n.roomId, n.cellX, n.cellZ]))).toBe(
      JSON.stringify(b.notes.map((n) => [n.id, n.roomId, n.cellX, n.cellZ])),
    );
    expect(a.hash).not.toBe(c.hash);
  });

  it('reports generator statistics over 200 seeds', () => {
    const counts = { rooms: [] as number[], themes: [] as number[], echoes: [] as number[], notes: [] as number[] };
    for (let i = 0; i < 200; i++) {
      const l = generateLayout(`STAT-${i}`);
      counts.rooms.push(l.rooms.length);
      counts.themes.push(new Set(l.rooms.map((r) => r.theme)).size);
      counts.echoes.push(l.echoes.length);
      counts.notes.push(l.notes.length);
    }
    const avg = (a: number[]) => a.reduce((x, y) => x + y, 0) / a.length;
    // Keep visible in test output as a lightweight analysis.
    console.info(
      `[generator stats] rooms avg ${avg(counts.rooms).toFixed(2)} (${Math.min(...counts.rooms)}-${Math.max(...counts.rooms)}), themes avg ${avg(counts.themes).toFixed(2)}, echoes avg ${avg(counts.echoes).toFixed(2)}, notes avg ${avg(counts.notes).toFixed(2)}`,
    );
    expect(avg(counts.rooms)).toBeGreaterThanOrEqual(9);
    expect(avg(counts.echoes)).toBeGreaterThanOrEqual(5.5);
  });

  it('gives every room a unique seed, signature, prop plan and event line, with varied shapes, features, heights and atmospheres', () => {
    const agg = { shapes: [] as number[], features: [] as number[], ceilings: [] as number[], fogColors: [] as number[], carvedRooms: 0, rooms: 0 };
    for (let i = 0; i < 150; i++) {
      const l = generateLayout(`IDENTITY-${i}`);
      const rooms = l.rooms;
      expect(new Set(rooms.map((r) => r.layoutSeed)).size, `layout seeds unique in ${l.seed}`).toBe(rooms.length);
      expect(new Set(rooms.map((r) => r.signature)).size, `geometry signatures unique in ${l.seed}`).toBe(rooms.length);
      expect(new Set(rooms.map(baseShell)).size, `base shells unique in ${l.seed}`).toBe(rooms.length);
      expect(new Set(rooms.map((r) => propPlanKey(r.theme, planRoomProps(r)))).size, `prop plans unique in ${l.seed}`).toBe(rooms.length);
      expect(new Set(rooms.map((r) => r.eventLine)).size, `event lines unique in ${l.seed}`).toBe(rooms.length);
      expect(new Set(rooms.map((r) => r.eventCaption)).size, `event captions unique in ${l.seed}`).toBeGreaterThanOrEqual(5);
      expect(new Set(rooms.map((r) => `${r.fogColor}:${r.fogDensity}`)).size).toBeGreaterThanOrEqual(6);
      const shapes = new Set(rooms.map((r) => r.shape));
      const features = new Set(rooms.map((r) => r.feature));
      expect(shapes.size, `distinct shapes in ${l.seed}`).toBeGreaterThanOrEqual(4);
      expect(features.size, `distinct features in ${l.seed}`).toBeGreaterThanOrEqual(6);
      expect(new Set(rooms.map((r) => `${r.w}x${r.h}`)).size, `footprints in ${l.seed}`).toBeGreaterThanOrEqual(3);
      for (const r of rooms) {
        expect(ROOM_SHAPES).toContain(r.shape);
        expect(ROOM_FEATURES).toContain(r.feature);
        expect(r.layoutSeed).toBeGreaterThan(0);
        expect(r.ceiling).toBeGreaterThanOrEqual(3.0);
        expect(r.ceiling).toBeLessThanOrEqual(4.95);
        expect(r.fogDensity).toBeGreaterThanOrEqual(0.022);
        expect(r.fogDensity).toBeLessThanOrEqual(0.066);
        expect(r.eventLine.length).toBeGreaterThan(12);
        expect(r.eventCaption.length).toBeGreaterThan(8);
        if (r.shape === 'hall') expect(r.carved.length, `hall room ${r.id} has no carve`).toBe(0);
        else {
          expect(r.carved.length, `${r.shape} room ${r.id} carved cells`).toBeGreaterThan(0);
          for (const key of r.carved) {
            const [dx, dz] = key.split(',').map(Number);
            expect(dx).toBeGreaterThanOrEqual(0);
            expect(dx).toBeLessThan(r.w);
            expect(dz).toBeGreaterThanOrEqual(0);
            expect(dz).toBeLessThan(r.h);
            expect(tileAt(l.grid, r.x + dx, r.z + dz), 'carved cell is void').toBe(Tile.Void);
            expect(r.x + dx === r.cx && r.z + dz === r.cz, 'center never carved').toBe(false);
          }
        }
        // Remaining floor cells stay connected to the center (archive door tiles count as floor).
        const dist = bfsGrid(l.grid, r.cx, r.cz, true);
        for (let z = r.z; z < r.z + r.h; z++) {
          for (let x = r.x; x < r.x + r.w; x++) {
            const t = tileAt(l.grid, x, z);
            if (t === Tile.Room || t === Tile.ArchiveDoor) expect(dist[idx(x, z)], `room ${r.id} cell ${x},${z} connected`).not.toBe(INF);
          }
        }
        agg.rooms++;
        if (r.carved.length > 0) agg.carvedRooms++;
      }
      agg.shapes.push(shapes.size);
      agg.features.push(features.size);
      agg.ceilings.push(new Set(rooms.map((r) => r.ceiling.toFixed(2))).size);
      agg.fogColors.push(new Set(rooms.map((r) => r.fogColor)).size);
    }
    const avg = (a: number[]) => a.reduce((x, y) => x + y, 0) / a.length;
    console.info(
      `[room identity] avg shapes ${avg(agg.shapes).toFixed(2)}, avg features ${avg(agg.features).toFixed(2)}, avg distinct ceilings ${avg(agg.ceilings).toFixed(2)}, avg distinct fog colours ${avg(agg.fogColors).toFixed(2)}, carved rooms ${agg.carvedRooms}/${agg.rooms}`,
    );
    expect(avg(agg.shapes)).toBeGreaterThanOrEqual(4.5);
    expect(avg(agg.features)).toBeGreaterThanOrEqual(6.5);
    expect(avg(agg.ceilings)).toBeGreaterThanOrEqual(5.5);
    expect(avg(agg.fogColors)).toBeGreaterThanOrEqual(5.5);
  });

  it('maps the BLACKWATER-01 site to nine visibly different rooms', () => {
    const l = generateLayout('BLACKWATER-01');
    const rows = l.rooms.map((r) => {
      const plan = planRoomProps(r);
      return `${r.id} ${r.name.padEnd(18)} ${r.theme.padEnd(8)} ${r.w}x${r.h} ${r.shape.padEnd(8)} ${r.feature.padEnd(10)} h=${r.ceiling.toFixed(2)} fog=${r.fogDensity.toFixed(3)} #${r.fogColor.toString(16).padStart(6, '0')} kits=${plan.kitIndices.slice(0, plan.count).join('')}`;
    });
    console.info(`[BLACKWATER-01 rooms]\n${rows.join('\n')}`);
    expect(new Set(l.rooms.map((r) => r.signature)).size).toBe(9);
    expect(new Set(l.rooms.map(baseShell)).size).toBe(9);
    const occupied = new Set(l.reserved);
    const blocked = blockedFor(l);
    for (const r of l.rooms) expect(featureFeasible(l.grid, r, r.feature, occupied, blocked), `room ${r.id} feature ${r.feature}`).toBe(true);
  });

  it('keeps every planned feature buildable and keeps floor space free for props over 150 seeds', () => {
    let rooms = 0;
    let minOpen = Infinity;
    for (let i = 0; i < 150; i++) {
      const l = generateLayout(`FEASIBLE-${i}`);
      const occupied = new Set(l.reserved);
      const blocked = blockedFor(l);
      expect(new Set(l.rooms.map(baseShell)).size, `base shells unique in ${l.seed}`).toBe(l.rooms.length);
      for (const r of l.rooms) {
        rooms++;
        expect(featureFeasible(l.grid, r, r.feature, occupied, blocked), `${l.seed} room ${r.id} feature ${r.feature}`).toBe(true);
        // Every room's chosen feature must leave at least one free floor cell for a prop kit,
        // even in small carved rooms with several doors and fixed anchors.
        const claims = featureClaimCount(l.grid, r, r.feature, occupied, blocked);
        expect(claims, `${l.seed} room ${r.id} feature claims`).not.toBeNull();
        const open = freeCellsFor(l, r);
        minOpen = Math.min(minOpen, open - (claims ?? 0));
        expect(open - (claims ?? 0), `${l.seed} room ${r.id} free cells after feature claims (${claims})`).toBeGreaterThanOrEqual(1);
        // Built records stay unset until props.ts actually builds the room.
        expect(r.builtFeature).toBeNull();
        expect(r.featureFallbackFrom).toBeNull();
        expect(r.placedKits).toBeNull();
        expect(r.builtSignature).toBeNull();
      }
    }
    expect(rooms).toBe(150 * 9);
    console.info(`[feasibility] min free cells left for kits after feature claims over 150 seeds: ${minOpen}`);
  });

  it('keeps grid-sized invariants intact', () => {
    const l = generateLayout('GRID-TEST');
    expect(l.grid.length).toBe(GRID * GRID);
    for (let i = 0; i < l.grid.length; i++) {
      expect(l.grid[i]).toBeLessThanOrEqual(Tile.ArchiveDoor);
    }
    for (const r of l.rooms) {
      expect(r.x).toBeGreaterThanOrEqual(1);
      expect(r.z).toBeGreaterThanOrEqual(1);
      expect(r.x + r.w).toBeLessThanOrEqual(GRID - 1);
      expect(r.z + r.h).toBeLessThanOrEqual(GRID - 1);
      expect(r.w).toBeGreaterThanOrEqual(4);
      expect(r.h).toBeGreaterThanOrEqual(4);
    }
    // All themes list is represented either in rooms or known.
    expect(THEMES.length).toBe(6);
  });
});
