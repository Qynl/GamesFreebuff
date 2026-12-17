import * as THREE from 'three';
import { HoundModel } from './houndModel.js';
import { CELL, DIR_VEC, edgeFor, cellKey } from '../levels/level0.js';
import { clamp, damp, dampAngle, lerp, smoothstep, mulberry32, TAU, angleDelta } from '../core/utils.js';

// ---------------------------------------------------------------------------
// Entity 8 behaviour, adapted from the Backrooms Wiki entry on Hounds:
//  - hostile on sight, moves on all fours, extremely fast when chasing
//  - direct eye contact intimidates it: it stops, rears and backs off briefly
//  - loud noise draws it in; losing line of sight lets it search the last spot
//  - it will not cross into the Manila Room
// ---------------------------------------------------------------------------

const RADIUS = 0.42;
const UP = new THREE.Vector3(0, 1, 0);

function cellOf(x, z) {
  return { x: Math.floor(x / CELL), z: Math.floor(z / CELL) };
}
function centerOf(cx, cz) {
  return { x: (cx + 0.5) * CELL, z: (cz + 0.5) * CELL };
}

export class Hound {
  constructor({ scene, world, layout, textures, onEvent = () => {} }) {
    this.scene = scene;
    this.world = world;
    this.layout = layout;
    this.onEvent = onEvent;
    this.rng = mulberry32((layout.seed ^ 0x48f1a3c7) >>> 0);

    this.model = new HoundModel(textures);
    this.root = this.model.root;
    scene.add(this.root);

    this.state = 'dormant';
    this.x = 0;
    this.z = 0;
    this.yaw = 0;
    this.speed = 0;
    this.waypoints = [];
    this.repathTimer = 0;
    this.idleTimer = 0;
    this.lostTimer = 0;
    this.investigateTimer = 0;
    this.growlTimer = 0;
    this.stepAccum = 0;
    this.gaze = 0;
    this.gazeHold = 0;
    this.gazeImmune = 0;
    this.gazing = false;
    this.seesPlayer = false;
    this.los = false;
    this.lastKnown = null;
    this.retreatTimer = 0;
    this.retreatPicked = false;
    this.attackTimer = 0;
    this.attackEmitted = false;
    this.finalChase = false;
    this.activated = false;
    this.lastNoise = null;
    this.debugLabel = 'dormant';
    this._head = new THREE.Vector3();
    this._tmp = { x: 0, z: 0 };
    this._chaseTime = 0;
    this._orbitAngle = 0;
    this._wedgeTime = 0;
    this._directBlocked = 0;
  }

  get active() {
    return this.state !== 'dormant';
  }

  get isAttacking() {
    return this.state === 'attack';
  }

  get isChasing() {
    return this.state === 'chase';
  }

  cell() {
    return cellOf(this.x, this.z);
  }

  headPosition(out = new THREE.Vector3()) {
    if (this.model && typeof this.model.headWorld === 'function') return this.model.headWorld(out);
    const rear = this.model.cur.rear;
    const fwd = 1.02 + 0.32 * rear;
    return out.set(this.x + Math.sin(this.yaw) * fwd, 1.12 + 0.98 * rear, this.z + Math.cos(this.yaw) * fwd);
  }

  // ---- pathfinding ----------------------------------------------------------

