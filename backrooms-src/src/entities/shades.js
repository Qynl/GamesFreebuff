import * as THREE from 'three';
import { CELL } from '../levels/level0.js';
import { damp, mulberry32, TAU } from '../core/utils.js';

// Level 1 "dullers": tall, thin humanoid shadows that come out of the walls
// during a Flickering event. They only exist in the Halls, they cannot cross
// into the Corridors or Base Alpha, and they are drawn to light and to running.
// Each one is a small procedural silhouette (no textures) with two pale eyes
// and long arms that reach when it closes in.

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
    for (let i = 0; i < 4; i++) this.pool.push(this._makeShade());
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
    };
  }

  reset() {
    for (const s of this.pool) this._deactivate(s);
    this.spawnTimer = 1.4;
    this.nearestDist = Infinity;
    this.activeCount = 0;
  }

  _deactivate(s) {
    s.active = false;
    s.dissolving = false;
    s.root.visible = false;
    s.root.position.y = 0;
    s.mat.opacity = 0;
    s.eyeMat.opacity = 0;
    s.speed = 0;
  }

  _startDissolve(s) {
    if (s.dissolving) return;
    s.dissolving = true;
  }

  spawnAt(s, px, pz, fx, fz) {
    for (let tries = 0; tries < 30; tries++) {
      const ang = this.rng() * TAU;
      const dist = 8.5 + this.rng() * 8.5;
      const x = px + Math.cos(ang) * dist;
      const z = pz + Math.sin(ang) * dist;
      if (this.layout.cellType(Math.floor(x / CELL), Math.floor(z / CELL)) !== 'hall') continue;
      const dx = x - px, dz = z - pz;
      const dot = (dx * fx + dz * fz) / dist;
      // Prefer to appear outside the player's view cone.
      if (dot > 0.3 && tries < 22) continue;
      const pos = { x, z };
      this.world.resolveCircle(pos, 0.55);
      if (Math.hypot(pos.x - x, pos.z - z) > 0.25) continue;
      if (this.layout.cellType(Math.floor(pos.x / CELL), Math.floor(pos.z / CELL)) !== 'hall') continue;
      s.active = true;
      s.dissolving = false;
      s.x = pos.x;
      s.z = pos.z;
      s.yaw = Math.atan2(px - s.x, pz - s.z);
      s.phase = this.rng() * TAU;
      s.speed = 0;
      s.strikeCd = 0.55;
      s.mat.opacity = 0;
      s.eyeMat.opacity = 0;
      s.root.position.set(s.x, 0, s.z);
      s.root.rotation.set(0, s.yaw, 0);
      s.root.visible = true;
      return true;
    }
    return false;
  }

  _stepShade(s, dt, time, ctx) {
    const { px, pz, inHall, lightOn, sprinting } = ctx;
    const dx = px - s.x, dz = pz - s.z;
    const dist = Math.hypot(dx, dz) || 0.001;
    let moving = false;
    let targetSpeed = 0;
    if (inHall && dist > 1.12) {
      targetSpeed = 1.2 + Math.min(0.5, (ctx.flickerCount || 0) * 0.08);
      if (lightOn) targetSpeed *= 1.5;
      if (sprinting) targetSpeed *= 1.22;
      if (dist < 7) targetSpeed *= 1.12;
      const ux = dx / dist, uz = dz / dist;
      const wob = Math.sin(time * 1.25 + s.phase * 3.1) * 0.24 * Math.min(1, dist / 6);
      let mx = ux - uz * wob, mz = uz + ux * wob;
      const ml = Math.hypot(mx, mz) || 1;
      mx /= ml; mz /= ml;
      const tryMove = (dirX, dirZ) => {
        const nx = s.x + dirX * targetSpeed * dt;
        const nz = s.z + dirZ * targetSpeed * dt;
        if (this.layout.cellType(Math.floor(nx / CELL), Math.floor(nz / CELL)) !== 'hall') return false;
        const pos = { x: nx, z: nz };
        this.world.resolveCircle(pos, 0.3);
        if (this.layout.cellType(Math.floor(pos.x / CELL), Math.floor(pos.z / CELL)) !== 'hall') return false;
        const moved = Math.hypot(pos.x - s.x, pos.z - s.z);
        if (moved < targetSpeed * dt * 0.25) return false;
        s.x = pos.x; s.z = pos.z;
        return true;
      };
      moving = tryMove(mx, mz);
      if (!moving) {
        // Slide around pillars and crate stacks.
        const px2 = -uz, pz2 = ux;
        const side = Math.sin(time * 0.9 + s.phase * 2.0) >= 0 ? 1 : -1;
        moving = tryMove(ux * 0.4 + px2 * side * 0.9, uz * 0.4 + pz2 * side * 0.9)
          || tryMove(ux * 0.4 - px2 * side * 0.9, uz * 0.4 - pz2 * side * 0.9);
      }
      s.yaw += Math.atan2(Math.sin(Math.atan2(px - s.x, pz - s.z) - s.yaw), Math.cos(Math.atan2(px - s.x, pz - s.z) - s.yaw)) * Math.min(1, dt * 7);
      s.speed = damp(s.speed, moving ? targetSpeed : 0, 6, dt);
    } else {
      // The player is out of the Halls: lurk at the edge, swaying slowly.
      s.speed = damp(s.speed, 0, 7, dt);
      s.yaw += Math.sin(time * 0.8 + s.phase) * dt * 0.35;
    }

    if (dist < 1.3 && inHall && s.strikeCd <= 0) {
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
    const near = inHall ? Math.max(0, 1 - dist / 6) : 0.2;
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
    const maxShades = ctx.maxShades ?? 3;
    const activeN = this.pool.filter((s) => s.active && !s.dissolving).length;
    if (hunting) {
      this.spawnTimer -= dt;
      if (this.spawnTimer <= 0 && activeN < maxShades) {
        const s = this.pool.find((p) => !p.active);
        if (s && this.spawnAt(s, ctx.px, ctx.pz, ctx.fx, ctx.fz)) {
          this.spawnTimer = 1.35 + this.rng() * 1.5 - Math.min(0.6, (ctx.flickerCount || 0) * 0.08);
          this.onEvent('spawn', { x: s.x, z: s.z });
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
        s.eyeMat.opacity = Math.min(0.95, s.eyeMat.opacity + dt * 1.2);
        this._stepShade(s, dt, time, ctx);
        const d = Math.hypot(ctx.px - s.x, ctx.pz - s.z);
        if (!s.dissolving) { count++; if (d < nearest) nearest = d; }
      }
    }
    this.nearestDist = nearest;
    this.activeCount = count;
  }
}
