import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { isHeroCorridor, mulberry32, type Corridor, type RoadNetwork } from './roads';
import { buildRoadClipIndex, CURB_HEIGHT, settleOffRoads } from './streetscape';
import { buildBusKit, buildHighCarKit, buildTruckKit } from './carModels';

/**
 * traffic.ts
 * ---------
 * Real street traffic for Midtown:
 *
 *  - vehicles drive on directed lanes in the legal New York direction of each
 *    avenue and street, with free-flow speeds, acceleration, braking, safe
 *    following distance and no lane overlap;
 *  - cars stop at red lights, clear yellow lights only when stopping would be
 *    unsafe, never enter a blocked intersection, and turn at intersections
 *    along a curved path onto the crossing street;
 *  - 3-lens traffic signals stand on the corners of every intersection and
 *    change colour with the signal controller in roads.ts; stop lines and
 *    zebra crosswalks are painted as real geometry on the asphalt;
 *  - parked cars and delivery trucks line the curbs, and MTA-style buses run
 *    in the curb lane of the avenues.
 */

export interface TrafficOptions {
  carCount?: number;
  busCount?: number;
  parkedCount?: number;
  seed?: number;
}

export interface TrafficStats {
  cars: number;
  buses: number;
  parkedCars: number;
  trucks: number;
  signals: number;
  crosswalks: number;
  stopLines: number;
  lanes: number;
  vehicles: number;
  instances: number;
}

export interface TrafficDebug {
  vehicles: number;
  cars: number;
  buses: number;
  time: number;
  moving: number;
  stopped: number;
  atRed: number;
  turning: number;
  signals: number;
  sample: Array<{ x: number; z: number; speed: number; corridor: string; dir: number; turn: boolean; red: boolean; gap: number }>;
  closestRed: { speed: number; gap: number; corridor: string; node: number } | null;
  minSpeed: number;
}

/** True when a pedestrian is on the street within `radius` of a world point. */
export type WalkerNear = (x: number, z: number, radius: number) => boolean;

export interface TrafficSystem {
  group: THREE.Group;
  stats: TrafficStats;
  update(dt: number, elapsed: number, nightFactor: number, walkerNear?: WalkerNear | null, focusX?: number, focusZ?: number): void;
  debug(): TrafficDebug;
  dispose(): void;
}

const UP = new THREE.Vector3(0, 1, 0);

function clamp(v: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, v));
}

function mergeParts(parts: THREE.BufferGeometry[], label: string): THREE.BufferGeometry {
  const merged = mergeGeometries(parts, false);
  if (!merged) {
    for (const part of parts) part.dispose();
    throw new Error(`traffic: failed to merge geometry for ${label}`);
  }
  for (const part of parts) part.dispose();
  merged.computeBoundingSphere();
  return merged;
}

function offsetMatrix(x: number, y: number, z: number, sx = 1, sy = 1, sz = 1): THREE.Matrix4 {
  return new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion(), new THREE.Vector3(sx, sy, sz));
}

/* -------------------------------------------------------------------------- */
/* Geometry                                                                   */
/* -------------------------------------------------------------------------- */

function makeCarGeometries(): {
  body: THREE.BoxGeometry;
  cabin: THREE.BufferGeometry;
  wheel: THREE.CylinderGeometry;
  headlight: THREE.BoxGeometry;
  taillight: THREE.BoxGeometry;
  taxiSign: THREE.BoxGeometry;
} {
  const wheel = new THREE.CylinderGeometry(0.34, 0.34, 0.24, 6, 1);
  wheel.rotateZ(Math.PI / 2);
  // Cabin: a box whose roof is pulled in at the top gives a sloped windscreen
  // and rear window (+Z is the front of the car), so cars read as cars, not bricks.
  const cabin = new THREE.BoxGeometry(1.66, 0.62, 2.3);
  const cpos = cabin.attributes.position;
  for (let i = 0; i < cpos.count; i++) {
    if (cpos.getY(i) > 0) {
      const z = cpos.getZ(i);
      cpos.setX(i, cpos.getX(i) * 0.86);
      cpos.setZ(i, z > 0 ? 0.62 : -0.98);
    }
  }
  cabin.computeVertexNormals();
  cabin.computeBoundingSphere();
  return {
    body: new THREE.BoxGeometry(1.9, 0.68, 4.6),
    cabin,
    wheel,
    headlight: new THREE.BoxGeometry(0.36, 0.16, 0.09),
    taillight: new THREE.BoxGeometry(0.36, 0.16, 0.09),
    taxiSign: new THREE.BoxGeometry(0.62, 0.2, 0.26),
  };
}

interface BusGeometries {
  body: THREE.BufferGeometry;
  band: THREE.BufferGeometry;
  windows: THREE.BufferGeometry;
  sign: THREE.BufferGeometry;
  wheel: THREE.CylinderGeometry;
}

function makeBusGeometries(): BusGeometries {
  const body = new THREE.BoxGeometry(2.55, 2.55, 11.6);
  body.translate(0, 1.86, 0);
  const roof = new THREE.BoxGeometry(1.9, 0.2, 3.4);
  roof.translate(0, 3.22, -1.2);
  const mergedBody = mergeParts([body, roof], 'bus body');
  const band = new THREE.BoxGeometry(2.58, 0.86, 11.62);
  band.translate(0, 1.18, 0);
  const winSideL = new THREE.BoxGeometry(0.05, 0.82, 9.6);
  winSideL.translate(1.29, 2.38, -0.4);
  const winSideR = winSideL.clone();
  winSideR.translate(-2.58, 0, 0);
  const winFront = new THREE.BoxGeometry(2.3, 0.86, 0.05);
  winFront.translate(0, 2.42, 5.81);
  const winBack = winFront.clone();
  winBack.translate(0, 0, -11.62);
  const windows = mergeParts([winSideL, winSideR, winFront, winBack], 'bus windows');
  const sign = new THREE.BoxGeometry(1.7, 0.34, 0.05);
  sign.translate(0, 3.02, 5.84);
  const wheel = new THREE.CylinderGeometry(0.48, 0.48, 0.3, 8, 1);
  wheel.rotateZ(Math.PI / 2);
  return { body: mergedBody, band, windows, sign, wheel };
}

function makeSignalGeometries(): {
  pole: THREE.BufferGeometry;
  arm: THREE.BufferGeometry;
  housing: THREE.BufferGeometry;
  lens: THREE.CircleGeometry;
} {
  // Cast-iron fluted pedestal, tapered shaft with a collar ring and a domed cap.
  const poleParts: THREE.BufferGeometry[] = [];
  const pedestal = new THREE.LatheGeometry([
    new THREE.Vector2(0.005, 0), new THREE.Vector2(0.3, 0), new THREE.Vector2(0.3, 0.07), new THREE.Vector2(0.23, 0.12),
    new THREE.Vector2(0.2, 0.3), new THREE.Vector2(0.165, 0.42), new THREE.Vector2(0.118, 0.52),
  ], 8);
  poleParts.push(pedestal);
  const shaft = new THREE.CylinderGeometry(0.078, 0.112, 4.68, 8, 2, true);
  shaft.translate(0, 0.5 + 2.34, 0);
  poleParts.push(shaft);
  for (const y of [1.12, 4.8]) {
    const collar = new THREE.TorusGeometry(y > 4 ? 0.098 : 0.118, y > 4 ? 0.032 : 0.026, 4, 8);
    collar.rotateX(Math.PI / 2);
    collar.translate(0, y, 0);
    poleParts.push(collar);
  }
  const finial = new THREE.SphereGeometry(0.078, 6, 3, 0, Math.PI * 2, 0, Math.PI / 2);
  finial.scale(1, 0.75, 1);
  finial.translate(0, 5.18, 0);
  poleParts.push(finial);
  const mergedPole = mergeParts(poleParts, 'signal pole');
  // Arm runs along local +X with length 1, scaled per pole (round section so the
  // stretch leaves it round): gently tapered mast plus a diagonal brace.
  const armBar = new THREE.CylinderGeometry(0.05, 0.078, 1, 6, 1);
  armBar.rotateZ(-Math.PI / 2);
  armBar.translate(0.5, 4.78, 0);
  const brace = new THREE.CylinderGeometry(0.028, 0.036, 0.86, 6, 1);
  brace.rotateZ(-0.75);
  brace.translate(0.31, 4.47, 0);
  const mergedArm = mergeParts([armBar, brace], 'signal arm');
  // Housing: body, rounded back plate, hanger, and arched visors over each lens.
  const box = new THREE.BoxGeometry(0.44, 1.26, 0.3);
  box.translate(0, 4.14, 0);
  const back = new THREE.BoxGeometry(0.52, 1.36, 0.045);
  back.translate(0, 4.14, -0.155);
  const hanger = new THREE.BoxGeometry(0.12, 0.16, 0.1);
  hanger.translate(0, 4.84, 0.02);
  const hParts: THREE.BufferGeometry[] = [box, back, hanger];
  for (const dy of [0.4, 0, -0.4]) {
    const visor = new THREE.CylinderGeometry(0.172, 0.172, 0.28, 8, 1, true, 0, Math.PI);
    visor.rotateX(Math.PI / 2);
    visor.rotateZ(Math.PI / 2);
    visor.translate(0, 4.14 + dy, 0.29);
    hParts.push(visor);
    // Small hinge lugs on both sides of the door frame.
    for (const sx of [-1, 1]) {
      const lug = new THREE.CylinderGeometry(0.022, 0.022, 0.26, 5, 1);
      lug.rotateX(Math.PI / 2);
      lug.translate(sx * 0.215, 4.14 + dy - 0.12, 0.16);
      hParts.push(lug);
    }
  }
  const mergedHousing = mergeParts(hParts, 'signal housing');
  const lens = new THREE.CircleGeometry(0.135, 16);
  return { pole: mergedPole, arm: mergedArm, housing: mergedHousing, lens };
}

function makeBarGeometry(): THREE.BoxGeometry {
  const g = new THREE.BoxGeometry(1, 0.024, 1);
  g.translate(0, 0.012, 0);
  return g;
}

