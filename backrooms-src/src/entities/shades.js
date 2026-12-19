import * as THREE from 'three';
import { CELL } from '../levels/level0.js';
import { L1_HALL, L1_CORRIDOR_ROW_Z, L1_CORRIDOR_COL_X, L1_EXIT_CELL } from '../levels/level1.js';
import { damp, mulberry32, TAU } from '../core/utils.js';

// Level 1 "dullers": tall, thin humanoid shadows that come out of the walls
// during a Flickering event. They hunt through the Halls, the Corridors and the
// service passage, but cannot cross into Base Alpha or any of the five small
// rooms. They are drawn to light and to running: either one makes them move
// faster toward you and come out sooner, and both together stack. A fine
// navigation grid over the Halls and Corridors lets them route around pillars,
// partition walls, crate stacks and supply crates, and through the green doors.

const NAV_STEP = 0.5;
const NAV_RADIUS = 0.7;
const NAV_ROOT2 = Math.SQRT2;
const SHADE_RADIUS = 0.3;
const STRIKE_DIST = 1.3;
const SPEED_LIGHT = 0.8;
const SPEED_RUN = 0.65;
const SPAWN_LIGHT = 0.7;
const SPAWN_RUN = 0.45;

export class ShadeManager {
  constructor({ scene, world, layout, onEvent = () => {} }) {
    this.scene = scene;
    this.world = world;
    this.layout = layout;
    this.onEvent = onEvent;
    this.rng = mulberry32((layout.seed ^ 0x5ad3f00d) >>> 0);
    this.pool = [];
    this.spawnTimer = 1.4;
    this.nearestDist = Infinity;
    this.activeCount = 0;
    this.drawState = { light: false, run: false, speedMul: 1, spawnMul: 1 };
    this._nav = null;
    for (let i = 0; i < 4; i++) this.pool.push(this._makeShade());
    this._ensureNav();
  }