  _findPath(sx, sz, gx, gz) {
    const layout = this.layout;
    if (layout.cellType(gx, gz) === 'manila') return null;
    const key = (x, z) => `${x},${z}`;
    const startK = key(sx, sz);
    const goalK = key(gx, gz);
    if (startK === goalK) return [{ x: sx, z: sz }];
    const pad = 14;
    const minX = Math.min(sx, gx) - pad, maxX = Math.max(sx, gx) + pad;
    const minZ = Math.min(sz, gz) - pad, maxZ = Math.max(sz, gz) + pad;
    const open = [{ x: sx, z: sz, g: 0, f: Math.abs(gx - sx) + Math.abs(gz - sz) }];
    const gScore = new Map([[startK, 0]]);
    const came = new Map();
    const closed = new Set();
    let expansions = 0;
    while (open.length && expansions < 2200) {
      let bi = 0;
      for (let i = 1; i < open.length; i++) if (open[i].f < open[bi].f) bi = i;
      const cur = open.splice(bi, 1)[0];
      const ck = key(cur.x, cur.z);
      if (closed.has(ck)) continue;
      closed.add(ck);
      expansions++;
      if (ck === goalK) {
        const path = [{ x: cur.x, z: cur.z }];
        let k = ck;
        let p = came.get(k);
        while (p) {
          path.push({ x: p.x, z: p.z });
          k = key(p.x, p.z);
          p = came.get(k);
        }
        path.reverse();
        return path;
      }
      for (let side = 0; side < 4; side++) {
        const [dx, dz] = DIR_VEC[side];
        const nx = cur.x + dx;
        const nz = cur.z + dz;
        if (nx < minX || nx > maxX || nz < minZ || nz > maxZ) continue;
        if (layout.cellType(nx, nz) === 'manila') continue;
        const e = edgeFor(cur.x, cur.z, side);
        if (!layout.isOpenEdge(e.kind, e.k, e.i)) continue;
        const nk = key(nx, nz);
        if (closed.has(nk)) continue;
        const t = cur.g + 1;
        if (t < (gScore.get(nk) ?? Infinity)) {
          gScore.set(nk, t);
          came.set(nk, { x: cur.x, z: cur.z });
          const f = t + Math.abs(gx - nx) + Math.abs(gz - nz);
          open.push({ x: nx, z: nz, g: t, f });
        }
      }
    }
    return null;
  }

  _setWaypointsFromPath(full, finalPoint = null, trimEnd = 0) {
    if (!full || full.length === 0) {
      this.waypoints = [];
      return false;
    }
    let cells = full;
    if (trimEnd > 0) cells = full.slice(0, Math.max(1, full.length - trimEnd));
    const pts = [];
    for (let i = 1; i < cells.length; i++) pts.push(centerOf(cells[i].x, cells[i].z));
    if (finalPoint) {
      const last = pts[pts.length - 1];
      const far = !last || Math.hypot(last.x - finalPoint.x, last.z - finalPoint.z) > 0.7;
      if (far) pts.push({ x: finalPoint.x, z: finalPoint.z });
    }
    // Drop a leading waypoint we are already standing on.
    while (pts.length && Math.hypot(pts[0].x - this.x, pts[0].z - this.z) < 0.35) pts.shift();
    this.waypoints = pts;
    return true;
  }

  _pathExists(sx, sz, gx, gz) {
    return !!this._findPath(sx, sz, gx, gz);
  }

  _chooseSpawnCell(player, minRing = 5, maxRing = 7) {
    const pc = cellOf(player.x, player.z);
    for (let attempt = 0; attempt < 90; attempt++) {
      const dx = Math.floor(this.rng() * (maxRing * 2 + 1)) - maxRing;
      const dz = Math.floor(this.rng() * (maxRing * 2 + 1)) - maxRing;
      const man = Math.abs(dx) + Math.abs(dz);
      if (man < minRing || man > maxRing) continue;
      const cx = pc.x + dx;
      const cz = pc.z + dz;
      const type = this.layout.cellType(cx, cz);
      if (type === 'manila' || type === 'red' || type === 'exit') continue;
      const c = centerOf(cx, cz);
      if (this.world.hasLOS(c.x, c.z, player.x, player.z, true)) continue;
      if (!this._pathExists(cx, cz, pc.x, pc.z)) continue;
      return { cx, cz };
    }
    // Relaxed fallback.
    for (let attempt = 0; attempt < 80; attempt++) {
      const dx = Math.floor(this.rng() * 15) - 7;
      const dz = Math.floor(this.rng() * 15) - 7;
      if (dx === 0 && dz === 0) continue;
      const cx = pc.x + dx;
      const cz = pc.z + dz;
      const type = this.layout.cellType(cx, cz);
      if (type === 'manila' || type === 'red' || type === 'exit') continue;
      if (!this._pathExists(cx, cz, pc.x, pc.z)) continue;
      return { cx, cz };
    }
    return null;
  }

  // ---- lifecycle ------------------------------------------------------------

  activate(player) {
    if (this.activated) return;
    const spawn = this._chooseSpawnCell(player);
    if (!spawn) return;
    const c = centerOf(spawn.cx, spawn.cz);
    this.x = c.x;
    this.z = c.z;
    this.yaw = Math.atan2(player.x - this.x, player.z - this.z);
    this.activated = true;
    this.root.visible = true;
    this.state = 'stalk';
    this.speed = 0;
    this.waypoints = [];
    this.repathTimer = 0;
    this.gaze = 0;
    this.gazeImmune = 0;
    this.finalChase = false;
    this.idleTimer = 0;
    this.model.cur.rear = 0;
    this.model.cur.jaw = 0.2;
    this.onEvent('howl', { x: this.x, z: this.z, reason: 'spawn' });
  }

