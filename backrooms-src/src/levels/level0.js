import { hash2, mulberry32, clamp, TAU } from '../core/utils.js';

// Shared grid constants. Every level module exports the same surface so the
// engine and chunk streamer stay level-agnostic.
export const CELL = 4;
export const CHUNK_CELLS = 4;
export const CHUNK = CELL * CHUNK_CELLS;
export const WALL_H = 2.9;
export const WALL_T = 0.16;
export const TILE = 0.5;

// Sides: 0 = north (-Z), 1 = east (+X), 2 = south (+Z), 3 = west (-X).
export const DIR_VEC = [
  [0, -1],
  [1, 0],
  [0, 1],
  [-1, 0],
];

export const cellKey = (x, z) => `${x},${z}`;

export function edgeFor(cx, cz, side) {
  if (side === 1) return { kind: 'v', k: cx + 1, i: cz, key: `v:${cx + 1}:${cz}` };
  if (side === 3) return { kind: 'v', k: cx, i: cz, key: `v:${cx}:${cz}` };
  if (side === 2) return { kind: 'h', k: cz + 1, i: cx, key: `h:${cz + 1}:${cx}` };
  return { kind: 'h', k: cz, i: cx, key: `h:${cz}:${cx}` };
}

export function adjacentCells(kind, k, i) {
  if (kind === 'v') {
    return [
      { x: k - 1, z: i },
      { x: k, z: i },
    ];
  }
  return [
    { x: i, z: k - 1 },
    { x: i, z: k },
  ];
}

export function sideOfDelta(dx, dz) {
  if (dx === 0 && dz === -1) return 0;
  if (dx === 1 && dz === 0) return 1;
  if (dx === 0 && dz === 1) return 2;
  return 3;
}

export function edgeChunk(kind, k, i) {
  if (kind === 'v') return { cx: Math.floor(k / CHUNK_CELLS), cz: Math.floor(i / CHUNK_CELLS) };
  return { cx: Math.floor(i / CHUNK_CELLS), cz: Math.floor(k / CHUNK_CELLS) };
}

// Canonical geometry of an edge in world space.
export function edgeGeometry(kind, k, i) {
  if (kind === 'v') {
    return {
      kind, k, i,
      midX: k * CELL,
      midZ: (i + 0.5) * CELL,
      alongX: 0,
      alongZ: 1,
      // Face A looks toward -X (cell k-1); face B looks toward +X (cell k).
      cells: adjacentCells(kind, k, i),
    };
  }
  return {
    kind, k, i,
    midX: (i + 0.5) * CELL,
    midZ: k * CELL,
    alongX: 1,
    alongZ: 0,
    cells: adjacentCells(kind, k, i),
  };
}

function buildSegments(rng) {
  const off = (n) => Math.floor(rng() * n);
  return [
    { dir: 0, count: 3 },
    { dir: 1, count: 4 + off(3) },
    { dir: 0, count: 3 + off(3) },
    { dir: 3, count: 3 + off(3) },
    { dir: 0, count: 2 + off(2) },
    { dir: rng() < 0.5 ? 1 : 3, count: 4 + off(3) },
  ];
}

const NOTE_TEXT = {
  first: {
    title: 'TORN PAGE — FIRST NIGHT',
    tag: 'Recovered from the carpet',
    body: `I woke on the carpet. The lights never stop humming. No doors. No windows. No clocks.\n\nIf you are reading this, you are in Level 0, "The Lobby". It is not empty, whatever the reports say.\n\nKeep moving. Do not drink from the floor. And when you find the wall that flickers — go through it.`,
    sign: '— wanderer, 03:12',
  },
  buzz: {
    title: 'M.E.G. FIELD NOTE — LIGHT SPIKE',
    tag: 'M.E.G. field copy',
    body: `The buzz does not stay level. When it climbs, cover your ears and keep walking. It will pass.\n\nThe walls will scratch. Ignore that. The scratching is rarely what gets you.\n\nPress R to cover your ears. Hold it until the lights settle.`,
    sign: '— M.E.G. field log, L0',
  },
  hound: {
    title: "WANDERER'S WARNING — ENTITY 8",
    tag: 'Scratched into the back of a form',
    body: `It came from an area like this one. A Hound. Four legs, black hair, far too many teeth.\n\nIt hears running. It hears everything. If it sees you, do not turn your back. Keep your eyes on it. Direct eye contact holds it. It slows. It stops. It backs off.\n\nThen go quiet, and do not let it see you again.`,
    sign: '— Entity 8, "Hound"',
  },
  sanctuary: {
    title: 'THE MANILA ROOM',
    tag: 'Taped above a small table',
    body: `Manila walls. One orange lamp. The last quiet place in the Yellow Hell.\n\nThe Hound will not enter here. Rest. Take the water.\n\nWhen the lamps stutter, do not stay. The flickering wall is close. Look for the place where the yellow peels into black.`,
    sign: '— M.E.G. intake form 0-L',
  },
  red: {
    title: 'RED ROOM — DO NOT STAY',
    tag: 'Written in a shaking hand',
    body: `Some rooms came through wrong. The red ones are still Level 0, only angrier. The carpet is wetter here. The lights hurt.\n\nI took one bottle and left. I am writing this so I remember which way the door was.`,
    sign: '— no name',
  },
  threshold: {
    title: 'LAST ENTRY — RECOVERY LOG',
    tag: 'M.E.G. recovery note',
    body: `We found the breach by its hum: a wall of yellow that stutters into black. Throw yourself through. Level 1 is on the other side.\n\nIf you hear claws behind you, do not stop. Hold E at the wall. You are already close enough.`,
    sign: '— M.E.G. recovery team',
  },
  wet: {
    title: 'MAINTENANCE SLIP — CEILING LEAK',
    tag: 'Soggy work order, room 0-W',
    body: `The tiles come down in sheets. The carpet drinks it and never dries.\n\nUnder the water it is colder than it should be, and the room smells like a swimming pool that nobody has cleaned since the seventies.\n\nI keep hearing the drip behind me. When I turn, the puddle has moved.`,
    sign: '— building services, no date',
  },
  storage: {
    title: 'STOCK COUNT — SUB-BASEMENT',
    tag: 'Clipboard left on a crate',
    body: `Boxes with no labels. Boxes with labels for shops that never existed. Every stack is heavier than it looks.\n\nThis room is a good place to lose something. It is an even better place to be found. Listen before you switch on a light.`,
    sign: '— night porter, shift 9',
  },
};

