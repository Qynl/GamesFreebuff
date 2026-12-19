import { clamp, hash2, mulberry32 } from '../core/utils.js';
import { CELL, CHUNK_CELLS, CHUNK, WALL_H, WALL_T, TILE, cellKey, edgeFor, adjacentCells } from './level0.js';

// Level 1 — "Habitable Zone" (Backrooms Wiki, level-1).
// Endless poured-concrete halls that read as a warehouse / underground parking
// structure: pillars, low mist, condensation puddles, failing strip lights and
// supply crates. Green EXIT doors on the hall walls open into the Corridors, a
// tight concrete labyrinth of small rooms with M.E.G. Base Alpha in the Aquila
// Sector. Walking far enough down the service passage (pipes and dials thicken
// around you) crosses a smooth threshold into Level 2.
//
// The layout is fixed and deterministic per seed: a finite pocket of the level
// with a hand-planned floor plan, so every landmark sits where the notes say.

const ekey = (kind, k, i) => `${kind}:${k}:${i}`;
const cellCenter = (cx, cz) => ({ x: (cx + 0.5) * CELL, z: (cz + 0.5) * CELL });
const inRect = (cx, cz, r) => cx >= r.x0 && cx <= r.x1 && cz >= r.z0 && cz <= r.z1;

export const L1_HALL = { x0: -10, x1: 10, z0: -12, z1: 10 };
export const L1_CORRIDOR_ROW_Z = -13;
export const L1_CORRIDOR_COL_X = 11;
export const L1_EXIT_CELL = { x: 11, z: 9 };
export const L1_BASE_RECT = { x0: 12, x1: 13, z0: -2, z1: 2 };

// 1x1-cell helper rects for the five rooms off the north corridor.
const ROOM_RECTS = {
  office: { x0: -5, x1: -4, z0: -14, z1: -14 },
  rubber: { x0: 0, x1: 1, z0: -14, z1: -14 },
  brick: { x0: 3, x1: 3, z0: -14, z1: -14 },
  infirmary: { x0: 5, x1: 6, z0: -14, z1: -14 },
  art: { x0: 9, x1: 10, z0: -14, z1: -14 },
};

const ROOM_NAMES = {
  office: 'Office',
  rubber: 'Rubber Room',
  brick: 'Brick Room',
  infirmary: 'Infirmary',
  art: 'Painting Room',
};

export const L1_ZONE_NAMES = {
  hall: 'THE HALLS',
  corridor: 'THE CORRIDORS',
  office: 'OFFICE',
  rubber: 'RUBBER ROOM',
  brick: 'BRICK ROOM',
  infirmary: 'INFIRMARY',
  art: 'PAINTING ROOM',
  base: 'M.E.G. BASE ALPHA',
  exit2: 'SERVICE PASSAGE',
};