  _makeShade() {
    const root = new THREE.Group();
    root.visible = false;
    const mat = new THREE.MeshStandardMaterial({
      color: 0x090c11, roughness: 0.58, metalness: 0.1, envMapIntensity: 0.18,
      transparent: true, opacity: 0,
    });
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0xd9e9ff, transparent: true, opacity: 0 });
    const body = new THREE.Group();
    root.add(body);

    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.13, 0.8, 7, 1), mat);
    torso.scale.z = 0.6;
    torso.position.y = 1.32;
    body.add(torso);
    const hips = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.11, 0.24, 7, 1), mat);
    hips.scale.z = 0.68;
    hips.position.y = 0.9;
    body.add(hips);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 0.16, 6), mat);
    neck.position.set(0, 1.76, 0.02);
    body.add(neck);
    const headPivot = new THREE.Group();
    headPivot.position.set(0, 1.85, 0.03);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.125, 10, 8), mat);
    head.scale.set(0.8, 1.26, 0.9);
    head.position.y = 0.08;
    headPivot.add(head);
    const eyeGeo = new THREE.SphereGeometry(0.018, 6, 5);
    for (const sx of [-0.044, 0.044]) {
      const eye = new THREE.Mesh(eyeGeo, eyeMat);
      eye.position.set(sx, 0.1, 0.108);
      headPivot.add(eye);
    }
    body.add(headPivot);

    const arms = [];
    for (const sx of [-1, 1]) {
      const shoulder = new THREE.Group();
      shoulder.position.set(sx * 0.245, 1.63, 0);
      shoulder.rotation.z = sx * 0.14;
      const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.038, 0.54, 6), mat);
      upper.position.y = -0.27;
      shoulder.add(upper);
      const elbow = new THREE.Group();
      elbow.position.y = -0.54;
      const fore = new THREE.Mesh(new THREE.CylinderGeometry(0.037, 0.027, 0.58, 6), mat);
      fore.position.y = -0.29;
      elbow.add(fore);
      for (const fx of [-0.03, 0, 0.03]) {
        const finger = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.004, 0.2, 4), mat);
        finger.position.set(fx, -0.66, 0.025);
        finger.rotation.x = -0.22;
        elbow.add(finger);
      }
      shoulder.add(elbow);
      body.add(shoulder);
      arms.push({ shoulder, elbow, sx });
    }

    const legs = [];
    for (const sx of [-1, 1]) {
      const hip = new THREE.Group();
      hip.position.set(sx * 0.105, 0.86, 0);
      const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.046, 0.46, 6), mat);
      thigh.position.y = -0.23;
      hip.add(thigh);
      const knee = new THREE.Group();
      knee.position.y = -0.46;
      const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.043, 0.03, 0.42, 6), mat);
      shin.position.y = -0.21;
      knee.add(shin);
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.035, 0.2), mat);
      foot.position.set(0, -0.42, 0.055);
      knee.add(foot);
      hip.add(knee);
      body.add(hip);
      legs.push({ hip, knee, sx });
    }

    this.scene.add(root);
    return {
      root, body, headPivot, arms, legs, mat, eyeMat,
      active: false, dissolving: false, x: 0, z: 0, yaw: 0, phase: 0, speed: 0, strikeCd: 0,
      path: [], goalNode: -1, repathTimer: 0, stuckTimer: 0, forcePath: 0,
    };
  }

  reset() {
    for (const s of this.pool) this._deactivate(s);
    this.spawnTimer = 1.4;
    this.nearestDist = Infinity;
    this.activeCount = 0;
    this.drawState = { light: false, run: false, speedMul: 1, spawnMul: 1 };
  }

  _deactivate(s) {
    s.active = false;
    s.dissolving = false;
    s.root.visible = false;
    s.root.position.y = 0;
    s.mat.opacity = 0;
    s.eyeMat.opacity = 0;
    s.speed = 0;
    s.path.length = 0;
    s.goalNode = -1;
    s.repathTimer = 0;
    s.stuckTimer = 0;
    s.forcePath = 0;
  }

  _startDissolve(s) {
    if (s.dissolving) return;
    s.dissolving = true;
    s.path.length = 0;
  }

  // ---- Halls + Corridors navigation grid ------------------------------------

  // Fine grid (0.5 m) over the Halls, the Corridors and the service passage.
  // A node is walkable only when its centre is a huntable cell and a NAV_RADIUS
  // circle at that centre clears every wall and static prop, so smoothed paths
  // keep room for the shade's body. Base Alpha and the small rooms are left out
  // on purpose: no path can lead a duller into safety. Dynamic supply crates
  // are masked separately and refreshed whenever they move.
  _ensureNav() {
    if (this._nav) {
      const nav = this._nav;
      if (nav.dynRef !== this.layout.dynamicProps) this._syncDynamic(nav);
      return nav;
    }
    const minX = Math.min(L1_HALL.x0, -6) * CELL;
    const minZ = Math.min(L1_HALL.z0, L1_CORRIDOR_ROW_Z) * CELL;
    const maxX = (Math.max(L1_HALL.x1, L1_CORRIDOR_COL_X) + 1) * CELL;
    const maxZ = (Math.max(L1_HALL.z1, L1_EXIT_CELL.z) + 1) * CELL;
    const w = Math.round((maxX - minX) / NAV_STEP);
    const h = Math.round((maxZ - minZ) / NAV_STEP);
    const n = w * h;
    const nav = {
      minX, minZ, maxX, maxZ, w, h, step: NAV_STEP,
      staticWalk: new Uint8Array(n),
      dynBlocked: new Uint8Array(n),
      dynRef: null,
      gScore: new Float32Array(n),
      fScore: new Float32Array(n),
      came: new Int32Array(n),
      closed: new Uint8Array(n),
      heap: [],
      walkable: [],
    };
    const pos = { x: 0, z: 0 };
    // Nodes sit on whole and half metres so the 1.7 m green doorways line up
    // with the grid centre line and a duller can path through them.
    for (let iz = 0; iz < h; iz++) {
      const z = minZ + iz * NAV_STEP;
      for (let ix = 0; ix < w; ix++) {
        const x = minX + ix * NAV_STEP;
        if (!this._huntCell(x, z)) continue;
        pos.x = x;
        pos.z = z;
        this.world.resolveCircle(pos, NAV_RADIUS, true);
        if (Math.hypot(pos.x - x, pos.z - z) > 0.002) continue;
        const id = iz * w + ix;
        nav.staticWalk[id] = 1;
        nav.walkable.push(id);
      }
    }
    this._nav = nav;
    this._syncDynamic(nav);
    return nav;
  }

  // True when a point lies in a cell where dullers are allowed to hunt:
  // the Halls, the Corridors and the service passage. Base Alpha and the small
  // rooms are safe.
  _huntCell(x, z) {
    const t = this.layout.cellType(Math.floor(x / CELL), Math.floor(z / CELL));
    return t === 'hall' || t === 'corridor' || t === 'exit2';
  }

  _syncDynamic(nav) {
    nav.dynRef = this.layout.dynamicProps;
    nav.dynBlocked.fill(0);
    const list = this.layout.dynamicProps;
    if (!list || !list.length) return;
    for (const p of list) {
      const x0 = p.minX - NAV_RADIUS;
      const x1 = p.maxX + NAV_RADIUS;
      const z0 = p.minZ - NAV_RADIUS;
      const z1 = p.maxZ + NAV_RADIUS;
      let ix0 = Math.floor((x0 - nav.minX) / nav.step);
      let ix1 = Math.floor((x1 - nav.minX) / nav.step);
      let iz0 = Math.floor((z0 - nav.minZ) / nav.step);
      let iz1 = Math.floor((z1 - nav.minZ) / nav.step);
      if (ix1 < 0 || iz1 < 0 || ix0 >= nav.w || iz0 >= nav.h) continue;
      ix0 = Math.max(0, ix0); iz0 = Math.max(0, iz0);
      ix1 = Math.min(nav.w - 1, ix1); iz1 = Math.min(nav.h - 1, iz1);
      for (let iz = iz0; iz <= iz1; iz++) {
        const z = nav.minZ + iz * nav.step;
        if (z <= z0 || z >= z1) continue;
        for (let ix = ix0; ix <= ix1; ix++) {
          const x = nav.minX + ix * nav.step;
          if (x > x0 && x < x1) nav.dynBlocked[iz * nav.w + ix] = 1;
        }
      }
    }
  }

  _nodeFree(nav, id) {
    return nav.staticWalk[id] === 1 && nav.dynBlocked[id] === 0;
  }

  _nodeWorld(nav, id) {
    const ix = id % nav.w;
    const iz = (id / nav.w) | 0;
    return { x: nav.minX + ix * nav.step, z: nav.minZ + iz * nav.step };
  }

  _nearestNode(x, z, maxRing = 18) {
    const nav = this._ensureNav();
    const bx = Math.floor((x - nav.minX) / nav.step);
    const bz = Math.floor((z - nav.minZ) / nav.step);
    for (let r = 0; r <= maxRing; r++) {
      let best = -1;
      let bestD = Infinity;
      for (let dz = -r; dz <= r; dz++) {
        const iz = bz + dz;
        if (iz < 0 || iz >= nav.h) continue;
        for (let dx = -r; dx <= r; dx++) {
          if (Math.max(Math.abs(dx), Math.abs(dz)) !== r) continue;
          const ix = bx + dx;
          if (ix < 0 || ix >= nav.w) continue;
          const id = iz * nav.w + ix;
          if (!this._nodeFree(nav, id)) continue;
          const nx = nav.minX + ix * nav.step;
          const nz = nav.minZ + iz * nav.step;
          const d = (nx - x) * (nx - x) + (nz - z) * (nz - z);
          if (d < bestD) { bestD = d; best = id; }
        }
      }
      if (best >= 0) return best;
    }
    return -1;
  }

  _pointFree(x, z) {
    const nav = this._ensureNav();
    const ix = Math.round((x - nav.minX) / nav.step);
    const iz = Math.round((z - nav.minZ) / nav.step);
    if (ix < 0 || iz < 0 || ix >= nav.w || iz >= nav.h) return false;
    return this._nodeFree(nav, iz * nav.w + ix);
  }

  // True when the straight segment between two points stays on clear nav cells.
  // `inset` ignores the first/last few decimetres, for real bodies near walls.
  _clearWalk(x0, z0, x1, z1, inset = 0) {
    this._ensureNav();
    const dx = x1 - x0, dz = z1 - z0;
    const len = Math.hypot(dx, dz);
    if (len < 0.05) return true;
    const n = Math.max(1, Math.ceil(len / 0.25));
    const skip = Math.min(inset, len * 0.25);
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const d = t * len;
      if (d < skip || len - d < skip) continue;
      if (!this._pointFree(x0 + dx * t, z0 + dz * t)) return false;
    }
    return true;
  }

  _heapPush(nav, node) {
    const heap = nav.heap;
    const f = nav.fScore;
    let i = heap.length;
    heap.push(node);
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (f[heap[parent]] <= f[node]) break;
      heap[i] = heap[parent];
      i = parent;
    }
    heap[i] = node;
  }

  _heapPop(nav) {
    const heap = nav.heap;
    const f = nav.fScore;
    const top = heap[0];
    const last = heap.pop();
    const len = heap.length;
    if (len) {
      let i = 0;
      while (true) {
        let child = i * 2 + 1;
        if (child >= len) break;
        const right = child + 1;
        if (right < len && f[heap[right]] < f[heap[child]]) child = right;
        if (f[heap[child]] >= f[last]) break;
        heap[i] = heap[child];
        i = child;
      }
      heap[i] = last;
    }
    return top;
  }

  _findNavPath(sx, sz, gx, gz) {
    const nav = this._ensureNav();
    const start = this._nearestNode(sx, sz, 16);
    if (start < 0) return null;
    const goal = this._nearestNode(gx, gz, 20);
    if (goal < 0) return null;
    if (start === goal) return { goalNode: goal, nodes: [goal] };
    const w = nav.w, h = nav.h;
    const g = nav.gScore, f = nav.fScore, came = nav.came, closed = nav.closed, heap = nav.heap;
    g.fill(Infinity);
    f.fill(Infinity);
    came.fill(-1);
    closed.fill(0);
    heap.length = 0;
    const gxI = goal % w, gzI = (goal / w) | 0;
    const heur = (id) => {
      const ix = id % w, iz = (id / w) | 0;
      const dx = Math.abs(ix - gxI), dz = Math.abs(iz - gzI);
      return Math.max(dx, dz) + (NAV_ROOT2 - 1) * Math.min(dx, dz);
    };
    g[start] = 0;
    f[start] = heur(start);
    heap.push(start);
    let found = false;
    let expansions = 0;
    while (heap.length) {
      const cur = this._heapPop(nav);
      if (closed[cur]) continue;
      closed[cur] = 1;
      if (cur === goal) { found = true; break; }
      if (++expansions > 18000) break;
      const cx = cur % w, cz = (cur / w) | 0;
      for (let dz = -1; dz <= 1; dz++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (!dx && !dz) continue;
          const nx = cx + dx, nz = cz + dz;
          if (nx < 0 || nz < 0 || nx >= w || nz >= h) continue;
          const ni = nz * w + nx;
          if (closed[ni] || !this._nodeFree(nav, ni)) continue;
          if (dx && dz) {
            // No corner cutting: both cardinal neighbours must be open too.
            if (!this._nodeFree(nav, cz * w + nx) || !this._nodeFree(nav, nz * w + cx)) continue;
          }
          const stepCost = dx && dz ? NAV_ROOT2 : 1;
          const tg = g[cur] + stepCost;
          if (tg < g[ni] - 1e-4) {
            g[ni] = tg;
            came[ni] = cur;
            f[ni] = tg + heur(ni);
            this._heapPush(nav, ni);
          }
        }
      }
    }
    if (!found) return null;
    const rev = [];
    let cur = goal;
    let guard = 0;
    while (cur !== -1 && guard++ < 6000) {
      rev.push(cur);
      if (cur === start) break;
      cur = came[cur];
    }
    if (rev[rev.length - 1] !== start) return null;
    rev.reverse();
    return { goalNode: goal, nodes: rev };
  }

  // String-pull a node path into a few long straight legs that still clear
  // every blocked cell.
  _smoothNavPath(nodes, sx, sz) {
    const nav = this._ensureNav();
    const pts = nodes.map((id) => this._nodeWorld(nav, id));
    if (!pts.length) return [];
    const out = [];
    if (Math.hypot(sx - pts[0].x, sz - pts[0].z) > 0.3) out.push(pts[0]);
    let ax = pts[0].x, az = pts[0].z;
    let i = 0;
    while (i < pts.length - 1) {
      let far = i + 1;
      const maxJ = Math.min(pts.length - 1, i + 80);
      for (let j = maxJ; j > i + 1; j--) {
        if (this._clearWalk(ax, az, pts[j].x, pts[j].z, 0)) { far = j; break; }
      }
      out.push(pts[far]);
      ax = pts[far].x; az = pts[far].z;
      i = far;
    }
    return out;
  }

  _followPath(s, dt, px, pz) {
    s.repathTimer -= dt;
    if (!s.path.length || s.repathTimer <= 0) {
      const res = this._findNavPath(s.x, s.z, px, pz);
      if (res) {
        s.path = this._smoothNavPath(res.nodes, s.x, s.z);
        s.goalNode = res.goalNode;
      } else {
        s.path.length = 0;
        s.goalNode = -1;
      }
      s.repathTimer = 0.42 + ((s.phase * 0.37) % 0.16);
    }
    while (s.path.length) {
      const w = s.path[0];
      const wd = Math.hypot(w.x - s.x, w.z - s.z);
      if (wd < (s.path.length === 1 ? 0.55 : 0.42)) { s.path.shift(); continue; }
      break;
    }
    if (!s.path.length) return null;
    const w = s.path[0];
    const wd = Math.hypot(w.x - s.x, w.z - s.z) || 1;
    return { x: (w.x - s.x) / wd, z: (w.z - s.z) / wd, onPath: true };
  }

  // ---- spawning, steering & animation ---------------------------------------

  _drawInfo(ctx, hunting) {
    const active = hunting && ctx.inHunt === true;
    const light = active && !!ctx.lightOn;
    const run = active && !!ctx.sprinting;
    const speedMul = Math.min(2.8, (1 + (light ? SPEED_LIGHT : 0)) * (1 + (run ? SPEED_RUN : 0)));
    const spawnMul = Math.min(2.3, (1 + (light ? SPAWN_LIGHT : 0)) * (1 + (run ? SPAWN_RUN : 0)));
    return { light, run, speedMul, spawnMul, any: light || run };
  }

  spawnAt(s, px, pz, fx, fz, opts = {}) {
    const nav = this._ensureNav();
    const total = nav.walkable.length;
    if (!total) return false;
    const drawn = !!opts.drawn;
    const near = drawn ? 6.8 : 8.5;
    const span = drawn ? 6.4 : 8.5;
    for (let tries = 0; tries < 90; tries++) {
      const id = nav.walkable[Math.floor(this.rng() * total)];
      if (!this._nodeFree(nav, id)) continue;
      const p = this._nodeWorld(nav, id);
      const dx = p.x - px, dz = p.z - pz;
      const dist = Math.hypot(dx, dz);
      if (dist < near || dist > near + span) continue;
      const dot = (dx * fx + dz * fz) / dist;
      // Prefer to appear outside the player's view cone.
      if (dot > 0.3 && tries < 76) continue;
      s.active = true;
      s.dissolving = false;
      s.x = p.x;
      s.z = p.z;
      s.yaw = Math.atan2(px - s.x, pz - s.z);
      s.phase = this.rng() * TAU;
      s.speed = 0;
      s.strikeCd = 0.55;
      s.path.length = 0;
      s.goalNode = -1;
      s.repathTimer = 0;
      s.stuckTimer = 0;
      s.forcePath = 0;
      s.mat.opacity = 0;
      s.eyeMat.opacity = 0;
      s.root.position.set(s.x, 0, s.z);
      s.root.rotation.set(0, s.yaw, 0);
      s.root.visible = true;
      return true;
    }
    return false;
  }

  _stepShade(s, dt, time, ctx, draw) {
    const { px, pz, inHunt } = ctx;
    const dx = px - s.x, dz = pz - s.z;
    const dist = Math.hypot(dx, dz) || 0.001;
    let moving = false;
    let targetSpeed = 0;
    if (inHunt && dist > 1.12) {
      targetSpeed = (1.25 + Math.min(0.5, (ctx.flickerCount || 0) * 0.08)) * draw.speedMul;
      if (dist < 7) targetSpeed *= 1.12;
      s.forcePath = Math.max(0, s.forcePath - dt);
      const los = this.world.hasLOS(s.x, s.z, px, pz, false);
      let direct = false;
      if (s.forcePath <= 0 && los) {
        direct = dist < 2.4 || this._clearWalk(s.x, s.z, px, pz, 0.35);
      }
      let dirX, dirZ;
      let onPath = false;
      if (direct) {
        s.path.length = 0;
        s.goalNode = -1;
        s.repathTimer = 0;
        const ux = dx / dist, uz = dz / dist;
        const wob = Math.sin(time * 1.25 + s.phase * 3.1) * 0.24 * Math.min(1, dist / 6);
        dirX = ux - uz * wob;
        dirZ = uz + ux * wob;
      } else {
        const p = this._followPath(s, dt, px, pz);
        if (p) {
          dirX = p.x;
          dirZ = p.z;
          onPath = true;
        } else {
          dirX = dx / dist;
          dirZ = dz / dist;
          s.repathTimer = 0;
        }
        // Keep only a slight sway while threading a route between obstacles.
        const wob = Math.sin(time * 1.25 + s.phase * 3.1) * 0.07;
        const mx = dirX - dirZ * wob;
        const mz = dirZ + dirX * wob;
        dirX = mx; dirZ = mz;
      }
      const dl = Math.hypot(dirX, dirZ) || 1;
      dirX /= dl; dirZ /= dl;

      const step = targetSpeed * dt;
      const tryMove = (mx, mz) => {
        const ml = Math.hypot(mx, mz) || 1;
        const nx = s.x + (mx / ml) * step;
        const nz = s.z + (mz / ml) * step;
        if (!this._huntCell(nx, nz)) return 0;
        const pos = { x: nx, z: nz };
        this.world.resolveCircle(pos, SHADE_RADIUS);
        if (!this._huntCell(pos.x, pos.z)) return 0;
        const moved = Math.hypot(pos.x - s.x, pos.z - s.z);
        if (moved < step * 0.25) return 0;
        s.x = pos.x;
        s.z = pos.z;
        return moved;
      };

      let moved = tryMove(dirX, dirZ);
      if (!moved) {
        // Slide around a corner or prop edge.
        const side = Math.sin(time * 0.9 + s.phase * 2.0) >= 0 ? 1 : -1;
        for (const [ang, sgn] of [[0.55, side], [0.55, -side], [1.0, side], [1.0, -side]]) {
          const a = ang * sgn;
          const c = Math.cos(a), sn = Math.sin(a);
          moved = tryMove(dirX * c - dirZ * sn, dirX * sn + dirZ * c);
          if (moved) break;
        }
      }
      if (moved) {
        moving = true;
        if (moved < step * 0.55) s.stuckTimer += dt;
        else s.stuckTimer = Math.max(0, s.stuckTimer - dt * 2);
      } else {
        s.stuckTimer += dt;
        s.repathTimer = 0;
        if (onPath) s.path.length = 0;
      }
      if (s.stuckTimer > 0.35) {
        s.stuckTimer = 0;
        s.forcePath = 0.9;
        s.repathTimer = 0;
        s.path.length = 0;
        s.goalNode = -1;
      }

      const faceYaw = onPath ? Math.atan2(dirX, dirZ) : Math.atan2(px - s.x, pz - s.z);
      const dy = Math.atan2(Math.sin(faceYaw - s.yaw), Math.cos(faceYaw - s.yaw));
      s.yaw += dy * Math.min(1, dt * 7);
      s.speed = damp(s.speed, moving ? targetSpeed : 0, 6, dt);
    } else {
      // The player is out of reach or out of the Halls: lurk and sway slowly.
      s.speed = damp(s.speed, 0, 7, dt);
      s.yaw += Math.sin(time * 0.8 + s.phase) * dt * 0.35;
      s.path.length = 0;
      s.repathTimer = 0;
      s.stuckTimer = 0;
    }

    if (dist < STRIKE_DIST && inHunt && s.strikeCd <= 0) {
      s.strikeCd = 10;
      this.onEvent('strike', { x: s.x, z: s.z });
      this._startDissolve(s);
      return;
    }
    s.strikeCd -= dt;

    // Lurching walk cycle.
    const walking = moving && s.speed > 0.2;
    s.phase += dt * (walking ? 2.1 + s.speed * 2.3 : 1.1);
    const sw = Math.sin(s.phase) * (walking ? 0.58 : 0.07);
    s.legs[0].hip.rotation.x = sw;
    s.legs[1].hip.rotation.x = -sw;
    s.legs[0].knee.rotation.x = Math.max(0, -sw) * 0.6;
    s.legs[1].knee.rotation.x = Math.max(0, sw) * 0.6;
    s.body.position.y = Math.abs(Math.sin(s.phase)) * (walking ? 0.05 : 0.02);
    s.body.rotation.z = Math.sin(s.phase * 0.5) * 0.055;
    s.body.rotation.x = walking ? 0.1 : 0.03;
    const near = inHunt ? Math.max(0, 1 - dist / 6) : 0.2;
    const reach = 0.28 + 0.72 * near;
    s.arms[0].shoulder.rotation.x = -reach * 0.95 - sw * 0.32;
    s.arms[1].shoulder.rotation.x = -reach * 0.95 + sw * 0.32;
    s.arms[0].elbow.rotation.x = -0.22 - reach * 0.5;
    s.arms[1].elbow.rotation.x = -0.22 - reach * 0.5 + sw * 0.12;
    s.headPivot.rotation.z = Math.sin(time * 1.9 + s.phase) * 0.14;
    s.headPivot.rotation.x = 0.12 + near * 0.2;
    s.root.position.set(s.x, 0, s.z);
    s.root.rotation.y = s.yaw;
  }

  update(dt, time, ctx) {
    const hunting = ctx.alive && ctx.phase === 'dark' && ctx.dark > 0.55;
    const draw = this._drawInfo(ctx, hunting);
    this.drawState = {
      light: draw.light,
      run: draw.run,
      speedMul: Number(draw.speedMul.toFixed(2)),
      spawnMul: Number(draw.spawnMul.toFixed(2)),
    };
    const maxShades = ctx.maxShades ?? 3;
    const activeN = this.pool.filter((s) => s.active && !s.dissolving).length;
    if (hunting) {
      this.spawnTimer -= dt * draw.spawnMul;
      if (this.spawnTimer <= 0 && activeN < maxShades) {
        const s = this.pool.find((p) => !p.active);
        if (s && this.spawnAt(s, ctx.px, ctx.pz, ctx.fx, ctx.fz, { drawn: draw.any })) {
          const gap = 1.35 + this.rng() * 1.5 - Math.min(0.6, (ctx.flickerCount || 0) * 0.08);
          this.spawnTimer = Math.max(0.35, gap);
          this.onEvent('spawn', { x: s.x, z: s.z, drawn: draw.any });
        } else {
          this.spawnTimer = 0.5;
        }
      }
    }
    let nearest = Infinity;
    let count = 0;
    for (const s of this.pool) {
      if (!s.active) continue;
      if (!hunting && !s.dissolving) this._startDissolve(s);
      if (s.dissolving) {
        s.mat.opacity = Math.max(0, s.mat.opacity - dt * 1.7);
        s.eyeMat.opacity = Math.max(0, s.eyeMat.opacity - dt * 2.4);
        s.body.rotation.x = damp(s.body.rotation.x, -0.15, 5, dt);
        s.root.position.y = -(1 - s.mat.opacity) * 0.4;
        if (s.mat.opacity <= 0.012) { this._deactivate(s); continue; }
      } else {
        s.mat.opacity = Math.min(1, s.mat.opacity + dt * 0.85);
        s.eyeMat.opacity = Math.min(draw.any ? 1 : 0.95, s.eyeMat.opacity + dt * 1.2);
        this._stepShade(s, dt, time, ctx, draw);
        const d = Math.hypot(ctx.px - s.x, ctx.pz - s.z);
        if (!s.dissolving) { count++; if (d < nearest) nearest = d; }
      }
    }
    this.nearestDist = nearest;
    this.activeCount = count;
  }
}