export class Level0Layout {
  constructor(seed = 0x1a2b3c4d) {
    this.id = 'level0';
    this.number = 0;
    this.seed = seed >>> 0;
    this.name = 'The Lobby';
    this.alias = 'Threshold';
    this.cellSize = CELL;
    this.chunkSize = CHUNK;
    this.chunkCells = CHUNK_CELLS;
    this.wallHeight = WALL_H;
    this.wallThickness = WALL_T;
    this.tile = TILE;
    this.openProbability = 0.35;
    this.description = 'Class 1 · Safe · Unstable · Unconfirmed Entities';

    this.forcedOpen = new Set();
    this.forcedClosed = new Set();
    this.sites = new Map();
    this.portals = new Map();
    this.solidProps = [];
    this.pillars = [];
    this.holes = new Map();

    this._rng = mulberry32((this.seed ^ 0x51ed270b) >>> 0);
    this._buildRoute();
    this._buildLobby();
    this._buildSites();
    this._buildExtraRooms();
    this._buildHoles();
    this._buildPillars();
    this._buildItems();
    this._buildSignalMap();
  }

  // ---- layout planning ------------------------------------------------------

  _buildRoute() {
    const rng = mulberry32((this.seed ^ 0x9e3779b9) >>> 0);
    const segments = buildSegments(rng);
    this.route = [{ x: 0, z: 0 }];
    const seen = new Set(['0,0']);
    let cx = 0;
    let cz = 0;
    for (const seg of segments) {
      const [dx, dz] = DIR_VEC[seg.dir];
      for (let n = 0; n < seg.count; n++) {
        cx += dx;
        cz += dz;
        if (!seen.has(`${cx},${cz}`)) {
          this.route.push({ x: cx, z: cz });
          seen.add(`${cx},${cz}`);
        }
      }
    }
    // Guarantee the spawn corridor begins with a real turn.
    if (this.route.length < 16) {
      // Extremely unlikely, but keep the level structure valid.
      while (this.route.length < 20) {
        cx += 1;
        cz -= 1;
        if (!seen.has(`${cx},${cz}`)) {
          this.route.push({ x: cx, z: cz });
          seen.add(`${cx},${cz}`);
        }
      }
    }
    this.routeIndex = new Map();
    this.dirsAlong = [];
    this.routeEdges = new Set();
    for (let i = 0; i < this.route.length; i++) {
      this.routeIndex.set(cellKey(this.route[i].x, this.route[i].z), i);
      if (i < this.route.length - 1) {
        const nx = this.route[i + 1];
        const dir = sideOfDelta(nx.x - this.route[i].x, nx.z - this.route[i].z);
        this.dirsAlong.push(dir);
        const e = edgeFor(this.route[i].x, this.route[i].z, dir);
        this.routeEdges.add(e.key);
        this.forcedOpen.add(e.key);
      }
    }
    this.dirsAlong.push(this.dirsAlong[this.dirsAlong.length - 1] ?? 0);
    this.exitIndex = this.route.length - 1;
    this.spawn = {
      cell: this.route[0],
      x: (this.route[0].x + 0.5) * CELL + 0.55,
      z: (this.route[0].z + 0.5) * CELL + 0.15,
      yaw: 0.11, // facing north, a little toward the open lobby on the left
    };

    // Opening corridor: the right wall stays closed like the classic photo; the
    // left side opens into the wide lobby hall built in _buildLobby().
    const lockSide = (idx, side) => {
      const c = this.route[idx];
      const e = edgeFor(c.x, c.z, side);
      if (!this.routeEdges.has(e.key)) this.forcedClosed.add(e.key);
    };
    for (let i = 0; i < 3; i++) {
      const dir = this.dirsAlong[i];
      lockSide(i, (dir + 1) % 4);
    }
    lockSide(0, (this.dirsAlong[0] + 2) % 4);
  }

