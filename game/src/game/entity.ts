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
}

const INF = 65535;

function angleLerp(a: number, b: number, t: number): number {
  let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
}

export class StillEntity {
  readonly root: THREE.Group;
  readonly points: THREE.Points;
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
  private callbacks: StillCallbacks;
  private readonly bodyMat: THREE.MeshStandardMaterial;
  private readonly eyeMat: THREE.MeshStandardMaterial;
  private readonly cloudMat: THREE.PointsMaterial;
  private readonly headGroup: THREE.Group;
  private readonly jaw: THREE.Mesh;
  private readonly armL: THREE.Group;
  private readonly armR: THREE.Group;
  private readonly elbowL: THREE.Group;
  private readonly elbowR: THREE.Group;
  private readonly legL: THREE.Group;
  private readonly legR: THREE.Group;
  private readonly kneeL: THREE.Group;
  private readonly kneeR: THREE.Group;
  private readonly torso: THREE.Group;

  constructor(scene: THREE.Scene, callbacks: StillCallbacks, seed: number) {
    this.callbacks = callbacks;
    this.rng = mulberry32(seed ^ 0x57a11);

    const root = new THREE.Group();
    root.name = 'TheStill';
    root.visible = false;
    this.root = root;
    scene.add(root);

    this.bodyMat = new THREE.MeshStandardMaterial({
      color: 0x090c0e,
      roughness: 0.62,
      metalness: 0.22,
      emissive: new THREE.Color(0x07141a),
      emissiveIntensity: 0.55,
    });
    this.eyeMat = new THREE.MeshStandardMaterial({
      color: 0x0a1418,
      emissive: new THREE.Color(0xd8f6ff),
      emissiveIntensity: 1.45,
      roughness: 0.25,
    });
    const darkMat = this.bodyMat;

    const addPart = (parent: THREE.Object3D, geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number, sx = 1, sy = 1, sz = 1): THREE.Mesh => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      m.scale.set(sx, sy, sz);
      m.castShadow = true;
      m.receiveShadow = false;
      parent.add(m);
      return m;
    };

    const torso = new THREE.Group();
    torso.position.y = 0;
    root.add(torso);
    this.torso = torso;

    // Pelvis and long, narrow torso.
    addPart(torso, new THREE.SphereGeometry(0.18, 12, 8), darkMat, 0, 1.6, 0, 1.12, 0.82, 0.78);
    addPart(torso, new THREE.CapsuleGeometry(0.135, 0.3, 5, 10), darkMat, 0, 1.86, 0, 1.1, 1, 0.76);
    addPart(torso, new THREE.CapsuleGeometry(0.185, 0.28, 5, 10), darkMat, 0, 2.14, 0, 1.26, 1, 0.78);
    // Exposed ribs and spine ridge.
    for (let i = 0; i < 5; i++) {
      const y = 1.8 + i * 0.075;
      addPart(torso, new THREE.CapsuleGeometry(0.022, 0.35, 3, 8), darkMat, 0, y, 0.105, 1, 1, 1).rotation.z = Math.PI / 2 + (i % 2 ? 0.12 : -0.12);
    }
    for (let i = 0; i < 6; i++) {
      addPart(torso, new THREE.SphereGeometry(0.045, 8, 6), darkMat, 0, 1.65 + i * 0.105, -0.135, 0.9, 1, 1.2);
    }
    // Shoulders.
    addPart(torso, new THREE.CapsuleGeometry(0.075, 0.42, 4, 8), darkMat, 0, 2.26, 0, 1, 1, 1).rotation.z = Math.PI / 2;
    addPart(torso, new THREE.SphereGeometry(0.1, 10, 8), darkMat, -0.305, 2.27, 0, 1.1, 0.95, 0.95);
    addPart(torso, new THREE.SphereGeometry(0.1, 10, 8), darkMat, 0.305, 2.27, 0, 1.1, 0.95, 0.95);
    // Neck, elongated and wrong.
    addPart(torso, new THREE.CylinderGeometry(0.05, 0.075, 0.22, 8), darkMat, 0, 2.42, 0, 1, 1, 1);
    addPart(torso, new THREE.CapsuleGeometry(0.02, 0.12, 3, 6), darkMat, -0.035, 2.4, 0.05, 1, 1, 1);

