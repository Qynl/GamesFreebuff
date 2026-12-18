import { clamp, hash2, mulberry32 } from '../core/utils.js';
import { CELL, CHUNK, CHUNK_CELLS, WALL_T, cellKey, edgeFor, adjacentCells } from './level0.js';

// Level 2 — "Abandoned Utility Halls" (Backrooms Wiki, level-2; alias "Pipe
// Dreams"). This module is self-contained: its own layout, its own palette and
// chunk builder (l2* modules), its own textures and atmosphere. It shares only
// the engine grid and collision helpers with the rest of the game.
//
// Per the wiki: tight, chalky maintenance tunnels of dirtied concrete and
// muddy brown brick; floor-to-ceiling machinery and pipes; sparse buzzing
// fluorescents (white or orange) with violet emergency lamps in brownouts;
// steel doors, mostly locked; flatbed trolleys, oil drums and boxes; hot steam
// tunnels, cool vent passages, the old B.N.T.G. tramway and the abandoned
// Aiding Stragglers camp. A red fire exit at the edge of the tram terminus
// leads to Level 3, the Electrical Station.

export const L2_H = 2.75;        // lower ceiling than Level 1: tighter tunnels
export const L2_WALL_T = WALL_T; // engine collision thickness

const ekey = (kind, k, i) => `${kind}:${k}:${i}`;
const cellCenter = (cx, cz) => ({ x: (cx + 0.5) * CELL, z: (cz + 0.5) * CELL });

export const L2_ZONE_NAMES = {
  arrival: 'THE ARRIVAL',
  tunnel: 'UTILITY TUNNEL',
  junction: 'TUNNEL JUNCTION',
  brick: 'BRICK PASSAGE',
  hot: 'STEAM TUNNEL',
  pump: 'PUMP ROOM',
  cool: 'VENT PASSAGE',
  brownout: 'BROWNOUT TUNNEL',
  storage: 'STORAGE BAY',
  control: 'CONTROL ROOM',
  camp: 'AIDING STRAGGLERS CAMP · SAFE',
  tram: 'TRAM TERMINUS',
  exit3: 'LEVEL 3 EXIT',
};

// ---- room rectangles (in grid cells) ---------------------------------------
export const L2_PUMP_RECT = { x0: -6, x1: -5, z0: 3, z1: 4 };
export const L2_STORAGE_RECT = { x0: 4, x1: 5, z0: 2, z1: 3 };
export const L2_CONTROL_RECT = { x0: 3, x1: 4, z0: 8, z1: 9 };
export const L2_CAMP_RECT = { x0: -2, x1: -1, z0: 4, z1: 6 };
export const L2_TRAM_RECT = { x0: 6, x1: 11, z0: 4, z1: 6 };
export const L2_ARRIVAL_CELL = { x: 0, z: -1 };
export const L2_EXIT_CELL = { x: 13, z: 5 };
export const L2_SPAWN_CELL = { x: 0, z: 0 };

// ---- set-piece tables shared with the geometry builders -------------------
// Coordinates are metres. The layout turns the solid boxes into collision.

export const L2_PUMP = {
  bounds: { minX: -24, maxX: -16, minZ: 12, maxZ: 20 },
  skid: { minX: -22.55, maxX: -20.65, minZ: 15.25, maxZ: 18.85, cx: -21.6, cz: 17.05 },
  cabinet: { x: -17.1, z: 19.42, w: 1.5, d: 0.55, h: 2.1 },
  panel: { x: -20.3, z: 12.44, w: 1.2, d: 0.46, h: 1.8 },
};

export const L2_STORAGE = {
  bounds: { minX: 16, maxX: 24, minZ: 8, maxZ: 16 },
  shelf: { x0: 17.0, x1: 22.4, z: 8.24, depth: 0.62, h: 2.0 },
  trolleys: [
    { x: 19.2, z: 14.55, yaw: 0 },
    { x: 20.2, z: 10.2, yaw: 0 },
  ],
  pallet: { x: 21.0, z: 15.35, w: 1.15, d: 0.6, h: 1.05 },
  drums: [
    { x: 23.15, z: 15.2 },
    { x: 22.5, z: 15.3 },
    { x: 22.85, z: 14.65 },
  ],
};

export const L2_CAMP = {
  bounds: { minX: -8, maxX: 0, minZ: 16, maxZ: 28 },
  cots: [18.2, 20.6, 23.0, 25.4].map((z) => ({ x: -7.25, z })),
  table: { x: -4.3, z: 17.15, w: 2.2, d: 0.8 },
  lanternTable: { x: -4.85, z: 21.6, w: 0.85, d: 1.4 },
  board: { x: -4.3, z: 27.8, w: 3.3, h: 1.65, y: 1.62 },
  locker: { x: -1.0, z: 26.9, w: 1.0, d: 0.6, h: 1.9 },
};

export const L2_CONTROL = {
  bounds: { minX: 12, maxX: 20, minZ: 32, maxZ: 40 },
  desk: { x: 15.7, z: 32.58, w: 5.6, d: 0.82, top: 0.78 },
  racks: [
    { x: 19.48, z: 35.0 },
    { x: 19.48, z: 36.4 },
    { x: 19.48, z: 37.8 },
  ],
  console: { x: 14.4, z: 37.5, w: 2.3, d: 0.82, top: 0.92 },
};

export const L2_FAN = { x: 10, z: 43.58, y: 1.42, r: 1.02 };

export const L2_TRAM = {
  bounds: { minX: 24, maxX: 48, minZ: 16, maxZ: 28 },
  railX0: 26.6,
  railX1: 46.8,
  railZ: [21.3, 22.3],
  loco: { minX: 31.8, maxX: 36.2, minZ: 20.8, maxZ: 22.8, cx: 34.0, cz: 21.8 },
  wagons: [
    { minX: 36.8, maxX: 41.0, minZ: 20.8, maxZ: 22.8, cx: 38.9, cz: 21.8, cargo: 'crates' },
    { minX: 41.6, maxX: 45.6, minZ: 20.8, maxZ: 22.8, cx: 43.6, cz: 21.8, cargo: 'pipes' },
  ],
  stop: { minX: 46.35, maxX: 47.0, minZ: 20.85, maxZ: 22.75 },
  columns: [
    { x: 27.4, z: 17.2 }, { x: 33.0, z: 17.2 }, { x: 38.6, z: 17.2 }, { x: 44.2, z: 17.2 },
    { x: 27.4, z: 26.8 }, { x: 33.0, z: 26.8 }, { x: 38.6, z: 26.8 }, { x: 44.2, z: 26.8 },
  ],
};