  // A wide 3x3 columned hall to the west of the first three route cells. The whole
  // west side of the opening corridor is open, so the first view reads like the
  // classic Lobby photo: one close wall on the right, a bright open room on the left.
  _buildLobby() {
    const cells = [];
    const lobbySet = new Set();
    for (let cz = -2; cz <= 0; cz++) {
      for (let cx = -3; cx <= -1; cx++) {
        cells.push({ x: cx, z: cz });
        lobbySet.add(cellKey(cx, cz));
        this._site(cx, cz, 'lobby');
      }
    }
    for (const c of cells) {
      for (let s = 0; s < 4; s++) {
        const e = edgeFor(c.x, c.z, s);
        const [a, b] = adjacentCells(e.kind, e.k, e.i);
        const aIn = lobbySet.has(cellKey(a.x, a.z));
        const bIn = lobbySet.has(cellKey(b.x, b.z));
        if (aIn && bIn) {
          this.forcedOpen.add(e.key);
          this.forcedClosed.delete(e.key);
        } else if (aIn !== bIn) {
          this.forcedClosed.add(e.key);
        }
      }
    }
    // Open all three west-facing edges of route cells 0..2 (spawn corridor -> lobby).
    for (let cz = -2; cz <= 0; cz++) {
      const e = edgeFor(0, cz, 3); // west edge of route cell (0, cz) -> v:0:cz
      this.forcedOpen.add(e.key);
      this.forcedClosed.delete(e.key);
    }
    this.lobby = {
      cells,
      minX: -3 * CELL,
      maxX: 0,
      minZ: -2 * CELL,
      maxZ: CELL,
      center: { x: -1.5 * CELL, z: -0.5 * CELL },
      // Interior column positions as cell-boundary indices (world = index * CELL).
      cornerPillars: [[-2, -1], [-1, -1], [-2, 0], [-1, 0]],
    };
  }

  _site(cx, cz, type, extra = {}) {
    this.sites.set(cellKey(cx, cz), { type, cx, cz, ...extra });
  }

  _pickSideRoom(pathIdx, skipCells) {
    const c = this.route[pathIdx];
    const entrySide = pathIdx > 0 ? sideOfDelta(this.route[pathIdx - 1].x - c.x, this.route[pathIdx - 1].z - c.z) : -1;
    const exitSide = pathIdx < this.route.length - 1 ? sideOfDelta(this.route[pathIdx + 1].x - c.x, this.route[pathIdx + 1].z - c.z) : -1;
    const order = [(this.dirsAlong[pathIdx] + 1) % 4, (this.dirsAlong[pathIdx] + 3) % 4, (this.dirsAlong[pathIdx] + 2) % 4, this.dirsAlong[pathIdx]];
    for (const side of order) {
      if (side === entrySide || side === exitSide) continue;
      const [dx, dz] = DIR_VEC[side];
      const nx = c.x + dx;
      const nz = c.z + dz;
      const k = cellKey(nx, nz);
      if (this.routeIndex.has(k) || this.sites.has(k) || (skipCells && skipCells.has(k))) continue;
      return { side, x: nx, z: nz };
    }
    return null;
  }

  _sealRoom(cx, cz, portalKey) {
    for (let s = 0; s < 4; s++) {
      const e = edgeFor(cx, cz, s);
      if (e.key === portalKey) continue;
      this.forcedClosed.add(e.key);
    }
    this.forcedClosed.delete(portalKey);
    this.forcedOpen.add(portalKey);
  }

