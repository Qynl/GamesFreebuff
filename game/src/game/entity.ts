/**
 * The Still. A tall, gaunt figure that closes distance only while outside the return.
 * Gaze freezes it; a LiDAR pulse repels it; lockers hide you if it did not see you enter.
 */

import * as THREE from 'three';
import { GRID, TILE, Tile, bfsGrid, cellCenter, hasLineOfSight, tileAt, type Cell } from './generator';
import type { World } from './world';
import type { Player } from './player';
import type { LidarSystem } from './lidar';
import type { Difficulty } from './save';
import { clamp, mulberry32, type RNG } from './rng';
import { createStillRig, type StillRig } from './stillModel';

export type StillState = 'dormant' | 'stalk' | 'chase' | 'stunned' | 'retreat';

interface StillParams {
  stalkSpeed: number;
  chaseSpeed: number;
  attackDmg: number;
  stunTime: number;
  relocateEvery: number;
  chaseRange: number;
}

const PARAMS: Record<Difficulty, StillParams> = {
  guided: { stalkSpeed: 0.8, chaseSpeed: 2.65, attackDmg: 34, stunTime: 4.3, relocateEvery: 13, chaseRange: 5.6 },
  field: { stalkSpeed: 1.0, chaseSpeed: 3.15, attackDmg: 45, stunTime: 3.7, relocateEvery: 11, chaseRange: 6.3 },
  deep: { stalkSpeed: 1.22, chaseSpeed: 3.6, attackDmg: 52, stunTime: 3.1, relocateEvery: 9, chaseRange: 7.2 },
};

export interface StillCallbacks {
  onAttack: (damage: number) => void;
  onStun: () => void;
  onChaseStart: () => void;
  /** Fired when a scripted glimpse ends; `observed` is true if the player was looking at it. */
  onGlimpseEnd?: (observed: boolean) => void;
}

const INF = 65535;

function angleLerp(a: number, b: number, t: number): number {
  let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
}

export class StillEntity {
  readonly root: THREE.Group;
  active = false;
  stalkLevel = 0;
  state: StillState = 'dormant';
  x = 0;
  z = 0;
  facing = 0;
  observed = false;
  attackCooldown = 0;
  attackAnim = 0;
  cloudLevel = 0;
  difficulty: Difficulty = 'field';
  private params: StillParams = PARAMS.field;
  private rng: RNG;
  private stunTimer = 0;
  private retreatTimer = 0;
  private retreatRelocated = false;
  private relocateTimer = 9;
  private searchTimer = 0;
  private path: Cell[] = [];
  private pathIndex = 1;
  private pathTimer = 0;
  private lastTargetKey = '';
  private farTimer = 0;
  private animTime = 0;
  private walkPhase = 0;
  private moveBlend = 0;
  private scanning = 0;
  private glimpseActive = false;
  private glimpseTimer = 0;
  private glimpseObserved = 0;
  private cloudOverride: number | null = null;
  private callbacks: StillCallbacks;
  private readonly rig: StillRig;
  private readonly bodyMat: THREE.MeshPhysicalMaterial;
  private readonly eyeMat: THREE.MeshStandardMaterial;
  private readonly headGroup: THREE.Object3D;
  private readonly jaw: THREE.Object3D;
  private readonly armL: THREE.Object3D;
  private readonly armR: THREE.Object3D;
  private readonly elbowL: THREE.Object3D;
  private readonly elbowR: THREE.Object3D;
  private readonly legL: THREE.Object3D;
  private readonly legR: THREE.Object3D;
  private readonly kneeL: THREE.Object3D;
  private readonly kneeR: THREE.Object3D;
  private readonly torso: THREE.Object3D;

  constructor(scene: THREE.Scene, callbacks: StillCallbacks, seed: number) {
    this.callbacks = callbacks;
    this.rng = mulberry32(seed ^ 0x57a11);
    this.rig = createStillRig(seed);
    const root = this.rig.root;
    root.visible = false;
    root.scale.setScalar(0.94);
    this.root = root;
    scene.add(root);
    this.bodyMat = this.rig.bodyMat;
    this.eyeMat = this.rig.eyeMat;
    this.headGroup = this.rig.head;
    this.jaw = this.rig.jaw;
    this.armL = this.rig.armL;
    this.armR = this.rig.armR;
    this.elbowL = this.rig.elbowL;
    this.elbowR = this.rig.elbowR;
    this.legL = this.rig.legL;
    this.legR = this.rig.legR;
    this.kneeL = this.rig.kneeL;
    this.kneeR = this.rig.kneeR;
    this.torso = this.rig.torso;
  }