  deactivate() {
    this.state = 'dormant';
    this.activated = false;
    this.root.visible = false;
    this.speed = 0;
    this.waypoints = [];
    this.gaze = 0;
    this.attackTimer = 0;
    this.finalChase = false;
  }

  resetForRetry(player, checkpoint) {
    this.deactivate();
    if (checkpoint) {
      // Start a fresh stalk from a distance on respawn.
      this.activated = false;
    }
  }

  triggerFinalChase(player) {
    const wasActive = this.activated && this.state !== 'dormant';
    this.attackTimer = 0;
    this.attackEmitted = false;
    this._directBlocked = 0;
    this._wedgeTime = 0;
    if (!this.activated) {
      this.activated = true;
      this.root.visible = true;
      this.model.cur.rear = 0;
      this.model.cur.jaw = 0.5;
    }
    const dist = Math.hypot(player.x - this.x, player.z - this.z);
    if (!wasActive || dist > 26 || dist < 4.5) {
      const route = this.layout.route;
      const idx = Math.max(0, route.length - 9);
      const c = centerOf(route[idx].x, route[idx].z);
      this.x = c.x;
      this.z = c.z;
    }
    this.yaw = Math.atan2(player.x - this.x, player.z - this.z);
    this.state = 'chase';
    this.finalChase = true;
    this.lastKnown = { x: player.x, z: player.z };
    this.waypoints = [];
    this.repathTimer = 0;
    this.lostTimer = 0;
    this.gaze = 0;
    this.gazeImmune = 0;
    this._chaseTime = 0;
    this.onEvent('finalHowl', { x: this.x, z: this.z });
  }

  _enterChase(player, reason = 'sight') {
    if (this.state === 'chase') return;
    this.state = 'chase';
    this.waypoints = [];
    this.repathTimer = 0;
    this.lostTimer = 0;
    this.gazeHold = 0;
    this._chaseTime = 0;
    this.lastKnown = { x: player.x, z: player.z };
    this.rearTarget = 0.08;
    this.onEvent('shriek', { x: this.x, z: this.z, reason });
  }

  _enterEyeLock() {
    if (this.state === 'eyelock') return;
    this.state = 'eyelock';
    this.waypoints = [];
    this.gazeHold = 0;
    this.speed = damp(this.speed, 0, 8, 0.016);
    this.onEvent('snarl', { x: this.x, z: this.z });
  }

  _startAttack() {
    if (this.state === 'attack') return;
    this.state = 'attack';
    this.attackTimer = 0;
    this.attackEmitted = false;
    this.waypoints = [];
    this.speed = 0;
    this._directBlocked = 0;
    this._wedgeTime = 0;
    this.onEvent('attack', { x: this.x, z: this.z });
  }

  _startRetreat(player, duration = 6.5, howl = true) {
    this.state = 'retreat';
    this.retreatTimer = duration;
    this.retreatPicked = false;
    this.waypoints = [];
    this.repathTimer = 0;
    this.idleTimer = 0;
    this.gaze = 0;
    this.gazeHold = 0;
    this.gazeImmune = duration + 4;
    this._retreatPlayer = { x: player.x, z: player.z };
    if (howl) this.onEvent('howl', { x: this.x, z: this.z, reason: 'retreat' });
  }

  _pickRetreatGoal(player) {
    const hc = cellOf(this.x, this.z);
    const pc = cellOf(player.x, player.z);
    for (let attempt = 0; attempt < 60; attempt++) {
      const ang = this.rng() * TAU;
      const r = 6 + Math.floor(this.rng() * 4);
      const gx = Math.round(pc.x + Math.cos(ang) * r);
      const gz = Math.round(pc.z + Math.sin(ang) * r);
      const type = this.layout.cellType(gx, gz);
      if (type === 'manila' || type === 'red' || type === 'exit') continue;
      const full = this._findPath(hc.x, hc.z, gx, gz);
      if (!full || full.length < 2) continue;
      this._setWaypointsFromPath(full);
      this.retreatGoal = { x: gx, z: gz };
      this.retreatPicked = true;
      return true;
    }
    // No retreat route: hold position; the timer still ends the state safely.
    return false;
  }