  _buildSites() {
    const n = this.route.length;
    const spawn = this.route[0];
    this._site(spawn.x, spawn.z, 'spawn');

    // --- Arch passage, pale and stable, partway along the route.
    const archIndex = clamp(Math.round(n * 0.2), 4, n - 7);
    const archCell = this.route[archIndex];
    const archDir = this.dirsAlong[archIndex];
    this._site(archCell.x, archCell.z, 'arch', { index: archIndex });
    for (const s of [(archDir + 1) % 4, (archDir + 3) % 4]) {
      const e = edgeFor(archCell.x, archCell.z, s);
      if (!this.routeEdges.has(e.key)) this.forcedClosed.add(e.key);
    }
    this.arch = { index: archIndex, cell: archCell, dir: archDir };

    // --- Manila Room, a sealed sanctuary behind a wooden door.
    const manilaIndex = clamp(Math.round(n * 0.4), archIndex + 2, n - 8);
    const manilaPick = this._pickSideRoom(manilaIndex);
    if (manilaPick) {
      // portalSide points route -> room; the shared edge is the room's side back toward the route.
      const portal = edgeFor(manilaPick.x, manilaPick.z, (manilaPick.side + 2) % 4);
      this._sealRoom(manilaPick.x, manilaPick.z, portal.key);
      this.portals.set(portal.key, { type: 'manila', width: 1.45, height: 2.3 });
      this._site(manilaPick.x, manilaPick.z, 'manila', { portalSide: manilaPick.side, portalKey: portal.key });
      const [dx, dz] = DIR_VEC[manilaPick.side];
      const center = { x: (manilaPick.x + 0.5) * CELL, z: (manilaPick.z + 0.5) * CELL };
      // Table sits against the far side, opposite the doorway.
      const table = {
        x: center.x + dx * 0.72 + (dz !== 0 ? 0.3 : 0),
        z: center.z + dz * 0.72 + (dx !== 0 ? 0.3 : 0),
        w: dx !== 0 ? 0.74 : 1.28,
        d: dx !== 0 ? 1.28 : 0.74,
        h: 0.76,
      };
      this.manila = {
        index: manilaIndex,
        cell: manilaPick,
        portalSide: manilaPick.side,
        portalKey: portal.key,
        center,
        table,
      };
      this.solidProps.push({
        type: 'table',
        minX: table.x - table.w / 2,
        maxX: table.x + table.w / 2,
        minZ: table.z - table.d / 2,
        maxZ: table.z + table.d / 2,
        height: table.h,
      });
    }

    // --- Blackout stretch on the route.
    const blackoutLen = 3;
    const blackoutStart = clamp(Math.round(n * 0.54), archIndex + 2, n - 6);
    for (let i = 0; i < blackoutLen; i++) {
      const k = blackoutStart + i;
      if (k >= n - 2) break;
      const c = this.route[k];
      this._site(c.x, c.z, 'blackout', { index: k });
    }
    this.blackout = { start: blackoutStart, end: Math.min(n - 3, blackoutStart + blackoutLen - 1) };

    // --- Red room, optional and wrong.
    const redIndex = clamp(Math.round(n * 0.66), blackoutStart + 1, n - 5);
    const redPick = this._pickSideRoom(redIndex);
    if (redPick) {
      const portal = edgeFor(redPick.x, redPick.z, (redPick.side + 2) % 4);
      this._sealRoom(redPick.x, redPick.z, portal.key);
      this.portals.set(portal.key, { type: 'red', width: 1.35, height: 2.25 });
      this._site(redPick.x, redPick.z, 'red', { portalSide: redPick.side, portalKey: portal.key });
      const [dx, dz] = DIR_VEC[redPick.side];
      this.red = {
        index: redIndex,
        cell: redPick,
        portalSide: redPick.side,
        portalKey: portal.key,
        center: { x: (redPick.x + 0.5) * CELL, z: (redPick.z + 0.5) * CELL },
        awayX: -dx,
        awayZ: -dz,
      };
    }

    // --- Exit chamber: the flickering wall.
    const exitCell = this.route[n - 1];
    const prev = this.route[n - 2];
    const entrySide = sideOfDelta(prev.x - exitCell.x, prev.z - exitCell.z);
    const breachSide = (entrySide + 2) % 4;
    const entryKey = edgeFor(exitCell.x, exitCell.z, entrySide).key;
    for (let s = 0; s < 4; s++) {
      const e = edgeFor(exitCell.x, exitCell.z, s);
      if (e.key !== entryKey) this.forcedClosed.add(e.key);
    }
    const breachEdge = edgeFor(exitCell.x, exitCell.z, breachSide);
    const [nx, nz] = DIR_VEC[breachSide];
    const breachCenter = {
      x: breachEdge.kind === 'v' ? breachEdge.k * CELL : (breachEdge.i + 0.5) * CELL,
      z: breachEdge.kind === 'h' ? breachEdge.k * CELL : (breachEdge.i + 0.5) * CELL,
    };
    this._site(exitCell.x, exitCell.z, 'exit', { index: n - 1, breachSide });
    this.exit = {
      cell: exitCell,
      center: { x: (exitCell.x + 0.5) * CELL, z: (exitCell.z + 0.5) * CELL },
      entrySide,
      breachSide,
      breachEdgeKey: breachEdge.key,
      breach: {
        // Sits on the room-side face of the wall so the player can see it.
        x: breachCenter.x - nx * (WALL_T / 2 + 0.02),
        z: breachCenter.z - nz * (WALL_T / 2 + 0.02),
        nx,
        nz,
        yaw: Math.atan2(-nx, -nz),
        kind: breachEdge.kind,
        edgeX: breachCenter.x,
        edgeZ: breachCenter.z,
      },
    };

    // Seal the last route cell before the exit so the last stretch is a corridor.
    const preExit = this.route[n - 2];
    const preDir = this.dirsAlong[n - 2];
    for (const s of [(preDir + 1) % 4, (preDir + 3) % 4]) {
      const e = edgeFor(preExit.x, preExit.z, s);
      if (!this.routeEdges.has(e.key) && !this.portals.has(e.key)) this.forcedClosed.add(e.key);
    }
  }