// Tunnel machines that line the walls. `cell` and `side` let the wall dresser
// skip doors behind them; w/d are the final footprint in metres.
export const L2_MACHINES = [
  { id: 'm-elec-01', kind: 'electrical', x: 3.62, z: 6.2, w: 0.6, d: 1.6, h: 2.35, side: 1, cell: [0, 1] },
  { id: 'm-cab-02', kind: 'cabinet', x: 0.4, z: 9.6, w: 0.52, d: 1.3, h: 2.2, side: 3, cell: [0, 2] },
  { id: 'm-cab-03', kind: 'cabinet', x: 5.6, z: 12.44, w: 1.7, d: 0.58, h: 2.35, side: 0, cell: [1, 3] },
  { id: 'm-valve-04', kind: 'valvebank', x: 13.6, z: 12.46, w: 1.4, d: 0.6, h: 2.2, side: 0, cell: [3, 3] },
  { id: 'm-cab-05', kind: 'cabinet', x: 8.4, z: 17.8, w: 0.52, d: 1.4, h: 2.2, side: 3, cell: [2, 4] },
  { id: 'm-boiler-06', kind: 'boiler', x: -1.8, z: 15.54, w: 1.6, d: 0.6, h: 2.3, side: 2, cell: [-1, 3] },
  { id: 'm-elec-07', kind: 'electrical', x: -10.0, z: 12.44, w: 1.5, d: 0.58, h: 2.35, side: 0, cell: [-3, 3] },
  { id: 'm-cab-08', kind: 'cabinet', x: -19.58, z: 10.6, w: 0.52, d: 1.4, h: 2.3, side: 3, cell: [-5, 2] },
  { id: 'm-valve-09', kind: 'valvebank', x: -16.4, z: 2.4, w: 0.55, d: 1.5, h: 2.1, side: 1, cell: [-5, 0] },
  { id: 'm-trans-10', kind: 'transformer', x: 18.2, z: 20.46, w: 1.8, d: 0.62, h: 2.25, side: 0, cell: [4, 5] },
  { id: 'm-cab-11', kind: 'cabinet', x: 21.9, z: 23.5, w: 1.4, d: 0.55, h: 2.1, side: 2, cell: [5, 5] },
  { id: 'm-cab-12', kind: 'cabinet', x: 27.65, z: 9.4, w: 0.58, d: 1.5, h: 2.2, side: 1, cell: [6, 2] },
  { id: 'm-cab-13', kind: 'cabinet', x: 50.2, z: 20.46, w: 1.5, d: 0.6, h: 2.15, side: 0, cell: [12, 5] },
];

// Steam leaks and harmless vapour wisps. Wall jets start at `x,z` at the wall
// mouth and shoot along (dx,dz); floor jets rise from a grate. `period` and
// `phase` drive both the hazard cycle and the steam shader, so the visual
// burst and the burn always line up.
export const L2_STEAM_JETS = [
  { id: 'steam-hot-a', kind: 'wall', x: -2.2, z: 12.22, dx: 0, dz: 1, period: 8.5, phase: 0.6, onTime: 1.5, radius: 2.25, damage: 14 },
  { id: 'steam-hot-b', kind: 'floor', x: -6.2, z: 14.2, period: 10.5, phase: 3.4, onTime: 1.9, radius: 2.25, damage: 16 },
  { id: 'steam-hot-c', kind: 'wall', x: -9.6, z: 15.78, dx: 0, dz: -1, period: 9.0, phase: 5.8, onTime: 1.4, radius: 2.1, damage: 14 },
  { id: 'steam-hot-d', kind: 'floor', x: -18.2, z: 9.9, period: 11.0, phase: 2.2, onTime: 1.8, radius: 2.05, damage: 14 },
  { id: 'steam-pump-a', kind: 'floor', x: -20.2, z: 14.2, period: 8.0, phase: 1.4, onTime: 1.6, radius: 2.15, damage: 15 },
  { id: 'wisp-pump', kind: 'wisp', x: -21.6, z: 17.0, y: 2.05, tone: 1 },
  { id: 'wisp-hot', kind: 'wisp', x: -6.2, z: 14.2, y: 0.35, tone: 1 },
  { id: 'wisp-tram', kind: 'wisp', x: 34.4, z: 21.8, y: 2.0, tone: 0.45 },
  { id: 'wisp-cool', kind: 'wisp', x: 10.0, z: 42.6, y: 0.3, tone: 0 },
  { id: 'wisp-tunnel', kind: 'wisp', x: 2.3, z: 9.6, y: 2.1, tone: 0.5 },
  { id: 'wisp-control', kind: 'wisp', x: 19.2, z: 36.4, y: 2.1, tone: 0 },
];

// Supply crates (fixed spots; loom rolls per seed).
const CRATE_SPOTS = [
  [17.6, 12.8], [21.6, 13.2], [23.0, 9.2], [17.2, 15.3],
  [-17.3, 13.0], [-22.8, 13.2],
  [18.4, 39.0],
  [-4.4, 26.6], [-1.6, 24.8],
  [26.4, 25.8], [45.8, 25.9],
  [9.0, 41.0],
];