const NOTE_TEXT_1 = {
  welcome: {
    title: 'WELCOME TO LEVEL 1',
    tag: 'M.E.G. intake note, Aquila Sector',
    body: `You came through the wall. Good. This is Level 1, the Habitable Zone.\n\nEndless poured-concrete halls. Puddles that never dry. Strip lights that hum, stutter and die. Crates that appear behind your back. And when the lights die, something in the dark starts looking.\n\nBefore anything else: find a green EXIT door. The signs above them stay lit. Behind those doors are the Corridors, and M.E.G. Base Alpha is through them.`,
    sign: '— M.E.G. intake, L1',
  },
  flicker: {
    title: 'FLICKERING — WHEN THE LIGHTS DIE',
    tag: 'Taped beside a green exit door',
    body: `The lights do not fail by accident. When they begin to stutter you have seconds.\n\nDo NOT switch on a light source while you walk. If you become the only bright thing in the dark, you will not reach safety.\n\nDo not run. Find a green EXIT sign and get out of the open Halls — but the Corridors go dark too. Keep moving until you reach M.E.G. Base Alpha or one of the small rooms. The dullers cannot enter those. Wait there until the strip lights come back.`,
    sign: '— M.E.G. safety briefing, L1',
  },
  crates: {
    title: 'CRATES — TAKE WHAT YOU NEED',
    tag: 'Scrawled on flattened cardboard',
    body: `Crates appear all through the Halls. Usually behind your back. Usually after a Flickering event.\n\nAlmond Water, food, batteries, tools, dry clothes, medicine. Or junk: car parts, crayons, syringes, burned paper, shoelaces, loose change, hair.\n\nIf you stop looking at an unopened crate, it may not be there when you look back. Open it while you can.`,
    sign: '— wanderer, no name',
  },
  duller: {
    title: 'ENTITY — THE DULLERS',
    tag: 'M.E.G. entity warning',
    body: `They come out in the dark. Tall, humanoid shapes that the light refuses to hold. Wanderers call them dullers.\n\nSome are neutral. Most are predators. During a Flickering event they come out of the walls in the Halls and the Corridors. They follow anything bright and they hear running. Base Alpha and the small rooms keep them out.\n\nIf the lights fail: switch off your camcorder light with F, keep moving toward Base Alpha or a small room, and do not run.`,
    sign: '— M.E.G. field log, L1',
  },
  corridors: {
    title: 'THE CORRIDORS',
    tag: 'Note left on a steel ledge',
    body: `Behind the green EXIT doors the Halls fold into a tight concrete labyrinth. Low ceilings. Pipes. Fewer lights. Green signs on every turn.\n\nSmall doors off the Corridors open into quiet rooms. An office. A brick room. A rubber room with one chair. An infirmary. A painting room.\n\nDullers stalk the Corridors too when the strip lights die. The small rooms stay safe — they cannot cross into them. Rest there. Read. Then go back out. The way down to Level 2 is at the south end of the corridor, past Base Alpha.`,
    sign: '— M.E.G. intake form 1-C',
  },
  alpha: {
    title: 'M.E.G. BASE ALPHA',
    tag: 'Pinned beside a yellow banner',
    body: `You found us. Base Alpha is the Major Exploration Group's foothold in the Aquila Sector of Level 1.\n\nThe lamps here stay on. Rest, drink, and take a crate if you need one. When you leave, look for our mark: bright yellow cloth with an eagle.\n\nIf you fall, you wake here. When you are ready, follow the Corridors south. The pipes and dials are the way down to Level 2.`,
    sign: '— M.E.G. Base Alpha, Aquila',
  },
  office: {
    title: 'OFFICE — LOG 04',
    tag: 'Printed from an old computer',
    body: `The computer still boots. No network. No files newer than 1997.\n\nThe same sentence is typed on every machine we open in this level: "IT IS SAFER IN THE SMALL ROOMS WHEN THE LIGHTS GO OUT."\n\nSo we keep the green signs lit day and night. They show the way to the rooms, and to the base.`,
    sign: '— M.E.G. records, office 1-A',
  },
  infirmary: {
    title: 'INFIRMARY — TREATMENT LOG',
    tag: 'Clipboard at the foot of the bed',
    body: `Most injuries here come from running in the dark.\n\nBandages, rest and a quiet room fix more than we can tell you. The fog stays out of the small rooms. So do the dullers.\n\nDrink the Almond Water before you move on. You will want a steady hand for the places below.`,
    sign: '— M.E.G. medical, L1',
  },
  exit2: {
    title: 'SMOOTH THRESHOLD — LEVEL 2',
    tag: 'Placard bolted beside a wall of pipes',
    body: `This is how the level lets go of you: walk far enough in one direction and it starts to change around you. First a pipe on the ceiling. Then a row of them. Then dials, gauges, valve wheels. The concrete turns cold.\n\nKeep walking. You cross into Level 2, the Abandoned Utility Halls, before you notice any door.\n\nHold your nerve.`,
    sign: '— M.E.G. survey team',
  },
};

const SUPPLY_LOOT = [
  { label: 'BANDAGES & ANTISEPTIC', detail: 'Clean gauze and a bottle that still smells of alcohol.' },
  { label: 'A DRY BLANKET', detail: 'Wool. Damp at one corner, warm everywhere else.' },
  { label: 'BATTERIES & A DRY SHIRT', detail: 'Enough charge for the camcorder, and something that fits.' },
  { label: 'TINNED FOOD', detail: 'A dented can with a pull ring. The label is gone. It is still food.' },
  { label: 'A TOOL ROLL', detail: 'A wrench, a driver, a roll of tape. Better than nothing in the dark.' },
];

const JUNK_LOOT = [
  { label: 'A BOX OF CRAYONS', detail: 'Every one is worn down to the wrapper. Wax and dust.' },
  { label: 'USED SYRINGES', detail: 'You drop them back in and shut the lid.' },
  { label: 'BURNED PAPER', detail: 'A corner of a drawing. Whatever it showed is gone.' },
  { label: 'A HANDFUL OF SHOELACES', detail: 'No shoes. Just the laces, tied together end to end.' },
  { label: 'LOOSE CHANGE', detail: 'Coins from no country you know. They are warm.' },
  { label: 'A CAR CARBURETOR', detail: 'Greasy, heavy, and completely useless to you.' },
  { label: 'A BALL OF HAIR', detail: 'You decide not to think about whose it was.' },
  { label: 'A DEAD MOUSE', detail: 'Small and dry, like it was left here on purpose.' },
  { label: 'ONE LEFT SHOE', detail: 'Still laced. Still slightly warm.' },
  { label: 'A CRACKED MIRROR', detail: 'In the glass you are standing a little further back than you are.' },
];

