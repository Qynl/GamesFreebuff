import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { FLOOR_H } from './core.js';
import { marbleTexture, woodTexture, canvasTex, signTexture, rng } from './textures.js';

function bannerTexture(lines) {
  return canvasTex(512, 880, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#2a0f20'); bg.addColorStop(0.55, '#120b1a'); bg.addColorStop(1, '#2b1414');
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#d9ad66'; g.lineWidth = 5; g.strokeRect(22, 22, w - 44, h - 44);
    g.strokeStyle = 'rgba(217,173,102,0.45)'; g.lineWidth = 2; g.strokeRect(36, 36, w - 72, h - 72);
    let halo = g.createRadialGradient(w / 2, h * 0.36, 20, w / 2, h * 0.36, 330);
    halo.addColorStop(0, 'rgba(255,120,150,0.3)'); halo.addColorStop(1, 'transparent');
    g.fillStyle = halo; g.fillRect(0, 0, w, h);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#f6e3c2'; g.font = 'italic 700 92px "Bodoni Moda", serif';
    g.shadowColor = '#ff8f6a'; g.shadowBlur = 22;
    g.fillText(lines[0], w / 2, h * 0.3);
    g.shadowBlur = 0;
    g.fillStyle = '#f2c879'; g.fillRect(w * 0.25, h * 0.4, w * 0.5, 2);
    g.fillStyle = '#fbefdc'; g.font = '800 50px "Manrope Variable", sans-serif';
    if ('letterSpacing' in g) g.letterSpacing = '10px';
    g.fillText(lines[1], w / 2, h * 0.5);
    g.fillStyle = '#f2c879'; g.font = '700 32px "Manrope Variable", sans-serif';
    if ('letterSpacing' in g) g.letterSpacing = '6px';
    g.fillText(lines[2], w / 2, h * 0.61);
    g.fillStyle = 'rgba(246,227,194,0.7)'; g.font = '600 24px "Manrope Variable", sans-serif';
    g.fillText(lines[3], w / 2, h * 0.84);
    if ('letterSpacing' in g) g.letterSpacing = '0px';
  });
}

