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

    this._buildNotes();
    this._buildBottles();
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
      const score = dist - facing * 0.45 + (item.type === 'bottle' ? 0.12 : 0);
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
    return null;
  }
}