const NOTE_TEXT_2 = {
  welcome: {
    title: 'LEVEL 2 — ABANDONED UTILITY HALLS',
    tag: 'M.E.G. intake sheet, pinned inside the arrival stub',
    body: `You came down from Level 1. This is Level 2. Some call it Pipe Dreams.\n\nTight maintenance tunnels. Chalky concrete and muddy brick. Pipes on every wall and ceiling, machinery that hums but does not work. The lights are sparse: white, orange, and violet where the wiring has browned out.\n\nThe air is hot near the steam pipes. Steam leaks burst on a timer, so watch the grates and step back when a pipe starts to hiss. Cool vent passages are easier to breathe in, and the old camp still keeps its lamps lit.\n\nWhen you are ready to leave: find the tram terminus and follow the rails east to the red fire exit. It opens on Level 3, the Electrical Station.`,
    sign: '— M.E.G. survey team, L2',
  },
  steam: {
    title: 'HOT PIPES AND STEAM LEAKS',
    tag: 'Oily card tied to a valve wheel',
    body: `The pipes carry something hot. Some areas run at 60 to 100 degrees. The air near a leak can strip paint.\n\nSteam leaks burst on a cycle. When a pipe starts to hiss, it bursts a second later: floor grates blow straight up, wall pipes shoot across the tunnel. Stay out of the white cloud.\n\nA burst scalds you and shakes your nerve. Cool vent passages have the big ducts and the fan; the air there is clean and calm. The camp is safer still.\n\nIf a pipe is already screaming, do not run through it. Wait, count the seconds, then move.`,
    sign: '— maintenance log, L2',
  },
  pump: {
    title: 'PUMP ROOM — NO FLOW',
    tag: 'Clipboard on a control cabinet',
    body: `Four pumps. None of them move a drop.\n\nThe gauges are pinned past red and the tanks are warm to the touch. Whatever the pipes carry, it passes through this room on its way to nowhere. The machines whirr quietly, like they remember how to work and cannot quite do it.\n\nKeep clear of the floor vent while you read this. It bursts from time to time, and the steam is hotter than the tank.`,
    sign: '— former engineer, L2',
  },
  tram: {
    title: 'THE B.N.T.G. TRAMWAY',
    tag: 'Brass plate on the locomotive cab',
    body: `The B.N.T.G. laid narrow-gauge rails through these tunnels to haul freight between their bases and Office Space EL3A. Batteries from other levels powered the locomotives.\n\nAfter the blackout the batteries died and the tram never moved again. The wagons are still loaded.\n\nFollow the rails east. Past the buffer stop the passage turns to the fire exit. It is marked in red, and it leads to Level 3.`,
    sign: '— B.N.T.G. freight roster, L2',
  },
  stragglers: {
    title: 'AIDING STRAGGLERS CAMP',
    tag: 'Painted sign above the noticeboard',
    body: `Between 1995 and 2013 this camp housed people who arrived in the Backrooms with nothing. The Aiding Stragglers fed them, taught them, and sent them out again.\n\nIn 2013 the Hounds came through the tunnels. The M.E.G. tried to help, but the camp was already lost. The Survivors rebuilt the idea somewhere else.\n\nThe cots are still here. The lamps still burn. Nothing hunts you inside this room. Rest, drink, and take what you need from the crates.`,
    sign: '— Aiding Stragglers, 1995–2013',
  },
  brownout: {
    title: 'BROWNOUT TUNNELS',
    tag: 'Taped beside a violet lamp',
    body: `The lights on this level are wired in series. Break one and a whole block goes dark. After the great blackout some sections never came back all the way: the wiring browned out and only the violet emergency lamps still run.\n\nThe machinery is dead here. The pipes are quiet. That is all it is: dark, not haunted. Keep to the violet lamps and follow them to the junction.\n\nYour camcorder light still works if you need it. Nothing in the dark is looking for you down here.`,
    sign: '— M.E.G. electrical survey, L2',
  },
  storage: {
    title: 'STORAGE BAY — CHECK THE TROLLEYS',
    tag: 'Manifest clipped to a shelf',
    body: `Flatbed trolleys, oil drums, boxes of machine parts and supplies. Every crate in this bay came in on the tram.\n\nAlmond Water is rare down here. Most of the pipes are rusted through, and the water in them is not safe. If you find a sealed bottle in a crate, keep it.\n\nTake what you need. The bay is a good place to catch your breath before the hot tunnels.`,
    sign: '— quartermaster, L2',
  },
  cool: {
    title: 'VENT PASSAGE — CLEAN AIR',
    tag: 'Chalked on the fan housing',
    body: `This passage feeds the big exhaust fan at the end. The air is cool and moving.\n\nThe hot tunnels drain your nerve. A minute or two here takes the edge off. If your head is pounding, come back, stand under the duct, and breathe.\n\nThe fan still turns. Nobody knows where it pushes the air. Do not stand close to the grille when the blades slow down.`,
    sign: '— wanderer, no name',
  },
  control: {
    title: 'CONTROL ROOM — STILL LOGGED IN',
    tag: 'Printed beside a humming computer',
    body: `The computers still boot. No network you could name, but the screens show this level as a map: a knot of tunnels with the tram line stitched through it.\n\nOne line repeats on every terminal: "HOT ZONES ARE NOT SAFE. FOLLOW COOL AIR TO THE CAMP."\n\nWe left the machines running. If the screens go violet and the lamps die, the brownout has reached this block. Wait for the steady lamps to come back before you move.`,
    sign: '— M.E.G. signals, L2',
  },
  exit: {
    title: 'FIRE EXIT — LEVEL 3',
    tag: 'Placard beside the red door',
    body: `The red door is unlocked. Beyond it is Level 3, the Electrical Station.\n\nThey say it is louder than this place, and that the walls carry current. The M.E.G. keep a base there. The B.N.T.G. keep their headquarters there.\n\nYou have walked the halls, crossed the rails, and made it to the far end. Whatever is on the other side, you are not staying in the pipes.\n\nOpen the door.`,
    sign: '— M.E.G. waymarker, L2',
  },
};

const SUPPLY_LOOT_2 = [
  { label: 'CANNED FOOD & A TIN OPENER', detail: 'The label is gone. The can is not swollen. It is food.' },
  { label: 'BANDAGES & BURN GEL', detail: 'For the steam, mostly. It cools the skin fast.' },
  { label: 'BATTERIES & A DRY SHIRT', detail: 'Enough charge for the camcorder, and something that does not smell of pipe water.' },
  { label: 'A PIPE WRENCH', detail: 'Heavy. Good for a stuck valve, or for the walk back.' },
  { label: 'A COIL OF COPPER WIRE', detail: 'Stripped from the walls by somebody who knew its worth.' },
];

