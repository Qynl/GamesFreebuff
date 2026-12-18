import * as THREE from 'three';
import { clamp, TAU } from '../core/utils.js';

// World pickups: readable notes on paper and M.E.G. Almond Water bottles.
export class ItemManager {
  constructor(scene, layout, textures) {
    this.scene = scene;
    this.layout = layout;
    this.textures = textures;
    this.items = [];
    this.bottlesTaken = new Set();
    this.readNotes = new Set();
    this.target = null;

    this._noteMats = textures.notes.map((tex) => new THREE.MeshStandardMaterial({
      map: tex,
      transparent: true,
      alphaTest: 0.35,
      side: THREE.DoubleSide,
      roughness: 0.92,
      metalness: 0.0,
      envMapIntensity: 0.25,
    }));

    this._bottleMats = {
      plastic: new THREE.MeshPhysicalMaterial({
        color: 0xc8d2cd,
        roughness: 0.16,
        metalness: 0.0,
        transparent: true,
        opacity: 0.55,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        envMapIntensity: 1.0,
        depthWrite: false,
      }),
      liquid: new THREE.MeshStandardMaterial({
        color: 0xcbb789,
        roughness: 0.25,
        metalness: 0.0,
        transparent: true,
        opacity: 0.92,
      }),
      label: new THREE.MeshStandardMaterial({
        map: textures.almondLabel,
        roughness: 0.82,
        metalness: 0.0,
        side: THREE.DoubleSide,
      }),
      cap: new THREE.MeshStandardMaterial({ color: 0xd9d0b8, roughness: 0.5, metalness: 0.0 }),
      capBand: new THREE.MeshStandardMaterial({ color: 0x3c4a37, roughness: 0.55, metalness: 0.0 }),
    };

    this._crateMat = null;
    this._crateInnerMat = null;
    this._crateLidMat = null;
    this._buildNotes();
    this._buildBottles();
    this._buildCrates();
  }

  // Supply crates on Level 1: wooden boxes that appear and vanish around the
  // player. The lid pivots open when searched; the layout owns active state.
  _buildCrates() {
    const crates = this.layout.crates;
    if (!crates || !crates.length) return;
    // Level 2 has its own crate texture (rusty tool chests, not L1's wood).
    const l2 = this.layout.id === 'level2';
    const crateTex = l2
      ? (this.textures.level2 && this.textures.level2.crate)
      : (this.textures.level1 && this.textures.level1.crate);
    this._crateMat = new THREE.MeshStandardMaterial({ map: crateTex || null, color: crateTex ? 0xffffff : (l2 ? 0x53604f : 0x8d7045), roughness: 0.86, metalness: 0.0, envMapIntensity: 0.25 });
    this._crateLidMat = new THREE.MeshStandardMaterial({ map: crateTex || null, color: crateTex ? 0xf2e6cf : 0x7d6038, roughness: 0.86, metalness: 0.0, envMapIntensity: 0.25 });
    this._crateInnerMat = new THREE.MeshStandardMaterial({ color: 0x2b2213, roughness: 0.95, metalness: 0.0 });
    this._crateStrawMat = new THREE.MeshStandardMaterial({ color: 0xa08a55, roughness: 0.95, metalness: 0.0 });
    const bodyGeo = new THREE.BoxGeometry(0.62, 0.5, 0.62);
    const lidGeo = new THREE.BoxGeometry(0.66, 0.07, 0.66);
    const innerGeo = new THREE.BoxGeometry(0.54, 0.07, 0.54);
    const strawGeo = new THREE.BoxGeometry(0.48, 0.05, 0.48);
    for (const c of crates) {
      const g = new THREE.Group();
      g.name = `crate:${c.id}`;
      const body = new THREE.Mesh(bodyGeo, this._crateMat);
      body.position.y = 0.25;
      g.add(body);
      const inner = new THREE.Group();
      const inn = new THREE.Mesh(innerGeo, this._crateInnerMat);
      inn.position.y = 0.455;
      const straw = new THREE.Mesh(strawGeo, this._crateStrawMat);
      straw.position.set(0.01, 0.49, -0.01);
      straw.rotation.y = 0.12;
      inner.add(inn, straw);
      inner.visible = false;
      g.add(inner);
      const pivot = new THREE.Group();
      pivot.position.set(0, 0.5, -0.31);
      const lid = new THREE.Mesh(lidGeo, this._crateLidMat);
      lid.position.set(0, 0.04, 0.31);
      pivot.add(lid);
      g.add(pivot);
      g.position.set(c.x, 0, c.z);
      g.rotation.y = c.yaw || 0;
      g.visible = !!c.active;
      this.scene.add(g);
      this.items.push({
        type: 'crate', id: c.id, crate: c, x: c.x, y: 0.35, z: c.z,
        mesh: g, lidPivot: pivot, inner,
      });
    }
  }

  syncCrates() {
    for (const item of this.items) {
      if (item.type !== 'crate') continue;
      const c = item.crate;
      item.mesh.visible = !!c.active;
      item.inner.visible = !!c.opened;
      item.lidPivot.rotation.x = c.opened ? -1.95 : 0;
    }
    if (this.target && this.target.type === 'crate' && (!this.target.crate.active || this.target.crate.opened)) this.target = null;
  }