// Decor crate stacks: wooden crates welded into the scenery (solid).
// Coordinates are metres, axis-aligned so they double as collision boxes.
const DECOR_STACKS = [
  { x: 21.2, z: -39.6, crates: [{ dx: 0, dz: 0, dy: 0, w: 1.0, h: 0.9, d: 1.0 }, { dx: 1.06, dz: 0.04, dy: 0, w: 0.92, h: 0.8, d: 0.96 }, { dx: 0.5, dz: 0.02, dy: 0.9, w: 0.88, h: 0.72, d: 0.86 }] },
  { x: 33.6, z: -41.2, crates: [{ dx: 0, dz: 0, dy: 0, w: 1.1, h: 0.95, d: 1.1 }, { dx: 0, dz: 1.16, dy: 0, w: 1.0, h: 0.85, d: 1.0 }, { dx: 1.14, dz: 0.1, dy: 0, w: 0.9, h: 0.75, d: 0.9 }] },
  { x: -20.4, z: -39.4, crates: [{ dx: 0, dz: 0, dy: 0, w: 1.0, h: 0.9, d: 1.0 }, { dx: 1.08, dz: -0.06, dy: 0, w: 0.86, h: 0.7, d: 0.9 }] },
  { x: 2.2, z: 9.4, crates: [{ dx: 0, dz: 0, dy: 0, w: 1.0, h: 0.92, d: 1.0 }, { dx: 0.04, dz: 1.1, dy: 0, w: 0.92, h: 0.8, d: 0.92 }, { dx: 0.02, dz: 0.04, dy: 0.92, w: 0.8, h: 0.66, d: 0.8 }] },
  { x: 38.6, z: 30.2, crates: [{ dx: 0, dz: 0, dy: 0, w: 1.05, h: 0.9, d: 1.05 }, { dx: 0, dz: 1.14, dy: 0, w: 0.9, h: 0.76, d: 0.9 }] },
  { x: -31.4, z: 38.6, crates: [{ dx: 0, dz: 0, dy: 0, w: 1.0, h: 0.88, d: 1.0 }, { dx: 1.08, dz: 0.04, dy: 0, w: 0.94, h: 0.84, d: 0.96 }, { dx: 0.52, dz: 0.02, dy: 0.88, w: 0.82, h: 0.7, d: 0.84 }] },
  { x: 14.2, z: 14.4, crates: [{ dx: 0, dz: 0, dy: 0, w: 1.0, h: 0.9, d: 1.0 }, { dx: 0.02, dz: 1.1, dy: 0, w: 0.86, h: 0.72, d: 0.88 }] },
  { x: -6.2, z: -40.6, crates: [{ dx: 0, dz: 0, dy: 0, w: 0.96, h: 0.86, d: 0.96 }, { dx: 1.04, dz: 0.02, dy: 0, w: 0.9, h: 0.78, d: 0.9 }] },
];

// Supply crate spots. Loot kind and label are rolled per seed, but the spot
// list is fixed so landmark notes always sit beside a crate.
const CRATE_SPOTS = [
  [-24.4, 14.6], [-13.4, 22.6], [-31.2, 34.6], [-8.2, 30.6], [2.0, 27.6],
  [17.4, 31.2], [23.6, 20.8], [-22.4, 1.6], [-4.6, -6.4], [8.6, -12.4],
  [21.6, -17.6], [30.4, -35.2], [13.8, -41.2], [-12.4, -33.4], [3.6, -38.4],
  [28.4, 8.6], [52.2, -6.6], [50.8, 6.2],
];

// Five green EXIT doors from the Halls into the Corridors (edge + geometry).
const DOOR_EDGES = [
  ['door-a', 'h', -12, -4], ['door-b', 'h', -12, 2], ['door-c', 'h', -12, 8],
  ['door-d', 'v', 11, -1], ['door-e', 'v', 11, 5],
];

const ROOM_EDGES = [
  ['office', 'h', -13, -4], ['rubber', 'h', -13, 0], ['brick', 'h', -13, 3],
  ['infirmary', 'h', -13, 6], ['art', 'h', -13, 9],
];

export class Level1Layout {
  constructor(seed = 0x1a2b3c4d) {
    this.id = 'level1';
    this.number = 1;
    this.seed = seed >>> 0;
    this.name = 'Habitable Zone';
    this.alias = 'The Habitable Zone';
    this.cellSize = CELL;
    this.chunkSize = CHUNK;
    this.chunkCells = CHUNK_CELLS;
    this.wallHeight = WALL_H;
    this.wallThickness = WALL_T;
    this.tile = TILE;
    this.description = 'Class 1 · Safe and Secure · Presence of Anomalous Resources';
    this.initialZone = 'hall';

    this.openEdges = new Set();
    this.portals = new Map();
    this.holes = new Map();
    this.sites = new Map();
    this.solidProps = [];
    this.dynamicProps = [];
    this.pillars = [];
    this.doors = [];
    this.rooms = [];
    this.decorCrates = [];
    this.crates = [];
    this.notes = [];
    this.bottles = [];
    this.extraFixtures = new Map();
    this.chunks = new Set();
    this.route = [];
    this.routeIndex = new Map();
    this.dirsAlong = [];

    this._rng = mulberry32((this.seed ^ 0x51ed270b) >>> 0);
    this._buildMap();
    this._buildProps();
    this._buildCrates();
    this._buildItems();
    this._buildExtras();
    this._buildSignalMaps();
    this._buildDebugSpots();
  }

  // ---- map plan -------------------------------------------------------------

  _connect(a, b) {
    if (a.x === b.x) {
      const k = Math.max(a.z, b.z);
      this.openEdges.add(ekey('h', k, a.x));
    } else {
      const k = Math.max(a.x, b.x);
      this.openEdges.add(ekey('v', k, a.z));
    }
  }

  _setType(cx, cz, type) {
    this.sites.set(cellKey(cx, cz), { type });
    this.chunks.add(`${Math.floor(cx / CHUNK_CELLS)},${Math.floor(cz / CHUNK_CELLS)}`);
  }