  // Doorless side rooms that vary the generated Lobby: a flooded room, a crate store
  // and a room with dead lights. Each opens off the route through a plain casing.
  _buildExtraRooms() {
    const n = this.route.length;
    const skip = new Set();
    const addRoom = (type, pathIdx) => {
      const pick = this._pickSideRoom(pathIdx, skip);
      if (!pick) return null;
      skip.add(cellKey(pick.x, pick.z));
      const portal = edgeFor(pick.x, pick.z, (pick.side + 2) % 4);
      this._sealRoom(pick.x, pick.z, portal.key);
      this.portals.set(portal.key, { type: 'open', width: 1.62, height: 2.42 });
      const [dx, dz] = DIR_VEC[pick.side];
      const room = {
        index: pathIdx,
        cell: pick,
        portalSide: pick.side,
        portalKey: portal.key,
        center: { x: (pick.x + 0.5) * CELL, z: (pick.z + 0.5) * CELL },
        awayX: -dx,
        awayZ: -dz,
        px: dz, // perpendicular axis inside the room
        pz: -dx,
      };
      this._site(pick.x, pick.z, type, { portalSide: pick.side, portalKey: portal.key, index: pathIdx });
      return room;
    };
    const lo = (this.arch?.index ?? 4) + 2;
    const wet = addRoom('wet', clamp(Math.round(n * 0.475), lo, n - 7));
    const storage = addRoom('storage', clamp(Math.round(n * 0.605), lo + 1, n - 6));
    const dark = addRoom('dark', clamp(Math.round(n * 0.745), lo + 2, n - 5));
    if (wet) this.wet = wet;
    if (storage) {
      this.storage = storage;
      // Crate stacks hug the far corners so the doorway stays clear.
      const rng = mulberry32((this.seed ^ 0x51a7e) >>> 0);
      const boxes = [];
      const { center, awayX, awayZ, px, pz } = storage;
      const spots = [
        [1.05, 0.95], [1.05, -0.95], [0.25, 1.2], [0.25, -1.2], [-0.45, 1.1],
      ];
      for (const [a, b] of spots) {
        const w = 0.52 + rng() * 0.3;
        const d = 0.5 + rng() * 0.28;
        const h = 0.5 + rng() * 0.55;
        const bx = center.x + awayX * a + px * b;
        const bz = center.z + awayZ * a + pz * b;
        // Keep a 0.6 m gap along the route-facing wall so the room stays enterable.
        const minX = bx - w / 2, maxX = bx + w / 2, minZ = bz - d / 2, maxZ = bz + d / 2;
        if (Math.hypot(bx - center.x, bz - center.z) < 0.3) continue;
        boxes.push({ x: bx, z: bz, w, d, h, yaw: (rng() - 0.5) * 0.5 });
        this.solidProps.push({ type: 'crate', minX, maxX, minZ, maxZ, height: h });
      }
      this.storage.boxes = boxes;
    }
    if (dark) this.dark = dark;
    // One bottle per room is added in _buildItems().
  }

  // Broken passable gaps smashed through closed walls. Visuals live in the chunk
  // builder; collision and line of sight treat each gap like a narrow portal.
  _buildHoles() {
    const rng = mulberry32((this.seed ^ 0x40e5) >>> 0);
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (const c of this.route) {
      minX = Math.min(minX, c.x); maxX = Math.max(maxX, c.x);
      minZ = Math.min(minZ, c.z); maxZ = Math.max(maxZ, c.z);
    }
    const candidates = [];
    const collect = (kind, k, i) => {
      const key = kind === 'v' ? `v:${k}:${i}` : `h:${k}:${i}`;
      if (this.holes.has(key) || this.portals.has(key)) return;
      if (this.routeEdges.has(key) || this.forcedClosed.has(key)) return;
      const [a, b] = adjacentCells(kind, k, i);
      if (this.cellType(a.x, a.z) !== 'normal' || this.cellType(b.x, b.z) !== 'normal') return;
      if (this.routeIndex.has(cellKey(a.x, a.z)) || this.routeIndex.has(cellKey(b.x, b.z))) return;
      if (!this.isOpenEdge(kind, k, i)) return;
      const h = kind === 'v'
        ? hash2(k * 3 + 11, i * 5 + 2, (this.seed ^ 0x77c0de) >>> 0)
        : hash2(k * 5 + 3, i * 3 + 7, (this.seed ^ 0x1b0b5) >>> 0);
      if (h > 0.07) return;
      candidates.push({ key, kind, k, i, a: cellKey(a.x, a.z), b: cellKey(b.x, b.z), h });
    };
    for (let gz = minZ - 8; gz <= maxZ + 8; gz++) {
      for (let gx = minX - 8; gx <= maxX + 8; gx++) {
        collect('v', gx, gz);
        collect('h', gz, gx);
      }
    }
    // Deterministic shuffle so holes are spread over the whole neighbourhood, not
    // bunched at one side of the scan, then greedily pick cell-disjoint gaps.
    for (let n = candidates.length - 1; n > 0; n--) {
      const j = Math.floor(rng() * (n + 1));
      [candidates[n], candidates[j]] = [candidates[j], candidates[n]];
    }
    const usedCells = new Set();
    const list = [];
    const MAX_HOLES = 12;
    for (const c of candidates) {
      if (list.length >= MAX_HOLES) break;
      if (usedCells.has(c.a) || usedCells.has(c.b)) continue;
      usedCells.add(c.a);
      usedCells.add(c.b);
      const hole = {
        key: c.key, kind: c.kind, k: c.k, i: c.i,
        width: 1.05 + rng() * 0.42,
        height: 1.84 + rng() * 0.22,
        r1: rng(), r2: rng(), r3: rng(), seed: c.h / 0.07,
      };
      this.holes.set(c.key, hole);
      list.push(hole);
    }
    this.holeList = list;
  }