  _buildNotes() {
    for (const note of this.layout.notes) {
      const geo = new THREE.PlaneGeometry(0.34, 0.45);
      geo.rotateX(-Math.PI / 2);
      geo.rotateY(note.yaw);
      const mesh = new THREE.Mesh(geo, this._noteMats[note.variant % this._noteMats.length]);
      mesh.position.set(note.x, note.y + 0.006, note.z);
      mesh.name = `note:${note.id}`;
      mesh.renderOrder = 5;
      this.scene.add(mesh);
      this.items.push({
        type: 'note',
        id: note.id,
        note,
        x: note.x,
        y: note.y + 0.1,
        z: note.z,
        mesh,
      });
    }
  }

  _makeBottleMesh() {
    const g = new THREE.Group();
    const M = this._bottleMats;
    // Liquid core.
    const liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.039, 0.155, 16), M.liquid);
    liquid.position.y = 0.092;
    g.add(liquid);
    // Crushed plastic bottle body.
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.041, 0.043, 0.195, 18, 1, true), M.plastic);
    body.position.y = 0.108;
    body.renderOrder = 2;
    g.add(body);
    const shoulder = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.041, 0.042, 18, 1, true), M.plastic);
    shoulder.position.y = 0.2265;
    shoulder.renderOrder = 2;
    g.add(shoulder);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.021, 0.022, 0.03, 14), M.cap);
    neck.position.y = 0.262;
    g.add(neck);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.026, 14), M.cap);
    cap.position.y = 0.285;
    g.add(cap);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.0265, 0.0265, 0.008, 14), M.capBand);
    band.position.y = 0.27;
    g.add(band);
    // Label wraps the belly.
    const label = new THREE.Mesh(new THREE.CylinderGeometry(0.0438, 0.0445, 0.118, 20, 1, true), M.label);
    label.position.y = 0.098;
    label.rotation.y = Math.PI * 0.5;
    g.add(label);
    return g;
  }

  _buildBottles() {
    for (const b of this.layout.bottles) {
      const mesh = this._makeBottleMesh();
      mesh.position.set(b.x, b.y + 0.002, b.z);
      mesh.rotation.y = b.yaw || 0;
      mesh.name = `bottle:${b.id}`;
      this.scene.add(mesh);
      this.items.push({
        type: 'bottle',
        id: b.id,
        x: b.x,
        y: b.y + 0.13,
        z: b.z,
        mesh,
      });
    }
  }

  resetState() {
    this.bottlesTaken.clear();
    this.readNotes.clear();
    for (const item of this.items) {
      if (item.type === 'bottle') item.mesh.visible = true;
    }
    this.target = null;
  }

  syncFromRun(run) {
    this.readNotes = new Set(run.notesRead);
    this.bottlesTaken = new Set(run.bottlesTaken);
    for (const item of this.items) {
      if (item.type === 'bottle') item.mesh.visible = !this.bottlesTaken.has(item.id);
    }
  }

  update(player, forward) {
    // player: {x, z}; forward: THREE.Vector3 (camera look direction)
    let best = null;
    let bestScore = Infinity;
    for (const item of this.items) {
      if (item.type === 'bottle' && this.bottlesTaken.has(item.id)) continue;
      if (item.type === 'note' && !item.mesh.visible) continue;
      if (item.type === 'crate' && (!item.crate.active || item.crate.opened || !item.mesh.visible)) continue;
      const dx = item.x - player.x;
      const dz = item.z - player.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 2.15) continue;
      // Soft view check: must be roughly in front, unless very close.
      let facing = 1;
      if (dist > 0.85) {
        const inv = 1 / (dist || 1);
        facing = (dx * forward.x + dz * forward.z) * inv;
        if (facing < 0.12) continue;
      }
      const score = dist - facing * 0.45 + (item.type === 'bottle' ? 0.12 : 0) + (item.type === 'crate' ? 0.1 : 0);
      if (score < bestScore) {
        bestScore = score;
        best = item;
      }
    }
    this.target = best;
    return best;
  }

  promptFor(target) {
    if (!target) return null;
    if (target.type === 'note') {
      const read = this.readNotes.has(target.id);
      return { key: 'E', text: `${read ? 'RE-READ' : 'READ'} — ${target.note.title}`, action: 'read' };
    }
    if (target.type === 'crate') {
      return { key: 'E', text: target.crate.kind === 'junk' ? 'OPEN CRATE' : 'OPEN SUPPLY CRATE', action: 'crate' };
    }
    return { key: 'E', text: 'TAKE ALMOND WATER', action: 'bottle' };
  }

  interact(target, run) {
    if (!target) return null;
    if (target.type === 'note') {
      const first = !this.readNotes.has(target.id);
      this.readNotes.add(target.id);
      run.notesRead.add(target.id);
      return { type: 'note', note: target.note, first };
    }
    if (target.type === 'bottle') {
      if (run.bottles >= run.maxBottles) return { type: 'full' };
      this.bottlesTaken.add(target.id);
      run.bottlesTaken.add(target.id);
      run.bottles += 1;
      target.mesh.visible = false;
      return { type: 'bottle', id: target.id };
    }
    if (target.type === 'crate') {
      const c = target.crate;
      if (!c.active || c.opened) return null;
      c.opened = true;
      this.syncCrates();
      return { type: 'crate', crate: c, loot: c.loot };
    }
    return null;
  }
}