const JUNK_LOOT_2 = [
  { label: 'A RUSTED VALVE WHEEL', detail: 'The wheel turns. Nothing happens.' },
  { label: 'BURNT-OUT FUSES', detail: 'A whole box of them, every one black inside.' },
  { label: 'OILY RAGS', detail: 'They smell of diesel and hot metal.' },
  { label: 'A CRACKED PRESSURE GAUGE', detail: 'The needle is stuck just past the red line.' },
  { label: 'A DEAD FLASHLIGHT', detail: 'The batteries leaked white crystals into the tube.' },
  { label: 'A TANGLED CABLE', detail: 'You pull it out. It is longer than the box.' },
  { label: 'A KEY WITH NO DOOR', detail: 'Brass, stamped with a number that has worn away.' },
  { label: 'A HANDFUL OF BROKEN GLASS', detail: 'From a bulb. It is still warm.' },
  { label: 'A CHILD\'S RUBBER BOOT', detail: 'Muddy, and far too small for you.' },
];

// 45-degree chamfered steel ribs on the corners of some tunnel cells — the
// wiki's tunnels bend at strict 45 and 90 degree angles.
const CORNER_RIBS = [
  { x: 0, z: 3, corner: 'se' }, { x: -4, z: 3, corner: 'ne' }, { x: 2, z: 5, corner: 'sw' },
  { x: 2, z: 8, corner: 'ne' }, { x: 5, z: 5, corner: 'nw' }, { x: 6, z: 2, corner: 'se' },
  { x: 12, z: 5, corner: 'ne' }, { x: -5, z: 1, corner: 'nw' }, { x: -1, z: -1, corner: 'sw' },
];

export class Level2Layout {
  constructor(seed = 0x2b7e1516) {
    this.id = 'level2';
    this.number = 2;
    this.seed = seed >>> 0;
    this.name = 'Abandoned Utility Halls';
    this.alias = 'Pipe Dreams';
    this.cellSize = CELL;
    this.chunkSize = CHUNK;
    this.chunkCells = CHUNK_CELLS;
    this.wallHeight = L2_H;
    this.wallThickness = WALL_T;
    this.tile = 0.5;
    this.description = 'Class 3 · Unsafe · Hot pipes and dead machinery';
    this.initialZone = 'arrival';

    this.openEdges = new Set();
    this.portals = new Map();
    this.holes = new Map();
    this.sites = new Map();
    this.solidProps = [];
    this.dynamicProps = [];
    this.machines = L2_MACHINES.slice();
    this.steamJets = L2_STEAM_JETS.map((j) => ({ ...j, harmful: j.kind !== 'wisp' }));
    this.cornerRibs = CORNER_RIBS;
    this.lockedDoorHints = new Map(); // "v:k:i:sign" -> { style }
    this.crates = [];
    this.notes = [];
    this.bottles = [];
    this.extraFixtures = new Map();
    this.chunks = new Set();
    this.route = [];
    this.dirsAlong = [];

    this._rng = mulberry32((this.seed ^ 0x6b2c9a41) >>> 0);
    this._buildMap();
    this._buildProps();
    this._buildCrates();
    this._buildItems();
    this._buildExtras();
    this._buildSignalMaps();
    this._buildDebugSpots();
  }

  // ---- map plan -------------------------------------------------------------

  _setType(cx, cz, type) {
    this.sites.set(cellKey(cx, cz), { type });
    this.chunks.add(`${Math.floor(cx / CHUNK_CELLS)},${Math.floor(cz / CHUNK_CELLS)}`);
  }

  _link(a, b) {
    if (a.x === b.x) {
      this.openEdges.add(ekey('h', Math.max(a.z, b.z), a.x));
    } else {
      this.openEdges.add(ekey('v', Math.max(a.x, b.x), a.z));
    }
  }

  _tunnel(type, cells) {
    for (const [cx, cz] of cells) {
      const cur = this.cellType(cx, cz);
      if (cur === 'void' || type !== 'tunnel') this._setType(cx, cz, type);
    }
    for (let i = 1; i < cells.length; i++) {
      this._link({ x: cells[i - 1][0], z: cells[i - 1][1] }, { x: cells[i][0], z: cells[i][1] });
    }
  }

  _room(type, r) {
    for (let cz = r.z0; cz <= r.z1; cz++) {
      for (let cx = r.x0; cx <= r.x1; cx++) this._setType(cx, cz, type);
    }
    for (let cz = r.z0; cz <= r.z1; cz++) {
      for (let cx = r.x0; cx <= r.x1; cx++) {
        if (cx < r.x1) this._link({ x: cx, z: cz }, { x: cx + 1, z: cz });
        if (cz < r.z1) this._link({ x: cx, z: cz }, { x: cx, z: cz + 1 });
      }
    }
  }

  _door(id, a, b, def) {
    const key = a.x === b.x
      ? ekey('h', Math.max(a.z, b.z), a.x)
      : ekey('v', Math.max(a.x, b.x), a.z);
    const [kind, k, i] = key.split(':');
    this.openEdges.add(key);
    this.portals.set(key, { id, kind, k: Number(k), i: Number(i), ...def });
    return key;
  }