  _pickRoamTarget(player) {
    const hc = cellOf(this.x, this.z);
    const pc = cellOf(player.x, player.z);
    for (let attempt = 0; attempt < 35; attempt++) {
      const ang = this.rng() * TAU;
      const r = 2 + this.rng() * 3.2;
      const gx = Math.round(pc.x + Math.cos(ang) * r);
      const gz = Math.round(pc.z + Math.sin(ang) * r);
      if (gx === pc.x && gz === pc.z) continue;
      const type = this.layout.cellType(gx, gz);
      if (type === 'manila' || type === 'red' || type === 'exit') continue;
      const full = this._findPath(hc.x, hc.z, gx, gz);
      if (!full || full.length < 2) continue;
      this._setWaypointsFromPath(full);
      return true;
    }
    return false;
  }

  // ---- noise ----------------------------------------------------------------

  onNoise(x, z, loudness, player) {
    if (!this.activated) return;
    if (this.state === 'dormant' || this.state === 'retreat' || this.state === 'eyelock' || this.state === 'attack') return;
    const radius = 1.4 + loudness * 16.5;
    const dist = Math.hypot(x - this.x, z - this.z);
    if (dist > radius) return;
    this.lastKnown = { x, z };
    this.lastNoise = { x, z, loudness, t: performance.now() };
    if (this.state === 'stalk') {
      this.state = 'investigate';
      this.repathTimer = 0;
      this.investigateTimer = 0;
      this.waypoints = [];
      this.onEvent('growl', { x: this.x, z: this.z, soft: true });
    } else if (this.state === 'investigate') {
      this.repathTimer = 0;
      this.investigateTimer = 0;
    }
  }

  // ---- movement -------------------------------------------------------------

  _moveToward(dt, target, targetSpeed, facePoint, isDirect = false) {
    const dx = target.x - this.x;
    const dz = target.z - this.z;
    const d = Math.hypot(dx, dz);
    let dirX = 0;
    let dirZ = 0;
    if (d > 0.05) {
      dirX = dx / d;
      dirZ = dz / d;
    }
    this.speed = damp(this.speed, targetSpeed, 3.6, dt);
    if (d < 0.05) this.speed = damp(this.speed, 0, 8, dt);
    let yawTarget;
    if (facePoint) {
      yawTarget = Math.atan2(facePoint.x - this.x, facePoint.z - this.z);
    } else {
      yawTarget = Math.atan2(dirX, dirZ);
    }
    this.yaw = dampAngle(this.yaw, yawTarget, 7.5, dt);

    const move = this.speed * dt;
    if (d > 0.02 && move > 0) {
      const step = Math.min(move, d + 0.02);
      const nx = this.x + dirX * step;
      const nz = this.z + dirZ * step;
      const pos = this._tmp;
      pos.x = nx;
      pos.z = nz;
      this.world.resolveCircle(pos, RADIUS);
      const moved = Math.hypot(pos.x - this.x, pos.z - this.z);
      this.x = pos.x;
      this.z = pos.z;
      this.stepAccum += moved;
      if (this.stepAccum > 1.12) {
        this.stepAccum = 0;
        this.onEvent('step', { x: this.x, z: this.z, speed: this.speed });
      }
      if (isDirect && move > 0.01 && moved < step * 0.3 && this.speed > 1) {
        // Wedged against geometry: force a fresh path and stop steering direct for a moment.
        this.repathTimer = 0;
        this._wedgeTime += dt;
        if (this._wedgeTime > 0.28) {
          this._wedgeTime = 0;
          this._directBlocked = 0.9;
          this.waypoints = [];
        }
      } else if (isDirect) {
        this._wedgeTime = 0;
      }
    } else if (isDirect) {
      this._wedgeTime = 0;
    }
  }

  _advanceWaypoint() {
    while (this.waypoints.length) {
      const w = this.waypoints[0];
      if (Math.hypot(w.x - this.x, w.z - this.z) < 0.42) {
        this.waypoints.shift();
        continue;
      }
      // String-pull: skip a corner when the following waypoint is directly visible.
      if (this.waypoints.length > 1) {
        const n = this.waypoints[1];
        if (this.world.hasLOS(this.x, this.z, n.x, n.z, true)) {
          this.waypoints.shift();
          continue;
        }
      }
      break;
    }
    return this.waypoints[0] || null;
  }