  _addPortal(id, kind, k, i, def) {
    const key = ekey(kind, k, i);
    this.openEdges.add(key);
    this.portals.set(key, { id, kind, k, i, ...def });
    const adj = adjacentCells(kind, k, i);
    return adj;
  }

  _buildMap() {
    // Halls: the big open concrete floor.
    for (let cz = L1_HALL.z0; cz <= L1_HALL.z1; cz++) {
      for (let cx = L1_HALL.x0; cx <= L1_HALL.x1; cx++) this._setType(cx, cz, 'hall');
    }
    // Corridors: north row + east column.
    for (let cx = -6; cx <= 11; cx++) this._setType(cx, L1_CORRIDOR_ROW_Z, 'corridor');
    for (let cz = -12; cz <= 7; cz++) this._setType(L1_CORRIDOR_COL_X, cz, 'corridor');
    // Service passage toward Level 2.
    for (let cz = 8; cz <= 9; cz++) this._setType(L1_CORRIDOR_COL_X, cz, 'exit2');
    // Base Alpha.
    for (let cz = L1_BASE_RECT.z0; cz <= L1_BASE_RECT.z1; cz++) {
      for (let cx = L1_BASE_RECT.x0; cx <= L1_BASE_RECT.x1; cx++) this._setType(cx, cz, 'base');
    }
    // Rooms off the north corridor.
    for (const [type, r] of Object.entries(ROOM_RECTS)) {
      for (let cz = r.z0; cz <= r.z1; cz++) {
        for (let cx = r.x0; cx <= r.x1; cx++) this._setType(cx, cz, type);
      }
    }

    // Hall interior: everything is open unless a bay wall or partition blocks it.
    const bayNE = { x0: 4, x1: 10, z0: -12, z1: -7 };
    const baySW = { x0: -10, x1: -5, z0: 3, z1: 10 };
    const bays = [bayNE, baySW];
    const bayGaps = new Set(['v:4:-9', 'h:-6:8', 'v:-4:6', 'h:3:-8']);
    const blocked = new Set();
    // Partition walls (long straight concrete walls with wide doorways).
    for (let i = -2; i <= 3; i++) blocked.add(ekey('h', 2, i));         // wall W1
    for (let i = -10; i <= -6; i++) if (i !== -8) blocked.add(ekey('v', -1, i)); // wall W2, gap at z=-8
    for (let i = 3; i <= 9; i++) blocked.add(ekey('h', 6, i));          // wall W3 (has a broken hole at i=8)
    for (const k of blocked) if (bayGaps.has(k)) blocked.delete(k);
    // Broken holes in walls (concrete smashed out, rebar exposed).
    this.holes.set('h:6:8', { id: 'hole-w3', width: 2.1, height: 2.35, type: 'rebar' });
    this.holes.set('v:4:-11', { id: 'hole-ne-a', width: 2.0, height: 2.3, type: 'rebar' });
    this.holes.set('h:-6:5', { id: 'hole-ne-b', width: 2.2, height: 2.35, type: 'rebar' });

    for (let cz = L1_HALL.z0; cz <= L1_HALL.z1; cz++) {
      for (let cx = L1_HALL.x0; cx <= L1_HALL.x1; cx++) {
        const inBay = bays.find((b) => inRect(cx, cz, b));
        for (const [dx, dz] of [[1, 0], [0, 1]]) {
          const nx = cx + dx, nz = cz + dz;
          if (!inRect(nx, nz, L1_HALL)) continue;
          const kind = dx ? 'v' : 'h';
          const k = dx ? nx : nz;
          const i = dx ? cz : cx;
          const key = ekey(kind, k, i);
          if (blocked.has(key)) continue;
          if (this.holes.has(key)) continue;
          const nb = bays.find((b) => inRect(nx, nz, b));
          // Open floor connects to open floor; a bay connects to itself; a bay
          // only touches the open hall through its planned gaps.
          if (bayGaps.has(key)) this._connect({ x: cx, z: cz }, { x: nx, z: nz });
          else if (inBay && nb === inBay) this._connect({ x: cx, z: cz }, { x: nx, z: nz });
          else if (!inBay && !nb) this._connect({ x: cx, z: cz }, { x: nx, z: nz });
        }
      }
    }

    // Corridor spine.
    for (let cx = -6; cx < 11; cx++) this._connect({ x: cx, z: -13 }, { x: cx + 1, z: -13 });
    for (let cz = -13; cz < 7; cz++) this._connect({ x: 11, z: cz }, { x: 11, z: cz + 1 });
    this._connect({ x: 11, z: 7 }, { x: 11, z: 8 });
    this._connect({ x: 11, z: 8 }, { x: 11, z: 9 });

    // EXIT doors (Halls <-> Corridors), with the green signs above them.
    for (const [id, kind, k, i] of DOOR_EDGES) {
      const adj = this._addPortal(id, kind, k, i, { type: 'door', width: 1.7, height: 2.25 });
      const hallCell = adj.find((c) => this.cellType(c.x, c.z) === 'hall');
      const corrCell = adj.find((c) => this.cellType(c.x, c.z) === 'corridor');
      const mid = kind === 'v' ? { x: k * CELL, z: (i + 0.5) * CELL } : { x: (i + 0.5) * CELL, z: k * CELL };
      this.doors.push({ id, kind, k, i, x: mid.x, z: mid.z, hallCell, corrCell });
    }
    // Room doors off the north corridor.
    for (const [type, kind, k, i] of ROOM_EDGES) {
      this._addPortal(`room-${type}`, kind, k, i, { type: 'room', width: 1.5, height: 2.2, room: type });
    }
    // Base Alpha door (corridor column -> base, west wall of the base).
    this._addPortal('base', 'v', 12, 0, { type: 'base', width: 1.9, height: 2.3 });

    // Base Alpha interior.
    for (let cz = L1_BASE_RECT.z0; cz <= L1_BASE_RECT.z1; cz++) {
      for (let cx = L1_BASE_RECT.x0; cx <= L1_BASE_RECT.x1; cx++) {
        if (cx < L1_BASE_RECT.x1) this._connect({ x: cx, z: cz }, { x: cx + 1, z: cz });
        if (cz < L1_BASE_RECT.z1) this._connect({ x: cx, z: cz }, { x: cx, z: cz + 1 });
      }
    }
    // Room interiors.
    for (const [type, r] of Object.entries(ROOM_RECTS)) {
      for (let cz = r.z0; cz <= r.z1; cz++) {
        for (let cx = r.x0; cx <= r.x1; cx++) {
          if (cx < r.x1) this._connect({ x: cx, z: cz }, { x: cx + 1, z: cz });
          if (cz < r.z1) this._connect({ x: cx, z: cz }, { x: cx, z: cz + 1 });
        }
      }
      const rcx = (r.x0 + r.x1) / 2, rcz = (r.z0 + r.z1) / 2;
      const center = cellCenter(rcx, rcz);
      this.rooms.push({
        type,
        name: ROOM_NAMES[type],
        rect: r,
        cells: (r.x1 - r.x0 + 1) * (r.z1 - r.z0 + 1),
        center,
        bounds: { minX: r.x0 * CELL, maxX: (r.x1 + 1) * CELL, minZ: r.z0 * CELL, maxZ: (r.z1 + 1) * CELL },
      });
    }

    // Spawn: inside the south-west bay, facing east through the bay opening.
    const sp = cellCenter(-7, 6);
    this.spawn = { cell: { x: -7, z: 6 }, x: sp.x, z: sp.z, yaw: -Math.PI / 2 };

    this.base = {
      rect: L1_BASE_RECT,
      bounds: { minX: L1_BASE_RECT.x0 * CELL, maxX: (L1_BASE_RECT.x1 + 1) * CELL, minZ: L1_BASE_RECT.z0 * CELL, maxZ: (L1_BASE_RECT.z1 + 1) * CELL },
      center: { x: 52.0, z: 0.0 },
      respawn: { x: 49.9, z: 2.0, yaw: -Math.PI / 2 },
      label: 'M.E.G. Base Alpha',
    };
    this.exit = {
      type: 'level2',
      level: 'level2',
      name: 'Abandoned Utility Halls',
      cell: { ...L1_EXIT_CELL },
      x: (L1_EXIT_CELL.x + 0.5) * CELL,
      z: (L1_EXIT_CELL.z + 0.5) * CELL,
    };
    this.landmark = { label: 'M.E.G. landmark', wallX: -22.0, wallZ: 12.0, x: -22.0, z: 13.6, lamp: { x: -22.0, z: 12.75, y: 2.55 } };
    // Corridor cells that carry a hanging green EXIT sign; the mesh builder and
    // the green pool-light fixtures both read this one list. The last two cells
    // hang lit signs inside the service passage so the way to Level 2 is clear.
    this.corridorSigns = { row: [10, 5, -1, -6], col: [-8, -2, 3, 7, 8, 9] };
  }