  _buildMap() {
    // Arrival stub and first spine, heading south.
    this._setType(0, -1, 'arrival');
    this._setType(0, 0, 'tunnel');
    this._setType(0, 1, 'tunnel');
    this._setType(0, 2, 'tunnel');
    this._setType(0, 3, 'junction');
    this._link({ x: 0, z: -1 }, { x: 0, z: 0 });
    this._link({ x: 0, z: 0 }, { x: 0, z: 1 });
    this._link({ x: 0, z: 1 }, { x: 0, z: 2 });
    this._link({ x: 0, z: 2 }, { x: 0, z: 3 });

    // West: hot steam line to the pump room junction.
    this._tunnel('hot', [[-1, 3], [-2, 3], [-3, 3]]);
    this._setType(-4, 3, 'junction');
    this._link({ x: -3, z: 3 }, { x: -4, z: 3 });
    this._link({ x: 0, z: 3 }, { x: -1, z: 3 });

    // Pump room and its north exit.
    this._room('pump', L2_PUMP_RECT);
    this._door('pump-west', { x: -4, z: 3 }, { x: -5, z: 3 }, { type: 'steel', width: 1.5, height: 2.2, leaf: 'grey', open: true });
    this._door('pump-north', { x: -5, z: 2 }, { x: -5, z: 3 }, { type: 'steel', width: 1.45, height: 2.15, leaf: 'cream', open: true });

    // North brick loop back to the arrival stub.
    this._tunnel('hot', [[-5, 2]]);
    this._tunnel('brick', [[-5, 1], [-5, 0], [-5, -1], [-4, -1]]);
    this._link({ x: -5, z: 2 }, { x: -5, z: 1 });
    this._link({ x: -5, z: -1 }, { x: -4, z: -1 });
    this._tunnel('brownout', [[-3, -1]]);
    this._tunnel('brick', [[-2, -1]]);
    this._tunnel('tunnel', [[-1, -1]]);
    this._link({ x: -4, z: -1 }, { x: -3, z: -1 });
    this._link({ x: -3, z: -1 }, { x: -2, z: -1 });
    this._link({ x: -2, z: -1 }, { x: -1, z: -1 });
    this._link({ x: -1, z: -1 }, { x: 0, z: -1 });

    // East from the first junction: storage bay.
    this._tunnel('tunnel', [[1, 3]]);
    this._setType(2, 3, 'junction');
    this._setType(3, 3, 'tunnel');
    this._link({ x: 0, z: 3 }, { x: 1, z: 3 });
    this._link({ x: 1, z: 3 }, { x: 2, z: 3 });
    this._link({ x: 2, z: 3 }, { x: 3, z: 3 });
    this._room('storage', L2_STORAGE_RECT);
    this._door('storage-west', { x: 3, z: 3 }, { x: 4, z: 3 }, { type: 'steel', width: 1.6, height: 2.2, leaf: 'grey', open: true });
    // Second exit of the storage bay, through a brownout stub to the tram hall.
    this._tunnel('brownout', [[6, 2], [6, 3]]);
    this._door('storage-east', { x: 5, z: 2 }, { x: 6, z: 2 }, { type: 'steel', width: 1.4, height: 2.15, leaf: 'cream', open: true });

    // South from the storage junction to the second junction.
    this._tunnel('tunnel', [[2, 4]]);
    this._setType(2, 5, 'junction');
    this._link({ x: 2, z: 3 }, { x: 2, z: 4 });
    this._link({ x: 2, z: 4 }, { x: 2, z: 5 });

    // South: cool vent line, control room, dead-end fan.
    this._tunnel('cool', [[2, 6], [2, 7]]);
    this._setType(2, 8, 'junction');
    this._tunnel('cool', [[2, 9], [2, 10]]);
    this._link({ x: 2, z: 5 }, { x: 2, z: 6 });
    this._link({ x: 2, z: 7 }, { x: 2, z: 8 });
    this._link({ x: 2, z: 8 }, { x: 2, z: 9 });
    this._room('control', L2_CONTROL_RECT);
    this._door('control', { x: 2, z: 8 }, { x: 3, z: 8 }, { type: 'steel', width: 1.45, height: 2.15, leaf: 'grey', open: true });

    // West from the second junction: the Aiding Stragglers camp.
    this._tunnel('tunnel', [[1, 5], [0, 5]]);
    this._link({ x: 2, z: 5 }, { x: 1, z: 5 });
    this._room('camp', L2_CAMP_RECT);
    this._door('camp', { x: 0, z: 5 }, { x: -1, z: 5 }, { type: 'timber', width: 1.5, height: 2.2, leaf: 'wood', open: true });

    // East from the second junction: brownout tunnel into the tram terminus.
    this._tunnel('tunnel', [[3, 5]]);
    this._tunnel('brownout', [[4, 5], [5, 5]]);
    this._link({ x: 2, z: 5 }, { x: 3, z: 5 });
    this._room('tram', L2_TRAM_RECT);
    this._link({ x: 5, z: 5 }, { x: 6, z: 5 });
    // brownout stub from the storage bay down into the tram hall
    this._link({ x: 6, z: 3 }, { x: 6, z: 4 });

    // East: exit passage and the fire exit to Level 3.
    this._tunnel('brownout', [[12, 5]]);
    this._setType(L2_EXIT_CELL.x, L2_EXIT_CELL.z, 'exit3');
    this._link({ x: 11, z: 5 }, { x: 12, z: 5 });
    this._link({ x: 12, z: 5 }, { x: L2_EXIT_CELL.x, z: L2_EXIT_CELL.z });

    // Spawn: arrival stub, looking south into the tunnels.
    const sp = cellCenter(L2_SPAWN_CELL.x, L2_SPAWN_CELL.z);
    this.spawn = { cell: { ...L2_SPAWN_CELL }, x: sp.x, z: sp.z, yaw: Math.PI };
    this.exit = {
      type: 'level3',
      level: 'level3',
      name: 'Electrical Station',
      cell: { ...L2_EXIT_CELL },
      x: 54.9, z: 22.0,
      edge: { kind: 'v', k: L2_EXIT_CELL.x + 1, i: L2_EXIT_CELL.z },
      door: { x: (L2_EXIT_CELL.x + 1) * CELL, z: (L2_EXIT_CELL.z + 0.5) * CELL },
    };
    this.camp = {
      rect: { ...L2_CAMP_RECT },
      bounds: { minX: L2_CAMP_RECT.x0 * CELL, maxX: (L2_CAMP_RECT.x1 + 1) * CELL, minZ: L2_CAMP_RECT.z0 * CELL, maxZ: (L2_CAMP_RECT.z1 + 1) * CELL },
      respawn: { x: -0.9, z: 22.0, yaw: Math.PI / 2 },
      label: 'Aiding Stragglers Camp',
    };
    this.steam = { exhaust: { x: 10, z: 42.6 } };

    // Locked-door hints (decorative doors on closed walls): deterministic subset.
    this._planLockedDoors();
  }