  holeAt(kind, k, i) {
    const key = kind === 'v' ? `v:${k}:${i}` : `h:${k}:${i}`;
    return this.holes.get(key) || null;
  }

  // Square wallpapered columns at fully open four-way corners. The lobby hall uses
  // four fixed columns; open-plan junctions elsewhere get a sparse deterministic set.
  _buildPillars() {
    const half = 0.31;
    const addPillar = (gx, gz) => {
      const x = gx * CELL;
      const z = gz * CELL;
      this.pillars.push({ gx, gz, x, z, half });
      this.solidProps.push({ type: 'pillar', minX: x - half, maxX: x + half, minZ: z - half, maxZ: z + half, height: WALL_H });
    };
    const cellsAround = (gx, gz) => [
      { x: gx - 1, z: gz - 1 }, { x: gx, z: gz - 1 },
      { x: gx - 1, z: gz }, { x: gx, z: gz },
    ];
    const edgesAround = (gx, gz) => [
      { kind: 'v', k: gx, i: gz - 1 }, { kind: 'v', k: gx, i: gz },
      { kind: 'h', k: gz, i: gx - 1 }, { kind: 'h', k: gz, i: gx },
    ];
    const seen = new Set();
    const tryPillar = (gx, gz) => {
      const key = `${gx},${gz}`;
      if (seen.has(key)) return;
      seen.add(key);
      for (const c of cellsAround(gx, gz)) {
        const t = this.cellType(c.x, c.z);
        if (t !== 'normal' && t !== 'lobby') return;
        if (this.routeIndex.has(cellKey(c.x, c.z))) return;
      }
      for (const e of edgesAround(gx, gz)) {
        if (!this.isOpenEdge(e.kind, e.k, e.i)) return;
        if (this.portalAt(e.kind, e.k, e.i)) return;
      }
      addPillar(gx, gz);
    };
    if (this.lobby) {
      for (const [gx, gz] of this.lobby.cornerPillars) tryPillar(gx, gz);
    }
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (const c of this.route) {
      minX = Math.min(minX, c.x); maxX = Math.max(maxX, c.x);
      minZ = Math.min(minZ, c.z); maxZ = Math.max(maxZ, c.z);
    }
    for (let gz = minZ - 9; gz <= maxZ + 10; gz++) {
      for (let gx = minX - 9; gx <= maxX + 10; gx++) {
        if (hash2(gx, gz, (this.seed ^ 0x3d1f5a) >>> 0) > 0.2) continue;
        tryPillar(gx, gz);
      }
    }
  }