  setDifficulty(d: Difficulty): void {
    this.difficulty = d;
    this.params = PARAMS[d];
  }

  private walkable(world: World, cx: number, cz: number): boolean {
    const t = tileAt(world.grid, cx, cz);
    return t === Tile.Room || t === Tile.Corridor;
  }

  /** Called when the breaker comes online: the Still exists, but only lurks at the edge. */
  wake(world: World, player: Player): void {
    this.active = true;
    this.stalkLevel = 0;
    this.state = 'stalk';
    this.root.visible = false;
    this.glimpseActive = false;
    this.glimpseTimer = 0;
    this.retreatTimer = 0;
    this.attackCooldown = 1.5;
    this.searchTimer = 0;
    const pc = this.playerCell(player);
    const dist = bfsGrid(world.grid, pc.x, pc.z, false);
    const far: Cell[] = [];
    for (let z = 0; z < GRID; z++) {
      for (let x = 0; x < GRID; x++) {
        if (!this.walkable(world, x, z)) continue;
        const d = dist[z * GRID + x];
        if (d === INF) continue;
        const p = cellCenter(x, z);
        const euc = Math.hypot(p.x - player.x, p.z - player.z);
        if (euc > 16 && euc < 34) far.push({ x, z });
      }
    }
    if (far.length > 0) {
      const c = far[Math.floor(this.rng() * far.length)];
      const p = cellCenter(c.x, c.z);
      this.x = p.x;
      this.z = p.z;
    } else {
      this.x = player.x;
      this.z = player.z;
    }
    this.path = [];
    this.pathTimer = 0;
    this.relocateTimer = 6;
  }

  /** Escalate after a beacon. Level 1+ makes the Still hunt. */
  escalate(level: number, world: World, player: Player, preferVisible: boolean): void {
    if (!this.active) {
      this.active = true;
    }
    this.stalkLevel = Math.max(this.stalkLevel, level);
    this.state = 'stalk';
    this.glimpseActive = false;
    this.glimpseTimer = 0;
    this.root.visible = true;
    this.stunTimer = 0;
    this.retreatTimer = 0;
    this.searchTimer = 0;
    this.facing = player.yaw + Math.PI;
    this.relocate(world, player, { min: 8.5, max: 13.5, preferVisible, unseen: !preferVisible });
    this.relocateTimer = this.params.relocateEvery * (0.75 + this.rng() * 0.3);
    this.pathTimer = 0;
    this.attackCooldown = Math.max(this.attackCooldown, 1.3);
  }

  /** Deactivate and hide (new site / return to title). */
  deactivate(scene?: THREE.Scene): void {
    this.active = false;
    this.stalkLevel = 0;
    this.state = 'dormant';
    this.root.visible = false;
    this.observed = false;
    this.glimpseActive = false;
    this.glimpseTimer = 0;
    this.glimpseObserved = 0;
    this.path = [];
    void scene;
  }

  /** True while the scripted apparition is on stage (it cannot attack or be attacked). */
  get isGlimpsing(): boolean {
    return this.glimpseActive;
  }

  /**
   * Scripted apparition: place the Still in clear view, frozen for a few seconds. It stays while the
   * player stares, and is gone the moment attention, a pulse, or time runs out.
   */
  forceGlimpse(world: World, player: Player, life = 2.8, opts: { edge?: boolean } = {}): boolean {
    if (this.state === 'stunned' || this.state === 'retreat') return false;
    if (!this.active) {
      this.active = true;
      this.stalkLevel = 0;
      this.state = 'stalk';
    }
    // `edge` places it near the rim of the torch beam: off-axis, partly lit, easy to miss.
    if (opts.edge) this.relocate(world, player, { min: 4.8, max: 8.6, preferVisible: true, unseen: false, edge: true });
    else this.relocate(world, player, { min: 6.5, max: 10.5, preferVisible: true, unseen: false });
    const dist = Math.hypot(player.x - this.x, player.z - this.z);
    if (dist < (opts.edge ? 3.2 : 4) || dist > 14) return false;
    const pc = this.playerCell(player);
    const ec = { x: clamp(Math.floor(this.x / TILE), 0, GRID - 1), z: clamp(Math.floor(this.z / TILE), 0, GRID - 1) };
    if (!hasLineOfSight(world.grid, pc.x, pc.z, ec.x, ec.z)) return false;
    this.glimpseActive = true;
    this.glimpseTimer = life;
    this.glimpseObserved = 0;
    this.facing = Math.atan2(player.x - this.x, player.z - this.z);
    this.attackAnim = 0;
    this.moveBlend = 0;
    this.path = [];
    this.root.visible = true;
    this.root.position.set(this.x, 0, this.z);
    this.root.rotation.set(0, this.facing, 0);
    return true;
  }