  _planLockedDoors() {
    // A few hand-picked sealed doors that tell a story, plus hashed extras in
    // the wall builder. Keyed by "kind:k:i:sign" (sign = side the face looks).
    const add = (kind, k, i, sign, style) => this.lockedDoorHints.set(`${kind}:${k}:${i}:${sign}`, { style });
    // Sealed void door on the tram hall's north wall.
    add('h', 4, 8, 1, 'void');
    // Brick passage: a chained cream door on the outer wall.
    add('v', -5, 0, 1, 'cream');
    // Pump room: plain grey door on the west wall.
    add('v', -6, 4, 1, 'grey');
    // Cool dead end: service door beside the fan.
    add('v', 3, 10, -1, 'cream');
    // Brownout corridor to the exit: black window door on the south wall.
    add('h', 6, 12, -1, 'void');
  }

  // ---- collision props ------------------------------------------------------

  _addSolid(minX, maxX, minZ, maxZ, kind) {
    this.solidProps.push({ minX, maxX, minZ, maxZ, kind });
  }

  _buildProps() {
    for (const m of this.machines) {
      this._addSolid(m.x - m.w / 2 - 0.02, m.x + m.w / 2 + 0.02, m.z - m.d / 2 - 0.02, m.z + m.d / 2 + 0.02, `machine-${m.kind}`);
    }
    // Pump room.
    this._addSolid(L2_PUMP.skid.minX, L2_PUMP.skid.maxX, L2_PUMP.skid.minZ, L2_PUMP.skid.maxZ, 'pumpSkid');
    this._addSolid(L2_PUMP.cabinet.x - L2_PUMP.cabinet.w / 2, L2_PUMP.cabinet.x + L2_PUMP.cabinet.w / 2, L2_PUMP.cabinet.z - L2_PUMP.cabinet.d / 2, L2_PUMP.cabinet.z + L2_PUMP.cabinet.d / 2, 'cabinet');
    this._addSolid(L2_PUMP.panel.x - L2_PUMP.panel.w / 2, L2_PUMP.panel.x + L2_PUMP.panel.w / 2, L2_PUMP.panel.z - L2_PUMP.panel.d / 2, L2_PUMP.panel.z + L2_PUMP.panel.d / 2, 'cabinet');
    // Storage bay.
    const st = L2_STORAGE;
    this._addSolid(st.shelf.x0, st.shelf.x1, st.shelf.z, st.shelf.z + st.shelf.depth, 'shelf');
    for (const t of st.trolleys) this._addSolid(t.x - 1.0, t.x + 1.0, t.z - 0.48, t.z + 0.48, 'trolley');
    this._addSolid(st.pallet.x - st.pallet.w / 2, st.pallet.x + st.pallet.w / 2, st.pallet.z - st.pallet.d / 2, st.pallet.z + st.pallet.d / 2, 'crates');
    for (const d of st.drums) this._addSolid(d.x - 0.34, d.x + 0.34, d.z - 0.34, d.z + 0.34, 'drum');
    // Camp.
    const cp = L2_CAMP;
    for (const c of cp.cots) this._addSolid(c.x - 0.5, c.x + 0.5, c.z - 1.02, c.z + 1.02, 'cot');
    this._addSolid(cp.table.x - cp.table.w / 2, cp.table.x + cp.table.w / 2, cp.table.z - cp.table.d / 2, cp.table.z + cp.table.d / 2, 'table');
    this._addSolid(cp.lanternTable.x - cp.lanternTable.w / 2, cp.lanternTable.x + cp.lanternTable.w / 2, cp.lanternTable.z - cp.lanternTable.d / 2, cp.lanternTable.z + cp.lanternTable.d / 2, 'table');
    this._addSolid(cp.locker.x - cp.locker.w / 2, cp.locker.x + cp.locker.w / 2, cp.locker.z - cp.locker.d / 2, cp.locker.z + cp.locker.d / 2, 'locker');
    // Control room.
    const ct = L2_CONTROL;
    this._addSolid(ct.desk.x - ct.desk.w / 2, ct.desk.x + ct.desk.w / 2, ct.desk.z - ct.desk.d / 2, ct.desk.z + ct.desk.d / 2, 'desk');
    for (const r of ct.racks) this._addSolid(r.x - 0.32, r.x + 0.32, r.z - 0.56, r.z + 0.56, 'rack');
    this._addSolid(ct.console.x - ct.console.w / 2, ct.console.x + ct.console.w / 2, ct.console.z - ct.console.d / 2, ct.console.z + ct.console.d / 2, 'desk');
    // Tram terminus.
    const tr = L2_TRAM;
    this._addSolid(tr.loco.minX, tr.loco.maxX, tr.loco.minZ, tr.loco.maxZ, 'loco');
    for (const w of tr.wagons) this._addSolid(w.minX, w.maxX, w.minZ, w.maxZ, 'wagon');
    this._addSolid(tr.stop.minX, tr.stop.maxX, tr.stop.minZ, tr.stop.maxZ, 'buffer');
    for (const c of tr.columns) this._addSolid(c.x - 0.19, c.x + 0.19, c.z - 0.19, c.z + 0.19, 'column');
  }

  // ---- supply crates --------------------------------------------------------