  _pickGrowl(dt, state) {
    this.growlTimer -= dt;
    if (this.growlTimer <= 0) {
      const intervals = { stalk: [3.4, 5.6], investigate: [2.4, 3.8], chase: [1.7, 2.6], eyelock: [0.55, 0.9], retreat: [2.8, 4.2] };
      const [a, b] = intervals[state] || [3, 5];
      this.growlTimer = a + this.rng() * (b - a);
      this.onEvent('growl', { x: this.x, z: this.z, state });
    }
  }

  // ---- main update ----------------------------------------------------------

  update(dt, time, ctx) {
    // ctx: { player:{x,z}, cameraPos:Vector3, cameraDir:Vector3, playerZone, crouching, lightOn }
    if (this.state === 'dormant') {
      this.root.visible = false;
      this.debugLabel = 'dormant';
      return;
    }
    const player = ctx.player;
    this.gazeImmune = Math.max(0, this.gazeImmune - dt);
    const dx = player.x - this.x;
    const dz = player.z - this.z;
    const dist = Math.hypot(dx, dz);
    this.distance = dist;
    const playerSafe = ctx.playerZone === 'manila';
    this.los = !playerSafe && this.world.hasLOS(this.x, this.z, player.x, player.z, true);
    const facingDot = dist > 0.001 ? (Math.sin(this.yaw) * dx + Math.cos(this.yaw) * dz) / dist : 1;
    let visionRange = this.state === 'stalk' || this.state === 'investigate' ? 18 : 24;
    if (ctx.crouching) visionRange *= 0.78;
    if (ctx.playerZone === 'blackout' && !ctx.lightOn) visionRange *= 0.82;
    this.seesPlayer = this.los && dist < visionRange && (this.state === 'chase' || this.state === 'eyelock' || facingDot > 0.02);

    // --- Eye contact -------------------------------------------------------
    let gazingNow = false;
    if (this.state !== 'retreat' && this.state !== 'attack' && !playerSafe && this.gazeImmune <= 0 && dist < 21) {
      this.headPosition(this._head);
      const toH = this._head.clone().sub(ctx.cameraPos);
      const dH = toH.length();
      if (dH > 0.2) {
        toH.multiplyScalar(1 / dH);
        const dot = toH.dot(ctx.cameraDir);
        const losHead = this.world.hasLOS(ctx.cameraPos.x, ctx.cameraPos.z, this.x, this.z, true);
        if (dot > 0.947 && losHead) gazingNow = true;
      }
    }
    this.gazing = gazingNow;
    if (gazingNow) {
      const rate = this.state === 'chase' ? 1 / 1.85 : 1 / 1.35;
      this.gaze = clamp(this.gaze + dt * rate, 0, 1);
    } else {
      this.gaze = clamp(this.gaze - dt * 2.6, 0, 1);
    }

    // Common telemetry for the HUD.
    let rearTarget = 0;
    let jawTarget = 0.18;
    let headPitch = 0.14;
    let lunge = 0;
    let facePlayer = false;

    switch (this.state) {
      case 'stalk': {
        if (playerSafe) {
          this._startRetreat(player, 7.5, false);
          break;
        }
        if (gazingNow && this.gaze > 0.2) {
          this._enterEyeLock();
          break;
        }
        if (this.seesPlayer) {
          this._enterChase(player, 'sight');
          break;
        }
        this.repathTimer -= dt;
        if (this.repathTimer <= 0) {
          this.repathTimer = 1.55 + this.rng() * 0.5;
          const hc = cellOf(this.x, this.z);
          const pc = cellOf(player.x, player.z);
          const full = this._findPath(hc.x, hc.z, pc.x, pc.z);
          if (full && full.length > 3) {
            this._setWaypointsFromPath(full, null, 2);
            this.idleTimer = 0;
          } else if (this.idleTimer > 1.8 || !full) {
            this._pickRoamTarget(player);
            this.idleTimer = 0;
          }
        }
        const wp = this._advanceWaypoint();
        if (wp) {
          this.idleTimer = 0;
          this._moveToward(dt, wp, 1.52, null, false);
        } else {
          this.idleTimer += dt;
          this.speed = damp(this.speed, 0, 7, dt);
          // If standing in view, turn slowly toward the player.
          if (this.los) this.yaw = dampAngle(this.yaw, Math.atan2(dx, dz), 1.8, dt);
        }
        rearTarget = 0.0;
        jawTarget = 0.24 + (this.los ? 0.06 : 0);
        headPitch = 0.26;
        this._pickGrowl(dt, 'stalk');
        break;
      }

      case 'investigate': {
        if (playerSafe) {
          this._startRetreat(player, 7.5, false);
          break;
        }
        if (gazingNow && this.gaze > 0.2) {
          this._enterEyeLock();
          break;
        }
        if (this.seesPlayer) {
          this._enterChase(player, 'noise');
          break;
        }
        this.repathTimer -= dt;
        const targetPoint = this.lastKnown || player;
        if (this.repathTimer <= 0) {
          this.repathTimer = 0.8 + this.rng() * 0.35;
          const hc = cellOf(this.x, this.z);
          const tc = cellOf(targetPoint.x, targetPoint.z);
          const full = this._findPath(hc.x, hc.z, tc.x, tc.z);
          if (full) this._setWaypointsFromPath(full, { x: targetPoint.x, z: targetPoint.z });
        }
        const wp = this._advanceWaypoint();
        if (wp) {
          this.investigateTimer = 0;
          this._moveToward(dt, wp, 2.35, null, false);
        } else {
          this.speed = damp(this.speed, 0, 8, dt);
          this.investigateTimer += dt;
          if (this.investigateTimer > 2.7) {
            this.state = 'stalk';
            this.repathTimer = 0;
            this.idleTimer = 2.0;
            this.waypoints = [];
          } else if (this.los) {
            this.yaw = dampAngle(this.yaw, Math.atan2(dx, dz), 4.5, dt);
          }
        }
        rearTarget = 0.05;
        jawTarget = 0.42;
        headPitch = 0.16;
        this._pickGrowl(dt, 'investigate');
        break;
      }

      case 'chase': {
        if (playerSafe) {
          this._startRetreat(player, 7.5, true);
          break;
        }
        this._chaseTime += dt;
        if (this.los) {
          this.lostTimer = 0;
          this.lastKnown = { x: player.x, z: player.z };
        } else {
          this.lostTimer += dt;
        }
        if (gazingNow && this.gaze > 0.2 && this.gazeImmune <= 0) {
          this._enterEyeLock();
          break;
        }
        if (this.los && dist < 1.95) {
          this._startAttack();
          break;
        }
        this._directBlocked = Math.max(0, this._directBlocked - dt);
        const direct = this.los && dist < 18 && this._directBlocked <= 0;
        if (direct) {
          this.waypoints = [];
          this._moveToward(dt, { x: player.x, z: player.z }, 4.05, { x: player.x, z: player.z }, true);
          facePlayer = true;
        } else {
          this.repathTimer -= dt;
          const targetPoint = this.lastKnown || player;
          if (this.repathTimer <= 0) {
            this.repathTimer = 0.42;
            const hc = cellOf(this.x, this.z);
            const tc = cellOf(targetPoint.x, targetPoint.z);
            const full = this._findPath(hc.x, hc.z, tc.x, tc.z);
            if (full) this._setWaypointsFromPath(full, targetPoint);
            else this.waypoints = [];
          }
          const wp = this._advanceWaypoint();
          if (wp) {
            this._moveToward(dt, wp, 4.05, null, false);
          } else {
            this.speed = damp(this.speed, 0, 8, dt);
            // Reached the last known position; search around it.
            if (this.lostTimer > 1.8) {
              this.state = 'investigate';
              this.investigateTimer = 0;
              this.repathTimer = 0;
              this.waypoints = [];
              this.onEvent('growl', { x: this.x, z: this.z, state: 'search' });
            }
          }
        }
        if (this.lostTimer > 6.5) {
          this.state = 'investigate';
          this.investigateTimer = 0;
          this.repathTimer = 0;
          this.waypoints = [];
          break;
        }
        rearTarget = 0.1;
        jawTarget = 0.74;
        headPitch = 0.0;
        this._pickGrowl(dt, 'chase');
        break;
      }

      case 'eyelock': {
        if (playerSafe) {
          this._startRetreat(player, 7.0, false);
          break;
        }
        facePlayer = true;
        this.yaw = dampAngle(this.yaw, Math.atan2(dx, dz), 10, dt);
        this.speed = damp(this.speed, 0, 10, dt);
        const wp = null;
        if (this.los && dist < 1.62) {
          this._startAttack();
          break;
        }
        if (!gazingNow || !this.los) {
          this.gazeHold += dt;
          if (this.gazeHold > 0.48 || this.gaze <= 0.015) {
            // It was intimidated only for as long as you held its eyes.
            if (this.los || dist < 14) {
              this.state = 'chase';
              this.repathTimer = 0;
              this.waypoints = [];
              this.lostTimer = 0;
              this.lastKnown = { x: player.x, z: player.z };
              this.gazeHold = 0;
              this.onEvent('shriek', { x: this.x, z: this.z, reason: 'resume' });
            } else {
              this.state = 'investigate';
              this.repathTimer = 0;
              this.investigateTimer = 0;
              this.waypoints = [];
            }
            break;
          }
        } else {
          this.gazeHold = 0;
        }
        if (this.gaze >= 1) {
          this._startRetreat(player, 6.8 + this.rng() * 1.4, true);
          break;
        }
        rearTarget = 1.0;
        jawTarget = 0.9 + 0.05 * Math.sin(time * 20);
        headPitch = -0.06;
        this._pickGrowl(dt, 'eyelock');
        break;
      }

      case 'retreat': {
        this.retreatTimer -= dt;
        this.repathTimer -= dt;
        if (!this.retreatPicked || (this.waypoints.length === 0 && this.repathTimer <= 0)) {
          if (!this.retreatPicked || this.repathTimer <= -0.2) {
            this._pickRetreatGoal(player);
            this.repathTimer = 1.6;
          }
        }
        const wp = this._advanceWaypoint();
        if (wp) this._moveToward(dt, wp, 3.25, null, false);
        else this.speed = damp(this.speed, 0, 7, dt);
        rearTarget = 0;
        jawTarget = 0.22;
        headPitch = 0.2;
        if (this.retreatTimer <= 0) {
          if (playerSafe) {
            this._startRetreat(player, 6.0, false);
          } else {
            this.state = 'stalk';
            this.repathTimer = 0;
            this.gazeImmune = 4.5;
            this.idleTimer = 0;
            this.waypoints = [];
          }
        }
        break;
      }

      case 'attack': {
        facePlayer = true;
        this.attackTimer += dt;
        this.yaw = dampAngle(this.yaw, Math.atan2(dx, dz), 14, dt);
        this.speed = 0;
        if (!this.attackEmitted) {
          this.attackEmitted = true;
          // Model lunges forward during the first third of a second.
        }
        if (playerSafe) {
          // Dragged itself to the Manila threshold: give up and retreat.
          this._startRetreat(player, 6.2, true);
          break;
        }
        if (this.attackTimer > 0.88) {
          // The lunge missed (player backed off or broke line of sight).
          this.attackEmitted = false;
          this.attackTimer = 0;
          this.gazeImmune = Math.max(this.gazeImmune, 1.2);
          this.waypoints = [];
          this.repathTimer = 0;
          this.lostTimer = 0;
          this.lastKnown = { x: player.x, z: player.z };
          if (this.los && dist < 12) {
            this.state = 'chase';
          } else {
            this.state = 'investigate';
            this.investigateTimer = 0;
          }
          break;
        }
        rearTarget = 1.0;
        jawTarget = 1.0;
        headPitch = -0.12;
        lunge = smoothstep(0.04, 0.32, this.attackTimer) * 1.15;
        break;
      }

      default:
        break;
    }

    // Face the player in close encounters, even if movement direction differs.
    if (this.state === 'chase' && this.los && dist < 2.8) facePlayer = true;
    if (facePlayer && this.state !== 'attack') {
      this.yaw = dampAngle(this.yaw, Math.atan2(dx, dz), 10, dt);
    }

    // Final animation parameters.
    const attacking = this.state === 'attack';
    this.model.update(dt, time, {
      speed: this.speed,
      rear: rearTarget,
      jaw: jawTarget,
      headYaw: 0,
      headPitch,
      lunge: attacking ? lunge : 0,
      attacking,
    });
    const lungeShift = attacking ? smoothstep(0.05, 0.35, this.attackTimer) * 0.28 : 0;
    this.root.position.set(this.x + Math.sin(this.yaw) * lungeShift, 0, this.z + Math.cos(this.yaw) * lungeShift);
    this.root.rotation.y = this.yaw;
    this.root.visible = true;
    this.debugLabel = `${this.state} d=${dist.toFixed(1)} g=${this.gaze.toFixed(2)}`;
  }
}