  /** Remove an active apparition now (e.g. the directed hit lands or a room event takes over). */
  dismissGlimpse(world: World, player: Player, observed = false): void {
    if (this.glimpseActive) this.endGlimpse(world, player, observed);
  }

  private endGlimpse(world: World, player: Player, observed: boolean): void {
    this.glimpseActive = false;
    this.glimpseTimer = 0;
    this.glimpseObserved = 0;
    this.observed = false;
    if (this.stalkLevel >= 1) {
      this.relocate(world, player, { min: 9, max: 15, preferVisible: false, unseen: true });
      this.relocateTimer = this.params.relocateEvery;
      this.root.visible = true;
    } else {
      this.root.visible = false;
    }
    this.callbacks.onGlimpseEnd?.(observed);
  }

  /** Free GPU buffers when the whole site is torn down. */
  dispose(): void {
    this.rig.dispose();
    void this.rng;
  }

  get distanceToPlayer(): number {
    return this.distance;
  }
  private distance = 99;

  private playerCell(player: Player): Cell {
    return { x: Math.floor(player.x / TILE), z: Math.floor(player.z / TILE) };
  }

  private relocate(world: World, player: Player, opts: { min: number; max: number; preferVisible: boolean; unseen: boolean; edge?: boolean }): void {
    const pc = this.playerCell(player);
    const dist = bfsGrid(world.grid, pc.x, pc.z, false);
    const fx = -Math.sin(player.yaw);
    const fz = -Math.cos(player.yaw);
    const visible: Cell[] = [];
    const edge: Cell[] = [];
    const unseen: Cell[] = [];
    const any: Cell[] = [];
    for (let z = 0; z < GRID; z++) {
      for (let x = 0; x < GRID; x++) {
        if (!this.walkable(world, x, z)) continue;
        const gd = dist[z * GRID + x];
        if (gd === INF || gd < 2) continue;
        const p = cellCenter(x, z);
        const dx = p.x - player.x;
        const dz = p.z - player.z;
        const euc = Math.hypot(dx, dz);
        if (euc < opts.min || euc > opts.max) continue;
        any.push({ x, z });
        const los = hasLineOfSight(world.grid, pc.x, pc.z, x, z);
        const dot = euc > 0.01 ? (dx * fx + dz * fz) / euc : 1;
        if (los && dot > 0.55) visible.push({ x, z });
        if (los && dot > 0.34 && dot < 0.82) edge.push({ x, z });
        if (!(los && dot > 0.05)) unseen.push({ x, z });
      }
    }
    let pool: Cell[] = any;
    if (opts.edge && edge.length > 0) pool = edge;
    else if (opts.preferVisible && visible.length > 0) pool = visible;
    else if (opts.unseen && unseen.length > 0) pool = unseen;
    if (pool.length === 0) {
      // Relax range if the site is cramped.
      for (let z = 0; z < GRID; z++) {
        for (let x = 0; x < GRID; x++) {
          if (!this.walkable(world, x, z)) continue;
          const p = cellCenter(x, z);
          const euc = Math.hypot(p.x - player.x, p.z - player.z);
          if (euc > 6 && euc < 16) pool.push({ x, z });
        }
      }
    }
    if (pool.length === 0) pool = any;
    if (pool.length === 0) return;
    // Prefer the upper-middle distance range for a good silhouette.
    const pick = pool[Math.floor(this.rng() * pool.length)];
    const p = cellCenter(pick.x, pick.z);
    this.x = p.x;
    this.z = p.z;
    this.path = [];
    this.pathIndex = 1;
    this.pathTimer = 0;
    this.lastTargetKey = '';
    this.moveBlend = 0;
  }