    // Head.
    const head = new THREE.Group();
    head.position.set(0, 2.62, 0.015);
    torso.add(head);
    this.headGroup = head;
    addPart(head, new THREE.SphereGeometry(0.155, 16, 12), darkMat, 0, 0.02, 0, 0.84, 1.32, 0.94);
    addPart(head, new THREE.SphereGeometry(0.085, 10, 8), darkMat, 0, -0.135, 0.055, 0.92, 1.25, 0.9);
    // Hollow eye sockets + tiny hot points.
    for (const sx of [-1, 1]) {
      addPart(head, new THREE.SphereGeometry(0.045, 10, 8), darkMat, sx * 0.055, 0.025, 0.108, 1, 1.25, 0.6);
      addPart(head, new THREE.SphereGeometry(0.012, 10, 8), this.eyeMat, sx * 0.055, 0.028, 0.142, 1, 1, 0.6);
    }
    // A thin vertical mouth seam that opens when chasing.
    const mouthMat = new THREE.MeshBasicMaterial({ color: 0x000000 });
    const mouth = addPart(head, new THREE.BoxGeometry(0.045, 0.19, 0.025), mouthMat, 0, -0.14, 0.136, 1, 1, 1);
    mouth.castShadow = false;
    const jaw = addPart(head, new THREE.CapsuleGeometry(0.028, 0.17, 3, 7), darkMat, 0, -0.185, 0.12, 1, 1, 1);
    this.jaw = jaw;

    // Arms: long enough to reach the knees.
    const makeArm = (side: number) => {
      const arm = new THREE.Group();
      arm.position.set(side * 0.33, 2.25, 0);
      torso.add(arm);
      addPart(arm, new THREE.CapsuleGeometry(0.05, 0.58, 5, 8), darkMat, 0, -0.34, 0, 1, 1, 1);
      addPart(arm, new THREE.SphereGeometry(0.06, 8, 6), darkMat, 0, -0.68, 0);
      const elbow = new THREE.Group();
      elbow.position.set(0, -0.69, 0);
      arm.add(elbow);
      addPart(elbow, new THREE.CapsuleGeometry(0.043, 0.58, 5, 8), darkMat, 0, -0.34, 0, 1, 1, 1);
      addPart(elbow, new THREE.SphereGeometry(0.052, 8, 6), darkMat, 0, -0.69, 0);
      // Palm and three long fingers.
      addPart(elbow, new THREE.BoxGeometry(0.095, 0.13, 0.04), darkMat, 0, -0.78, 0.005);
      for (let f = 0; f < 3; f++) {
        const finger = addPart(elbow, new THREE.CapsuleGeometry(0.011, 0.23 - f * 0.035, 3, 5), darkMat, (f - 1) * 0.034, -0.96 + f * 0.017, 0.018);
        finger.rotation.x = 0.16;
      }
      addPart(elbow, new THREE.CapsuleGeometry(0.011, 0.15, 3, 5), darkMat, side * 0.062, -0.84, 0.035).rotation.z = side * 0.55;
      return { arm, elbow };
    };
    const left = makeArm(-1);
    const right = makeArm(1);
    this.armL = left.arm;
    this.armR = right.arm;
    this.elbowL = left.elbow;
    this.elbowR = right.elbow;

