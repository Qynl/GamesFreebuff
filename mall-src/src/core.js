import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export const FLOOR_H = 4.2;

/* Zone layout. Every zone can have lights, glowing materials and a light switch. */
const ZONE_DEFS = {
  clothing: { label: 'Velvet & Vane', short: 'CLOTHING', regions: [{ level: 0, x1: -31.42, x2: -19.95, z1: -23.5, z2: -11.0 }], sw: { x: -22.9, y: 1.35, z: -10.86, ry: 0, ix: -22.9, iz: -10.32 } },
  volt: { label: 'Volt Electronics', short: 'ELECTRONICS', regions: [{ level: 0, x1: -19.95, x2: -8.25, z1: -23.5, z2: -11.0 }], sw: { x: -16.1, y: 1.35, z: -10.86, ry: 0, ix: -16.1, iz: -10.32 } },
  toys: { label: 'Playhouse Toys', short: 'TOYS', regions: [{ level: 0, x1: 8.25, x2: 19.7, z1: -23.5, z2: -11.0 }], sw: { x: 16.05, y: 1.35, z: -10.86, ry: 0, ix: 16.05, iz: -10.32 } },
  market: { label: 'Fresh Market', short: 'SUPERMARKET', regions: [{ level: 0, x1: 19.7, x2: 31.42, z1: -23.5, z2: -11.0 }], sw: { x: 28.45, y: 1.35, z: -10.86, ry: 0, ix: 28.45, iz: -10.32 } },
  cinema: { label: 'Lumière Cinema', short: 'CINEMA', regions: [{ level: 1, x1: -9.6, x2: 9.6, z1: 18.0, z2: 27.4 }], sw: { x: 4.15, y: 5.55, z: 17.89, ry: Math.PI, ix: 4.15, iz: 17.52, level: 1 } },
  security: { label: 'Security Room', short: 'SECURITY', regions: [{ level: 1, x1: -26.0, x2: -22.2, z1: 14.2, z2: 17.9 }], sw: null },
  food: { label: 'Sky Court', short: 'FOOD COURT', regions: [{ level: 0, x1: -31.42, x2: 14.62, z1: 12.1, z2: 23.4 }], sw: { x: -4.5, y: 1.35, z: 11.6, ry: Math.PI, ix: -4.5, iz: 11.02 } },
  parking: { label: 'P2 Parking', short: 'PARKING', regions: [{ level: 0, x1: 14.88, x2: 31.42, z1: 11.6, z2: 23.4 }], sw: { x: 17.0, y: 1.35, z: 13.88, ry: Math.PI, ix: 17.0, iz: 13.22 } },
  atrium: { label: 'The Atrium', short: 'ATRIUM', regions: [{ level: 0, x1: -31.42, x2: 31.42, z1: -11.0, z2: 11.6 }, { level: 0, x1: -31.42, x2: 14.62, z1: 11.6, z2: 12.1 }, { level: 1, x1: -26, x2: 26, z1: 11.6, z2: 18.0 }], sw: { x: 1.15, y: 1.35, z: -10.86, ry: 0, ix: 1.15, iz: -10.34 } },
};