  _buildItems() {
    const n = this.route.length;
    const rng = mulberry32((this.seed ^ 0x77aa11) >>> 0);
    this.notes = [];
    this.bottles = [];

    const placeOnRoute = (idx, lateral, along) => {
      const c = this.route[idx];
      const dir = this.dirsAlong[idx];
      const [dx, dz] = DIR_VEC[dir];
      const rx = -dz;
      const rz = dx;
      return {
        x: (c.x + 0.5) * CELL + rx * lateral + dx * along,
        z: (c.z + 0.5) * CELL + rz * lateral + dz * along,
        yaw: Math.atan2(dx, dz) + (rng() - 0.5) * 1.3,
      };
    };

    const addNote = (id, pos, extra = {}) => {
      this.notes.push({
        id,
        ...NOTE_TEXT[id],
        x: pos.x,
        z: pos.z,
        y: pos.y ?? 0.015,
        yaw: pos.yaw ?? rng() * TAU,
        variant: this.notes.length % 3,
        ...extra,
      });
    };
    const addBottle = (id, pos) => {
      this.bottles.push({ id, x: pos.x, y: pos.y ?? 0.0, z: pos.z, yaw: pos.yaw ?? rng() * TAU });
    };

    // 0. A bottle tucked into the open lobby hall, west of the spawn corridor.
    addBottle('water-lobby', { x: -5.2, y: 0.0, z: -1.6 });

    // 1. First warning, third corridor cell, right side.
    addNote('first', placeOnRoute(2, 1.05, 0.15));

    // 2. Hound warning, after the arch passage.
    const houndIdx = clamp((this.arch?.index ?? 4) + 2, 3, n - 6);
    addNote('hound', placeOnRoute(houndIdx, -1.05, 0.25));

    // 3. Light spike note, before the blackout zone.
    const buzzIdx = clamp((this.blackout?.start ?? 8) - 2, 3, n - 5);
    addNote('buzz', placeOnRoute(buzzIdx, 1.0, -0.12));

    // 4. Optional almond water on the route after the arch.
    const waterIdx = clamp((this.arch?.index ?? 4) + 3, 4, n - 7);
    addBottle('water-route', placeOnRoute(waterIdx, 1.25, -0.35));

    // 5. Threshold note before the exit chamber.
    addNote('threshold', placeOnRoute(n - 3, -0.95, 0.2));

    // Manila Room items and note.
    if (this.manila) {
      const { table, center } = this.manila;
      addNote('sanctuary', { x: table.x - 0.28, y: table.h + 0.004, z: table.z + 0.04, yaw: 0.28 });
      addBottle('water-manila', { x: table.x + 0.3, y: table.h, z: table.z - 0.1, yaw: 0.6 });
    }

    // Red room items.
    if (this.red) {
      const { center, awayX, awayZ } = this.red;
      addNote('red', { x: center.x + awayX * 0.85 + awayZ * 0.5, z: center.z + awayZ * 0.85 + awayX * 0.5, y: 0.015, yaw: 1.1 });
      addBottle('water-red', { x: center.x + awayX * 0.5 - awayZ * 0.7, z: center.z + awayZ * 0.5 - awayX * 0.7 });
    }

    // Extra side rooms: flooded room, crate store and dead-light room.
    if (this.wet) {
      const { center, awayX, awayZ, px, pz } = this.wet;
      addNote('wet', { x: center.x + awayX * 0.75 + px * 0.85, z: center.z + awayZ * 0.75 + pz * 0.85, y: 0.015, yaw: 2.2 });
      addBottle('water-wet', { x: center.x + awayX * 0.55 - px * 0.6, z: center.z + awayZ * 0.55 - pz * 0.6, y: 0.0 });
    }
    if (this.storage) {
      const { center, awayX, awayZ, px, pz } = this.storage;
      // On top of the far-left crate stack when present, else on the floor.
      const boxes = this.storage.boxes || [];
      const top = boxes.find((b) => b.x - center.x < 0.1 && b.z - center.z < 0.1) || boxes[0];
      addNote('storage', {
        x: top ? top.x + 0.05 : center.x + awayX * 0.5, y: top ? top.h + 0.006 : 0.015,
        z: top ? top.z - 0.04 : center.z + awayZ * 0.5, yaw: 0.6,
      });
      addBottle('water-storage', { x: center.x - awayX * 0.55 + px * 0.2, z: center.z - awayZ * 0.55 + pz * 0.2, y: 0.0 });
    }
    if (this.dark) {
      const { center, awayX, awayZ, px, pz } = this.dark;
      addBottle('water-dark', { x: center.x + awayX * 0.9 + px * 0.8, z: center.z + awayZ * 0.9 + pz * 0.8, y: 0.0 });
    }

    this.notesById = new Map(this.notes.map((nt) => [nt.id, nt]));
    this.noteCount = this.notes.length;
  }

  _buildSignalMap() {
    const { x: ex, z: ez } = this.exit.cell;
    const map = new Map([[cellKey(ex, ez), 0]]);
    const queue = [{ x: ex, z: ez, d: 0 }];
    const MAXD = 12;
    while (queue.length) {
      const cur = queue.shift();
      if (cur.d >= MAXD) continue;
      for (let s = 0; s < 4; s++) {
        const [dx, dz] = DIR_VEC[s];
        const nx = cur.x + dx;
        const nz = cur.z + dz;
        const k = cellKey(nx, nz);
        if (map.has(k)) continue;
        const e = edgeFor(cur.x, cur.z, s);
        if (!this.isOpenEdge(e.kind, e.k, e.i)) continue;
        const site = this.sites.get(k);
        if (site && ['manila', 'red', 'wet', 'storage', 'dark'].includes(site.type)) continue;
        map.set(k, cur.d + 1);
        queue.push({ x: nx, z: nz, d: cur.d + 1 });
      }
    }
    this.signalMap = map;
  }

  // ---- queries used by the world -------------------------------------------

  _escapeSide(cx, cz) {
    return Math.floor(hash2(cx, cz, (this.seed ^ 0x9e3779b9) >>> 0) * 4) % 4;
  }