function makeTruckGeometries(): { cargo: THREE.BufferGeometry; chassis: THREE.BufferGeometry } {
  const box = new THREE.BoxGeometry(2.35, 2.55, 5.2);
  box.translate(0, 2.15, -0.75);
  const cargoDoor = new THREE.BoxGeometry(2.1, 2.1, 0.06);
  cargoDoor.translate(0, 2.1, -3.38);
  const cargo = mergeParts([box, cargoDoor], 'truck cargo');
  const cab = new THREE.BoxGeometry(2.2, 1.75, 1.9);
  cab.translate(0, 1.5, 2.75);
  const hood = new THREE.BoxGeometry(2.15, 0.85, 0.8);
  hood.translate(0, 1.05, 4.05);
  const chassis = new THREE.BoxGeometry(2.2, 0.32, 6.6);
  chassis.translate(0, 0.55, 0.5);
  const parts: THREE.BufferGeometry[] = [cab, hood, chassis];
  for (const zx of [2.9, -2.1]) {
    for (const sx of [-1.02, 1.02]) {
      const wheel = new THREE.CylinderGeometry(0.44, 0.44, 0.28, 8, 1);
      wheel.rotateZ(Math.PI / 2);
      wheel.translate(sx, 0.44, zx);
      parts.push(wheel);
    }
  }
  return { cargo, chassis: mergeParts(parts, 'truck chassis') };
}

/* -------------------------------------------------------------------------- */
/* Simulation types                                                           */
/* -------------------------------------------------------------------------- */

interface Lane {
  corridor: number;
  dir: 1 | -1;
  offset: number;
}

interface TurnState {
  t: number;
  dur: number;
  x0: number;
  z0: number;
  cx: number;
  cz: number;
  x1: number;
  z1: number;
}

interface Vehicle {
  lane: number;
  corridor: number;
  dir: 1 | -1;
  laneOffset: number;
  s: number;
  speed: number;
  desired: number;
  kind: 0 | 1 | 2 | 3; // sedan, taxi, SUV/van, bus
  len: number;
  wid: number;
  hgt: number;
  carSlot: number;
  busSlot: number;
  nodeRef: number;
  turn: TurnState | null;
  rand: number;
  // Rendered pose, computed once per update.
  rx: number;
  rz: number;
  ryaw: number;
  red: boolean;
  gapDbg: number;
}

interface PoleSpec {
  x: number;
  z: number;
  yaw: number;
  armLen: number;
  dirX: number;
  dirZ: number;
  node: number;
  corridor: number; // group a corridor or group b corridor
  group: 0 | 1;
}

interface BarSpec {
  x: number;
  z: number;
  yaw: number;
  len: number;
  wid: number;
}

interface ParkedSpec {
  x: number;
  z: number;
  yaw: number;
  sx: number;
  sy: number;
  sz: number;
  color: number;
}

/* -------------------------------------------------------------------------- */
/* Builder                                                                    */
/* -------------------------------------------------------------------------- */