export function createCore({ scene, renderer, envMap, quality }) {
  const root = new THREE.Group();
  root.name = 'northgate';
  scene.add(root);
  const colliders = [];
  const zones = {};
  for (const [id, def] of Object.entries(ZONE_DEFS)) {
    zones[id] = { id, label: def.label, short: def.short, regions: def.regions, on: true, baseOn: true, lights: [], mats: [], ledMat: null, switchPos: def.sw ? { ...def.sw, level: def.sw.level || 0, label: def.label } : null };
  }

  /* ---------- materials ---------- */
  const std = (color, o = {}) => new THREE.MeshStandardMaterial({
    color, roughness: o.roughness ?? 0.74, metalness: o.metalness ?? 0.05,
    envMap: o.env === 0 ? null : envMap, envMapIntensity: o.env ?? 0.38, flatShading: !!o.flat,
    emissive: o.emissive ?? 0x000000, emissiveIntensity: o.emissiveIntensity ?? 1,
  });
  const phys = (o) => new THREE.MeshPhysicalMaterial({
    ...o, envMap, envMapIntensity: o.envMapIntensity ?? 0.6,
    clearcoat: o.clearcoat ?? 0.6, clearcoatRoughness: o.clearcoatRoughness ?? 0.2,
  });
  const basicMat = (color, power = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), toneMapped: true });
  const glowMat = (zoneId, color, power = 2) => {
    const on = new THREE.Color(color).multiplyScalar(power);
    const off = new THREE.Color(color).multiplyScalar(0.035);
    const m = new THREE.MeshBasicMaterial({ color: on.clone(), toneMapped: true });
    if (zoneId && zones[zoneId]) zones[zoneId].mats.push({ mat: m, on, off });
    return m;
  };

  const MAT = {
    wall: std('#101624', { roughness: 0.88 }),
    wallSoft: std('#182033', { roughness: 0.86 }),
    facade: std('#121a29', { roughness: 0.72, metalness: 0.18 }),
    panel: std('#1c2538', { roughness: 0.7, metalness: 0.15 }),
    black: std('#05070c', { roughness: 0.65 }),
    ceiling: std('#0a0e17', { roughness: 0.9 }),
    roof: std('#080c15', { roughness: 0.9 }),
    brass: std('#c99a55', { roughness: 0.3, metalness: 0.88, env: 1.1 }),
    brassDark: std('#7c5f36', { roughness: 0.4, metalness: 0.8, env: 0.9 }),
    steel: std('#9aa1ad', { roughness: 0.32, metalness: 0.86, env: 1.0 }),
    steelDark: std('#444b58', { roughness: 0.45, metalness: 0.8, env: 0.8 }),
    darkMetal: std('#1a1f2b', { roughness: 0.45, metalness: 0.75, env: 0.7 }),
    doorFrame: std('#20252f', { roughness: 0.5, metalness: 0.6, env: 0.6 }),
    doorSteel: std('#6b7380', { roughness: 0.4, metalness: 0.8, env: 0.8 }),
    doorSteelDark: std('#4d5562', { roughness: 0.42, metalness: 0.78, env: 0.8 }),
    doorWood: std('#5a3026', { roughness: 0.55, metalness: 0.1, env: 0.35 }),
    doorWoodDark: std('#321812', { roughness: 0.6, metalness: 0.1, env: 0.3 }),
    slider: std('#8b93a0', { roughness: 0.28, metalness: 0.9, env: 1.1 }),
    shaft: std('#2a2f3a', { roughness: 0.5, metalness: 0.65, env: 0.6 }),
    slab: std('#1a1310', { roughness: 0.7 }),
    white: std('#e9e7e1', { roughness: 0.72 }),
    cream: std('#efe2c8', { roughness: 0.8 }),
    concrete: std('#7b8088', { roughness: 0.9 }),
    woodDark: std('#4e3020', { roughness: 0.55, env: 0.3 }),
    woodLight: std('#b98a5c', { roughness: 0.55, env: 0.3 }),
    glass: new THREE.MeshPhysicalMaterial({ color: '#a9c9e8', roughness: 0.05, metalness: 0.0, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide, envMap, envMapIntensity: 1.2 }),
    glassBright: new THREE.MeshPhysicalMaterial({ color: '#b9f2ff', roughness: 0.04, metalness: 0.0, transparent: true, opacity: 0.24, depthWrite: false, side: THREE.DoubleSide, envMap, envMapIntensity: 1.5 }),
    fabricRed: std('#7d1d27', { roughness: 0.95, env: 0.1 }),
    plant: std('#2e5a3f', { roughness: 0.92, env: 0.1, flat: true }),
    plantDark: std('#1f3f2f', { roughness: 0.92, env: 0.1, flat: true }),
  };
  MAT.glass.userData.glass = true;

  /* ---------- mesh helpers ---------- */
  function box(w, h, d, mat, x, y, z, o = {}) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0);
    m.castShadow = o.cast === true;
    m.receiveShadow = o.receive !== false;
    if (o.layer !== undefined) m.layers.set(o.layer);
    (o.parent || root).add(m);
    return m;
  }
  function rbox(w, h, d, r, mat, x, y, z, o = {}) {
    const geo = new RoundedBoxGeometry(w, h, d, 3, Math.min(r, Math.min(w, h, d) * 0.45));
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0);
    m.castShadow = o.cast === true;
    m.receiveShadow = o.receive !== false;
    (o.parent || root).add(m);
    return m;
  }
  function cyl(rt, rb, h, seg, mat, x, y, z, o = {}) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg, 1, !!o.open), mat);
    m.position.set(x, y, z);
    m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0);
    m.castShadow = o.cast === true;
    m.receiveShadow = o.receive !== false;
    (o.parent || root).add(m);
    return m;
  }
  function plane(w, h, mat, x, y, z, o = {}) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.set(x, y, z);
    m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0);
    m.receiveShadow = o.receive === true;
    m.castShadow = false;
    if (o.layer !== undefined) m.layers.set(o.layer);
    if (o.renderOrder !== undefined) m.renderOrder = o.renderOrder;
    (o.parent || root).add(m);
    return m;
  }
  function instanced(geom, mat, items, o = {}) {
    const m = new THREE.InstancedMesh(geom, mat, items.length);
    const d = new THREE.Object3D();
    items.forEach((it, i) => {
      d.position.set(it.x, it.y, it.z);
      d.rotation.set(it.rx || 0, it.ry || 0, it.rz || 0);
      const s = it.s ?? 1;
      d.scale.set(it.sx ?? s, it.sy ?? s, it.sz ?? s);
      d.updateMatrix();
      m.setMatrixAt(i, d.matrix);
      if (it.color) m.setColorAt(i, new THREE.Color(it.color));
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
    m.castShadow = !!o.cast;
    m.receiveShadow = o.receive !== false;
    m.frustumCulled = false;
    (o.parent || root).add(m);
    return m;
  }

  /* ---------- collision + walls ---------- */
  function solid(x1, x2, z1, z2, o = {}) {
    const level = o.level ?? 0;
    const base = level * FLOOR_H;
    const c = { x1: Math.min(x1, x2), x2: Math.max(x1, x2), z1: Math.min(z1, z2), z2: Math.max(z1, z2), level, y0: o.y0 ?? base, y1: o.y1 ?? base + 3.2, sight: o.sight !== false, enabled: o.enabled || null, tag: o.tag || '' };
    colliders.push(c);
    return c;
  }
  function wall(x1, x2, z1, z2, y0, y1, mat, o = {}) {
    const m = box(Math.abs(x2 - x1), y1 - y0, Math.abs(z2 - z1), mat, (x1 + x2) / 2, (y0 + y1) / 2, (z1 + z2) / 2, { cast: o.cast !== false, receive: true, layer: o.layer });
    if (o.collide !== false) solid(x1, x2, z1, z2, { level: o.level ?? 0, y0, y1, sight: o.sight !== false, enabled: o.enabled || null, tag: o.tag || 'wall' });
    return m;
  }

  /* ---------- zones: lights, signs, power ---------- */
  function zoneLight(zoneId, color, intensity, dist, x, y, z, o = {}) {
    const l = new THREE.PointLight(color, intensity, dist, 2);
    l.position.set(x, y, z);
    root.add(l);
    if (zoneId && zones[zoneId]) zones[zoneId].lights.push({ light: l, base: intensity, flicker: !!o.flicker, phase: o.phase || 0 });
    return l;
  }
  function addSign(zoneId, tex, w, h, x, y, z, ry = 0, o = {}) {
    const power = o.power ?? 1.5;
    const on = new THREE.Color(power, power, power), off = new THREE.Color(0.06, 0.06, 0.06);
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: true, side: THREE.DoubleSide, color: on.clone() });
    const m = plane(w, h, mat, x, y, z, { ry, rx: o.rx || 0, layer: o.layer });
    m.renderOrder = o.renderOrder ?? 3;
    if (zoneId && zones[zoneId]) zones[zoneId].mats.push({ mat, on, off });
    return m;
  }
  function zoneGlowBox(zoneId, w, h, d, x, y, z, color, power = 2, o = {}) {
    const mat = glowMat(zoneId, color, power);
    return box(w, h, d, mat, x, y, z, { cast: false, receive: false, rx: o.rx, ry: o.ry, rz: o.rz, parent: o.parent });
  }
  function zoneMatColor(zoneId, mat, onColor, offColor) {
    const on = new THREE.Color(onColor), off = new THREE.Color(offColor);
    mat.color.copy(on);
    if (zoneId && zones[zoneId]) zones[zoneId].mats.push({ mat, on, off });
    return mat;
  }
  const ZONE_ORDER = ['clothing', 'volt', 'toys', 'market', 'cinema', 'security', 'food', 'parking', 'atrium'];
  function zoneAt(x, z, level) {
    for (const id of ZONE_ORDER) {
      const zn = zones[id];
      for (const r of zn.regions) {
        if (r.level === level && x >= r.x1 && x <= r.x2 && z >= r.z1 && z <= r.z2) return id;
      }
    }
    return null;
  }
  function isDarkAt(x, z, level) {
    const id = zoneAt(x, z, level);
    return !!(id && zones[id] && !zones[id].on);
  }
  function setZonePower(id, on) {
    const zn = zones[id];
    if (!zn) return;
    zn.on = on;
    for (const l of zn.lights) l.light.intensity = on ? l.base : 0;
    for (const m of zn.mats) m.mat.color.copy(on ? m.on : m.off);
    if (zn.ledMat) zn.ledMat.color.copy(on ? new THREE.Color('#5cffb0') : new THREE.Color('#ff5a5a'));
    if (zn.onHook) zn.onHook(on);
  }
  function toggleZone(id) {
    const zn = zones[id];
    if (!zn) return false;
    setZonePower(id, !zn.on);
    return zn.on;
  }

  return {
    FLOOR_H, root, colliders, zones, ZONE_ORDER, MAT, envMap, quality, renderer, scene,
    std, phys, basicMat, glowMat, box, rbox, cyl, plane, instanced, solid, wall,
    zoneLight, addSign, zoneGlowBox, zoneMatColor, zoneAt, isDarkAt, setZonePower, toggleZone,
  };
}