  isOpenEdge(kind, k, i) {
    const key = kind === 'v' ? `v:${k}:${i}` : `h:${k}:${i}`;
    if (this.forcedOpen.has(key)) return true;
    if (this.forcedClosed.has(key)) return false;
    const adj = adjacentCells(kind, k, i);
    const onRoute = adj.some((c) => this.routeIndex.has(cellKey(c.x, c.z)));
    const p = onRoute ? 0.62 : 0.5;
    const h = kind === 'v' ? hash2(k, i, (this.seed ^ 0x51ed270b) >>> 0) : hash2(k, i, (this.seed ^ 0x2f7b1c3d) >>> 0);
    if (h < p) return true;
    // Every cell gets at least one exit so nobody can be sealed into a box.
    for (const c of adj) {
      const es = this._escapeSide(c.x, c.z);
      const [dx, dz] = DIR_VEC[es];
      const e = edgeFor(c.x, c.z, es);
      if (e.kind === kind && e.k === k && e.i === i) {
        // Do not let the escape rule violate explicit site walls.
        const nx = c.x + dx;
        const nz = c.z + dz;
        if (!this.forcedClosed.has(key)) return true;
      }
    }
    return false;
  }

  isOpen(cx, cz, side) {
    const e = edgeFor(cx, cz, side);
    return this.isOpenEdge(e.kind, e.k, e.i);
  }

  siteAt(cx, cz) {
    return this.sites.get(cellKey(cx, cz)) || null;
  }

  cellType(cx, cz) {
    return this.siteAt(cx, cz)?.type ?? 'normal';
  }

  routeAt(cx, cz) {
    return this.routeIndex.get(cellKey(cx, cz));
  }

  portalAt(kind, k, i) {
    const key = kind === 'v' ? `v:${k}:${i}` : `h:${k}:${i}`;
    return this.portals.get(key) || null;
  }

  isSanctuaryCell(cx, cz) {
    return this.cellType(cx, cz) === 'manila';
  }

  // Fixtures are pure per-cell data so streamed chunks always agree.
  fixturesForCell(cx, cz) {
    const site = this.siteAt(cx, cz);
    const type = site?.type ?? 'normal';
    const idx = this.routeIndex.get(cellKey(cx, cz));
    const h = hash2(cx, cz, (this.seed ^ 0x7f4a7c15) >>> 0);
    let mode;
    let rot = 0;
    if (type === 'exit' || type === 'blackout' || type === 'dark') mode = 0;
    else if (type === 'manila') mode = 4;
    else if (type === 'red') mode = 3;
    else if (type === 'wet') {
      mode = hash2(cx, cz, (this.seed ^ 0x6a09e667) >>> 0) < 0.62 ? 2 : 0;
      rot = 0;
    } else if (type === 'storage') {
      mode = hash2(cx, cz, (this.seed ^ 0xbb67ae85) >>> 0) < 0.45 ? 2 : 0;
      rot = 1;
    } else if (type === 'lobby') {
      const r = hash2(cx, cz, (this.seed ^ 0x3b9aca07) >>> 0);
      mode = r < 0.86 ? 1 : r < 0.95 ? 2 : 0;
      rot = 0; // long panels run in tidy rows across the open hall
    } else if (idx !== undefined) {
      if (idx < 3) mode = 1;
      else {
        const k = (idx * 7 + (this.seed & 15)) % 12;
        if (k === 0) mode = 0;
        else if (k === 4 || k === 9) mode = 2;
        else mode = 1;
      }
      const dir = this.dirsAlong[idx];
      rot = dir === 0 || dir === 2 ? 1 : 0; // long axis along travel direction
    } else {
      const r = hash2(cx, cz, (this.seed ^ 0x2c1b3c6d) >>> 0);
      if (type === 'arch') mode = r < 0.08 ? 2 : 1;
      else mode = r < 0.1 ? 0 : r < 0.22 ? 2 : 1;
      rot = h < 0.5 ? 0 : 1;
    }
    const seed = hash2(cx, cz, (this.seed ^ 0x13579bdf) >>> 0);
    // Slim 1.3 m x 0.6 m troffer, centred on the cell.
    const x = cx * CELL + 2.0;
    const z = cz * CELL + 2.0;
    return [
      {
        x, z, y: WALL_H - 0.018, rot, mode, seed,
        cellX: cx, cellZ: cz, type,
      },
    ];
  }

  signalAt(x, z) {
    const cx = Math.floor(x / CELL);
    const cz = Math.floor(z / CELL);
    const d = this.signalMap.get(cellKey(cx, cz));
    if (d === undefined) return { strength: 0, steps: null, near: false };
    return { strength: clamp(1 - d / 11), steps: d, near: d <= 4 };
  }

  // Human-readable position inside the route (for debug and QA).
  describeCell(cx, cz) {
    const idx = this.routeIndex.get(cellKey(cx, cz));
    const site = this.siteAt(cx, cz);
    return { cx, cz, idx, type: site?.type ?? 'normal' };
  }
}

export function createLevel0(seed) {
  return new Level0Layout(seed);
}