    // Legs.
    const makeLeg = (side: number) => {
      const leg = new THREE.Group();
      leg.position.set(side * 0.115, 1.6, 0);
      root.add(leg);
      addPart(leg, new THREE.CapsuleGeometry(0.064, 0.62, 5, 8), darkMat, 0, -0.385, 0, 1, 1, 1);
      const knee = new THREE.Group();
      knee.position.set(0, -0.77, 0);
      leg.add(knee);
      addPart(knee, new THREE.SphereGeometry(0.062, 8, 6), darkMat, 0, 0, 0.018);
      addPart(knee, new THREE.CapsuleGeometry(0.05, 0.62, 5, 8), darkMat, 0, -0.37, 0, 1, 1, 1);
      addPart(knee, new THREE.BoxGeometry(0.1, 0.055, 0.25), darkMat, 0, -0.73, 0.07);
      return { leg, knee };
    };
    const legL = makeLeg(-1);
    const legR = makeLeg(1);
    this.legL = legL.leg;
    this.legR = legR.leg;
    this.kneeL = legL.knee;
    this.kneeR = legR.knee;

    // Scan-only point cloud twin, parented to root so it moves with the body.
    const ptsCount = 190;
    const arr = new Float32Array(ptsCount * 3);
    const r = mulberry32(seed + 909);
    for (let i = 0; i < ptsCount; i++) {
      let px = 0;
      let py = 0;
      let pz = 0;
      const zone = r();
      if (zone < 0.2) {
        // head
        const a = r() * Math.PI * 2;
        const rr = Math.sqrt(r()) * 0.13;
        px = Math.cos(a) * rr * 0.85;
        py = 2.64 + (r() - 0.5) * 0.38;
        pz = Math.sin(a) * rr * 0.9 + 0.02;
      } else if (zone < 0.52) {
        // torso
        const a = r() * Math.PI * 2;
        const rr = Math.sqrt(r()) * 0.23;
        px = Math.cos(a) * rr * 1.2;
        py = 1.62 + r() * 0.72;
        pz = Math.sin(a) * rr * 0.8;
      } else if (zone < 0.78) {
        // arms
        const side = r() < 0.5 ? -1 : 1;
        px = side * (0.33 + (r() - 0.5) * 0.07);
        py = 2.24 - r() * 1.78;
        pz = (r() - 0.5) * 0.08 + 0.02;
      } else {
        // legs
        const side = r() < 0.5 ? -1 : 1;
        px = side * (0.115 + (r() - 0.5) * 0.08);
        py = 0.05 + r() * 1.55;
        pz = (r() - 0.5) * 0.1;
      }
      arr[i * 3] = px;
      arr[i * 3 + 1] = py;
      arr[i * 3 + 2] = pz;
    }
    const pgeo = new THREE.BufferGeometry();
    pgeo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    this.cloudMat = new THREE.PointsMaterial({
      color: 0x89edff,
      size: 0.058,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });
    this.points = new THREE.Points(pgeo, this.cloudMat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 5;
    root.add(this.points);
    root.scale.setScalar(0.94);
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
    this.path = [];
    void scene;
  }

  get distanceToPlayer(): number {
    return this.distance;
  }
  private distance = 99;

  private playerCell(player: Player): Cell {
    return { x: Math.floor(player.x / TILE), z: Math.floor(player.z / TILE) };
  }

