import * as THREE from 'three';
import '@fontsource/bodoni-moda/400.css';
import '@fontsource/bodoni-moda/500.css';
import '@fontsource/bodoni-moda/600.css';
import '@fontsource/bodoni-moda/700.css';
import '@fontsource/bodoni-moda/400-italic.css';
import '@fontsource/bodoni-moda/500-italic.css';
import '@fontsource-variable/manrope';
import './style.css';
import { AudioEngine } from './audio.js';

const $ = (id) => document.getElementById(id);

function qualitySettings() {
  const qs = new URLSearchParams(location.search);
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  let name = (qs.get('quality') || '').toLowerCase();
  if (!['high', 'medium', 'low'].includes(name)) name = coarse ? 'medium' : 'high';
  if (name === 'high') return { name, bloom: true, reflection: true, shadows: true, low: false, shadow: 2048, reflectRes: 1024, maxDpr: 1.5 };
  if (name === 'medium') return { name, bloom: true, reflection: false, shadows: false, low: false, shadow: 1024, reflectRes: 512, maxDpr: 1.25 };
  return { name, bloom: false, reflection: false, shadows: false, low: true, shadow: 512, reflectRes: 512, maxDpr: 1 };
}

/* A tiny HDR "mall at night" scene baked to a cube map for glossy reflections. */
function buildEnvMap(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const s = new THREE.Scene();
  const geo = new THREE.BoxGeometry(1, 1, 1);
  const add = (r, g, b, x, y, z, sx, sy, sz) => {
    const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: new THREE.Color(r, g, b) }));
    m.position.set(x, y, z); m.scale.set(sx, sy, sz); s.add(m); return m;
  };
  // dark shell
  const shell = new THREE.Mesh(new THREE.SphereGeometry(30, 20, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.035, 0.05, 0.1), side: THREE.BackSide }));
  s.add(shell);
  // ceiling light bands
  add(3.4, 2.5, 1.5, 0, 9, 0, 12, 0.3, 5);
  add(2.6, 2.0, 1.2, -8, 8.5, -6, 0.3, 0.3, 10);
  add(2.6, 2.0, 1.2, 8, 8.5, 6, 0.3, 0.3, 10);
  // neon storefront colours around the horizon
  add(0.25, 1.7, 2.8, -15, 3.0, 0, 0.4, 3.4, 9);     // cyan (VOLT)
  add(3.0, 0.7, 1.9, 15, 3.2, -1, 0.4, 3.4, 8);      // magenta
  add(3.0, 2.1, 0.9, -4, 2.6, -15, 12, 3.0, 0.4);    // warm gold (NORTHGATE sign)
  add(0.5, 2.6, 1.3, 10, 2.8, 15, 8, 3.0, 0.4);      // mint (market)
  add(3.0, 1.2, 0.5, -12, 3.2, 14, 7, 2.6, 0.4);     // amber (food court)
  add(0.9, 1.4, 3.0, 16, 3.6, 12, 6, 2.2, 0.4);      // blue (parking)
  add(1.1, 0.5, 2.2, -13, 4.0, -10, 0.5, 3.0, 5);    // violet
  // dim warm floor bounce
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.16, 0.12, 0.09) }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -6; s.add(floor);
  const rt = pmrem.fromScene(s, 0.035);
  pmrem.dispose();
  s.traverse((o) => { if (o.isMesh) { if (o.geometry !== geo) o.geometry.dispose(); o.material.dispose(); } });
  geo.dispose();
  return rt.texture;
}

function fatal(msg) {
  const boot = $('boot'), f = $('fatal');
  if (boot) boot.classList.add('gone');
  if (f) { f.hidden = false; if (msg) $('fatal-text').textContent = msg; }
}

async function boot() {
  if (!window.WebGL2RenderingContext) { fatal('This game needs WebGL 2. Try a current Chrome, Edge, Firefox or Safari with hardware acceleration on.'); return; }
  const canvas = $('scene');
  const bootEl = $('boot'), statusEl = $('boot-status');
  if (statusEl) statusEl.textContent = 'Unlocking the doors…';
  const quality = qualitySettings();
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: quality.name !== 'low', powerPreference: 'high-performance', alpha: false, stencil: false });
  } catch (err) {
    fatal('WebGL 2 could not start on this device. Turn on hardware acceleration or try another browser.');
    return;
  }
  renderer.setClearColor(0x050912, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  if (quality.shadows) { renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; }

  // give the boot screen a frame to paint before the heavy scene build
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  if (statusEl) statusEl.textContent = 'Building Northgate Mall…';

  let envMap, startGame;
  try {
    envMap = buildEnvMap(renderer);
    ({ startGame } = await import('./game.js'));
  } catch (err) {
    console.error(err);
    fatal('Part of the mall failed to load. Reload the page to try again.');
    return;
  }
  if (statusEl) statusEl.textContent = 'Waking the night guards…';
  await new Promise((r) => setTimeout(r, 20));
  try {
    const audio = new AudioEngine();
    const api = startGame({ renderer, envMap, quality, audio });
    window.__mall = api;
    window.__quality = quality;
    if (bootEl) {
      bootEl.classList.add('gone');
      setTimeout(() => { if (bootEl && bootEl.parentNode) bootEl.parentNode.removeChild(bootEl); }, 900);
    }
  } catch (err) {
    console.error(err);
    fatal('Northgate could not be built on this device. ' + (err && err.message ? err.message : ''));
  }
}

boot();