export function buildTraffic(roads: RoadNetwork, options: TrafficOptions = {}): TrafficSystem {
  const seed = Number.isFinite(options.seed) ? Number(options.seed) : 20261228;
  const rng = mulberry32((seed ^ 0x7a11c) >>> 0);
  const carTarget = clamp(Math.floor(options.carCount ?? 560), 0, 2800);
  const busTarget = clamp(Math.floor(options.busCount ?? 28), 0, 120);
  const parkedTarget = clamp(Math.floor(options.parkedCount ?? 1400), 0, 4000);
  const corridors = roads.corridors;

  const group = new THREE.Group();
  group.name = 'NYC_Traffic';
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const ownGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const ownMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  /* ------------------------------- Lanes --------------------------------- */

  const lanes: Lane[] = [];
  const corridorLanes: number[][] = corridors.map(() => []);
  const laneCars: number[][] = [];
  for (const c of corridors) {
    if (c.oneWay !== 0) {
      for (const offset of c.laneOffsets) {
        const id = lanes.length;
        lanes.push({ corridor: c.id, dir: c.oneWay, offset });
        laneCars.push([]);
        corridorLanes[c.id].push(id);
      }
    } else {
      for (const dir of [1, -1] as const) {
        for (const offset of c.laneOffsets) {
          const id = lanes.length;
          lanes.push({ corridor: c.id, dir, offset });
          laneCars.push([]);
          corridorLanes[c.id].push(id);
        }
      }
    }
  }

  /* ------------------------------ Vehicles ------------------------------- */

  const vehicles: Vehicle[] = [];
  const nodeListByCorridor = roads.nodesByCorridor;

  const corridorWeight = (c: Corridor): number => {
    const base = c.core ? 2.6 : 0.8;
    const hero = isHeroCorridor(c) ? 2.4 : 1;
    const len = clamp(c.len / 700, 0.3, 1.35);
    return base * hero * len;
  };

  const pickCorridor = (pool: Corridor[], weights: number[]): Corridor => {
    let total = 0;
    for (const w of weights) total += w;
    let roll = rng() * total;
    for (let i = 0; i < pool.length; i++) {
      roll -= weights[i];
      if (roll <= 0) return pool[i];
    }
    return pool[pool.length - 1];
  };

  const laneIsFree = (laneId: number, s: number, dir: 1 | -1, len: number): boolean => {
    for (const idx of laneCars[laneId]) {
      const u = vehicles[idx];
      const fd = (u.s - s) * dir;
      if (Math.abs(fd) < len * 0.5 + u.len * 0.5 + 2.0) return false;
    }
    return true;
  };

  const spawnVehicle = (laneId: number, bus: boolean): Vehicle => {
    const lane = lanes[laneId];
    const c = corridors[lane.corridor];
    let s = 6 + rng() * Math.max(1, c.len - 12);
    for (let attempt = 0; attempt < 8 && !laneIsFree(laneId, s, lane.dir, bus ? 11.6 : 5.0); attempt++) {
      s = 6 + rng() * Math.max(1, c.len - 12);
    }
    const roll = rng();
    let kind: Vehicle['kind'];
    let len = 4.6;
    let wid = 1.9;
    let hgt = 0.96 + rng() * 0.08;
    let color = 0;
    if (bus) {
      kind = 3;
      len = 11.6;
      wid = 2.55;
      hgt = 1;
      color = 0xdfe5ea;
    } else if (roll < 0.44) {
      kind = 1;
      len = 4.62;
      hgt = 0.97 + rng() * 0.06;
      color = 0xf2b100;
    } else if (roll < 0.62) {
      kind = 2;
      len = 5.0 + rng() * 0.35;
      wid = 2.0;
      hgt = 1.14 + rng() * 0.12;
    } else {
      kind = 0;
      len = 4.35 + rng() * 0.5;
      wid = 1.84 + rng() * 0.12;
      hgt = 0.94 + rng() * 0.1;
    }
    const palette = [0x111318, 0x111318, 0x0e1014, 0xe7e9ec, 0xb9bec5, 0x8d949c, 0x9d1f28, 0x1b2c48, 0x21252b, 0x3b4a3a];
    if (color === 0) color = palette[Math.floor(rng() * palette.length) % palette.length];
    const speedMul = kind === 3 ? 0.7 : kind === 1 ? 1.07 : kind === 2 ? 0.96 : 0.93 + rng() * 0.18;
    const desired = Math.max(5.5, c.speed * speedMul * (0.9 + rng() * 0.2));
    return {
      lane: laneId,
      corridor: lane.corridor,
      dir: lane.dir,
      laneOffset: lane.offset,
      s,
      speed: desired * 0.55,
      desired,
      kind,
      len,
      wid,
      hgt,
      carSlot: -1,
      busSlot: -1,
      nodeRef: -1,
      turn: null,
      rand: (Math.floor(rng() * 0xffffffff) ^ (vehicles.length * 2654435761)) >>> 0,
      rx: 0,
      rz: 0,
      ryaw: 0,
      red: false,
      gapDbg: 0,
    };
  };

  const nextNodeIndex = (v: Vehicle): number => {
    const list = nodeListByCorridor[v.corridor];
    if (list.length === 0) return -1;
    if (v.dir > 0) {
      let lo = 0;
      let hi = list.length;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (list[mid].s <= v.s + 0.6) lo = mid + 1;
        else hi = mid;
      }
      return lo < list.length ? lo : -1;
    }
    let lo = 0;
    let hi = list.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (list[mid].s < v.s - 0.6) lo = mid + 1;
      else hi = mid;
    }
    return lo - 1 >= 0 ? lo - 1 : -1;
  };

  // Cars: weighted across hero corridors, the core and the rest of Midtown.
  const carCorridorPool = corridors.filter((c) => corridorLanes[c.id].length > 0);
  const carWeights = carCorridorPool.map(corridorWeight);
  for (let i = 0; i < carTarget && carCorridorPool.length > 0; i++) {
    const corridor = pickCorridor(carCorridorPool, carWeights);
    const pool = corridorLanes[corridor.id];
    const laneId = pool[Math.floor(rng() * pool.length) % pool.length];
    const v = spawnVehicle(laneId, false);
    v.carSlot = i;
    vehicles.push(v);
    laneCars[laneId].push(vehicles.length - 1);
  }

  // Buses: curb lane of core avenues only.
  const busCorridorPool = corridors.filter(
    (c) => c.avenue && c.core && c.width >= 13 && corridorLanes[c.id].length > 0 && c.key !== 'Broadway',
  );
  const busWeights = busCorridorPool.map((c) => clamp(c.len / 800, 0.3, 1.3));
  for (let i = 0; i < busTarget && busCorridorPool.length > 0; i++) {
    const corridor = pickCorridor(busCorridorPool, busWeights);
    const pool = corridorLanes[corridor.id];
    // Curb-most lane: the largest positive offset for that corridor/direction.
    let best = pool[0];
    for (const id of pool) {
      if (lanes[id].offset > lanes[best].offset) best = id;
    }
    const v = spawnVehicle(best, true);
    v.busSlot = i;
    vehicles.push(v);
    laneCars[best].push(vehicles.length - 1);
  }
  for (const v of vehicles) {
    v.nodeRef = nextNodeIndex(v);
  }
  const carSlots = carTarget;
  const busSlots = busTarget;
  const carUseCount = vehicles.filter((v) => v.kind !== 3).length;
  const busUseCount = vehicles.filter((v) => v.kind === 3).length;

  /* --------------------------- Car render batches ------------------------- */

  const carBodyMat = ownMat(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3, metalness: 0.48 }));
  const carCabinMat = ownMat(new THREE.MeshStandardMaterial({ color: 0x0e1824, roughness: 0.12, metalness: 0.68 }));
  const wheelMat = ownMat(new THREE.MeshStandardMaterial({ color: 0x0c0d10, roughness: 0.86, metalness: 0.08 }));
  const headlightMat = ownMat(
    new THREE.MeshStandardMaterial({ color: 0x28241c, emissive: 0xfff0d2, emissiveIntensity: 3.2, roughness: 0.28, metalness: 0.1 }),
  );
  const taillightMat = ownMat(
    new THREE.MeshStandardMaterial({ color: 0x2c0709, emissive: 0xff1f2b, emissiveIntensity: 2.4, roughness: 0.3, metalness: 0.1 }),
  );
  const taxiSignMat = ownMat(
    new THREE.MeshStandardMaterial({ color: 0x3b2a04, emissive: 0xffc24a, emissiveIntensity: 2.6, roughness: 0.4, metalness: 0.05 }),
  );
  const carGeo = makeCarGeometries();
  ownGeo(carGeo.body);
  ownGeo(carGeo.cabin);
  ownGeo(carGeo.wheel);
  ownGeo(carGeo.headlight);
  ownGeo(carGeo.taillight);
  ownGeo(carGeo.taxiSign);

  const makeDyn = (geo: THREE.BufferGeometry, mat: THREE.Material, count: number, name: string, castShadow: boolean, colored = false): THREE.InstancedMesh => {
    const mesh = new THREE.InstancedMesh(geo, mat, Math.max(1, count));
    mesh.name = name;
    mesh.castShadow = castShadow;
    mesh.receiveShadow = false;
    mesh.frustumCulled = false;
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    if (count === 0) mesh.count = 0;
    if (colored) mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(Math.max(1, count) * 3).fill(1), 3);
    group.add(mesh);
    return mesh;
  };

  const carBody = makeDyn(carGeo.body, carBodyMat, carSlots, 'traffic-car-bodies', true, true);
  const carCabin = makeDyn(carGeo.cabin, carCabinMat, carSlots, 'traffic-car-cabins', true);
  const carWheels = makeDyn(carGeo.wheel, wheelMat, carSlots * 4, 'traffic-car-wheels', false);
  const carHeads = makeDyn(carGeo.headlight, headlightMat, carSlots * 2, 'traffic-car-headlights', false);
  const carTails = makeDyn(carGeo.taillight, taillightMat, carSlots * 2, 'traffic-car-taillights', false);
  const taxiCount = vehicles.filter((v) => v.kind === 1).length;
  const carTaxiSigns = makeDyn(carGeo.taxiSign, taxiSignMat, taxiCount, 'traffic-taxi-signs', false);
  const taxiSlotOf = new Map<number, number>();
  {
    let t = 0;
    for (const v of vehicles) if (v.kind === 1) taxiSlotOf.set(v.carSlot, t++);
  }
  const colorScratch = new THREE.Color();
  const carPaint: THREE.Color[] = new Array(carSlots);
  const carRim: THREE.Color[] = new Array(carSlots);
  const rimSilvers = [0xc9ced4, 0xbfc4ca, 0xd8dce0, 0xaeb4ba];
  const rimDarks = [0x3a3d42, 0x2a2c30, 0x4a4d52];
  for (const v of vehicles) {
    if (v.kind === 3 || v.carSlot < 0) continue;
    const hex = v.kind === 1
      ? [0xf2b100, 0xffc21a, 0xe6a600, 0xf7bd12][Math.floor(rng() * 4)]
      : [0x111318, 0x111318, 0x0e1014, 0xe7e9ec, 0xb9bec5, 0x8d949c, 0x9d1f28, 0x1b2c48, 0x21252b, 0x2f3a4f, 0x5c1f24][Math.floor(rng() * 11)];
    colorScratch.setHex(hex);
    carBody.setColorAt(v.carSlot, colorScratch);
    carPaint[v.carSlot] = colorScratch.clone();
    carRim[v.carSlot] = new THREE.Color(rng() < 0.72 ? rimSilvers[Math.floor(rng() * rimSilvers.length)] : rimDarks[Math.floor(rng() * rimDarks.length)]);
  }
  if (carBody.instanceColor) carBody.instanceColor.needsUpdate = true;

  /* --------------------- High-detail vehicle batches ---------------------- */

  const hiPaintMat = ownMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xffffff, roughness: 0.34, metalness: 0.5, clearcoat: 0.85, clearcoatRoughness: 0.08, envMapIntensity: 1.2,
    }),
  );
  const hiGlassMat = ownMat(new THREE.MeshStandardMaterial({ color: 0x21364d, roughness: 0.07, metalness: 0.6, envMapIntensity: 1.6 }));
  const hiTaxiMat = ownMat(new THREE.MeshStandardMaterial({ color: 0xf3e8c6, emissive: 0xffd98a, emissiveIntensity: 2.1, roughness: 0.35, metalness: 0.05 }));
  const hiTrimMat = ownMat(new THREE.MeshStandardMaterial({ color: 0x0b0c0e, roughness: 0.72, metalness: 0.18 }));
  const hiChromeMat = ownMat(new THREE.MeshStandardMaterial({ color: 0xd7dbe0, roughness: 0.16, metalness: 0.96, envMapIntensity: 1.5 }));
  const hiRimMat = ownMat(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.24, metalness: 0.9, envMapIntensity: 1.35 }));
  const hiTireMat = ownMat(new THREE.MeshStandardMaterial({ color: 0x090a0c, roughness: 0.93, metalness: 0.02 }));
  const hiPlateMat = ownMat(new THREE.MeshStandardMaterial({ color: 0xe9e6d8, roughness: 0.5, metalness: 0.15 }));

  const hiCar = buildHighCarKit();
  ownGeo(hiCar.paint);
  ownGeo(hiCar.glass);
  ownGeo(hiCar.trim);
  ownGeo(hiCar.chrome);
  ownGeo(hiCar.head);
  ownGeo(hiCar.tail);
  ownGeo(hiCar.plate);
  ownGeo(hiCar.taxiSign);
  ownGeo(hiCar.tire);
  ownGeo(hiCar.rim);
  const hiPaint = makeDyn(hiCar.paint, hiPaintMat, carSlots, 'traffic-hi-car-bodies', true, true);
  const hiGlass = makeDyn(hiCar.glass, hiGlassMat, carSlots, 'traffic-hi-car-glass', false);
  const hiTrim = makeDyn(hiCar.trim, hiTrimMat, carSlots, 'traffic-hi-car-trim', true);
  const hiChrome = makeDyn(hiCar.chrome, hiChromeMat, carSlots, 'traffic-hi-car-chrome', false);
  const hiHead = makeDyn(hiCar.head, headlightMat, carSlots, 'traffic-hi-car-headlights', false);
  const hiTail = makeDyn(hiCar.tail, taillightMat, carSlots, 'traffic-hi-car-taillights', false);
  const hiPlate = makeDyn(hiCar.plate, hiPlateMat, carSlots, 'traffic-hi-car-plates', false);
  const hiTires = makeDyn(hiCar.tire, hiTireMat, carSlots * 4, 'traffic-hi-car-tires', false);
  const hiRims = makeDyn(hiCar.rim, hiRimMat, carSlots * 4, 'traffic-hi-car-rims', false, true);
  const hiTaxiSigns = makeDyn(hiCar.taxiSign, hiTaxiMat, Math.max(1, taxiCount), 'traffic-hi-taxi-signs', false);
  const hiCarBatches = [hiPaint, hiGlass, hiTrim, hiChrome, hiHead, hiTail, hiPlate, hiTires, hiRims, hiTaxiSigns];
  for (const m of hiCarBatches) m.count = 0;
  const hiCarSlots = carSlots;

  /* --------------------------- Bus render batches ------------------------- */

  const busKit = buildBusKit();
  ownGeo(busKit.paint);
  ownGeo(busKit.band);
  ownGeo(busKit.glass);
  ownGeo(busKit.sign);
  ownGeo(busKit.trim);
  ownGeo(busKit.chrome);
  ownGeo(busKit.head);
  ownGeo(busKit.tail);
  ownGeo(busKit.tire);
  ownGeo(busKit.rim);
  const busBodyMat = ownMat(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.38, metalness: 0.3 }));
  const busBandMat = ownMat(new THREE.MeshStandardMaterial({ color: 0x2a5aa8, roughness: 0.42, metalness: 0.25 }));
  const busSignMat = ownMat(
    new THREE.MeshStandardMaterial({ color: 0x2a1c04, emissive: 0xffb43a, emissiveIntensity: 2.4, roughness: 0.4, metalness: 0.05 }),
  );
  const busBodies = makeDyn(busKit.paint, busBodyMat, busSlots, 'traffic-bus-bodies', true, true);
  const busBands = makeDyn(busKit.band, busBandMat, busSlots, 'traffic-bus-bands', false);
  const busWindows = makeDyn(busKit.glass, hiGlassMat, busSlots, 'traffic-bus-windows', false);
  const busSigns = makeDyn(busKit.sign, busSignMat, busSlots, 'traffic-bus-signs', false);
  const busTrims = makeDyn(busKit.trim, hiTrimMat, busSlots, 'traffic-bus-trim', false);
  const busChrome = makeDyn(busKit.chrome, hiChromeMat, busSlots, 'traffic-bus-chrome', false);
  const busHeads = makeDyn(busKit.head, headlightMat, busSlots, 'traffic-bus-headlights', false);
  const busTails = makeDyn(busKit.tail, taillightMat, busSlots, 'traffic-bus-taillights', false);
  const busTires = makeDyn(busKit.tire, hiTireMat, busSlots * 4, 'traffic-bus-tires', false);
  const busRims = makeDyn(busKit.rim, hiRimMat, busSlots * 4, 'traffic-bus-rims', false, true);
  for (const v of vehicles) {
    if (v.kind !== 3 || v.busSlot < 0) continue;
    colorScratch.setHex(v.busSlot % 3 === 0 ? 0xd9e0e6 : 0xc9d3dc);
    busBodies.setColorAt(v.busSlot, colorScratch);
    colorScratch.setHex(rimSilvers[v.busSlot % rimSilvers.length]);
    for (let w = 0; w < 4; w++) busRims.setColorAt(v.busSlot * 4 + w, colorScratch);
  }
  if (busBodies.instanceColor) busBodies.instanceColor.needsUpdate = true;
  if (busRims.instanceColor) busRims.instanceColor.needsUpdate = true;

  const BODY_LOCAL = offsetMatrix(0, 0.67, 0);
  const CABIN_LOCAL = offsetMatrix(0, 1.27, -0.24);
  const WHEEL_LOCALS = [
    offsetMatrix(-0.94, 0.34, 1.46),
    offsetMatrix(0.94, 0.34, 1.46),
    offsetMatrix(-0.94, 0.34, -1.46),
    offsetMatrix(0.94, 0.34, -1.46),
  ];
  const HEAD_LOCALS = [offsetMatrix(-0.62, 0.76, 2.31), offsetMatrix(0.62, 0.76, 2.31)];
  const TAIL_LOCALS = [offsetMatrix(-0.64, 0.78, -2.31), offsetMatrix(0.64, 0.78, -2.31)];
  const TAXI_SIGN_LOCAL = offsetMatrix(0, 1.65, -0.16);
  const hiWheelLocals = hiCar.wheels.map(([x, y, z]) => offsetMatrix(x, y, z));
  const busWheelLocals = busKit.wheels.map(([x, y, z]) => offsetMatrix(x, y, z));

  const carMatrix = new THREE.Matrix4();
  const tmpMatrix = new THREE.Matrix4();
  const wheelMatrix = new THREE.Matrix4();
  const carPos = new THREE.Vector3();
  const carQuat = new THREE.Quaternion();
  const carScale = new THREE.Vector3();
  const HIDDEN_MATRIX = new THREE.Matrix4().makeScale(0, 0, 0);

  // Nearby vehicles use the high-poly kit; far ones keep the cheap box kit.
  const CAR_LOD_R2 = 72 * 72;
  let lodX = 204.4;
  let lodZ = -431.3;

  const renderVehicles = (): void => {
    let busWheelIndex = 0;
    let hiCarN = 0;
    let hiTaxiN = 0;
    for (let i = 0; i < vehicles.length; i++) {
      const v = vehicles[i];
      carPos.set(v.rx, 0, v.rz);
      carQuat.setFromAxisAngle(UP, v.ryaw);
      carScale.set(1, 1, 1);
      carMatrix.compose(carPos, carQuat, carScale);
      if (v.kind === 3) {
        if (v.busSlot < 0) continue;
        busBodies.setMatrixAt(v.busSlot, carMatrix);
        busBands.setMatrixAt(v.busSlot, carMatrix);
        busWindows.setMatrixAt(v.busSlot, carMatrix);
        busSigns.setMatrixAt(v.busSlot, carMatrix);
        busTrims.setMatrixAt(v.busSlot, carMatrix);
        busChrome.setMatrixAt(v.busSlot, carMatrix);
        busHeads.setMatrixAt(v.busSlot, carMatrix);
        busTails.setMatrixAt(v.busSlot, carMatrix);
        for (let w = 0; w < 4; w++) {
          wheelMatrix.multiplyMatrices(carMatrix, busWheelLocals[w]);
          busTires.setMatrixAt(busWheelIndex, wheelMatrix);
          busRims.setMatrixAt(busWheelIndex, wheelMatrix);
          busWheelIndex += 1;
        }
        continue;
      }
      if (v.carSlot < 0) continue;
      carScale.set(v.wid / 1.9, v.hgt, v.len / 4.6);
      carMatrix.compose(carPos, carQuat, carScale);
      const dx = v.rx - lodX;
      const dz = v.rz - lodZ;
      const useHi = dx * dx + dz * dz <= CAR_LOD_R2 && hiCarN < hiCarSlots;
      const taxiSlot = v.kind === 1 ? (taxiSlotOf.get(v.carSlot) ?? -1) : -1;
      if (useHi) {
        const slot = hiCarN;
        hiCarN += 1;
        hiPaint.setMatrixAt(slot, carMatrix);
        hiGlass.setMatrixAt(slot, carMatrix);
        hiTrim.setMatrixAt(slot, carMatrix);
        hiChrome.setMatrixAt(slot, carMatrix);
        hiHead.setMatrixAt(slot, carMatrix);
        hiTail.setMatrixAt(slot, carMatrix);
        hiPlate.setMatrixAt(slot, carMatrix);
        const paint = carPaint[v.carSlot];
        if (paint) hiPaint.setColorAt(slot, paint);
        const rim = carRim[v.carSlot];
        for (let w = 0; w < 4; w++) {
          wheelMatrix.multiplyMatrices(carMatrix, hiWheelLocals[w]);
          const wi = slot * 4 + w;
          hiTires.setMatrixAt(wi, wheelMatrix);
          hiRims.setMatrixAt(wi, wheelMatrix);
          if (rim) hiRims.setColorAt(wi, rim);
        }
        if (v.kind === 1 && hiTaxiN < hiTaxiSigns.instanceMatrix.count) {
          hiTaxiSigns.setMatrixAt(hiTaxiN, carMatrix);
          hiTaxiN += 1;
        }
        // Park the far-detail copy of this vehicle at zero scale.
        carBody.setMatrixAt(v.carSlot, HIDDEN_MATRIX);
        carCabin.setMatrixAt(v.carSlot, HIDDEN_MATRIX);
        for (let w = 0; w < 4; w++) carWheels.setMatrixAt(v.carSlot * 4 + w, HIDDEN_MATRIX);
        for (let h = 0; h < 2; h++) {
          carHeads.setMatrixAt(v.carSlot * 2 + h, HIDDEN_MATRIX);
          carTails.setMatrixAt(v.carSlot * 2 + h, HIDDEN_MATRIX);
        }
        if (taxiSlot >= 0) carTaxiSigns.setMatrixAt(taxiSlot, HIDDEN_MATRIX);
        continue;
      }
      tmpMatrix.multiplyMatrices(carMatrix, BODY_LOCAL);
      carBody.setMatrixAt(v.carSlot, tmpMatrix);
      tmpMatrix.multiplyMatrices(carMatrix, CABIN_LOCAL);
      carCabin.setMatrixAt(v.carSlot, tmpMatrix);
      for (let w = 0; w < 4; w++) {
        tmpMatrix.multiplyMatrices(carMatrix, WHEEL_LOCALS[w]);
        carWheels.setMatrixAt(v.carSlot * 4 + w, tmpMatrix);
      }
      for (let h = 0; h < 2; h++) {
        tmpMatrix.multiplyMatrices(carMatrix, HEAD_LOCALS[h]);
        carHeads.setMatrixAt(v.carSlot * 2 + h, tmpMatrix);
        tmpMatrix.multiplyMatrices(carMatrix, TAIL_LOCALS[h]);
        carTails.setMatrixAt(v.carSlot * 2 + h, tmpMatrix);
      }
      if (taxiSlot >= 0) {
        tmpMatrix.multiplyMatrices(carMatrix, TAXI_SIGN_LOCAL);
        carTaxiSigns.setMatrixAt(taxiSlot, tmpMatrix);
      }
    }
    hiPaint.count = hiCarN;
    hiGlass.count = hiCarN;
    hiTrim.count = hiCarN;
    hiChrome.count = hiCarN;
    hiHead.count = hiCarN;
    hiTail.count = hiCarN;
    hiPlate.count = hiCarN;
    hiTires.count = hiCarN * 4;
    hiRims.count = hiCarN * 4;
    hiTaxiSigns.count = hiTaxiN;
    carBody.instanceMatrix.needsUpdate = true;
    carCabin.instanceMatrix.needsUpdate = true;
    carWheels.instanceMatrix.needsUpdate = true;
    carHeads.instanceMatrix.needsUpdate = true;
    carTails.instanceMatrix.needsUpdate = true;
    if (taxiCount > 0) carTaxiSigns.instanceMatrix.needsUpdate = true;
    for (const m of hiCarBatches) {
      m.instanceMatrix.needsUpdate = true;
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
    }
    if (busSlots > 0) {
      busBodies.instanceMatrix.needsUpdate = true;
      busBands.instanceMatrix.needsUpdate = true;
      busWindows.instanceMatrix.needsUpdate = true;
      busSigns.instanceMatrix.needsUpdate = true;
      busTrims.instanceMatrix.needsUpdate = true;
      busChrome.instanceMatrix.needsUpdate = true;
      busHeads.instanceMatrix.needsUpdate = true;
      busTails.instanceMatrix.needsUpdate = true;
      busTires.instanceMatrix.needsUpdate = true;
      busRims.instanceMatrix.needsUpdate = true;
    }
  };

  /* ------------------------- Signal poles and lenses ---------------------- */

  const poles: PoleSpec[] = [];
  const roadClip = buildRoadClipIndex(roads);
  // Spatial hash of placed pole bases so overlapping intersection nodes do not
  // stack two poles on the same spot.
  const poleGrid = new Map<number, number[]>();
  const poleCell = (x: number, z: number): number => (Math.floor(x / 4) + 1024) * 2048 + (Math.floor(z / 4) + 1024);
  const poleStacked = (x: number, z: number): boolean => {
    const gx = Math.floor(x / 4);
    const gz = Math.floor(z / 4);
    for (let ix = gx - 1; ix <= gx + 1; ix++) {
      for (let iz = gz - 1; iz <= gz + 1; iz++) {
        const list = poleGrid.get((ix + 1024) * 2048 + (iz + 1024));
        if (!list) continue;
        for (const pi of list) {
          if (Math.hypot(poles[pi].x - x, poles[pi].z - z) < 1.0) return true;
        }
      }
    }
    return false;
  };
  const sigGeo = makeSignalGeometries();
  ownGeo(sigGeo.pole);
  ownGeo(sigGeo.arm);
  ownGeo(sigGeo.housing);
  ownGeo(sigGeo.lens);

  for (const node of roads.nodes) {
    const halfA = node.halfA;
    const halfB = node.halfB;
    const rAx = -node.taz;
    const rAz = node.tax;
    const rBx = -node.tbz;
    const rBz = node.tbx;
    const major = node.core || (halfA >= 6.5 && halfB >= 6.5);
    const corners: Array<[number, number]> = major
      ? [[1, 1], [1, -1], [-1, 1], [-1, -1]]
      : [[1, 1], [-1, -1]];
    // Exact corner point: 0.9 m behind both curbs. At skewed crossings the
    // simple rA/rB sum slides into one roadway; solving along both tangents
    // keeps every pole on the sidewalk corner.
    const skew = rBx * node.tax + rBz * node.taz;
    for (const [sa, sb] of corners) {
      let x: number;
      let z: number;
      if (Math.abs(skew) > 0.25) {
        const alongA = (sb * (halfB + 0.9)) / skew;
        const alongB = (-sa * (halfA + 0.9)) / skew;
        x = node.x + node.tax * alongA + node.tbx * alongB;
        z = node.z + node.taz * alongA + node.tbz * alongB;
      } else {
        x = node.x + rAx * sa * (halfA + 0.9) + rBx * sb * (halfB + 0.9);
        z = node.z + rAz * sa * (halfA + 0.9) + rBz * sb * (halfB + 0.9);
      }
      if (!Number.isFinite(x) || !Number.isFinite(z)) continue;
      // A parallel carriageway (Park Avenue) or a skewed crossing can cover the
      // nominal corner. Move the base to the nearest spot clear of every
      // roadway so no signal pole stands on the asphalt.
      const free = settleOffRoads(roadClip, x, z, 0.5, 24);
      x = free.x;
      z = free.z;
      if (Math.abs(x) > 1465 || Math.abs(z) > 1465) continue;
      if (poleStacked(x, z)) continue;
      const groupA = sb === 1;
      let armX: number;
      let armZ: number;
      let armLen: number;
      let corridor: number;
      if (groupA) {
        armX = -rAx * sa;
        armZ = -rAz * sa;
        armLen = clamp(halfA * 0.72, 2.0, 5.0);
        corridor = node.a;
      } else {
        armX = -rBx * sb;
        armZ = -rBz * sb;
        armLen = clamp(halfB * 0.72, 2.0, 5.0);
        corridor = node.b;
      }
      const yaw = Math.atan2(-armZ, armX);
      const pi = poles.length;
      poles.push({ x, z, yaw, armLen, dirX: armX, dirZ: armZ, node: node.id, corridor, group: groupA ? 0 : 1 });
      const pk = poleCell(x, z);
      const plist = poleGrid.get(pk);
      if (plist) plist.push(pi);
      else poleGrid.set(pk, [pi]);
    }
  }

  const signalPoleMat = ownMat(new THREE.MeshStandardMaterial({ color: 0x1f2726, roughness: 0.5, metalness: 0.72 }));
  const signalHousingMat = ownMat(new THREE.MeshStandardMaterial({ color: 0x1b211f, roughness: 0.55, metalness: 0.5 }));
  const lensMat = ownMat(new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }));

  const sigPoles = makeDyn(sigGeo.pole, signalPoleMat, poles.length, 'traffic-signal-poles', true);
  const sigArms = makeDyn(sigGeo.arm, signalPoleMat, poles.length, 'traffic-signal-arms', true);
  const sigHousings = makeDyn(sigGeo.housing, signalHousingMat, poles.length, 'traffic-signal-housings', true);
  const sigLenses = makeDyn(sigGeo.lens, lensMat, poles.length * 3, 'traffic-signal-lenses', false, true);
  sigPoles.instanceMatrix.setUsage(THREE.StaticDrawUsage);
  sigArms.instanceMatrix.setUsage(THREE.StaticDrawUsage);
  sigHousings.instanceMatrix.setUsage(THREE.StaticDrawUsage);

  const poleState = new Int8Array(poles.length).fill(-1);
  const COLORS = {
    redOn: new THREE.Color(3.4, 0.3, 0.16),
    redOff: new THREE.Color(0.1, 0.018, 0.014),
    yellowOn: new THREE.Color(3.6, 2.2, 0.2),
    yellowOff: new THREE.Color(0.12, 0.075, 0.015),
    greenOn: new THREE.Color(0.28, 3.1, 1.0),
    greenOff: new THREE.Color(0.015, 0.1, 0.045),
  };
  const poleBaseMat = new THREE.Matrix4();
  const poleRot = new THREE.Matrix4();
  const lensLocal = new THREE.Matrix4();
  const lensY = [0.4, 0, -0.4];
  for (let i = 0; i < poles.length; i++) {
    const p = poles[i];
    // traffic.group sits on the road plane; lift signal furniture onto the sidewalk.
    carPos.set(p.x, CURB_HEIGHT, p.z);
    carQuat.setFromAxisAngle(UP, p.yaw);
    carScale.set(1, 1, 1);
    poleBaseMat.compose(carPos, carQuat, carScale);
    sigPoles.setMatrixAt(i, poleBaseMat);
    carScale.set(p.armLen, 1, 1);
    tmpMatrix.compose(carPos, carQuat, carScale);
    sigArms.setMatrixAt(i, tmpMatrix);
    const hx = p.x + p.dirX * p.armLen;
    const hz = p.z + p.dirZ * p.armLen;
    carPos.set(hx, CURB_HEIGHT, hz);
    tmpMatrix.compose(carPos, carQuat, carScale.set(1, 1, 1));
    sigHousings.setMatrixAt(i, tmpMatrix);
    poleBaseMat.copy(tmpMatrix);
    poleRot.makeRotationY(p.yaw);
    for (let k = 0; k < 3; k++) {
      // CircleGeometry faces local +Z; 0.19 m proud of the housing front.
      lensLocal.makeTranslation(0, 4.14 + lensY[k], 0.19);
      tmpMatrix.multiplyMatrices(poleRot, lensLocal);
      tmpMatrix.premultiply(poleBaseMat);
      sigLenses.setMatrixAt(i * 3 + k, tmpMatrix);
      sigLenses.setColorAt(i * 3 + k, COLORS.redOff);
    }
  }
  sigPoles.instanceMatrix.needsUpdate = true;
  sigArms.instanceMatrix.needsUpdate = true;
  sigHousings.instanceMatrix.needsUpdate = true;
  sigLenses.instanceMatrix.needsUpdate = true;
  if (sigLenses.instanceColor) sigLenses.instanceColor.needsUpdate = true;
  sigPoles.computeBoundingSphere();
  sigArms.computeBoundingSphere();
  sigHousings.computeBoundingSphere();
  sigLenses.computeBoundingSphere();

  const updateSignalColors = (time: number): void => {
    let any = false;
    for (let i = 0; i < poles.length; i++) {
      const p = poles[i];
      const st = roads.signalState(p.node, p.corridor, time).state;
      const code = st === 'green' ? 3 : st === 'yellow' ? 2 : 1;
      if (poleState[i] === code) continue;
      poleState[i] = code;
      any = true;
      sigLenses.setColorAt(i * 3, code === 1 ? COLORS.redOn : COLORS.redOff);
      sigLenses.setColorAt(i * 3 + 1, code === 2 ? COLORS.yellowOn : COLORS.yellowOff);
      sigLenses.setColorAt(i * 3 + 2, code === 3 ? COLORS.greenOn : COLORS.greenOff);
    }
    if (any && sigLenses.instanceColor) sigLenses.instanceColor.needsUpdate = true;
  };

  /* ------------------------ Crosswalks and stop lines --------------------- */

  const crossBars: BarSpec[] = [];
  const stopBars: BarSpec[] = [];
  const yawAlong = (tx: number, tz: number): number => Math.atan2(-tz, tx);

  for (const node of roads.nodes) {
    const A = corridors[node.a];
    const B = corridors[node.b];
    const rAx = -node.taz;
    const rAz = node.tax;
    const rBx = -node.tbz;
    const rBz = node.tbx;
    const halfA = node.halfA;
    const halfB = node.halfB;
    // Crosswalk across A: bars run along A, arrayed across A's width, placed
    // on both sides of B's roadway (offset along A, outside B's width).
    const countA = clamp(Math.floor((A.width - 1.6) / 1.15), 3, 16);
    const pitchA = (A.width - 1.6) / countA;
    for (const sa of [-1, 1]) {
      const bx = node.x + node.tax * sa * (halfB + 2.2);
      const bz = node.z + node.taz * sa * (halfB + 2.2);
      for (let k = 0; k < countA; k++) {
        const lat = (k - (countA - 1) / 2) * pitchA;
        crossBars.push({ x: bx + rAx * lat, z: bz + rAz * lat, yaw: yawAlong(node.tax, node.taz), len: 2.5, wid: 0.58 });
      }
    }
    const countB = clamp(Math.floor((B.width - 1.6) / 1.15), 3, 16);
    const pitchB = (B.width - 1.6) / countB;
    for (const sb of [-1, 1]) {
      const bx = node.x + node.tbx * sb * (halfA + 2.2);
      const bz = node.z + node.tbz * sb * (halfA + 2.2);
      for (let k = 0; k < countB; k++) {
        const lat = (k - (countB - 1) / 2) * pitchB;
        crossBars.push({ x: bx + rBx * lat, z: bz + rBz * lat, yaw: yawAlong(node.tbx, node.tbz), len: 2.5, wid: 0.58 });
      }
    }
    // Stop lines on the approach side of each legal direction.
    const addStop = (corridor: Corridor, nodeS: number, halfOther: number, tx: number, tz: number, rx: number, rz: number): void => {
      const dirs: Array<1 | -1> = corridor.oneWay !== 0 ? [corridor.oneWay] : [1, -1];
      const offs = corridor.laneOffsets;
      let minOff = Infinity;
      let maxOff = -Infinity;
      for (const o of offs) {
        if (o < minOff) minOff = o;
        if (o > maxOff) maxOff = o;
      }
      const span = maxOff - minOff + 3.2;
      const center = (minOff + maxOff) / 2;
      for (const dir of dirs) {
        const sLine = nodeS - dir * (halfOther + 4.2);
        if (sLine < 2 || sLine > corridor.len - 2) continue;
        const p = roads.sample(corridor.id, sLine);
        const lat = corridor.oneWay !== 0 ? center : dir * center;
        const x = p.x + rx * lat;
        const z = p.z + rz * lat;
        stopBars.push({ x, z, yaw: yawAlong(tx * dir, tz * dir), len: 0.55, wid: span });
      }
    };
    addStop(A, node.sa, halfB, node.tax, node.taz, rAx, rAz);
    addStop(B, node.sb, halfA, node.tbx, node.tbz, rBx, rBz);
  }

  const barGeo = ownGeo(makeBarGeometry());
  const roadPaintMat = ownMat(
    new THREE.MeshStandardMaterial({
      color: 0xe6e2d4,
      roughness: 0.62,
      metalness: 0.0,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    }),
  );
  const makeStaticBars = (list: BarSpec[], name: string): THREE.InstancedMesh => {
    const mesh = new THREE.InstancedMesh(barGeo, roadPaintMat, Math.max(1, list.length));
    mesh.name = name;
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    mesh.instanceMatrix.setUsage(THREE.StaticDrawUsage);
    if (list.length === 0) mesh.count = 0;
    for (let i = 0; i < list.length; i++) {
      const b = list[i];
      carPos.set(b.x, 0.035, b.z);
      carQuat.setFromAxisAngle(UP, b.yaw);
      carScale.set(b.len, 1, b.wid);
      tmpMatrix.compose(carPos, carQuat, carScale);
      mesh.setMatrixAt(i, tmpMatrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
    group.add(mesh);
    return mesh;
  };
  makeStaticBars(crossBars, 'traffic-crosswalks');
  makeStaticBars(stopBars, 'traffic-stop-lines');

  /* ------------------------------ Parked cars ----------------------------- */

  const nodeClearByCorridor: Array<Array<{ s: number; clear: number }>> = corridors.map((_, cid) =>
    roads.nodesByCorridor[cid].map((ref) => {
      const n = roads.nodes[ref.node];
      const other = n.a === cid ? n.halfB : n.halfA;
      return { s: ref.s, clear: other + 8.5 };
    }),
  );
  const clearOfNode = (cid: number, s: number): boolean => {
    const list = nodeClearByCorridor[cid];
    for (const n of list) {
      if (Math.abs(n.s - s) < n.clear) return false;
    }
    return true;
  };

  const parkedCars: ParkedSpec[] = [];
  const parkedTrucks: ParkedSpec[] = [];
  const parkOrder = corridors.slice().sort((a, b) => {
    const pa = (isHeroCorridor(a) ? 4 : 0) + (a.core ? 2 : 0);
    const pb = (isHeroCorridor(b) ? 4 : 0) + (b.core ? 2 : 0);
    return pb - pa;
  });
  const parkedCarColors = [0x15171c, 0x1a1d22, 0x22262c, 0xe4e6e8, 0xb7bcc1, 0x8d949c, 0x8f1f27, 0x1b2a44, 0x2f3f33, 0x4a4f56, 0x3a2f28, 0xf2b100];
  const truckColors = [0xe8e6e0, 0xd9d6cf, 0xbcb9b2, 0x7a5a3a, 0x2f4d7a, 0xf0efe9];
  let parkCount = 0;
  let truckCount = 0;
  for (const c of parkOrder) {
    if (parkCount >= parkedTarget && truckCount >= 140) break;
    const occ = isHeroCorridor(c) ? 0.58 : c.core ? 0.5 : 0.3;
    for (const side of [1, -1] as const) {
      let s = 7 + rng() * 4;
      while (s < c.len - 7) {
        const stepLen = 7.1 + rng() * 0.9;
        if (rng() < occ && clearOfNode(c.id, s)) {
          const p0 = roads.sample(c.id, s);
          const rx = -p0.tz;
          const rz = p0.tx;
          const lat = side * (c.width * 0.5 - 1.08);
          const x = p0.x + rx * lat;
          const z = p0.z + rz * lat;
          let fx = p0.tx;
          let fz = p0.tz;
          if (c.oneWay !== 0) {
            fx *= c.oneWay;
            fz *= c.oneWay;
          } else if (side < 0) {
            fx = -fx;
            fz = -fz;
          }
          const yaw = Math.atan2(fx, fz);
          const truckRoll = rng();
          const wantTruck = c.core && truckRoll < 0.14 && truckCount < 140;
          if (wantTruck) {
            parkedTrucks.push({
              x, z, yaw,
              sx: 0.94 + rng() * 0.12,
              sy: 0.95 + rng() * 0.12,
              sz: 0.95 + rng() * 0.14,
              color: truckColors[Math.floor(rng() * truckColors.length) % truckColors.length],
            });
            truckCount += 1;
            s += 5.6 + rng() * 1.5;
            continue;
          }
          if (parkCount >= parkedTarget) break;
          const isYellow = rng() < 0.07;
          const big = rng() < 0.18;
          parkedCars.push({
            x, z, yaw,
            sx: big ? 2.0 / 1.9 : 0.92 + rng() * 0.1,
            sy: big ? 1.12 + rng() * 0.1 : 0.94 + rng() * 0.08,
            sz: big ? 4.95 / 4.6 : 0.93 + rng() * 0.1,
            color: isYellow ? 0xf2b100 : parkedCarColors[Math.floor(rng() * parkedCarColors.length) % parkedCarColors.length],
          });
          parkCount += 1;
        }
        s += stepLen;
      }
    }
  }

  const parkedTotal = parkedCars.length;
  const pPaint = parkedCars.map((p) => new THREE.Color(p.color));
  const pRim = parkedCars.map(() =>
    new THREE.Color(rng() < 0.72 ? rimSilvers[Math.floor(rng() * rimSilvers.length)] : rimDarks[Math.floor(rng() * rimDarks.length)]),
  );
  const pTaxi = parkedCars.map((p) => p.color === 0xf2b100);
  const parkedBody = makeDyn(carGeo.body, carBodyMat, parkedTotal, 'parked-car-bodies', true, true);
  const parkedCabin = makeDyn(carGeo.cabin, carCabinMat, parkedTotal, 'parked-car-cabins', true);
  const parkedWheels = makeDyn(carGeo.wheel, wheelMat, parkedTotal * 4, 'parked-car-wheels', true);
  const parkedHeads = makeDyn(carGeo.headlight, headlightMat, parkedTotal * 2, 'parked-car-headlights', true);
  const parkedTails = makeDyn(carGeo.taillight, taillightMat, parkedTotal * 2, 'parked-car-taillights', true);
  const parkedTaxis = makeDyn(carGeo.taxiSign, taxiSignMat, parkedTotal, 'parked-taxi-signs', true);
  const parkHiPaint = makeDyn(hiCar.paint, hiPaintMat, parkedTotal, 'parked-hi-bodies', true, true);
  const parkHiGlass = makeDyn(hiCar.glass, hiGlassMat, parkedTotal, 'parked-hi-glass', true);
  const parkHiTrim = makeDyn(hiCar.trim, hiTrimMat, parkedTotal, 'parked-hi-trim', true);
  const parkHiChrome = makeDyn(hiCar.chrome, hiChromeMat, parkedTotal, 'parked-hi-chrome', true);
  const parkHiHead = makeDyn(hiCar.head, headlightMat, parkedTotal, 'parked-hi-headlights', true);
  const parkHiTail = makeDyn(hiCar.tail, taillightMat, parkedTotal, 'parked-hi-taillights', true);
  const parkHiPlate = makeDyn(hiCar.plate, hiPlateMat, parkedTotal, 'parked-hi-plates', true);
  const parkHiTires = makeDyn(hiCar.tire, hiTireMat, parkedTotal * 4, 'parked-hi-tires', true);
  const parkHiRims = makeDyn(hiCar.rim, hiRimMat, parkedTotal * 4, 'parked-hi-rims', true, true);
  const parkHiTaxis = makeDyn(hiCar.taxiSign, hiTaxiMat, parkedTotal, 'parked-hi-taxi-signs', true);
  const parkedLowBatches = [parkedBody, parkedCabin, parkedWheels, parkedHeads, parkedTails, parkedTaxis];
  const parkedHiBatches = [parkHiPaint, parkHiGlass, parkHiTrim, parkHiChrome, parkHiHead, parkHiTail, parkHiPlate, parkHiTires, parkHiRims, parkHiTaxis];
  for (const m of [...parkedLowBatches, ...parkedHiBatches]) m.instanceMatrix.setUsage(THREE.StaticDrawUsage);

  // Parked cars also switch between the high-poly kit near the camera target and
  // the cheap kit further away. Re-bucketing is dense (count-limited slots) and
  // only runs when the target has moved 12 m.
  const PARK_LOD_R2 = 64 * 64;
  let parkLodX = Number.NaN;
  let parkLodZ = Number.NaN;
  const rebuildParked = (fx: number, fz: number, force = false): void => {
    if (!force && Math.abs(fx - parkLodX) + Math.abs(fz - parkLodZ) < 12) return;
    parkLodX = fx;
    parkLodZ = fz;
    let nHi = 0;
    let nLo = 0;
    let tHi = 0;
    let tLo = 0;
    for (let i = 0; i < parkedTotal; i += 1) {
      const p = parkedCars[i];
      carPos.set(p.x, 0, p.z);
      carQuat.setFromAxisAngle(UP, p.yaw);
      carScale.set(p.sx, p.sy, p.sz);
      carMatrix.compose(carPos, carQuat, carScale);
      const dx = p.x - fx;
      const dz = p.z - fz;
      if (dx * dx + dz * dz <= PARK_LOD_R2) {
        const s = nHi;
        nHi += 1;
        parkHiPaint.setMatrixAt(s, carMatrix);
        parkHiGlass.setMatrixAt(s, carMatrix);
        parkHiTrim.setMatrixAt(s, carMatrix);
        parkHiChrome.setMatrixAt(s, carMatrix);
        parkHiHead.setMatrixAt(s, carMatrix);
        parkHiTail.setMatrixAt(s, carMatrix);
        parkHiPlate.setMatrixAt(s, carMatrix);
        parkHiPaint.setColorAt(s, pPaint[i]);
        for (let w = 0; w < 4; w += 1) {
          wheelMatrix.multiplyMatrices(carMatrix, hiWheelLocals[w]);
          const wi = s * 4 + w;
          parkHiTires.setMatrixAt(wi, wheelMatrix);
          parkHiRims.setMatrixAt(wi, wheelMatrix);
          parkHiRims.setColorAt(wi, pRim[i]);
        }
        if (pTaxi[i]) {
          parkHiTaxis.setMatrixAt(tHi, carMatrix);
          tHi += 1;
        }
      } else {
        const s = nLo;
        nLo += 1;
        tmpMatrix.multiplyMatrices(carMatrix, BODY_LOCAL);
        parkedBody.setMatrixAt(s, tmpMatrix);
        tmpMatrix.multiplyMatrices(carMatrix, CABIN_LOCAL);
        parkedCabin.setMatrixAt(s, tmpMatrix);
        for (let w = 0; w < 4; w += 1) {
          wheelMatrix.multiplyMatrices(carMatrix, WHEEL_LOCALS[w]);
          parkedWheels.setMatrixAt(s * 4 + w, wheelMatrix);
        }
        for (let h = 0; h < 2; h += 1) {
          tmpMatrix.multiplyMatrices(carMatrix, HEAD_LOCALS[h]);
          parkedHeads.setMatrixAt(s * 2 + h, tmpMatrix);
          tmpMatrix.multiplyMatrices(carMatrix, TAIL_LOCALS[h]);
          parkedTails.setMatrixAt(s * 2 + h, tmpMatrix);
        }
        parkedBody.setColorAt(s, pPaint[i]);
        if (pTaxi[i]) {
          tmpMatrix.multiplyMatrices(carMatrix, TAXI_SIGN_LOCAL);
          parkedTaxis.setMatrixAt(tLo, tmpMatrix);
          tLo += 1;
        }
      }
    }
    parkHiPaint.count = nHi;
    parkHiGlass.count = nHi;
    parkHiTrim.count = nHi;
    parkHiChrome.count = nHi;
    parkHiHead.count = nHi;
    parkHiTail.count = nHi;
    parkHiPlate.count = nHi;
    parkHiTires.count = nHi * 4;
    parkHiRims.count = nHi * 4;
    parkHiTaxis.count = tHi;
    parkedBody.count = nLo;
    parkedCabin.count = nLo;
    parkedWheels.count = nLo * 4;
    parkedHeads.count = nLo * 2;
    parkedTails.count = nLo * 2;
    parkedTaxis.count = tLo;
    for (const m of parkedLowBatches) {
      m.instanceMatrix.needsUpdate = true;
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
    }
    for (const m of parkedHiBatches) {
      m.instanceMatrix.needsUpdate = true;
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
    }
    parkHiPaint.computeBoundingSphere();
    parkHiTires.computeBoundingSphere();
  };
  rebuildParked(lodX, lodZ, true);

  /* ------------------------------ Parked trucks --------------------------- */

  const truck = buildTruckKit();
  for (const g of [truck.cargo, truck.cab, truck.trim, truck.glass, truck.chrome, truck.head, truck.tail, truck.tire, truck.rim]) {
    ownGeo(g);
  }
  const truckCargoMat = ownMat(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.58, metalness: 0.2 }));
  const truckCabMat = ownMat(new THREE.MeshStandardMaterial({ color: 0xe2e4e6, roughness: 0.34, metalness: 0.42, envMapIntensity: 1.1 }));
  const truckN = parkedTrucks.length;
  const truckCargo = makeDyn(truck.cargo, truckCargoMat, truckN, 'parked-truck-cargo', true, true);
  const truckCab = makeDyn(truck.cab, truckCabMat, truckN, 'parked-truck-cab', true);
  const truckTrimB = makeDyn(truck.trim, hiTrimMat, truckN, 'parked-truck-trim', true);
  const truckGlassB = makeDyn(truck.glass, hiGlassMat, truckN, 'parked-truck-glass', false);
  const truckChromeB = makeDyn(truck.chrome, hiChromeMat, truckN, 'parked-truck-chrome', false);
  const truckHeadB = makeDyn(truck.head, headlightMat, truckN, 'parked-truck-headlights', false);
  const truckTailB = makeDyn(truck.tail, taillightMat, truckN, 'parked-truck-taillights', false);
  const truckTires = makeDyn(truck.tire, hiTireMat, truckN * 6, 'parked-truck-tires', false);
  const truckRimsB = makeDyn(truck.rim, hiRimMat, truckN * 6, 'parked-truck-rims', false, true);
  const truckWheelLocals = truck.wheels.map(([x, y, z]) => offsetMatrix(x, y, z));
  const truckBatches = [truckCargo, truckCab, truckTrimB, truckGlassB, truckChromeB, truckHeadB, truckTailB, truckTires, truckRimsB];
  for (const m of truckBatches) m.instanceMatrix.setUsage(THREE.StaticDrawUsage);
  for (let i = 0; i < truckN; i += 1) {
    const p = parkedTrucks[i];
    carPos.set(p.x, 0, p.z);
    carQuat.setFromAxisAngle(UP, p.yaw);
    carScale.set(p.sx, p.sy, p.sz);
    carMatrix.compose(carPos, carQuat, carScale);
    truckCargo.setMatrixAt(i, carMatrix);
    truckCab.setMatrixAt(i, carMatrix);
    truckTrimB.setMatrixAt(i, carMatrix);
    truckGlassB.setMatrixAt(i, carMatrix);
    truckChromeB.setMatrixAt(i, carMatrix);
    truckHeadB.setMatrixAt(i, carMatrix);
    truckTailB.setMatrixAt(i, carMatrix);
    for (let w = 0; w < 6; w += 1) {
      wheelMatrix.multiplyMatrices(carMatrix, truckWheelLocals[w]);
      truckTires.setMatrixAt(i * 6 + w, wheelMatrix);
      truckRimsB.setMatrixAt(i * 6 + w, wheelMatrix);
      colorScratch.setHex(rimSilvers[(i + w) % rimSilvers.length]);
      truckRimsB.setColorAt(i * 6 + w, colorScratch);
    }
    colorScratch.setHex(p.color);
    truckCargo.setColorAt(i, colorScratch);
  }
  for (const m of truckBatches) {
    if (truckN === 0) m.count = 0;
    finishStatic(m);
  }

  /* ------------------------------- Update --------------------------------- */

  let lastNight = -1;
  let lastTime = 0;
  let signalCount = poles.length;
  let movingCount = 0;
  let stoppedCount = 0;
  let atRedCount = 0;
  let turningCount = 0;

  const updateEmissives = (nightFactor: number): void => {
    const n = clamp(Number.isFinite(nightFactor) ? nightFactor : 0, 0, 1);
    if (Math.abs(n - lastNight) < 0.0005) return;
    lastNight = n;
    headlightMat.emissiveIntensity = 1.4 + n * 3.4;
    taillightMat.emissiveIntensity = 1.0 + n * 2.8;
    taxiSignMat.emissiveIntensity = 1.0 + n * 2.4;
    busSignMat.emissiveIntensity = 0.9 + n * 2.6;
  };

  const startTurn = (v: Vehicle, nodeId: number, halfOther: number, walkerNear: WalkerNear | null): boolean => {
    const node = roads.nodes[nodeId];
    const oldCorr = corridors[v.corridor];
    const targetCorridor = v.corridor === node.a ? node.b : node.a;
    const tc = corridors[targetCorridor];
    const tLanes = corridorLanes[targetCorridor];
    if (tLanes.length === 0 || tc.key === oldCorr.key) return false;
    const tDir: 1 | -1 = tc.oneWay !== 0 ? tc.oneWay : nodeId % 2 === 0 ? 1 : -1;
    const candidates = tLanes.filter((id) => lanes[id].dir === tDir);
    if (candidates.length === 0) return false;
    const newLane = candidates[Math.floor(rng() * candidates.length) % candidates.length];
    const lane = lanes[newLane];
    const tNodeS = targetCorridor === node.a ? node.sa : node.sb;
    const sTarget = tNodeS + tDir * (halfOther + 5.2 + v.len * 0.5);
    if (sTarget < 3 || sTarget > tc.len - 3) return false;
    if (!laneIsFree(newLane, sTarget, tDir, v.len + 4)) return false;
    const endP = roads.lanePoint(targetCorridor, sTarget, tDir, lane.offset);
    // Remove from the old lane, join the new one.
    const oldList = laneCars[v.lane];
    const at = oldList.indexOf(vehicles.indexOf(v));
    if (at >= 0) oldList.splice(at, 1);
    const x0 = v.rx;
    const z0 = v.rz;
    const midX = (x0 + endP.x) * 0.5;
    const midZ = (z0 + endP.z) * 0.5;
    const cx = midX + (node.x - midX) * 0.55;
    const cz = midZ + (node.z - midZ) * 0.55;
    // Yield to people on the crossing: while a walker is in the swept middle of
    // the intersection the driver does not turn (it carries straight on instead).
    if (walkerNear && walkerNear(cx, cz, 8.5)) return false;
    const dist = Math.hypot(endP.x - x0, endP.z - z0);
    v.turn = { t: 0, dur: clamp(dist / 6.8, 0.55, 1.7), x0, z0, cx, cz, x1: endP.x, z1: endP.z };
    v.lane = newLane;
    v.corridor = targetCorridor;
    v.dir = tDir;
    v.laneOffset = lane.offset;
    v.s = sTarget;
    v.speed = Math.max(3.0, v.speed * 0.72);
    laneCars[newLane].push(vehicles.indexOf(v));
    v.nodeRef = nextNodeIndex(v);
    return true;
  };

  const update = (dt: number, elapsed: number, nightFactor: number, walkerNear: WalkerNear | null = null, focusX?: number, focusZ?: number): void => {
    if (Number.isFinite(focusX) && Number.isFinite(focusZ)) {
      lodX = focusX as number;
      lodZ = focusZ as number;
      rebuildParked(lodX, lodZ);
    }
    const step = clamp(Number.isFinite(dt) ? dt : 0, 0, 0.1);
    const time = Number.isFinite(elapsed) ? elapsed : 0;
    lastTime = time;
    updateEmissives(nightFactor);
    updateSignalColors(time);
    movingCount = 0;
    stoppedCount = 0;
    atRedCount = 0;
    turningCount = 0;

    for (let vi = 0; vi < vehicles.length; vi++) {
      const v = vehicles[vi];
      const c = corridors[v.corridor];

      // A vehicle in a turn follows its curve and ignores lanes until done.
      if (v.turn) {
        v.turn.t += step;
        const k = clamp(v.turn.t / v.turn.dur, 0, 1);
        const e = k * k * (3 - 2 * k);
        const inv = 1 - e;
        v.rx = inv * inv * v.turn.x0 + 2 * inv * e * v.turn.cx + e * e * v.turn.x1;
        v.rz = inv * inv * v.turn.z0 + 2 * inv * e * v.turn.cz + e * e * v.turn.z1;
        const dx = 2 * inv * (v.turn.cx - v.turn.x0) + 2 * e * (v.turn.x1 - v.turn.cx);
        const dz = 2 * inv * (v.turn.cz - v.turn.z0) + 2 * e * (v.turn.z1 - v.turn.cz);
        v.ryaw = Math.atan2(dx, dz);
        if (k >= 1) v.turn = null;
        turningCount += 1;
        continue;
      }

      const nodes = nodeListByCorridor[v.corridor];
      // Make sure the next intersection reference still points ahead.
      if (v.nodeRef >= nodes.length || v.nodeRef < 0) v.nodeRef = nextNodeIndex(v);
      let nodeId = -1;
      let nodeS = 0;
      let halfOther = 0;
      let dCenter = Infinity;
      if (v.nodeRef >= 0 && v.nodeRef < nodes.length) {
        nodeId = nodes[v.nodeRef].node;
        nodeS = nodes[v.nodeRef].s;
        const nd = roads.nodes[nodeId];
        halfOther = v.corridor === nd.a ? nd.halfB : nd.halfA;
        dCenter = (nodeS - v.s) * v.dir;
      }

      // Reached the intersection centre: maybe turn onto the crossing street.
      if (nodeId >= 0 && dCenter <= 0) {
        const distToEnd = v.dir > 0 ? c.len - nodeS : nodeS;
        const mustLeave = distToEnd < 42;
        v.rand = (Math.imul(v.rand, 1664525) + 1013904223) >>> 0;
        const roll = v.rand / 4294967296;
        const turnChance = mustLeave ? 0.92 : v.kind === 3 ? 0.14 : 0.24;
        if (roll < turnChance) {
          startTurn(v, nodeId, halfOther, walkerNear);
          const started = v.turn as TurnState | null;
          if (started) {
            turningCount += 1;
            v.rx = started.x0;
            v.rz = started.z0;
            continue;
          }
        }
        v.nodeRef = v.dir > 0 ? v.nodeRef + 1 : v.nodeRef - 1;
        if (v.nodeRef < 0 || v.nodeRef >= nodes.length) v.nodeRef = nextNodeIndex(v);
      }

      // Leader in the same lane.
      let leaderGap = Infinity;
      let leaderSpeed = 0;
      const list = laneCars[v.lane];
      for (let k = 0; k < list.length; k++) {
        const u = vehicles[list[k]];
        if (u === v) continue;
        const fd = (u.s - v.s) * v.dir;
        if (fd <= 0.1) continue;
        const gap = fd - (v.len + u.len) * 0.5;
        if (gap < leaderGap) {
          leaderGap = gap;
          leaderSpeed = u.speed;
        }
      }

      // Signal ahead.
      let stopGap = Infinity;
      let redLight = false;
      if (nodeId >= 0 && dCenter > 0) {
        const signal = roads.signalState(nodeId, v.corridor, time);
        // Stop with the front bumper just before the stop line.
        const stopCenter = halfOther + 5.0 + v.len * 0.5;
        const gapToLine = dCenter - stopCenter;
        let mustStop = false;
        if (signal.state === 'red') mustStop = true;
        else if (signal.state === 'yellow') mustStop = gapToLine > (v.speed * v.speed) / (2 * 3.4) + 0.6;
        if (mustStop && gapToLine > -0.3) {
          redLight = true;
          stopGap = Math.max(0, gapToLine);
        } else if (signal.state === 'green' && leaderGap < Infinity) {
          // Do not block the box: stay out while the lane beyond is jammed.
          const needed = Math.max(0, dCenter - halfOther) + v.len + 2.0;
          if (leaderSpeed < 1.2 && leaderGap < needed && gapToLine > -0.3) {
            redLight = true;
            stopGap = Math.max(0, gapToLine);
          }
        }
      }

      let target = v.desired;
      if (leaderGap < Infinity) {
        const usable = leaderGap - 1.15;
        const follow = usable <= 0 ? 0 : Math.sqrt(2 * 2.7 * Math.min(usable, 60));
        if (follow < target) target = follow;
        if (leaderSpeed < 0.4 && leaderGap < 2.0) target = 0;
      }
      if (redLight) {
        if (stopGap <= 0.25) target = 0;
        else {
          const brake = Math.sqrt(2 * 3.2 * stopGap);
          if (brake < target) target = brake;
        }
      }
      if (target > v.speed) v.speed = Math.min(target, v.speed + 2.7 * step);
      else v.speed = Math.max(target, v.speed - 6.8 * step);
      if (v.speed < 0.03 && target <= 0.05) v.speed = 0;

      v.s += v.dir * v.speed * step;

      // Wrap at the map edge; wait if the far end is occupied.
      if (v.dir > 0 && v.s > c.len - 0.6) {
        const startS = 0.8;
        if (laneIsFree(v.lane, startS, v.dir, v.len)) {
          v.s = startS;
          v.nodeRef = nextNodeIndex(v);
        } else {
          v.s = c.len - 0.6;
          v.speed = 0;
        }
      } else if (v.dir < 0 && v.s < 0.6) {
        const startS = c.len - 0.8;
        if (laneIsFree(v.lane, startS, v.dir, v.len)) {
          v.s = startS;
          v.nodeRef = nextNodeIndex(v);
        } else {
          v.s = 0.6;
          v.speed = 0;
        }
      }

      const p = roads.sample(v.corridor, v.s);
      const lat = v.dir * v.laneOffset;
      v.rx = p.x + -p.tz * lat;
      v.rz = p.z + p.tx * lat;
      v.ryaw = Math.atan2(p.tx * v.dir, p.tz * v.dir);

      v.red = redLight;
      v.gapDbg = redLight ? stopGap : dCenter;
      if (v.speed > 0.6) movingCount += 1;
      else stoppedCount += 1;
      if (redLight && v.speed < 0.6) atRedCount += 1;
    }

    renderVehicles();
  };

  /* -------------------------- Start-up primed ----------------------------- */

  for (const v of vehicles) {
    const p = roads.sample(v.corridor, v.s);
    const lat = v.dir * v.laneOffset;
    v.rx = p.x + -p.tz * lat;
    v.rz = p.z + p.tx * lat;
    v.ryaw = Math.atan2(p.tx * v.dir, p.tz * v.dir);
  }
  renderVehicles();
  update(0, 0, 0.65);

  const instanceTotal =
    carSlots * 6 + taxiCount + hiCarSlots * 10 + taxiCount + busSlots * 8 + busSlots * 8 +
    poles.length * 4 + crossBars.length + stopBars.length + parkedTotal * 6 + parkedTotal * 12 +
    parkedTrucks.length * 9 + parkedTrucks.length * 6;

  const debug = (): TrafficDebug => {
    const sample: TrafficDebug['sample'] = [];
    for (let i = 0; i < vehicles.length && sample.length < 10; i += Math.max(1, Math.floor(vehicles.length / 12))) {
      const v = vehicles[i];
      sample.push({
        x: Number(v.rx.toFixed(2)),
        z: Number(v.rz.toFixed(2)),
        speed: Number(v.speed.toFixed(2)),
        corridor: corridors[v.corridor].name,
        dir: v.dir,
        turn: v.turn !== null,
        red: v.red,
        gap: Number(v.gapDbg.toFixed(1)),
      });
    }
    let closestRed: TrafficDebug['closestRed'] = null;
    let minSpeed = Infinity;
    for (const v of vehicles) {
      if (v.speed < minSpeed) minSpeed = v.speed;
      if (v.red && (!closestRed || v.gapDbg < closestRed.gap)) {
        closestRed = { speed: Number(v.speed.toFixed(2)), gap: Number(v.gapDbg.toFixed(2)), corridor: corridors[v.corridor].name, node: v.nodeRef };
      }
    }
    return {
      vehicles: vehicles.length,
      cars: carUseCount,
      closestRed,
      minSpeed: Number(minSpeed.toFixed(2)),
      buses: busUseCount,
      time: Number(lastTime.toFixed(2)),
      moving: movingCount,
      stopped: stoppedCount,
      atRed: atRedCount,
      turning: turningCount,
      signals: signalCount,
      sample,
    };
  };

  return {
    group,
    stats: {
      cars: carUseCount,
      buses: busUseCount,
      parkedCars: parkedCars.length,
      trucks: parkedTrucks.length,
      signals: signalCount,
      crosswalks: crossBars.length,
      stopLines: stopBars.length,
      lanes: lanes.length,
      vehicles: vehicles.length,
      instances: instanceTotal,
    },
    update,
    debug,
    dispose(): void {
      for (const mesh of [...group.children]) {
        const inst = mesh as THREE.InstancedMesh;
        if (inst.isInstancedMesh) inst.dispose();
        if (inst.parent) inst.parent.remove(inst);
      }
      for (const g of geometries) g.dispose();
      for (const m of materials) m.dispose();
      geometries.length = 0;
      materials.length = 0;
      group.clear();
    },
  };
}

function finishStatic(...meshes: THREE.InstancedMesh[]): void {
  for (const mesh of meshes) {
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
  }
}