  private relocate(world: World, player: Player, opts: { min: number; max: number; preferVisible: boolean; unseen: boolean }): void {
    const pc = this.playerCell(player);
    const dist = bfsGrid(world.grid, pc.x, pc.z, false);
    const fx = -Math.sin(player.yaw);
    const fz = -Math.cos(player.yaw);
    const visible: Cell[] = [];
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
        if (!(los && dot > 0.05)) unseen.push({ x, z });
      }
    }
    let pool: Cell[] = any;
    if (opts.preferVisible && visible.length > 0) pool = visible;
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
    if (!this.active || this.stalkLevel < 1) return 0;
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

  private animate(dt: number, now: number, moveSpeed: number, scanned: boolean, los: boolean): void {
    const s = this;
    const moving = moveSpeed > 0.05 ? 1 : 0;
    s.moveBlend += (moving - s.moveBlend) * Math.min(1, dt * 7);
    const chase = s.state === 'chase';
    const stunned = s.state === 'stunned';
    const stepping = s.moveBlend;
    s.walkPhase += dt * (chase ? 8.4 : 4.4) * (0.3 + stepping);
    const sw = Math.sin(s.walkPhase) * stepping * (chase ? 0.72 : 0.42);
    const cw = Math.cos(s.walkPhase) * stepping * (chase ? 0.5 : 0.3);
    const lunge = s.attackAnim > 0 ? Math.sin(clamp(s.attackAnim, 0, 1) * Math.PI) : 0;
    const tremble = scanned || stunned ? Math.sin(now * 41.0) * 0.011 : 0;

    s.legL.rotation.x = sw * 0.9 - lunge * 0.25;
    s.legR.rotation.x = -sw * 0.9 + lunge * 0.1;
    s.kneeL.rotation.x = -Math.max(0, -sw) * 0.65 - lunge * 0.35;
    s.kneeR.rotation.x = -Math.max(0, sw) * 0.65 - lunge * 0.2;
    s.armL.rotation.x = -sw * 0.5 - lunge * 1.3 + tremble;
    s.armR.rotation.x = sw * 0.5 - lunge * 1.3 - tremble;
    s.armL.rotation.z = 0.07 + cw * 0.03 + tremble * 0.4;
    s.armR.rotation.z = -0.07 - cw * 0.03 - tremble * 0.4;
    s.elbowL.rotation.x = -0.26 - lunge * 0.55 - Math.abs(sw) * 0.14 + (chase ? -0.28 : 0);
    s.elbowR.rotation.x = -0.26 - lunge * 0.55 - Math.abs(sw) * 0.14 + (chase ? -0.28 : 0);
    s.torso.rotation.x = 0.05 + (chase ? 0.16 : 0.03) * stepping + lunge * 0.16;
    s.torso.rotation.z = sw * 0.035 + tremble * 0.3;
    s.torso.rotation.y = sw * 0.07;
    // Head twitches sideways, snaps toward the player when observed, and tilts in the lunge.
    const tiltBase = stunned ? 0.48 : chase ? -0.25 : 0.17;
    s.headGroup.rotation.z = tiltBase + Math.sin(now * 0.83 + 1.7) * 0.035 + (s.observed ? 0.04 : 0) + tremble;
    s.headGroup.rotation.x = -0.05 + (stunned ? Math.sin(now * 7) * 0.06 : chase ? -0.12 : 0.1) - lunge * 0.35;
    s.headGroup.rotation.y = Math.sin(now * 0.47) * 0.08 + (s.observed ? 0 : Math.sin(now * 0.23) * 0.28);
    s.jaw.position.y = -0.185 - (chase ? 0.035 : 0) - lunge * 0.07;
    s.jaw.scale.y = 1 + (chase ? 0.2 : 0) + lunge * 0.45;
    s.points.visible = this.cloudLevel > 0.02;
    s.cloudMat.opacity = clamp(this.cloudLevel * 0.95, 0, 1) * (0.8 + 0.2 * Math.sin(now * 9 + s.walkPhase));
    s.cloudMat.color.setHex(stunned ? 0xc9f8ff : 0x89edff);
    s.eyeMat.emissiveIntensity = stunned ? 1.1 + Math.sin(now * 34) * 0.5 : chase ? 5.2 : 2.9;
    s.bodyMat.emissiveIntensity = lunge > 0 ? 1.1 : 0.55;
    void los;
  }

  private updateVisual(_dt: number, _now: number, hidden: boolean): void {
    const lunge = this.attackAnim > 0 ? Math.sin(clamp(this.attackAnim, 0, 1) * Math.PI) : 0;
    const fwdX = Math.sin(this.facing);
    const fwdZ = Math.cos(this.facing);
    void hidden;
    this.root.position.set(this.x + fwdX * (lunge * 0.42), lunge * 0.08 + Math.sin(this.animTime * 0.9) * 0.014, this.z + fwdZ * (lunge * 0.42));
    this.root.rotation.y = this.facing;
    this.root.rotation.z = Math.sin(this.animTime * 0.7) * 0.018;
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
    this.path = [];
    this.pathTimer = 0;
    this.lastTargetKey = '';
  }

  forceObserved(on: boolean): void {
    this.observed = on;
  }
}