  _buildCrates() {
    const seed = this.seed;
    CRATE_SPOTS.forEach(([x, z], i) => {
      const r = hash2(i * 13 + 1, i * 7 + 3, (seed ^ 0x4a2f1b7) >>> 0);
      const r2 = hash2(i * 5 + 2, i * 11 + 4, (seed ^ 0x1d8e3c65) >>> 0);
      let kind, loot;
      if (r < 0.44) {
        kind = 'almond';
        loot = { kind, label: 'ALMOND WATER', detail: 'A sealed plastic bottle. The fluid inside is clear and faintly warm.' };
      } else if (r < 0.7) {
        kind = 'supply';
        loot = { kind, ...SUPPLY_LOOT_2[Math.floor(r2 * SUPPLY_LOOT_2.length) % SUPPLY_LOOT_2.length] };
      } else {
        kind = 'junk';
        loot = { kind, ...JUNK_LOOT_2[Math.floor(r2 * JUNK_LOOT_2.length) % JUNK_LOOT_2.length] };
      }
      const crate = {
        id: `l2-crate-${i + 1}`,
        index: i,
        x, z,
        yaw: (hash2(i, 57, (seed ^ 0x6b2c9a41) >>> 0) - 0.5) * 0.8,
        kind,
        loot,
        active: true,
        opened: false,
        size: 0.62,
      };
      crate.spawn = { x, yaw: crate.yaw };
      this.crates.push(crate);
    });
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

  // ---- notes and bottles ----------------------------------------------------

  _buildItems() {
    const rng = mulberry32((this.seed ^ 0x51f0a3) >>> 0);
    const addNote = (id, x, z, extra = {}) => {
      this.notes.push({
        id: `l2-${id}`,
        ...NOTE_TEXT_2[id],
        x, z,
        y: extra.y ?? 0.015,
        yaw: extra.yaw ?? rng() * Math.PI * 2,
        variant: this.notes.length % 3,
      });
    };
    const addBottle = (id, x, y, z, yaw = rng() * Math.PI * 2) => {
      this.bottles.push({ id: `l2-${id}`, x, y, z, yaw });
    };

    addNote('welcome', 2.9, 1.25, { yaw: 0.3 });
    addNote('steam', -5.3, 13.1, { yaw: -0.4 });
    addNote('pump', -18.3, 19.3, { yaw: 0.15 });
    addNote('tram', 30.4, 19.3, { yaw: -0.2 });
    addNote('stragglers', L2_CAMP.table.x - 0.35, L2_CAMP.table.z, { y: 0.81, yaw: 0.1 });
    addNote('brownout', 18.7, 21.1, { yaw: 0.5 });
    addNote('storage', 21.4, 13.0, { yaw: 0.8 });
    addNote('cool', 9.1, 42.4, { yaw: -0.5 });
    addNote('control', L2_CONTROL.desk.x - 1.15, L2_CONTROL.desk.z, { y: L2_CONTROL.desk.top + 0.018, yaw: 0.12 });
    addNote('exit', 53.2, 23.1, { yaw: 0.3 });

    addBottle('arrival', 1.2, 0.0, 2.9);
    addBottle('storage-trolley', 19.2, 0.43, 14.3);
    addBottle('pump', -17.4, 0.0, 18.6);
    addBottle('camp-table', L2_CAMP.table.x + 0.55, 0.81, L2_CAMP.table.z + 0.08);
    addBottle('control', L2_CONTROL.desk.x + 1.25, L2_CONTROL.desk.top + 0.005, L2_CONTROL.desk.z);
    addBottle('tram', 39.1, 0.56, 21.55);
    addBottle('cool', 10.9, 0.0, 42.6);
    addBottle('exit', 54.5, 0.0, 23.35);
    this.noteCount = this.notes.length;
  }

  // ---- fixtures (pools of light) -------------------------------------------

  _addExtra(x, z, def) {
    const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL);
    const key = cellKey(cx, cz);
    if (!this.extraFixtures.has(key)) this.extraFixtures.set(key, []);
    this.extraFixtures.get(key).push({
      x, z,
      y: def.y ?? L2_H - 0.12,
      rot: def.rot ?? 0,
      mode: def.mode ?? 1,
      sign: !!def.sign,
      seed: hash2(Math.round(x * 7.3), Math.round(z * 5.9), (this.seed ^ 0x2468ace1) >>> 0),
      cellX: cx, cellZ: cz,
      type: this.cellType(cx, cz),
    });
  }

  _buildExtras() {
    // Camp: three hanging warm bulbs over the cots and the lantern table.
    for (const [x, z] of [[-6.0, 18.4], [-4.2, 22.2], [-5.8, 25.2]]) {
      this._addExtra(x, z, { y: 2.12, mode: 3, rot: 0, sign: true, hang: true });
    }
    // Pump room: two extra orange lamps low over the skid and the door.
    this._addExtra(-21.4, 16.8, { y: 2.36, mode: 3, rot: 1 });
    this._addExtra(-17.8, 14.2, { y: 2.36, mode: 3, rot: 0 });
    // Control room: one steady cold lamp over the secondary console.
    this._addExtra(15.6, 37.2, { y: 2.4, mode: 1, rot: 0 });
    // Tram hall: industrial orange lamps high over the rails.
    for (const x of [28.6, 35.4, 42.2]) {
      this._addExtra(x, 20.0, { y: 2.42, mode: 3, rot: 0 });
      this._addExtra(x + 1.4, 24.0, { y: 2.42, mode: rngBool(x) ? 3 : 2, rot: 0 });
    }
    // Storage bay: steady warm bats over each aisle.
    this._addExtra(18.6, 12.4, { y: 2.42, mode: 1, rot: 0 });
    this._addExtra(21.8, 11.0, { y: 2.42, mode: 1, rot: 0 });
    // Exit vestibule: red lamp over the fire door.
    this._addExtra(54.2, 22.0, { y: 2.22, mode: 6, rot: 1, sign: true });
    // Cool dead end: fan glow.
    this._addExtra(10.0, 42.6, { y: 2.3, mode: 4, rot: 0 });
  }