/* Sky, lights, floors, walls, ceilings, skylight, mezzanine slab and atrium dressing. */
export function buildShell(ctx) {
  const { scene, root, MAT, box, plane, solid, wall, addSign, glowMat, zones, quality, envMap } = ctx;
  const B = FLOOR_H;
  const q = quality || {};

  scene.fog = new THREE.FogExp2(0x070d1a, 0.0105);
  scene.background = new THREE.Color(0x050912);

  /* ---------- sky dome ---------- */
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(130, 32, 20),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      vertexShader: 'varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `
        varying vec3 vDir;
        float hash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        void main(){
          vec3 d = normalize(vDir);
          float h = clamp(d.y * 1.25, 0.0, 1.0);
          vec3 col = mix(vec3(0.028, 0.060, 0.13), vec3(0.004, 0.009, 0.028), pow(h, 0.6));
          vec3 q = floor(d * 290.0);
          float s = step(0.9962, hash(q));
          col += vec3(0.75, 0.86, 1.0) * s * (0.35 + 0.65 * h) * 1.4;
          vec3 md = normalize(vec3(-0.32, 0.78, -0.54));
          float mdot = max(dot(d, md), 0.0);
          float disc = smoothstep(0.99945, 0.99968, mdot);
          float halo = pow(mdot, 190.0) * 0.55 + pow(mdot, 22.0) * 0.10;
          col += vec3(0.60, 0.76, 1.0) * halo + vec3(1.25, 1.4, 1.65) * disc;
          gl_FragColor = vec4(col, 1.0);
        }`,
    })
  );
  sky.renderOrder = -10;
  sky.frustumCulled = false;
  scene.add(sky);

  /* ---------- global lights ---------- */
  scene.add(new THREE.HemisphereLight(0x4d6fa8, 0x18131c, 0.58));
  const moon = new THREE.DirectionalLight(0xa9c8ff, 2.25);
  moon.position.set(-14, 33, -23);
  moon.target.position.set(0, 0, 0);
  scene.add(moon); scene.add(moon.target);
  if (!q.low) {
    moon.castShadow = true;
    moon.shadow.mapSize.set(q.shadow || 2048, q.shadow || 2048);
    moon.shadow.camera.left = -32; moon.shadow.camera.right = 32;
    moon.shadow.camera.top = 27; moon.shadow.camera.bottom = -27;
    moon.shadow.camera.near = 2; moon.shadow.camera.far = 75;
    moon.shadow.bias = -0.0005; moon.shadow.normalBias = 0.05;
  }

  /* ---------- concourse floor: planar mirror + translucent marble ---------- */
  const marble = marbleTexture();
  let reflector = null;
  if (q.reflection) {
    const res = q.reflectRes || 1024;
    reflector = new Reflector(new THREE.PlaneGeometry(63.6, 47.8), { clipBias: 0.003, textureWidth: res, textureHeight: res, color: 0x9aa2b2 });
    reflector.rotation.x = -Math.PI / 2;
    reflector.position.set(0, 0.002, -0.05);
    root.add(reflector);
  }
  const overlayMat = new THREE.MeshPhysicalMaterial({ map: marble, color: '#dfe5f0', roughness: 0.16, metalness: 0.08, clearcoat: 0.9, clearcoatRoughness: 0.1, transparent: true, opacity: 0.72, depthWrite: false, envMap, envMapIntensity: 0.9 });
  const floorOverlay = plane(63.0, 23.45, overlayMat, 0, 0.014, 0.4, { rx: -Math.PI / 2, renderOrder: -1 });
  floorOverlay.receiveShadow = true;
  floorOverlay.visible = !!q.reflection;
  const backupMat = new THREE.MeshStandardMaterial({ map: marble, color: '#b9c1cf', roughness: 0.22, metalness: 0.12, envMap, envMapIntensity: 0.7 });
  const floorBackup = plane(63.0, 23.45, backupMat, 0, 0.014, 0.4, { rx: -Math.PI / 2 });
  floorBackup.receiveShadow = true;
  floorBackup.visible = !q.reflection;

  /* ---------- ground shell ---------- */
  wall(-31.74, -31.44, -23.72, 23.64, 0, 8.3, MAT.wall, { tag: 'outer' });
  wall(31.44, 31.74, -23.72, 23.64, 0, 8.3, MAT.wall, { tag: 'outer' });
  wall(-31.74, 31.74, -23.72, -23.44, 0, 8.3, MAT.wall, { tag: 'outer' });
  wall(-31.74, -9.74, 23.38, 23.66, 0, 8.3, MAT.wall, { tag: 'outer' });
  wall(-9.74, 9.74, 23.38, 23.66, 0, 4.28, MAT.wall, { tag: 'outer' });
  wall(9.74, 31.74, 23.38, 23.66, 0, 8.3, MAT.wall, { tag: 'outer' });
  // shop partitions
  for (const px of [-19.95, -8.25, 8.25, 19.7]) wall(px - 0.13, px + 0.13, -23.44, -11.0, 0, 4.3, MAT.panel, { tag: 'partition' });
  // centre wall
  wall(-8.38, 8.38, -11.16, -10.94, 0, 8.25, MAT.facade, { tag: 'centerWall' });
  // wainscot and brass lines on the centre wall
  box(16.6, 0.95, 0.05, MAT.panel, 0, 0.5, -10.925, { cast: false });
  box(16.6, 0.08, 0.09, MAT.brass, 0, 1.02, -10.92, { cast: false });
  for (const px of [-6.3, -3.15, 0, 3.15, 6.3]) box(0.055, 3.95, 0.06, MAT.brassDark, px, 2.15, -10.92, { cast: false });
  // pilasters at the shop boundaries
  for (const px of [-19.95, -8.25, 8.25, 19.7]) {
    box(0.34, 8.25, 0.46, MAT.facade, px, 4.125, -11.06, { cast: true });
    box(0.38, 0.08, 0.5, MAT.brass, px, 4.38, -11.04, { cast: false });
    box(0.34, 0.14, 0.48, MAT.brass, px, 0.07, -11.05, { cast: false });
  }
  addSign('atrium', signTexture({ text: 'NORTHGATE', sub: 'SHOPPING · DINING · CINEMA', w: 1400, h: 300, size: 190, italic: false, weight: 700, color: '#f4d39a', glowColor: '#ffb75c', subColor: '#e8d4b3', letterSpacing: 8, subSize: 30, glowSize: 0.8 }), 11.2, 2.35, 0, 6.05, -10.89, 0, { power: 1.5 });
  for (const sx of [-6.15, 6.15]) box(0.04, 1.95, 0.04, glowMat('atrium', '#ffd08a', 2.3), sx, 6.0, -10.87, { cast: false });

  /* ---------- concourse ceiling, skylight, beams, dust ---------- */
  const roofY = 8.35;
  box(63.5, 0.2, 15.3, MAT.roof, 0, roofY, -15.95, { cast: false });
  box(63.5, 0.2, 3.4, MAT.roof, 0, roofY, 10.0, { cast: false });
  box(20.22, 0.2, 16.6, MAT.roof, -21.61, roofY, 0, { cast: false });
  box(20.22, 0.2, 16.6, MAT.roof, 21.61, roofY, 0, { cast: false });
  // opening trim
  for (const sz of [-8.32, 8.32]) {
    box(23.7, 0.3, 0.28, MAT.steelDark, 0, 8.17, sz, { cast: false });
    box(23.7, 0.05, 0.06, MAT.brass, 0, 8.0, sz + (sz < 0 ? 0.16 : -0.16), { cast: false });
  }
  for (const sx of [-11.52, 11.52]) box(0.28, 0.3, 16.64, MAT.steelDark, sx, 8.17, 0, { cast: false });
  const glassRoof = new THREE.Mesh(new THREE.PlaneGeometry(23.0, 16.6), new THREE.MeshPhysicalMaterial({ color: '#6f8fc4', roughness: 0.06, metalness: 0, transparent: true, opacity: 0.09, side: THREE.DoubleSide, depthWrite: false, envMap, envMapIntensity: 1.2 }));
  glassRoof.rotation.x = -Math.PI / 2; glassRoof.position.set(0, 8.52, 0); root.add(glassRoof);
  for (const sz of [-6.2, -4.15, -2.08, 0, 2.08, 4.15, 6.2]) box(23.0, 0.09, 0.08, MAT.darkMetal, 0, 8.44, sz, { cast: false });
  for (const sx of [-9.2, -4.6, 0, 4.6, 9.2]) box(0.08, 0.09, 16.6, MAT.darkMetal, sx, 8.45, 0, { cast: false });

  // moon shafts (soft additive quads slanting in from the skylight)
  const travel = new THREE.Vector3(0.32, -0.78, 0.54);
  const beamMat = (alpha) => new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false,
    uniforms: { uColor: { value: new THREE.Color(0.58, 0.74, 1.0) }, uAlpha: { value: alpha } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform vec3 uColor; uniform float uAlpha; varying vec2 vUv; void main(){ float radial = smoothstep(0.0, 0.14, vUv.y) * (1.0 - smoothstep(0.5, 1.0, vUv.y)); float edge = smoothstep(0.0, 0.2, vUv.x) * smoothstep(1.0, 0.8, vUv.x); gl_FragColor = vec4(uColor, radial * edge * uAlpha); }',
  });
  const beams = [[-8, -4.2, 2.8, 0.11], [-3.2, -7.0, 3.2, 0.10], [2.2, -1.2, 3.4, 0.085], [7.2, -5.2, 2.6, 0.09], [-5.2, 2.2, 3.0, 0.085], [3.8, 4.4, 2.8, 0.075], [-1.2, 7.0, 2.4, 0.07]];
  const up = new THREE.Vector3(0, 1, 0);
  for (const [ax, az, bw, alpha] of beams) {
    const bot = new THREE.Vector3(ax, 0.04, az);
    const top = new THREE.Vector3(ax, 8.45, az).addScaledVector(travel, -1);
    // top point on the slanted line above the floor anchor
    top.copy(bot).addScaledVector(travel, -(8.45 / travel.y));
    const dir = new THREE.Vector3().subVectors(bot, top);
    const side = new THREE.Vector3().crossVectors(dir.clone().normalize(), up).normalize().multiplyScalar(bw / 2);
    const p = [top.clone().sub(side), top.clone().add(side), bot.clone().add(side), bot.clone().sub(side)];
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(p.flatMap((v) => [v.x, v.y, v.z]), 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 1, 1, 1, 1, 0, 0, 0], 2));
    geo.setIndex([0, 1, 2, 0, 2, 3]);
    const m = new THREE.Mesh(geo, beamMat(alpha));
    m.layers.set(1); m.renderOrder = 5; m.frustumCulled = false;
    root.add(m);
  }
  // dust motes inside the light shafts
  const dustGeo = new THREE.BufferGeometry();
  const dustPos = new Float32Array(260 * 3);
  const rd = rng(303);
  for (let i = 0; i < 260; i++) { dustPos[i * 3] = (rd() - 0.5) * 22; dustPos[i * 3 + 1] = 0.4 + rd() * 7.8; dustPos[i * 3 + 2] = (rd() - 0.5) * 16; }
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0xcfe0ff, size: 0.055, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true }));
  dust.layers.set(1); dust.frustumCulled = false;
  root.add(dust);

  // linear ceiling strips + rows of pendant lamps in the atrium
  for (const sx of [-15.0, 15.0]) box(0.13, 0.055, 18.6, glowMat('atrium', '#ffe2b8', 2.2), sx, 8.19, 0.1, { cast: false });
  for (const sz of [-9.55, 10.25]) box(61.0, 0.055, 0.13, glowMat('atrium', '#ffe2b8', 2.0), 0, 8.19, sz, { cast: false });
  const lampPos = [];
  for (const lx of [-6.0, 6.0]) for (const lz of [-6.8, -2.3, 2.3, 6.8]) lampPos.push([lx, lz]);
  ctx.instanced(new THREE.CylinderGeometry(0.009, 0.009, 1.95, 5), MAT.darkMetal, lampPos.map(([x, z]) => ({ x, y: 7.28, z })));
  ctx.instanced(new THREE.ConeGeometry(0.3, 0.3, 18, 1, true), ctx.std('#c99a55', { metalness: 0.8, roughness: 0.3, env: 1.0 }), lampPos.map(([x, z]) => ({ x, y: 6.34, z, rx: Math.PI })), { cast: false });
  ctx.instanced(new THREE.SphereGeometry(0.15, 12, 9), glowMat('atrium', '#ffd9a8', 2.7), lampPos.map(([x, z]) => ({ x, y: 6.2, z })));
  zoneAtriumLights(ctx);

  // two fabric banners in the atrium
  for (const [bx, lines] of [[-10.7, ['Midnight', 'EDIT', 'NORTHGATE', 'NEW SEASON · LEVEL 1']], [10.7, ['Late', 'SHOWS', 'CINEMA', 'EVERY NIGHT · LEVEL 2']]]) {
    const bm = new THREE.MeshStandardMaterial({ map: bannerTexture(lines), roughness: 0.86, metalness: 0, side: THREE.DoubleSide, envMap, envMapIntensity: 0.2 });
    const b = plane(2.15, 3.65, bm, bx, 5.35, -4.2, { ry: bx < 0 ? 0.12 : -0.12 });
    b.castShadow = false;
    for (const yy of [7.2, 3.5]) {
      ctx.cyl(0.035, 0.035, 2.6, 8, MAT.brass, bx, yy, -4.2, { rz: Math.PI / 2, cast: false });
      for (const dx of [-0.95, 0.95]) ctx.cyl(0.006, 0.006, 8.25 - yy, 4, MAT.steelDark, bx + dx, (8.25 + yy) / 2, -4.2, { cast: false });
    }
  }

  /* ---------- ground ceiling under mezzanine/cinema + deck slabs ---------- */
  box(63.44, 0.1, 11.8, MAT.ceiling, 0, 4.05, 17.5, { cast: false });
  const slab = (x1, x2, z1, z2) => box(x2 - x1, 0.1, z2 - z1, MAT.slab, (x1 + x2) / 2, B + 0.05, (z1 + z2) / 2, { cast: false });
  slab(-26, -20.2, 11.62, 14.06); slab(-15.8, 15.8, 11.62, 14.06); slab(20.2, 26, 11.62, 14.06); slab(-26, 26, 14.02, 18.0);
  // cinema floor slab
  slab(-9.62, 9.62, 18.0, 27.44);
  const deckTex = woodTexture('#4d3223', '#1d120c', [5, 3]);
  const deckMat = new THREE.MeshPhysicalMaterial({ map: deckTex, roughness: 0.3, metalness: 0.05, clearcoat: 0.5, clearcoatRoughness: 0.22, envMap, envMapIntensity: 0.5 });
  const deckTop = (x1, x2, z1, z2) => { const p = plane(x2 - x1, z2 - z1, deckMat, (x1 + x2) / 2, B + 0.007, (z1 + z2) / 2, { rx: -Math.PI / 2 }); p.receiveShadow = true; return p; };
  deckTop(-26, -20.2, 11.63, 14.05); deckTop(-15.8, 15.8, 11.63, 14.05); deckTop(20.2, 26, 11.63, 14.05); deckTop(-26, 26, 14.05, 18.0);
  // deck end walls
  wall(-26.22, -25.95, 11.5, 18.1, B, 8.7, MAT.facade, { level: 1, tag: 'deckWall' });
  wall(25.95, 26.22, 11.5, 18.4, B, 8.7, MAT.facade, { level: 1, tag: 'deckWall' });
  // brass inlay strips along the deck
  box(52.0, 0.02, 0.045, ctx.basicMat('#c99a55', 0.9), 0, B + 0.013, 14.16, { cast: false });

  return { reflector, floorOverlay, floorBackup, dust, sky, moon };
}

function zoneAtriumLights(ctx) {
  ctx.zoneLight('atrium', '#ffd7a8', 46, 22, -8.0, 6.3, 4.0);
  ctx.zoneLight('atrium', '#ffd7a8', 42, 22, 8.0, 6.3, -5.0);
  ctx.zoneLight('atrium', '#bcd4ff', 26, 20, 0.0, 7.2, 0.5);
}