  private buildPath(world: World, player: Player): void {
    const ex = clamp(Math.floor(this.x / TILE), 0, GRID - 1);
    const ez = clamp(Math.floor(this.z / TILE), 0, GRID - 1);
    const tx = clamp(Math.floor(player.x / TILE), 0, GRID - 1);
    const tz = clamp(Math.floor(player.z / TILE), 0, GRID - 1);
    const dist = bfsGrid(world.grid, ex, ez, false);
    if (dist[tz * GRID + tx] === INF) {
      this.path = [];
      return;
    }
    const rev: Cell[] = [];
    let cx = tx;
    let cz = tz;
    let guard = 0;
    while ((cx !== ex || cz !== ez) && guard++ < 400) {
      rev.push({ x: cx, z: cz });
      const cur = dist[cz * GRID + cx];
      let moved = false;
      const dirs: Array<[number, number]> = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ];
      for (const [dx, dz] of dirs) {
        const nx = cx + dx;
        const nz = cz + dz;
        if (nx < 0 || nz < 0 || nx >= GRID || nz >= GRID) continue;
        if (dist[nz * GRID + nx] === cur - 1) {
          cx = nx;
          cz = nz;
          moved = true;
          break;
        }
      }
      if (!moved) break;
    }
    rev.push({ x: ex, z: ez });
    rev.reverse();
    this.path = rev;
    this.pathIndex = Math.min(1, rev.length - 1);
    this.pathTimer = 0.38;
  }

  /** Move along the BFS path. Returns the actual distance moved. */
  private advance(dt: number, speed: number, world: World, player: Player): number {
    if (this.path.length === 0) {
      this.buildPath(world, player);
      if (this.path.length === 0) return 0;
    }
    let remaining = speed * dt;
    let moved = 0;
    let guard = 0;
    while (remaining > 0.0001 && guard++ < 5) {
      if (this.pathIndex >= this.path.length) {
        this.buildPath(world, player);
        if (this.path.length === 0) break;
      }
      const lastIdx = this.path.length - 1;
      const atLast = this.pathIndex >= lastIdx;
      const node = this.path[this.pathIndex];
      const target = atLast ? { x: player.x, z: player.z } : cellCenter(node.x, node.z);
      const dx = target.x - this.x;
      const dz = target.z - this.z;
      const d = Math.hypot(dx, dz);
      if (atLast && d < 0.9) break;
      if (!atLast && d < 0.06) {
        this.pathIndex++;
        continue;
      }
      if (d < 0.0001) break;
      const step = Math.min(d, remaining);
      // Do not step through a wall corner if the path became stale.
      const nx = this.x + (dx / d) * step;
      const nz = this.z + (dz / d) * step;
      const nt = tileAt(world.grid, Math.floor(nx / TILE), Math.floor(nz / TILE));
      if (nt !== Tile.Room && nt !== Tile.Corridor) {
        this.buildPath(world, player);
        break;
      }
      this.x = nx;
      this.z = nz;
      moved += step;
      remaining -= step;
      if (step >= d - 0.0005) this.pathIndex++;
    }
    return moved;
  }

  /** Called when the player fires a pulse. Returns true if the pulse hit and stunned the Still. */
  repel(origin: THREE.Vector3, world: World, lidar: LidarSystem, now: number, _player: Player): boolean {
    if (this.glimpseActive) return false;
    if (!this.active || this.stalkLevel < 1) return false;
    if (this.state === 'stunned' || this.state === 'retreat') return false;
    const dx = this.x - origin.x;
    const dz = this.z - origin.z;
    const dist = Math.hypot(dx, dz);
    if (dist > 16.5) return false;
    if (!lidar.isRecentlyScanned(new THREE.Vector3(this.x, 1.4, this.z), now)) return false;
    const ox = Math.floor(origin.x / TILE);
    const oz = Math.floor(origin.z / TILE);
    const ex = Math.floor(this.x / TILE);
    const ez = Math.floor(this.z / TILE);
    if (!hasLineOfSight(world.grid, ox, oz, ex, ez)) return false;
    this.state = 'stunned';
    this.stunTimer = this.params.stunTime;
    this.observed = true;
    this.scanning = 1;
    this.callbacks.onStun();
    return true;
  }

  /** Distance-based fear contribution (0..1). */
  fearFactor(player: Player): number {
    if (!this.active) return 0;
    if (this.glimpseActive) return 0.28;
    if (this.stalkLevel < 1) return 0;
    const dist = this.distance;
    const base = dist > 18 ? 0 : 1 - dist / 17;
    const aware = this.state === 'chase' ? 1 : this.state === 'attack' as string ? 1 : this.state === 'stunned' ? 0.25 : 0.62;
    return clamp(base * aware, 0, 1);
  }

  update(
    dt: number,
    now: number,
    world: World,
    player: Player,
    lidar: LidarSystem,
    flags: { playerHidden: boolean; hideKnown: boolean },
  ): void {
    if (!this.active) {
      this.root.visible = false;
      return;
    }
    this.animTime = now;
    this.attackCooldown = Math.max(0, this.attackCooldown - dt);
    this.attackAnim = Math.max(0, this.attackAnim - dt * 1.25);
    const dxp = player.x - this.x;
    const dzp = player.z - this.z;
    const el = Math.max(0.05, player.eyeY);
    const euc = Math.hypot(dxp, dzp, el - 1.5);
    this.distance = Math.hypot(dxp, dzp);

    // Scripted apparition: frozen in view, gone when the stare breaks, a pulse lands, or time runs out.
    if (this.glimpseActive) {
      const pc0 = this.playerCell(player);
      const ec0 = { x: clamp(Math.floor(this.x / TILE), 0, GRID - 1), z: clamp(Math.floor(this.z / TILE), 0, GRID - 1) };
      const los0 = hasLineOfSight(world.grid, pc0.x, pc0.z, ec0.x, ec0.z);
      const fx0 = -Math.sin(player.yaw);
      const fz0 = -Math.cos(player.yaw);
      const dot0 = (-dxp * fx0 - dzp * fz0) / Math.max(0.001, this.distance);
      const scannedNow = lidar.pulse.active && lidar.isRecentlyScanned(new THREE.Vector3(this.x, 1.4, this.z), now);
      const seen = !flags.playerHidden && ((dot0 > 0.86 && this.distance < 30 && los0) || scannedNow);
      this.observed = seen;
      if (seen) this.glimpseObserved += dt;
      else this.glimpseTimer -= dt;
      this.faceTowards(dxp, dzp, dt, seen ? 0.5 : 2.2);
      this.cloudLevel += (0.62 - this.cloudLevel) * Math.min(1, dt * 4);
      this.animate(dt, now, 0, false, los0);
      this.updateVisual(dt, now, flags.playerHidden);
      if (this.glimpseTimer <= 0 || this.glimpseObserved > 3.4 || this.distance < 2.4 || scannedNow) {
        this.endGlimpse(world, player, seen);
      }
      return;
    }

    // Before the first beacon the Still only exists as an occasional off-screen presence.
    if (this.stalkLevel < 1) {
      this.root.visible = false;
      this.relocateTimer -= dt;
      if (this.relocateTimer <= 0) {
        this.relocate(world, player, { min: 13, max: 22, preferVisible: false, unseen: true });
        this.relocateTimer = 7 + this.rng() * 4;
      }
      return;
    }

    this.root.visible = true;

    // Observation: central view cone + line of sight, or a recent LiDAR return.
    const pc = this.playerCell(player);
    const ec = { x: clamp(Math.floor(this.x / TILE), 0, GRID - 1), z: clamp(Math.floor(this.z / TILE), 0, GRID - 1) };
    const los = hasLineOfSight(world.grid, pc.x, pc.z, ec.x, ec.z);
    const fx = -Math.sin(player.yaw);
    const fz = -Math.cos(player.yaw);
    const toX = this.x - player.x;
    const toZ = this.z - player.z;
    const flatDist = Math.max(0.001, this.distance);
    const dot = (toX * fx + toZ * fz) / flatDist;
    const inCone = dot > 0.895 && flatDist < 28 && los;
    const scanned = lidar.isRecentlyScanned(new THREE.Vector3(this.x, 1.4, this.z), now);
    const observed = !flags.playerHidden && (inCone || scanned);
    this.observed = observed;

    // A hidden player is invisible unless the Still saw the locker close.
    let targetX = player.x;
    let targetZ = player.z;
    if (flags.playerHidden) {
      if (flags.hideKnown) {
        targetX = player.x;
        targetZ = player.z;
      } else {
        // Search near the locker, then lose interest.
        if (this.searchTimer <= 0) this.searchTimer = 4.2;
        this.searchTimer -= dt;
        this.faceTowards(dxp, dzp, dt, 3.2);
        if (this.searchTimer <= 0) {
          this.relocate(world, player, { min: 9, max: 15, preferVisible: false, unseen: true });
          this.searchTimer = 4.2;
        }
        this.animate(dt, now, 0, scanned, los);
        this.updateVisual(dt, now, flags.playerHidden);
        return;
      }
    } else if (this.searchTimer !== 0 && !flags.playerHidden) {
      this.searchTimer = 0;
    }

    if (this.state === 'stunned') {
      this.stunTimer -= dt;
      this.cloudLevel += (1 - this.cloudLevel) * Math.min(1, dt * 7);
      if (this.stunTimer <= 0) {
        this.state = 'stalk';
        this.relocate(world, player, { min: 9, max: 14, preferVisible: false, unseen: true, });
        this.relocateTimer = this.params.relocateEvery;
      }
      this.faceTowards(targetX - this.x, targetZ - this.z, dt, 3.5);
      this.animate(dt, now, 0, scanned, los);
      this.updateVisual(dt, now, flags.playerHidden);
      return;
    }

    if (this.state === 'retreat') {
      this.retreatTimer -= dt;
      if (!this.retreatRelocated && this.retreatTimer <= 0.95) {
        this.retreatRelocated = true;
        this.relocate(world, player, { min: 11, max: 16, preferVisible: false, unseen: true });
        this.root.visible = false;
      }
      if (this.retreatTimer <= 0) {
        this.state = 'stalk';
        this.root.visible = true;
        this.relocate(world, player, { min: 9, max: 14, preferVisible: false, unseen: true });
        this.relocateTimer = this.params.relocateEvery;
      }
      this.animate(dt, now, 0, scanned, los);
      this.updateVisual(dt, now, flags.playerHidden);
      return;
    }

    const lockdown = player.keys.has('__lockdown') || false;
    void lockdown;
    const chaseSpeed = this.params.chaseSpeed * (this.stalkLevel >= 3 ? 1.14 : 1);
    const stalkSpeed = this.params.stalkSpeed * (this.stalkLevel >= 2 ? 1.1 : 1);

    // Trigger chase.
    if (this.state === 'stalk') {
      const near = this.distance < this.params.chaseRange + (this.stalkLevel >= 3 ? 1.2 : 0);
      const noisy = (player.sprinting && player.moving && this.distance < 10.5 && los && !flags.playerHidden) || flags.hideKnown;
      if (near || noisy) {
        this.state = 'chase';
        this.callbacks.onChaseStart();
      }
    }

    let speed = 0;
    if (this.state === 'chase') {
      if (observed && this.distance > 3.3) speed = 0;
      else if (observed) speed = chaseSpeed * 0.24;
      else speed = chaseSpeed * (this.distance > 300 ? 0 : 1);
      this.relocateTimer = this.params.relocateEvery;
      this.farTimer = 0;
    } else {
      // Stalk.
      const hiddenFromSight = !observed;
      if (hiddenFromSight && !flags.playerHidden) speed = stalkSpeed;
      if (this.distance > 15) {
        this.farTimer += dt;
        if (this.farTimer > 4.5) {
          this.relocate(world, player, { min: 8, max: 13, preferVisible: false, unseen: true });
          this.farTimer = 0;
          this.relocateTimer = this.params.relocateEvery * 0.8;
        }
      } else this.farTimer = 0;
      if (hiddenFromSight || flags.playerHidden) {
        this.relocateTimer -= dt;
        if (this.relocateTimer <= 0) {
          const preferVisible = this.rng() < 0.32 && !flags.playerHidden;
          this.relocate(world, player, { min: 8.5, max: 13, preferVisible, unseen: !preferVisible });
          this.relocateTimer = this.params.relocateEvery * (0.8 + this.rng() * 0.4);
        }
      }
    }

    // Path following.
    let moved = 0;
    if (speed > 0.001) {
      if (flags.playerHidden) {
        // when hideKnown, target uses the locker position stored in player.x/z
      }
      const tKey = `${Math.floor(targetX / TILE)},${Math.floor(targetZ / TILE)}`;
      this.pathTimer -= dt;
      if (tKey !== this.lastTargetKey) {
        this.lastTargetKey = tKey;
        this.pathTimer = 0;
      }
      if (this.pathTimer <= 0) this.buildPath(world, { ...player, x: targetX, z: targetZ } as Player);
      moved = this.advance(dt, speed, world, { ...player, x: targetX, z: targetZ } as Player);
      // If target is in the same cell and we're not hidden at a locker, advance directly handles player.
    }

    // Attack check.
    if (this.attackCooldown <= 0 && (this.distance < 1.2 || (flags.playerHidden && flags.hideKnown && this.distance < 1.6))) {
      if (!flags.playerHidden || flags.hideKnown) {
        this.startAttack(player);
        this.animate(dt, now, 0, scanned, los);
        this.updateVisual(dt, now, flags.playerHidden);
        return;
      }
    }

    // Back to stalk if the player gets far while chasing and is not observed.
    if (this.state === 'chase' && this.distance > 12.5 && !observed) {
      this.state = 'stalk';
      this.relocateTimer = this.params.relocateEvery * 0.6;
    }

    // Facing.
    if (moved > 0.001) {
      const vx = targetX - this.x;
      const vz = targetZ - this.z;
      if (Math.hypot(vx, vz) > 0.2) this.faceTowards(vx, vz, dt, 6);
    } else {
      this.faceTowards(dxp, dzp, dt, observed ? 1.3 : 3.4);
    }

    // Cloud heat: scanned, pulse-revealed, or very close.
    const heatTarget = scanned ? 1 : this.distance < 4.5 ? 0.45 : 0.08;
    this.cloudLevel += (heatTarget - this.cloudLevel) * Math.min(1, dt * 5.5);

    this.animate(dt, now, moved / Math.max(dt, 0.0001), scanned, los);
    this.updateVisual(dt, now, flags.playerHidden);
  }

  private startAttack(player: Player): void {
    this.state = 'retreat';
    this.retreatTimer = 1.95;
    this.retreatRelocated = false;
    this.attackCooldown = 2.6;
    this.attackAnim = 1;
    this.cloudLevel = 1;
    this.facing = Math.atan2(player.x - this.x, player.z - this.z);
    this.callbacks.onAttack(this.params.attackDmg);
  }

  private faceTowards(dx: number, dz: number, dt: number, rate: number): void {
    if (Math.abs(dx) + Math.abs(dz) < 0.0001) return;
    const target = Math.atan2(dx, dz);
    this.facing = angleLerp(this.facing, target, Math.min(1, dt * rate));
  }

  private animate(dt: number, now: number, moveSpeed: number, scanned: boolean, _los: boolean): void {
    const s = this;
    const moving = moveSpeed > 0.05 ? 1 : 0;
    s.moveBlend += (moving - s.moveBlend) * Math.min(1, dt * 7);
    const chase = s.state === 'chase';
    const stunned = s.state === 'stunned';
    const glimpse = s.glimpseActive;
    const stepping = s.moveBlend;
    s.walkPhase += dt * (chase ? 9.4 : 4.8) * (0.3 + stepping);
    const sw = Math.sin(s.walkPhase) * stepping * (chase ? 0.86 : 0.46);
    const cw = Math.cos(s.walkPhase) * stepping;
    const lunge = s.attackAnim > 0 ? Math.sin(clamp(s.attackAnim, 0, 1) * Math.PI) : 0;
    const tremble = scanned || stunned ? Math.sin(now * 41.0) * 0.012 : 0;
    const breath = Math.sin(now * 1.15) * 0.014;
    // Hard, wrong head snaps every few seconds; otherwise it only drifts.
    const tw = now % 6.7;
    const twitch = tw < 0.16 ? Math.sin(tw * 110.0) * 0.095 : tw > 2.9 && tw < 3.02 ? Math.sin(tw * 85.0) * 0.07 : 0;

    // Hunched, knock-kneed rest stance; lurching stride only when it closes.
    s.legL.rotation.x = -0.1 + sw * 0.6 - lunge * 0.25;
    s.legR.rotation.x = -0.16 - sw * 0.6 + lunge * 0.1;
    s.kneeL.rotation.x = -0.12 - Math.max(0, -sw) * 0.5 - lunge * 0.35;
    s.kneeR.rotation.x = -0.18 - Math.max(0, sw) * 0.5 - lunge * 0.2;
    // Long arms hang forward of the knees and sway out of step with the legs.
    s.armL.rotation.x = -0.3 - sw * 0.42 - lunge * 1.3 + tremble;
    s.armR.rotation.x = -0.18 + sw * 0.42 - lunge * 1.3 - tremble;
    s.armL.rotation.z = 0.17 + cw * 0.03 + tremble * 0.4;
    s.armR.rotation.z = -0.12 - cw * 0.03 - tremble * 0.4;
    s.elbowL.rotation.x = -0.46 - lunge * 0.55 - Math.abs(sw) * 0.14 + (chase ? -0.26 : 0);
    s.elbowR.rotation.x = -0.54 - lunge * 0.55 - Math.abs(sw) * 0.14 + (chase ? -0.26 : 0);
    s.torso.rotation.x = 0.13 + breath * 0.35 + (chase ? 0.22 : 0.04) * stepping + lunge * 0.16;
    s.torso.rotation.z = 0.045 + sw * 0.045 + tremble * 0.3;
    s.torso.rotation.y = sw * 0.08;
    // Head hangs tilted, snaps toward the player when observed, cocks hard in the lunge.
    const tiltBase = stunned ? 0.56 : chase ? -0.3 : 0.3;
    s.headGroup.rotation.z = tiltBase + Math.sin(now * 0.83 + 1.7) * 0.04 + (s.observed ? 0.06 : 0.02) + twitch + tremble;
    s.headGroup.rotation.x = 0.1 + (stunned ? Math.sin(now * 7) * 0.06 : chase ? -0.14 : 0.04) - lunge * 0.35 + breath;
    s.headGroup.rotation.y = Math.sin(now * 0.47) * 0.09 + (s.observed ? 0 : Math.sin(now * 0.23) * 0.3) + twitch * 0.5;
    // Jaw hangs slack; chatters when observed, gapes in a chase, unhinges in the lunge.
    const jawBase = glimpse ? 0.22 : chase ? 0.24 : 0.12;
    const jawOpen = clamp(jawBase + lunge * 0.48 + breath * 0.7 + (stunned ? 0.2 : 0) + (chase ? Math.sin(now * 5.2) * 0.045 : 0), 0, 0.82);
    s.jaw.rotation.x = jawOpen;
    s.jaw.rotation.z = -0.06 + tremble * 0.35;

    // Surface cloud: a measured silhouette at rest, white-hot when scanned, stunned or close.
    const cloudLevel = this.cloudOverride !== null ? clamp(this.cloudOverride, 0, 1) : clamp(this.cloudLevel, 0, 1);
    s.rig.setTime(now);
    s.rig.setCloud(clamp(0.12 + cloudLevel * 0.5 + lunge * 0.16, 0, 0.8), stunned ? 0xd6f6ff : 0x86e8ff);
    s.rig.setShimmer(clamp(cloudLevel * 0.6 + (scanned ? 0.35 : 0) + (chase ? 0.22 : 0) + lunge * 0.4, 0, 1.5));
    s.rig.setRim(1.0 + cloudLevel * 0.35 + lunge * 0.45 + (stunned ? 0.2 : 0));

    // Dead wet eyes catch the torch; they do not glow like lamps.
    s.eyeMat.emissiveIntensity = stunned ? 0.26 + Math.sin(now * 17) * 0.06 : chase ? 0.14 : 0.07;
    s.bodyMat.emissiveIntensity = 0.3 + (lunge > 0 ? 0.12 : 0);
  }

  private updateVisual(_dt: number, _now: number, hidden: boolean): void {
    const lunge = this.attackAnim > 0 ? Math.sin(clamp(this.attackAnim, 0, 1) * Math.PI) : 0;
    const fwdX = Math.sin(this.facing);
    const fwdZ = Math.cos(this.facing);
    void hidden;
    const crouch = -0.035;
    this.root.position.set(this.x + fwdX * (lunge * 0.42), crouch + lunge * 0.08 + Math.sin(this.animTime * 0.9) * 0.014, this.z + fwdZ * (lunge * 0.42));
    this.root.rotation.y = this.facing;
    this.root.rotation.z = Math.sin(this.animTime * 0.7) * 0.02;
    this.root.rotation.x = 0;
  }

  /** Debug / screenshot helpers. */
  forcePlace(x: number, z: number, facing: number, state: StillState = 'stalk', level = 2): void {
    this.active = true;
    this.stalkLevel = level;
    this.state = state;
    this.x = x;
    this.z = z;
    this.facing = facing;
    this.root.visible = true;
    this.root.position.set(x, 0, z);
    this.root.rotation.set(0, facing, 0);
    this.path = [];
    this.pathTimer = 0;
    this.lastTargetKey = '';
  }

  forceObserved(on: boolean): void {
    this.observed = on;
  }

  /** Debug / evidence helper: pin the surface cloud level, or null to return to AI control. */
  setCloudOverride(v: number | null): void {
    this.cloudOverride = v;
  }

  /** Debug / evidence helper: flat matte skin so the sculpt can be judged without texture or gloss. */
  setFlatPreview(on: boolean): void {
    const m = this.rig.bodyMat;
    if (!on) return;
    m.map = null;
    m.bumpMap = null;
    m.roughnessMap = null;
    m.color.setHex(0x6e736c);
    m.roughness = 0.95;
    m.specularIntensity = 0.05;
    m.needsUpdate = true;
  }
}