  // ---- pillars, crate stacks, collision ------------------------------------

  _buildProps() {
    const crates = this._crateSpotsSafe();
    // Concrete pillars on a 12 m grid, wherever the surrounding floor is open.
    for (let gz = -9; gz <= 9; gz += 3) {
      for (let gx = -9; gx <= 9; gx += 3) {
        const around = [[gx - 1, gz - 1], [gx, gz - 1], [gx - 1, gz], [gx, gz]];
        if (!around.every(([cx, cz]) => this.cellType(cx, cz) === 'hall')) continue;
        const edges = [ekey('v', gx, gz - 1), ekey('v', gx, gz), ekey('h', gz, gx - 1), ekey('h', gz, gx)];
        if (!edges.every((k) => this.openEdges.has(k) && !this.portals.has(k) && !this.holes.has(k))) continue;
        const x = gx * CELL, z = gz * CELL;
        if (Math.hypot(x - this.spawn.x, z - this.spawn.z) < 4.6) continue;
        let bad = false;
        for (const d of this.doors) if (Math.hypot(x - d.x, z - d.z) < 4.2) bad = true;
        for (const h of ['h:6:8', 'v:4:-11', 'h:-6:5']) {
          const [kind, k, i] = h.split(':');
          const hx = kind === 'h' ? (i + 0.5) * CELL : k * CELL;
          const hz = kind === 'h' ? k * CELL : (i + 0.5) * CELL;
          if (Math.hypot(x - hx, z - hz) < 3.2) bad = true;
        }
        for (const [cx, cz] of crates) if (Math.hypot(x - cx, z - cz) < 2.8) bad = true;
        for (const st of DECOR_STACKS) if (Math.hypot(x - st.x, z - st.z) < 2.6) bad = true;
        if (Math.hypot(x - this.landmark.wallX, z - (this.landmark.wallZ + 1.6)) < 3.2) bad = true;
        if (bad) continue;
        const half = 0.36;
        this.pillars.push({ x, z, half, h: WALL_H });
        this.solidProps.push({ minX: x - half, maxX: x + half, minZ: z - half, maxZ: z + half, kind: 'pillar' });
      }
    }
    // Decor crate stacks (merged crate meshes, built by chunkBuilder1).
    for (const st of DECOR_STACKS) {
      for (const c of st.crates) {
        const x = st.x + c.dx, z = st.z + c.dz;
        this.decorCrates.push({ x, y: c.dy, z, w: c.w, h: c.h, d: c.d, base: c.dy === 0 });
        this.solidProps.push({ minX: x - c.w / 2, maxX: x + c.w / 2, minZ: z - c.d / 2, maxZ: z + c.d / 2, kind: 'crates' });
      }
    }
  }