  fixturesForCell(cx, cz) {
    const out = [];
    const type = this.cellType(cx, cz);
    if (type === 'void') return out;
    const seed = this.seed;
    const x0 = cx * CELL, z0 = cz * CELL;
    const r = hash2(cx * 7 + 1, cz * 11 + 3, (seed ^ 0x2c1b3c6d) >>> 0);
    const r2 = hash2(cx * 13 + 5, cz * 5 + 9, (seed ^ 0x297a2d39) >>> 0);
    const alongX = this.isOpenEdge('v', cx, cz) || this.isOpenEdge('v', cx + 1, cz);
    const push = (x, z, y, rot, mode) => out.push({
      x, z, y, rot, mode, sign: false,
      seed: hash2(Math.round(x * 5.1), Math.round(z * 7.3), (seed ^ 0x13579bdf) >>> 0),
      cellX: cx, cellZ: cz, type,
    });
    const cxw = x0 + 2, czw = z0 + 2;
    if (type === 'arrival') {
      push(cxw, czw, L2_H - 0.12, 1, 1);
    } else if (type === 'tunnel') {
      if (r < 0.76) {
        const mode = r2 < 0.16 ? 0 : r2 < 0.44 ? 2 : 1;
        push(cxw + (alongX ? 0 : (r2 - 0.5) * 0.6), czw + (alongX ? (r2 - 0.5) * 0.6 : 0), L2_H - 0.12, alongX ? 0 : 1, mode);
      }
    } else if (type === 'junction') {
      push(cxw, czw, L2_H - 0.12, alongX ? 0 : 1, r2 < 0.3 ? 3 : 1);
    } else if (type === 'brick') {
      // Sparse lamps, but never a pitch-black brick cell: dim orange fallback.
      push(cxw, czw, L2_H - 0.12, alongX ? 0 : 1, r < 0.62 ? (r2 < 0.3 ? 0 : 1) : 2);
    } else if (type === 'hot') {
      if (r < 0.84) push(cxw, czw, L2_H - 0.12, alongX ? 0 : 1, r2 < 0.18 ? 2 : 3);
    } else if (type === 'pump') {
      if (((cx + cz) & 1) === 0) push(cxw, czw, L2_H - 0.12, cz & 1 ? 0 : 1, 3);
    } else if (type === 'cool') {
      if (r < 0.9) push(cxw, czw, L2_H - 0.12, alongX ? 0 : 1, r2 < 0.2 ? 0 : 4);
    } else if (type === 'brownout') {
      // Brownouts always keep at least one violet emergency lamp.
      push(cxw, czw, L2_H - 0.14, alongX ? 0 : 1, 5);
    } else if (type === 'storage') {
      push(cxw + (r - 0.5) * 0.8, czw + (r2 - 0.5) * 0.8, L2_H - 0.12, 0, r < 0.22 ? 0 : r < 0.46 ? 2 : 1);
    } else if (type === 'control') {
      push(cxw, czw, L2_H - 0.12, 0, cx === 3 && cz === 8 ? 2 : 1);
    } else if (type === 'tram') {
      if (r < 0.8) push(cxw, czw, 2.4, 0, r2 < 0.2 ? 0 : r2 < 0.4 ? 2 : 3);
    } else if (type === 'exit3') {
      push(x0 + 3.1, czw, 2.2, 1, 6);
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

  holeAt() {
    return null;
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
    return this.cellType(cx, cz) === 'camp';
  }

  // Machine standing against one wall of a cell, if any (used by the wall
  // dresser so sealed doors do not get drawn behind machinery).
  machineOnWall(cx, cz, side) {
    for (const m of this.machines) {
      if (m.cell[0] === cx && m.cell[1] === cz && m.side === side) return m;
    }
    return null;
  }

  lockedDoorHint(kind, k, i, sign) {
    return this.lockedDoorHints.get(`${kind}:${k}:${i}:${sign}`) || null;
  }

  _buildSignalMaps() {
    const map = new Map();
    const queue = [{ x: this.exit.cell.x, z: this.exit.cell.z, d: 0 }];
    map.set(cellKey(this.exit.cell.x, this.exit.cell.z), 0);
    let head = 0;
    while (head < queue.length) {
      const cur = queue[head++];
      for (let side = 0; side < 4; side++) {
        const e = edgeFor(cur.x, cur.z, side);
        if (!this.isOpenEdge(e.kind, e.k, e.i)) continue;
        const adj = adjacentCells(e.kind, e.k, e.i);
        const nx = adj[0].x === cur.x && adj[0].z === cur.z ? adj[1].x : adj[0].x;
        const nz = adj[0].x === cur.x && adj[0].z === cur.z ? adj[1].z : adj[0].z;
        if (this.cellType(nx, nz) === 'void') continue;
        const key = cellKey(nx, nz);
        if (map.has(key)) continue;
        map.set(key, cur.d + 1);
        queue.push({ x: nx, z: nz, d: cur.d + 1 });
      }
    }
    this.exitSignal = map;
  }

  signalAt(x, z) {
    const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL);
    const d = this.exitSignal.get(cellKey(cx, cz));
    if (d === undefined) return { strength: 0, steps: null, near: false, target: 'exit' };
    const span = 26;
    return { strength: clamp(1 - d / span), steps: d, near: d <= 3, target: 'exit' };
  }

  _buildDebugSpots() {
    const sp = {};
    sp.spawn = { ...this.spawn, look: 'arrival' };
    sp.arrival = { x: 2.0, z: 1.5, yaw: Math.PI };
    sp.tunnel = { x: 2.0, z: 6.2, yaw: Math.PI };
    sp.hot = { x: -1.8, z: 13.2, yaw: Math.PI / 2 };
    sp.pump = { x: -17.2, z: 14.0, yaw: Math.PI / 2 };
    sp.pumpNorth = { x: -18.0, z: 13.4, yaw: 0 };
    sp.storage = { x: 16.9, z: 13.6, yaw: -Math.PI / 2 };
    sp.storageEast = { x: 22.4, z: 11.2, yaw: -0.9 };
    sp.junction2 = { x: 10.0, z: 22.0, yaw: 0 };
    sp.cool = { x: 10.0, z: 29.2, yaw: Math.PI };
    sp.coolEnd = { x: 10.0, z: 39.4, yaw: Math.PI };
    sp.control = { x: 13.2, z: 34.2, yaw: 2.4 };
    sp.camp = { x: -1.0, z: 22.0, yaw: Math.PI / 2 };
    sp.brownout = { x: 17.0, z: 22.0, yaw: -Math.PI / 2 };
    sp.brick = { x: -18.0, z: 2.2, yaw: 0 };
    sp.tram = { x: 25.6, z: 22.0, yaw: -Math.PI / 2 };
    sp.tramSide = { x: 31.0, z: 25.0, yaw: -0.9 };
    sp.tramEast = { x: 45.0, z: 25.0, yaw: -1.2 };
    sp.exit = { x: 53.0, z: 22.0, yaw: -Math.PI / 2 };
    sp.exitDoor = { x: 54.4, z: 22.0, yaw: -Math.PI / 2 };
    this.debugSpots = sp;
  }
}

function rngBool(n) {
  return (Math.imul(n * 2654435761, 0x9e3779b1) >>> 24) % 2 === 0;
}

export function createLevel2(seed) {
  return new Level2Layout(seed);
}
