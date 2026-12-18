import * as THREE from 'three';
import { CELL } from '../levels/level0.js';
import { hash2 } from '../core/utils.js';
import {
  C2, F2, G2, L2, boxGeo, rodGeo, pipeGeo, sphereGeo, torusGeo, coneGeo, decalGeo, setGeoColor,
  localBox, puddleGeo2, buildPanel2, faceYaw,
} from './l2Kit.js';
import {
  addPipe2, addPipeHanger, addDuct2, addCableRun2, addHangingCable2, addFloorGrate2,
} from './l2Pipes.js';

// Level 2's floor, ceiling, ceiling pipe nest, vents, fixtures, steam vents
// and floor clutter (puddles, soaked papers, broken glass, hazard paint).

const TILE_FLOOR = 2.6; // metres per floor texture repeat (own scale, not Level 1's)

// ---- floor -----------------------------------------------------------------

export function buildL2Floor2(buckets, world, cx, cz, type) {
  const { layout, seed } = world;
  const x0 = cx * CELL, z0 = cz * CELL;
  const g = new THREE.PlaneGeometry(CELL, CELL, 4, 4);
  g.rotateX(-Math.PI / 2);
  g.translate(x0 + CELL / 2, 0, z0 + CELL / 2);
  const pos = g.attributes.position, uv = g.attributes.uv;
  const col = F2[type] || F2.tunnel;
  const openN = layout.isOpenEdge('h', cz, cx);
  const openS = layout.isOpenEdge('h', cz + 1, cx);
  const openW = layout.isOpenEdge('v', cx, cz);
  const openE = layout.isOpenEdge('v', cx + 1, cz);
  const tv = 0.9 + 0.16 * hash2(cx * 3 + 1, cz * 7 + 2, (seed ^ 0x3c6ef372) >>> 0);
  // Two wet patches per cell placed by hash.
  const wp = [];
  for (let k = 0; k < 2; k++) {
    const h1 = hash2(cx * 5 + k * 3 + 1, cz * 9 + k * 7 + 2, (seed ^ 0x77a1c3d5) >>> 0);
    const h2 = hash2(cx * 11 + k + 4, cz * 3 + k * 5 + 9, (seed ^ 0x1f83d9ab) >>> 0);
    wp.push({ x: x0 + 0.8 + h1 * 2.4, z: z0 + 0.8 + h2 * 2.4, r: 0.9 + h1 * 0.7 });
  }
  const colors = new Float32Array(pos.count * 3);
  for (let p = 0; p < pos.count; p++) {
    const wx = pos.getX(p), wz = pos.getZ(p);
    uv.setXY(p, wx / TILE_FLOOR, -wz / TILE_FLOOR);
    let ao = 1;
    const dn = wz - z0, ds = z0 + CELL - wz, dw = wx - x0, de = x0 + CELL - wx;
    // Ambient darkening along closed walls (smooth quadratic falloff).
    if (!openN && dn < 0.5) ao *= 1 - 0.34 * Math.pow(1 - dn / 0.5, 2);
    if (!openS && ds < 0.5) ao *= 1 - 0.34 * Math.pow(1 - ds / 0.5, 2);
    if (!openW && dw < 0.5) ao *= 1 - 0.34 * Math.pow(1 - dw / 0.5, 2);
    if (!openE && de < 0.5) ao *= 1 - 0.34 * Math.pow(1 - de / 0.5, 2);
    // Wet patches are darker and a touch glossier-looking.
    let wet = 0;
    for (const w of wp) {
      const d = Math.hypot(wx - w.x, wz - w.z) / w.r;
      if (d < 1) wet = Math.max(wet, 1 - d * d);
    }
    const m = ao * tv * (1 - 0.28 * wet);
    colors[p * 3] = col[0] * m;
    colors[p * 3 + 1] = col[1] * m;
    colors[p * 3 + 2] = col[2] * m;
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  buckets.floor.push(g);
}

// ---- ceiling ---------------------------------------------------------------

export function buildL2Ceil2(buckets, world, cx, cz, type) {
  const { layout, seed } = world;
  const x0 = cx * CELL, z0 = cz * CELL;
  const g = new THREE.PlaneGeometry(CELL, CELL, 2, 2);
  g.rotateX(Math.PI / 2); // faces down
  g.translate(x0 + CELL / 2, L2, z0 + CELL / 2);
  const pos = g.attributes.position, uv = g.attributes.uv;
  const col = G2[type] || G2.tunnel;
  const openN = layout.isOpenEdge('h', cz, cx);
  const openS = layout.isOpenEdge('h', cz + 1, cx);
  const openW = layout.isOpenEdge('v', cx, cz);
  const openE = layout.isOpenEdge('v', cx + 1, cz);
  const tv = 0.86 + 0.18 * hash2(cx * 7 + 3, cz * 5 + 1, (seed ^ 0x51ed270b) >>> 0);
  const colors = new Float32Array(pos.count * 3);
  for (let p = 0; p < pos.count; p++) {
    const wx = pos.getX(p), wz = pos.getZ(p);
    uv.setXY(p, wx / 2.2, wz / 2.2);
    let ao = 1;
    const dn = wz - z0, ds = z0 + CELL - wz, dw = wx - x0, de = x0 + CELL - wx;
    if (!openN && dn < 0.42) ao *= 1 - 0.3 * Math.pow(1 - dn / 0.42, 2);
    if (!openS && ds < 0.42) ao *= 1 - 0.3 * Math.pow(1 - ds / 0.42, 2);
    if (!openW && dw < 0.42) ao *= 1 - 0.3 * Math.pow(1 - dw / 0.42, 2);
    if (!openE && de < 0.42) ao *= 1 - 0.3 * Math.pow(1 - de / 0.42, 2);
    const m = ao * tv;
    colors[p * 3] = col[0] * m;
    colors[p * 3 + 1] = col[1] * m;
    colors[p * 3 + 2] = col[2] * m;
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  buckets.ceil.push(g);

  // Own ceiling structure: a concrete downstand beam on the cell centre line
  // in both directions, plus a small steel gusset where they cross.
  const yB = L2 - 0.075;
  buckets.detail.push(boxGeo(CELL, 0.15, 0.15, x0 + 2, yB, z0 + 2, C2.concreteDark));
  buckets.detail.push(boxGeo(0.15, 0.15, CELL, x0 + 2, yB, z0 + 2, C2.concreteDark));
  buckets.metal.push(boxGeo(0.24, 0.035, 0.24, x0 + 2, yB - 0.085, z0 + 2, C2.steelDark));
}

// ---- ceiling pipe nests ----------------------------------------------------

function ceilingPipes(buckets, world, cx, cz, type) {
  const { seed } = world;
  const x0 = cx * CELL, z0 = cz * CELL;
  const r = hash2(cx * 9 + 2, cz * 7 + 5, (seed ^ 0x6a09e667) >>> 0);
  const r2 = hash2(cx * 5 + 8, cz * 13 + 1, (seed ^ 0xbb67ae85) >>> 0);
  const M = buckets.metal;
  const runX = (y, lane, rad, color, opts = {}) => {
    const { lag = false, out = 0, grille = null, hang = true } = opts;
    addPipe2(buckets, 'x', x0 + 2, y, z0 + lane, CELL + 0.08, rad, color, { lag, seg: 8, bands: 3 });
    if (hang && out < 0.01) {
      addPipeHanger(buckets, x0 + 1.3, z0 + lane, y, rad);
      addPipeHanger(buckets, x0 + 2.75, z0 + lane, y, rad);
    }
    void grille;
  };
  const runZ = (y, lane, rad, color, opts = {}) => {
    const { lag = false, hang = true } = opts;
    addPipe2(buckets, 'z', x0 + lane, y, z0 + 2, CELL + 0.08, rad, color, { lag, seg: 8, bands: 3 });
    if (hang) {
      addPipeHanger(buckets, x0 + lane, z0 + 1.3, y, rad);
      addPipeHanger(buckets, x0 + lane, z0 + 2.75, y, rad);
    }
  };

  if (type === 'hot' || type === 'pump') {
    runX(2.56, 1.15, 0.1, C2.pipeRust, { lag: true });
    runX(2.36, 1.55, 0.055, C2.pipeYellow);
    runX(2.62, 3.1, 0.06, r < 0.5 ? C2.pipeDark : C2.pipeRust);
    if (r < 0.7) runZ(2.48, 3.2, 0.05, C2.pipeTeal);
  } else if (type === 'cool') {
    runX(2.58, 1.0, 0.075, C2.pipeTeal, { lag: true });
    runX(2.66, 2.55, 0.05, C2.pipeDark);
    addDuct2(buckets, 'x', x0 + 2, 2.5, z0 + 3.15, CELL + 0.04, 0.62, 0.34, { grilleAt: [0] });
    if (r < 0.55) runZ(2.4, 3.1, 0.05, C2.pipeTeal);
  } else if (type === 'brownout') {
    runX(2.58, 1.2, 0.05, C2.pipeDark);
    addCableRun2(buckets, 'x', x0 + 2, 2.62, z0 + 1.9, CELL + 0.06, r, { count: 4, sag: 0.16 });
    if (r2 < 0.5) addCableRun2(buckets, 'z', x0 + 3.0, 2.6, z0 + 2, CELL + 0.06, r2, { count: 2, sag: 0.12 });
    if (r2 < 0.6) addHangingCable2(buckets, x0 + 1.2 + r * 1.6, L2 - 0.01, z0 + 2.7, 0.55 + r2 * 0.4, r + r2);
  } else if (type === 'tram') {
    runX(2.5, 1.0, 0.085, C2.pipeRust, { lag: true });
    runX(2.62, 1.4, 0.06, C2.pipeDark);
    if (r < 0.6) runZ(2.52, 3.15, 0.05, C2.pipeRust);
  } else if (type === 'storage') {
    runX(2.56, 1.05, 0.06, C2.pipeTeal);
    runX(2.42, 1.42, 0.04, C2.pipeRust);
    addCableRun2(buckets, 'x', x0 + 2, 2.62, z0 + 2.9, CELL + 0.06, r, { count: 3 });
  } else if (type === 'control') {
    runX(2.62, 1.0, 0.05, C2.pipeDark);
    if (r < 0.6) addDuct2(buckets, 'z', x0 + 1.05, 2.52, z0 + 2, CELL + 0.02, 0.46, 0.28, { grilleAt: [0.4] });
    addCableRun2(buckets, 'x', x0 + 2, 2.62, z0 + 2.85, CELL + 0.06, r2, { count: 4, sag: 0.1 });
  } else if (type === 'exit3') {
    runX(2.56, 1.15, 0.07, C2.pipeRust, { lag: true });
    runX(2.38, 1.5, 0.045, C2.pipeDark);
  } else if (type === 'arrival') {
    runX(2.56, 1.15, 0.085, C2.pipeRust, { lag: true });
    runX(2.36, 1.5, 0.05, C2.pipeTeal);
    runX(2.62, 3.0, 0.05, C2.pipeYellow);
  } else if (type === 'brick') {
    runX(2.58, 1.2, 0.06, C2.pipeRust);
    if (r < 0.6) runX(2.4, 1.55, 0.035, C2.pipeDark);
    if (r2 < 0.45) runZ(2.5, 3.1, 0.05, C2.pipeTeal);
  } else if (type === 'camp') {
    runX(2.64, 1.0, 0.05, C2.pipeDark, { hang: false });
    runX(2.6, 1.6, 0.035, C2.pipeRust, { hang: false });
  } else {
    // tunnel / junction: the default nest of three lines.
    runX(2.56, 1.15, 0.06, r < 0.5 ? C2.pipeTeal : C2.pipeRust);
    if (r2 < 0.75) runX(2.4, 1.5, 0.038, r2 < 0.4 ? C2.pipeDark : C2.pipeYellow);
    runX(2.62, 3.0, 0.048, r2 < 0.5 ? C2.pipeRust : C2.pipeDark);
    if (r < 0.5) runZ(2.5, 3.1, 0.05, C2.pipeTeal);
    if (r > 0.82) addHangingCable2(buckets, x0 + 1.4 + r2 * 1.2, L2 - 0.01, z0 + 2.2 + r * 0.5, 0.5 + r2 * 0.3, r);
  }
  void M;
}

// A floor-to-ceiling riser pipe in a closed corner of the cell.
function cornerRisers(buckets, world, cx, cz, type) {
  const { layout, seed } = world;
  const x0 = cx * CELL, z0 = cz * CELL;
  if (type === 'camp' || type === 'control' || type === 'exit3') return;
  const openN = layout.isOpenEdge('h', cz, cx);
  const openS = layout.isOpenEdge('h', cz + 1, cx);
  const openW = layout.isOpenEdge('v', cx, cz);
  const openE = layout.isOpenEdge('v', cx + 1, cz);
  const corners = [];
  if (!openN && !openW) corners.push([x0 + 0.2, z0 + 0.2]);
  if (!openN && !openE) corners.push([x0 + CELL - 0.2, z0 + 0.2]);
  if (!openS && !openW) corners.push([x0 + 0.2, z0 + CELL - 0.2]);
  if (!openS && !openE) corners.push([x0 + CELL - 0.2, z0 + CELL - 0.2]);
  if (!corners.length) return;
  const r = hash2(cx * 11 + 3, cz * 13 + 7, (seed ^ 0x3c6ef372) >>> 0);
  const chance = type === 'hot' || type === 'pump' ? 0.85 : type === 'cool' ? 0.7 : type === 'tunnel' || type === 'junction' || type === 'brick' ? 0.55 : 0.35;
  if (r > chance) return;
  const [px, pz] = corners[Math.floor(r * 997) % corners.length];
  const cols = type === 'hot' || type === 'pump' ? [C2.pipeRust, C2.pipeYellow] : type === 'cool' ? [C2.pipeTeal, C2.pipeDark] : [C2.pipeRust, C2.pipeTeal, C2.pipeDark];
  const col = cols[Math.floor(r * 991) % cols.length];
  const rad = 0.05 + (r * 7 % 1) * 0.035;
  buckets.metal.push(pipeGeo('y', px, L2 / 2, pz, L2, rad, col, 8));
  buckets.metal.push(boxGeo(rad * 3.2, 0.07, rad * 3.2, px, 0.045, pz, C2.steelDark));
  buckets.metal.push(boxGeo(rad * 3.2, 0.07, rad * 3.2, px, L2 - 0.05, pz, C2.steelDark));
  for (const fy of [0.85, 1.75]) {
    const fr = rad * 1.75;
    if (type === 'hot' || type === 'pump') {
      buckets.metal.push(boxGeo(fr * 2, 0.07, fr * 2, px, fy, pz, C2.laggingBand));
    } else {
      buckets.metal.push(boxGeo(fr * 2, 0.055, fr * 2, px, fy, pz, C2.steelDark));
    }
  }
}

// ---- 45-degree corner ribs -------------------------------------------------

export function buildL2CornerRib(buckets, world, rib) {
  const { x: cx, z: cz, corner } = rib;
  const x0 = cx * CELL, z0 = cz * CELL, x1 = x0 + CELL, z1 = z0 + CELL;
  let px, pz, yaw;
  if (corner === 'ne') { px = x1 - 0.5; pz = z0 + 0.5; yaw = -Math.PI / 4; }
  else if (corner === 'nw') { px = x0 + 0.5; pz = z0 + 0.5; yaw = Math.PI / 4; }
  else if (corner === 'se') { px = x1 - 0.5; pz = z1 - 0.5; yaw = Math.PI / 4; }
  else { px = x0 + 0.5; pz = z1 - 0.5; yaw = -Math.PI / 4; }
  const len = 1.44;
  localBox(buckets.detail, len, L2, 0.22, 0, L2 / 2, 0, px, pz, yaw, C2.concrete);
  // Steel chamfer strips top and bottom, with a bolt strip down the face.
  localBox(buckets.metal, len + 0.03, 0.11, 0.26, 0, 0.06, 0, px, pz, yaw, C2.steelDark);
  localBox(buckets.metal, len + 0.03, 0.09, 0.26, 0, L2 - 0.05, 0, px, pz, yaw, C2.steelDark);
  localBox(buckets.metal, 0.12, L2 - 0.2, 0.25, 0, L2 / 2, 0, px, pz, yaw, C2.steel);
  // Two hazard strips on the chamfer.
  const nx = Math.sin(yaw), nz = Math.cos(yaw);
  const ox = px + nx * 0.135, oz = pz + nz * 0.135;
  buckets.decals.push(decalGeo(4, 1.1, 0.2, ox, 0.42, oz, yaw, [1, 1, 1]));
  buckets.decals.push(decalGeo(4, 1.1, 0.2, ox, 2.2, oz, yaw, [1, 1, 1]));
  void cx; void cz;
}

// ---- fixtures (own panels: white/orange/violet/red tubes + hanging bulbs) --

export function buildFixture2(buckets, f, world) {
  const long = f.hang ? 0.34 : 0.86;
  const short = f.hang ? 0.2 : 0.075;
  const y = f.y;
  if (f.hang) {
    // Pendant bulb over the camp and the exit sign: cord, dark shade, bulb, cage.
    buckets.metal.push(rodGeo(f.x, L2, f.z, f.x, y + 0.2, f.z, 0.014, C2.cable, 4));
    const shade = new THREE.CylinderGeometry(0.055, 0.2, 0.14, 12, 1);
    shade.translate(f.x, y + 0.16, f.z);
    buckets.metal.push(setGeoColor(shade, [0.19, 0.19, 0.18]));
    buckets.metal.push(sphereGeo(0.065, f.x, y + 0.06, f.z, C2.brass, 8));
    buckets.glow.push(sphereGeo(0.085, f.x, y - 0.04, f.z, f.mode === 6 ? C2.lampRed : C2.lampWarm, 10));
    buckets.metal.push(torusGeo(0.11, 0.009, f.x, y - 0.04, f.z, C2.steelDark, 'y', 4, 10));
    buckets.metal.push(rodGeo(f.x - 0.11, y - 0.04, f.z, f.x + 0.11, y - 0.04, f.z, 0.007, C2.steelDark, 4));
    buckets.metal.push(rodGeo(f.x, y - 0.04, f.z - 0.11, f.x, y - 0.04, f.z + 0.11, 0.007, C2.steelDark, 4));
    buildPanel2(buckets.panels, { ...f, y: y - 0.09 }, long, short);
    return;
  }
  const alongX = f.rot === 0;
  const hw = alongX ? long : short, hd = alongX ? short : long;
  // Housing, rim, end caps.
  buckets.metal.push(boxGeo(hw * 2 + 0.12, 0.06, hd * 2 + 0.07, f.x, y + 0.045, f.z, C2.steelDark));
  buckets.metal.push(boxGeo(hw * 2 + 0.02, 0.045, hd * 2 + 0.03, f.x, y + 0.098, f.z, C2.steel));
  for (const s of [-1, 1]) {
    const ex = f.x + (alongX ? s * (long + 0.05) : 0);
    const ez = f.z + (alongX ? 0 : s * (long + 0.05));
    buckets.metal.push(boxGeo(alongX ? 0.05 : 0.2, 0.075, alongX ? 0.2 : 0.05, ex, y + 0.05, ez, C2.steelDark));
  }
  // Two thin drop rods to the ceiling (or short conduit stems on hanging frames).
  for (const s of [-0.68, 0.68]) {
    const sx = f.x + (alongX ? s * long : 0), sz = f.z + (alongX ? 0 : s * long);
    buckets.metal.push(rodGeo(sx, y + 0.11, sz, sx, L2, sz, 0.016, C2.steelDark, 4));
  }
  buildPanel2(buckets.panels, f, long, short);
}

// ---- steam vents and wisps ------------------------------------------------

function steamQuad(buckets, jet, seed) {
  const q = [];
  const uv = [];
  const attrs = { aSeed: [], aPeriod: [], aPhase: [], aOn: [], aTone: [], aAmp: [] };
  const pushV = (p, u, v) => {
    q.push(p[0], p[1], p[2]);
    uv.push(u, v);
    attrs.aSeed.push(seed);
    attrs.aPeriod.push(jet.period ?? 8);
    attrs.aPhase.push(jet.phase ?? 0);
    attrs.aOn.push(jet.onTime ?? 0);
    attrs.aTone.push(jet.tone ?? 0.85);
    attrs.aAmp.push(jet.kind === 'wisp' ? 0.42 : 1.0);
  };
  const pushQuad = (c) => {
    // c: [bottom-left, bottom-right, top-right, top-left]
    pushV(c[0], 0, 0); pushV(c[1], 1, 0); pushV(c[2], 1, 1);
    pushV(c[0], 0, 0); pushV(c[2], 1, 1); pushV(c[3], 0, 1);
  };
  if (jet.kind === 'wall') {
    const dx = jet.dx, dz = jet.dz;
    const L = 2.15, H = 0.95, y0 = 0.06;
    const nx = -dz, nz = dx; // perpendicular
    const ox = jet.x + dx * 0.06, oz = jet.z + dz * 0.06;
    const w = 0.34;
    // Two crossed planes along the jet axis.
    pushQuad([
      [ox, y0, oz], [ox + dx * L, y0, oz + dz * L], [ox + dx * L, y0 + H, oz + dz * L], [ox, y0 + H, oz],
    ]);
    pushQuad([
      [ox + nx * w, y0 + 0.05, oz + nz * w], [ox + dx * L + nx * w * 0.5, y0 + 0.05, oz + dz * L + nz * w * 0.5],
      [ox + dx * L + nx * w * 0.5, y0 + H + 0.06, oz + dz * L + nz * w * 0.5], [ox + nx * w, y0 + H + 0.05, oz + nz * w],
    ]);
    pushQuad([
      [ox + dx * L * 0.5, y0 + 0.02, oz + dz * L * 0.5], [ox + dx * L * 0.96, y0 + 0.02, oz + dz * L * 0.96],
      [ox + dx * L * 0.96, y0 + H * 0.75, oz + dz * L * 0.96], [ox + dx * L * 0.5, y0 + H * 0.75, oz + dz * L * 0.5],
    ]);
  } else if (jet.kind === 'floor') {
    const x = jet.x, z = jet.z, y0 = 0.05, H = 2.25, W = 0.62;
    const addCross = (rot) => {
      const c = Math.cos(rot), s = Math.sin(rot);
      const ax = c * W, az = s * W;
      const bx = -s * W, bz = c * W;
      pushQuad([
        [x - ax, y0, z - az], [x + ax, y0, z + az], [x + bx * 1.05 + ax * 0.6, y0 + H, z + bz * 1.05 + az * 0.6], [x + bx * 1.05 - ax * 0.6, y0 + H, z + bz * 1.05 - az * 0.6],
      ]);
    };
    addCross(0);
    addCross(Math.PI / 2);
    addCross(Math.PI / 4);
  } else {
    // Harmless wisp: a small crossed vapour puff.
    const x = jet.x, z = jet.z, y = jet.y ?? 1.0;
    const y0 = Math.max(0.06, y - 0.5), y1 = Math.min(L2 - 0.1, y + 0.62);
    const W = 0.46;
    pushQuad([[x - W, y0, z], [x + W, y0, z], [x + W * 0.85, y1, z], [x - W * 0.85, y1, z]]);
    pushQuad([[x, y0, z - W], [x, y0, z + W], [x, y1, z + W * 0.85], [x, y1, z - W * 0.85]]);
    pushQuad([[x - W * 0.7, y0, z - W * 0.7], [x + W * 0.7, y0, z + W * 0.7], [x + W * 0.6, y1, z + W * 0.6], [x - W * 0.6, y1, z - W * 0.6]]);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(q, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('aSeed', new THREE.Float32BufferAttribute(attrs.aSeed, 1));
  g.setAttribute('aPeriod', new THREE.Float32BufferAttribute(attrs.aPeriod, 1));
  g.setAttribute('aPhase', new THREE.Float32BufferAttribute(attrs.aPhase, 1));
  g.setAttribute('aOn', new THREE.Float32BufferAttribute(attrs.aOn, 1));
  g.setAttribute('aTone', new THREE.Float32BufferAttribute(attrs.aTone, 1));
  g.setAttribute('aAmp', new THREE.Float32BufferAttribute(attrs.aAmp, 1));
  buckets.steam.push(g);
}

// Mesh + steam quads for every hazard jet / wisp owned by this chunk.
export function buildSteamVents2(buckets, world, cx, cz) {
  const { layout, seed } = world;
  for (const jet of layout.steamJets) {
    if (Math.floor(jet.x / CELL / 4) !== cx || Math.floor(jet.z / CELL / 4) !== cz) continue;
    const s = hash2(Math.round(jet.x * 7), Math.round(jet.z * 5), (seed ^ 0x49f1c09b) >>> 0);
    const period = jet.period ?? 7 + s * 3;
    const phase = jet.phase ?? s * period;
    const onTime = jet.onTime ?? 0;
    const full = { ...jet, period, phase, onTime };
    steamQuad(buckets, full, s * 100);
    if (jet.kind === 'floor') {
      // Rusty floor vent: grating, collar plate, scorch ring and a puddle.
      addFloorGrate2(buckets, jet.x, jet.z, 0.78, 0.016, true);
      buckets.metal.push(boxGeo(1.04, 0.03, 1.04, jet.x, 0.012, jet.z, C2.rustDark));
      buckets.metal.push(torusGeo(0.55, 0.035, jet.x, 0.02, jet.z, C2.rust, 'y', 5, 16));
      buckets.puddles.push(puddleGeo2(jet.x + 0.25, jet.z + 0.18, 0.85, 0.68, s * 3, s + 2, 0.012));
    } else if (jet.kind === 'wall') {
      // A ruptured wall pipe: torn collar with a flange and a short stub.
      const wx = jet.x, wz = jet.z;
      const dx = jet.dx, dz = jet.dz;
      const yaw = Math.atan2(dx, dz);
      const fx = wx + dx * 0.13, fz = wz + dz * 0.13;
      // Flange ring (facing the jet) and ragged stub.
      const fl = new THREE.CylinderGeometry(0.2, 0.2, 0.09, 12);
      fl.rotateX(Math.PI / 2);
      fl.rotateY(yaw);
      fl.translate(wx + dx * 0.04, 0.42, wz + dz * 0.04);
      buckets.metal.push(setGeoColor(fl, C2.steelDark));
      const stub = new THREE.CylinderGeometry(0.1, 0.085, 0.34, 10);
      stub.rotateX(Math.PI / 2);
      stub.rotateY(yaw);
      stub.translate(fx + dx * 0.08, 0.42, fz + dz * 0.08);
      buckets.metal.push(setGeoColor(stub, C2.pipeRust));
      // Feed pipe rising from the stub to the ceiling on the wall face.
      buckets.metal.push(rodGeo(wx, 0.42, wz, wx, L2 - 0.25, wz, 0.06, C2.pipeRust, 8));
      buckets.metal.push(torusGeo(0.11, 0.034, wx, 1.2, wz, C2.pipeYellow, 'y', 5, 12));
      // Puddle under the leak.
      buckets.puddles.push(puddleGeo2(wx + dx * 0.9 + dz * 0.3, wz + dz * 0.9 + dx * 0.3, 0.7, 0.5, s * 2, s + 5, 0.012));
    } else {
      // Wisp source: a slim brass relief valve or small ceiling extractor.
      if (jet.y >= 1.6) {
        const vx = jet.x, vz = jet.z;
        buckets.metal.push(rodGeo(vx, jet.y + 0.35, vz, vx, L2 - 0.12, vz, 0.045, C2.pipeCopper, 7));
        buckets.metal.push(torusGeo(0.085, 0.03, vx, jet.y + 0.35, vz, C2.brass, 'y', 5, 10));
        buckets.metal.push(sphereGeo(0.075, vx, jet.y + 0.22, vz, C2.brass, 8));
      } else {
        addFloorGrate2(buckets, jet.x, jet.z, 0.56, 0.016, false);
      }
    }
  }
}

// ---- cell dressing ---------------------------------------------------------

export function dressL2Cell2(buckets, world, cx, cz, type) {
  const { layout, seed } = world;
  const x0 = cx * CELL, z0 = cz * CELL;
  const D = buckets.detail, M = buckets.metal;
  const r = hash2(cx * 7 + 11, cz * 13 + 3, (seed ^ 0x1f83d9ab) >>> 0);
  const r2 = hash2(cx * 17 + 5, cz * 3 + 9, (seed ^ 0x5be0cd19) >>> 0);
  const r3 = hash2(cx * 3 + 8, cz * 11 + 6, (seed ^ 0x9b05688c) >>> 0);

  ceilingPipes(buckets, world, cx, cz, type);
  cornerRisers(buckets, world, cx, cz, type);

  // Puddles.
  const puddleCount = type === 'pump' ? 2 : type === 'hot' ? (r < 0.65 ? 2 : 1) : type === 'tram' ? (r < 0.5 ? 1 : 0)
    : type === 'camp' || type === 'control' || type === 'exit3' || type === 'arrival' ? 0 : (r < 0.3 ? 1 : 0);
  for (let k = 0; k < puddleCount; k++) {
    const px = x0 + 0.9 + r2 * 2.2, pz = z0 + 0.9 + r3 * 2.2;
    buckets.puddles.push(puddleGeo2(px, pz, 0.7 + r * 0.55, 0.5 + r2 * 0.45, r3 * 6.28, r + k * 3, 0.012));
  }
  // A floor drain in most service cells.
  if ((type === 'tunnel' || type === 'junction' || type === 'brick' || type === 'storage' || type === 'tram' || type === 'brownout') && r2 < 0.55) {
    addFloorGrate2(buckets, x0 + 1.2 + r3 * 1.6, z0 + 1.2 + r * 1.6, 0.54, 0.014, false);
  }

  // Soaked papers, cups and broken glass.
  const paperCount = type === 'camp' || type === 'control' ? 3 : type === 'tunnel' || type === 'brownout' || type === 'storage' || type === 'arrival' ? 2 : 1;
  for (let k = 0; k < paperCount; k++) {
    const h1 = hash2(cx * 29 + k * 7 + 1, cz * 31 + k * 5 + 2, (seed ^ 0x243f6a88) >>> 0);
    const h2 = hash2(cx * 37 + k + 3, cz * 23 + k * 11 + 5, (seed ^ 0xb7e15162) >>> 0);
    const px = x0 + 0.55 + h1 * 2.9, pz = z0 + 0.55 + h2 * 2.9;
    const shade = 0.62 + h1 * 0.3;
    D.push(boxGeo(0.21, 0.005, 0.3, px, 0.012 + k * 0.002, pz, C2.paper.map((v) => v * shade), h1 * 6.28));
  }
  if ((type === 'tunnel' || type === 'brownout' || type === 'junction' || type === 'arrival' || type === 'storage') && r3 < 0.5) {
    // Broken glass from a smashed bulb.
    const gx = x0 + 0.7 + r * 2.6, gz = z0 + 0.7 + r2 * 2.6;
    for (let k = 0; k < 4; k++) {
      const h1 = hash2(k * 13 + 3, Math.round(gx * 9), (seed ^ 0xa54ff53a) >>> 0);
      const h2 = hash2(k * 7 + 5, Math.round(gz * 9), (seed ^ 0x510e527f) >>> 0);
      D.push(boxGeo(0.05 + h1 * 0.05, 0.012, 0.035 + h2 * 0.04, gx + (h1 - 0.5) * 0.55, 0.02, gz + (h2 - 0.5) * 0.55, C2.glass.map((v) => v * (0.6 + h1 * 0.4)), h1 * 5));
    }
  }

  // Painted hazard stripes in the junctions, pump room, storage bay and tram hall.
  if (type === 'junction' || type === 'pump' || type === 'storage' || type === 'tram' || type === 'exit3') {
    if (r < 0.7) {
      const yaw = r2 < 0.5 ? 0 : Math.PI / 2;
      const off = (r3 - 0.5) * 1.2;
      buckets.decals.push(decalGeo(4, 2.2, 0.26, x0 + 2 + (yaw ? off : 0), 0.018, z0 + 2 + (yaw ? 0 : off), yaw, [1, 1, 1], { floor: true }));
    }
  }
  if (type === 'hot' || type === 'pump') {
    // Hot-zone floor marking.
    if (r2 < 0.55) {
      const px = x0 + 0.5, pz = z0 + 0.5;
      buckets.decals.push(decalGeo(2, 0.8, 0.8, px + (r - 0.5) * 1.2, 0.02, pz + (r3 - 0.5) * 1.2, r * 6.28, [1, 1, 1], { floor: true }));
    }
  }
  // Camp: a chalk hopscotch / rug rectangle on the floor.
  if (type === 'camp' && r < 0.9) {
    const px = x0 + 0.8 + r2 * 1.6, pz = z0 + 1.0 + r3 * 1.4;
    buckets.decals.push(decalGeo(9, 1.5, 1.1, px, 0.012, pz, r * 3.14, [0.9, 0.8, 0.6], { floor: true }));
  }
  // Tram hall: oil stains.
  if (type === 'tram' && r < 0.7) {
    buckets.decals.push(decalGeo(10, 2.2, 1.5, x0 + 1.0 + r2 * 2, 0.016, z0 + 1.0 + r3 * 2, r * 6, [1, 1, 1], { floor: true }));
  }
  // Storage: paint marks for the bay aisles.
  if (type === 'storage' && r2 < 0.6) {
    buckets.decals.push(decalGeo(5, 0.9, 0.5, x0 + 2, 0.02, z0 + 2 + (r - 0.5) * 2, r3 * 6.28, [0.9, 0.86, 0.74], { floor: true }));
  }
  void M; void layout;
}

export { faceYaw };