  _crateSpotsSafe() {
    return CRATE_SPOTS;
  }

  // ---- supply crates (ItemManager builds the meshes, the layout owns state) --

  _buildCrates() {
    const seed = this.seed;
    CRATE_SPOTS.forEach(([x, z], i) => {
      const r = hash2(i * 13 + 1, i * 7 + 3, (seed ^ 0x2f6e2b1) >>> 0);
      const r2 = hash2(i * 5 + 2, i * 11 + 4, (seed ^ 0x6c8e9cf5) >>> 0);
      let kind, loot;
      if (r < 0.42) {
        kind = 'almond';
        loot = { kind, label: 'ALMOND WATER', detail: 'A plastic bottle of Almond Water, still cold. Crates are where it comes from.' };
      } else if (r < 0.66) {
        kind = 'supply';
        loot = { kind, ...SUPPLY_LOOT[Math.floor(r2 * SUPPLY_LOOT.length) % SUPPLY_LOOT.length] };
      } else {
        kind = 'junk';
        loot = { kind, ...JUNK_LOOT[Math.floor(r2 * JUNK_LOOT.length) % JUNK_LOOT.length] };
      }
      const crate = {
        id: `crate-${i + 1}`,
        index: i,
        x, z,
        yaw: (hash2(i, 91, (seed ^ 0x51ed270b) >>> 0) - 0.5) * 0.9,
        kind,
        loot,
        active: false,
        opened: false,
        size: 0.62,
      };
      crate.spawn = { x, yaw: crate.yaw };
      this.crates.push(crate);
    });
    // Start with a deterministic handful visible, including the landmark crate
    // and two Base Alpha crates, so the Halls never feel empty on arrival.
    const active = new Set([0, 1, 3, 4, 5, 7, 8, 10, 12, 14, 15, 16, 17]);
    for (const c of this.crates) c.active = active.has(c.index);
    this._refreshCrateProps();
  }

  _refreshCrateProps() {
    const out = [];
    for (const c of this.crates) {
      if (!c.active) continue;
      const h = c.size / 2 + 0.02;
      out.push({ minX: c.x - h, maxX: c.x + h, minZ: c.z - h, maxZ: c.z + h, kind: 'supplyCrate' });
    }
    this.dynamicProps = out;
  }

  setCrateActive(crate, active) {
    if (crate.active === active) return;
    crate.active = active;
    this._refreshCrateProps();
  }

  // ---- notes, bottles -------------------------------------------------------

  _buildItems() {
    const rng = mulberry32((this.seed ^ 0x77aa11) >>> 0);
    const rooms = Object.fromEntries(this.rooms.map((r) => [r.type, r]));
    const addNote = (id, x, z, extra = {}) => {
      this.notes.push({
        id: `l1-${id}`,
        ...NOTE_TEXT_1[id],
        x, z,
        y: extra.y ?? 0.015,
        yaw: extra.yaw ?? rng() * Math.PI * 2,
        variant: this.notes.length % 3,
      });
    };
    const addBottle = (id, x, y, z, yaw = rng() * Math.PI * 2) => {
      this.bottles.push({ id: `l1-${id}`, x, y, z, yaw });
    };

    addNote('welcome', -23.5, 13.5, { yaw: 0.25 });
    addNote('flicker', -13.1, -44.8, { yaw: -0.5 });
    addNote('crates', 3.3, 26.2, { yaw: 0.7 });
    addNote('duller', 17.4, -40.6, { yaw: -0.3 });
    addNote('corridors', 46.3, -14.6, { yaw: 1.1 });
    addNote('alpha', 49.1, 3.0, { yaw: -0.4 });
    addNote('office', rooms.office.center.x - 2.35, rooms.office.center.z - 0.25, { y: 0.785, yaw: 0.3 });
    addNote('infirmary', rooms.infirmary.center.x + 1.75, rooms.infirmary.center.z + 0.55, { y: 0.745, yaw: -0.2 });
    addNote('exit2', 46.4, 29.4, { yaw: 0.15 });

    addBottle('landmark', -21.3, 0.0, 14.0);
    addBottle('office', rooms.office.center.x - 2.65, 0.775, rooms.office.center.z + 0.35);
    addBottle('infirmary', rooms.infirmary.center.x + 2.15, 0.745, rooms.infirmary.center.z + 0.75);
    addBottle('base-table', 49.75, 0.775, -5.9);
    addBottle('rubber', rooms.rubber.center.x + 1.35, 0.0, rooms.rubber.center.z + 1.1);
    addBottle('corridor', 45.1, 0.0, -25.2);
    this.noteCount = this.notes.length;
  }

  // ---- fixtures (strip lights, green exit signs, warm lamps) ---------------

  _addExtra(x, z, def) {
    const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL);
    const key = cellKey(cx, cz);
    if (!this.extraFixtures.has(key)) this.extraFixtures.set(key, []);
    this.extraFixtures.get(key).push({
      x, z,
      y: def.y ?? WALL_H - 0.06,
      rot: def.rot ?? 0,
      mode: def.mode ?? 1,
      sign: !!def.sign,
      seed: hash2(Math.round(x * 7.3), Math.round(z * 5.9), (this.seed ^ 0x13579bdf) >>> 0),
      cellX: cx, cellZ: cz,
      type: this.cellType(cx, cz),
    });
  }

  _buildExtras() {
    // Green glows above every EXIT door, on both sides of the wall.
    for (const d of this.doors) {
      const alongX = d.kind === 'h';
      const off = 0.42;
      const hall = d.hallCell, corr = d.corrCell;
      const hx = alongX ? d.x : d.x - off;
      const hz = alongX ? d.z - off : d.z;
      const cx = alongX ? d.x : d.x + off;
      const cz = alongX ? d.z + off : d.z;
      const hDef = { y: 2.62, mode: 4, sign: true, rot: alongX ? 0 : 1 };
      this._addExtra(hall ? hx : cx, hall ? hz : cz, hDef);
      this._addExtra(corr ? cx : hx, corr ? cz : hz, hDef);
    }
    // Hanging green signs along the corridors (cells shared with l1Dress).
    for (const cx of this.corridorSigns.row) {
      this._addExtra((cx + 0.5) * CELL, (L1_CORRIDOR_ROW_Z + 0.5) * CELL, { y: 2.72, mode: 4, sign: true, rot: 0 });
    }
    for (const cz of this.corridorSigns.col) {
      this._addExtra((L1_CORRIDOR_COL_X + 0.5) * CELL, (cz + 0.5) * CELL, { y: 2.72, mode: 4, sign: true, rot: 1 });
    }
    // Sign over the Base Alpha door, corridor side.
    this._addExtra(45.55, 2.0, { y: 2.62, mode: 4, sign: true, rot: 1 });

    // Corridor strip lights (dim, steady; dimmer still during Flickering).
    for (let cx = -6; cx <= 11; cx++) this._addExtra((cx + 0.5) * CELL, (-13 + 0.5) * CELL, { rot: 0, mode: 1 });
    for (let cz = -12; cz <= 7; cz++) this._addExtra((11 + 0.5) * CELL, (cz + 0.5) * CELL, { rot: 1, mode: 1 });
    for (let cz = 8; cz <= 9; cz++) this._addExtra((11 + 0.5) * CELL, (cz + 0.5) * CELL, { rot: 1, mode: 1 });

    const rooms = Object.fromEntries(this.rooms.map((r) => [r.type, r]));
    // Office: one hanging warm bulb + a dim cool strip.
    this._addExtra(rooms.office.center.x - 0.6, rooms.office.center.z - 0.2, { y: 2.34, mode: 5, sign: true });
    this._addExtra(rooms.office.center.x + 1.9, rooms.office.center.z, { rot: 0, mode: 1 });
    // Other rooms: one cool strip each.
    for (const t of ['rubber', 'brick', 'infirmary', 'art']) {
      this._addExtra(rooms[t].center.x, rooms[t].center.z, { rot: 0, mode: 1 });
    }
    // Base Alpha warm lamps: two table lanterns and two ceiling bulbs.
    this._addExtra(49.3, -5.4, { y: 1.55, mode: 5, sign: true });
    this._addExtra(49.3, 6.0, { y: 1.55, mode: 5, sign: true });
    this._addExtra(52.2, 0.4, { y: 2.42, mode: 5, sign: true });
    this._addExtra(53.8, -6.0, { y: 2.42, mode: 5, sign: true });
    // M.E.G. landmark wall lantern near spawn.
    this._addExtra(this.landmark.lamp.x, this.landmark.lamp.z, { y: this.landmark.lamp.y, mode: 5, sign: true });
  }

  fixturesForCell(cx, cz) {
    const out = [];
    const type = this.cellType(cx, cz);
    const seed = this.seed;
    if (type === 'hall') {
      if (((cx + cz) & 1) === 0) {
        const r = hash2(cx, cz, (seed ^ 0x1f123bb5) >>> 0);
        const mode = r < 0.1 ? 0 : r < 0.36 ? 3 : 2;
        out.push({
          x: (cx + 0.5) * CELL, z: (cz + 0.5) * CELL, y: WALL_H - 0.07,
          rot: cx & 1 ? 0 : 1, mode, sign: false,
          seed: hash2(cx * 3 + 1, cz * 5 + 2, seed), cellX: cx, cellZ: cz, type,
        });
      }
    }
    const extra = this.extraFixtures.get(cellKey(cx, cz));
    if (extra) for (const f of extra) out.push(f);
    return out;
  }

  // ---- queries --------------------------------------------------------------

  hasChunk(cx, cz) {
    return this.chunks.has(`${cx},${cz}`);
  }

  isOpenEdge(kind, k, i) {
    return this.openEdges.has(ekey(kind, k, i));
  }

  isOpen(cx, cz, side) {
    const e = edgeFor(cx, cz, side);
    return this.isOpenEdge(e.kind, e.k, e.i);
  }

  portalAt(kind, k, i) {
    return this.portals.get(ekey(kind, k, i)) || null;
  }

  holeAt(kind, k, i) {
    return this.holes.get(ekey(kind, k, i)) || null;
  }

  siteAt(cx, cz) {
    return this.sites.get(cellKey(cx, cz)) || null;
  }

  cellType(cx, cz) {
    return this.sites.get(cellKey(cx, cz))?.type ?? 'void';
  }

  routeAt() {
    return undefined;
  }

  isSanctuaryCell(cx, cz) {
    return this.cellType(cx, cz) === 'base';
  }

  _buildSignalMaps() {
    const bfs = (starts, allow) => {
      const map = new Map();
      const queue = [];
      for (const s of starts) {
        const k = cellKey(s.x, s.z);
        if (map.has(k)) continue;
        map.set(k, 0);
        queue.push({ x: s.x, z: s.z, d: 0 });
      }
      let head = 0;
      while (head < queue.length) {
        const cur = queue[head++];
        for (let side = 0; side < 4; side++) {
          const e = edgeFor(cur.x, cur.z, side);
          if (!this.isOpenEdge(e.kind, e.k, e.i)) continue;
          const adj = adjacentCells(e.kind, e.k, e.i);
          const nx = adj[0].x === cur.x && adj[0].z === cur.z ? adj[1].x : adj[0].x;
          const nz = adj[0].x === cur.x && adj[0].z === cur.z ? adj[1].z : adj[0].z;
          const t = this.cellType(nx, nz);
          if (!allow(t)) continue;
          const k = cellKey(nx, nz);
          if (map.has(k)) continue;
          map.set(k, cur.d + 1);
          queue.push({ x: nx, z: nz, d: cur.d + 1 });
        }
      }
      return map;
    };
    // In the Halls: steps to the nearest green EXIT door.
    const doorStarts = this.doors.map((d) => d.hallCell).filter(Boolean);
    this.hallSignal = bfs(doorStarts, (t) => t === 'hall');
    // In the Corridors / rooms / Base: steps to the Level 2 threshold.
    this.exitSignal = bfs([this.exit.cell], (t) => t !== 'void' && t !== 'hall');
  }

  signalAt(x, z) {
    const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL);
    const type = this.cellType(cx, cz);
    const hall = type === 'hall';
    const d = (hall ? this.hallSignal : this.exitSignal).get(cellKey(cx, cz));
    if (d === undefined) return { strength: 0, steps: null, near: false, target: hall ? 'exit-door' : 'level2' };
    // Wide spans: in the Halls the signal reaches most of the floor; once inside
    // the Corridors and Base it must stay readable all the way to Level 2.
    const span = hall ? 24 : 60;
    return { strength: clamp(1 - d / span), steps: d, near: hall ? d <= 2 : d <= 3, target: hall ? 'exit-door' : 'level2' };
  }

  _buildDebugSpots() {
    const rooms = Object.fromEntries(this.rooms.map((r) => [r.type, r]));
    const sp = {};
    sp.spawn = { ...this.spawn, look: 'hall' };
    sp.landmark = { x: -22.0, z: 16.2, yaw: 0.1, look: 'landmark' };
    sp['door-a'] = { x: -14, z: -43.2, yaw: 0, look: 'door-a' };
    sp['corridor-a'] = { x: -14, z: -50.0, yaw: Math.PI, look: 'corridor' };
    sp.corridor = { x: 46, z: -14, yaw: 0, look: 'corridor' };
    sp.base = { ...this.base.respawn };
    sp['base-interior'] = { x: 50.6, z: 0.2, yaw: -Math.PI / 2 + 0.35 };
    sp.exit2 = { x: 46, z: 30.0, yaw: Math.PI };
    sp.exit = { x: 46, z: 36.0, yaw: Math.PI };
    sp.bay = { x: 28.0, z: -34.0, yaw: 0.6 };
    for (const t of Object.keys(rooms)) {
      const r = rooms[t];
      sp[t] = { x: r.center.x, z: r.center.z + 0.4, yaw: 0 };
    }
    this.debugSpots = sp;
  }

}

export function createLevel1(seed) {
  return new Level1Layout(seed);
}
