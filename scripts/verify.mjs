#!/usr/bin/env node
/**
 * End-to-end verification for "New York: After Rain".
 *
 * Usage:
 *   npm run dev                     # in another terminal
 *   npm run test:e2e                # node scripts/verify.mjs
 *
 * Environment:
 *   VERIFY_URL             override http://127.0.0.1:3006
 *   VERIFY_READY_TIMEOUT   ready-wait in ms (default 180000)
 *   VERIFY_SKIP_STILLS=1   skip the deterministic still screenshots
 *   VERIFY_SKIP_MAIN=1     run only the deterministic still screenshots
 *
 * Exit codes: 0 = all checks passed, 1 = a check failed, 2 = server or Chromium unavailable.
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SHOTS_DIR = path.join(ROOT, 'screenshots');
const BASE_URL = (process.env.VERIFY_URL || 'http://127.0.0.1:3006').replace(/\/+$/, '');
const READY_TIMEOUT = Number(process.env.VERIFY_READY_TIMEOUT || 180_000);
const ACTION_TIMEOUT = Number(process.env.VERIFY_ACTION_TIMEOUT || 30_000);
const SHOT_TIMEOUT = Number(process.env.VERIFY_SHOT_TIMEOUT || 180_000);
const WALK_TIMEOUT = Number(process.env.VERIFY_WALK_TIMEOUT || 280_000);
// Walks that start on an upper floor include the full stair descent plus the walk back to the door.
const EXIT_TIMEOUT = WALK_TIMEOUT * 2;
const NAV_TIMEOUT = 120_000;
const DESKTOP = { width: 1440, height: 900 };
const MOBILE = { width: 390, height: 844 };

const FEATURE_KEYS = [
  'instancing',
  'pbrTextures',
  'planarReflection',
  'emissiveBloom',
  'volumetricLight',
  'colorGrading',
  'interiorsForEveryBuilding',
  'interiorShellsInWorld',
  'upperFloorRooms',
  'walkableStairs',
  'realStorefronts',
  'streetLifeProps',
  'pedestrians',
  'realOpenableDoors',
  'seamlessWalkIn',
  'dayNightCycle',
  'dynamicWeather',
  'minimalUi',
];
const PRESET_IDS = ['seventh', 'times', 'empire', 'skyline'];
const QUALITY_TOGGLES = [
  ['reflections', 'toggle-reflections'],
  ['bloom', 'toggle-bloom'],
  ['volumetric', 'toggle-volumetric'],
  ['colorGrade', 'toggle-colorGrade'],
  ['rain', 'toggle-rain'],
  ['shadows', 'toggle-shadows'],
];
const API_METHODS = [
  'setPreset',
  'setHour',
  'setQuality',
  'setAutoTour',
  'setDaySpeed',
  'setWeather',
  'goToDoor',
  'enterBuilding',
  'exitInterior',
  'selectBuilding',
];
const HERO_ID = '1024795';
const SECOND_ID = '1024798';
const NYPL_ID = '1034194';

/** Deterministic stills: one per view plus storm and fog sets to show the weather range. */
const STILL_SHOTS = [
  { id: 'seventh', file: '01-seventh.png', hour: 18.6, weather: 'partly' },
  { id: 'times', file: '02-times.png', hour: 21.3, weather: 'rain' },
  { id: 'empire', file: '03-empire.png', hour: 12.6, weather: 'clear' },
  { id: 'skyline', file: '04-skyline.png', hour: 19.9, weather: 'overcast' },
  { id: 'seventh', file: '09-storm.png', hour: 16.2, weather: 'storm' },
  { id: 'seventh', file: '10-fog-dawn.png', hour: 6.6, weather: 'fog' },
];

/** Selectors that belonged to the old always-on HUD; none may exist any more. */
const LEGACY_SELECTORS = [
  '[data-testid="stats"]',
  '[data-testid="door-hint"]',
  '[data-testid="interior-banner"]',
  '[data-testid="look-panel-toggle"]',
  '[data-testid="panel-toggle"]',
  '[data-testid="enter-building"]',
  '[data-testid="exit-interior"]',
  '[data-testid="preset-rail"]',
  '[data-testid="building-card"]',
  '[data-testid="clock"]:not(#nyc-settings [data-testid="clock"])',
  '#nyc-look-panel',
];

const IGNORABLE_URL = /(?:fonts\.googleapis\.com|fonts\.gstatic\.com|fonts\.bunny\.net|\/favicon\.ico)/i;

const T0 = Date.now();
const diagnostics = { errors: [], warnings: [] };
const report = {
  app: 'New York: After Rain',
  url: BASE_URL,
  viewport: DESKTOP,
  still: [],
  screenshots: [],
  ui: {},
  interiors: {},
  mobile: {},
  timingsMs: {},
};

function log(message) {
  console.error(`[verify +${((Date.now() - T0) / 1000).toFixed(1)}s] ${message}`);
}

function dedupe(list) {
  return [...new Set(list)];
}

function normalize(text) {
  return String(text ?? '').replace(/\s+/g, ' ').trim();
}

function pickStats(state) {
  const s = state?.stats ?? {};
  return {
    fps: s.fps,
    drawCalls: s.drawCalls,
    triangles: s.triangles,
    buildings: s.buildings,
    built: s.built ?? state?.built,
    total: s.total ?? state?.total,
    instances: s.instances,
    programs: s.programs,
    quality: s.quality,
  };
}

function pickWeather(state) {
  return {
    kind: state.weather.kind,
    label: state.weather.label,
    mode: state.weather.mode,
    auto: state.weather.auto,
    precip: state.weather.precip,
    cloudCover: state.weather.cloudCover,
    wetness: state.weather.wetness,
    remainingHours: state.weather.remainingHours,
    atmosphere: state.atmosphere,
  };
}

function xzDist(a, b) {
  return Math.hypot((a?.[0] ?? 0) - (b?.[0] ?? 0), (a?.[2] ?? 0) - (b?.[2] ?? 0));
}

function dist3(a, b) {
  return Math.hypot((a?.[0] ?? 0) - (b?.[0] ?? 0), (a?.[1] ?? 0) - (b?.[1] ?? 0), (a?.[2] ?? 0) - (b?.[2] ?? 0));
}

async function ensureServerReachable() {
  try {
    const response = await fetch(`${BASE_URL}/`, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
  } catch (error) {
    console.error(`[verify] Server is not reachable at ${BASE_URL} (${error?.message || error}).`);
    console.error('[verify] Start it first with "npm run dev", then run "npm run test:e2e".');
    process.exit(2);
  }
}

async function launchBrowser() {
  try {
    return await chromium.launch({
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-dev-shm-usage',
        '--ignore-gpu-blocklist',
        '--enable-webgl',
        '--use-gl=angle',
        '--use-angle=swiftshader',
        '--enable-unsafe-swiftshader',
        '--disable-background-timer-throttling',
        '--disable-renderer-backgrounding',
      ],
    });
  } catch (error) {
    console.error('[verify] Could not launch Playwright Chromium.');
    console.error(String(error?.message || error).split('\n').slice(0, 8).join('\n'));
    console.error('[verify] Install it with "npx playwright install chromium" and retry.');
    process.exit(2);
  }
}

function attachDiagnostics(page, label) {
  page.on('console', (msg) => {
    if (msg.type() !== 'error') return;
    const location = msg.location();
    const url = location?.url || '';
    const text = normalize(msg.text());
    if (IGNORABLE_URL.test(url) || /fonts\.(?:googleapis|gstatic)\.com/i.test(text)) {
      diagnostics.warnings.push(`[font:${label}] ${text}`);
    } else {
      diagnostics.errors.push(`[console:${label}] ${text}${url ? ` @ ${url}` : ''}`);
    }
  });
  page.on('pageerror', (error) => {
    diagnostics.errors.push(`[pageerror:${label}] ${normalize(error?.stack || error?.message || error)}`);
  });
  page.on('crash', () => {
    diagnostics.errors.push(`[crash:${label}] Page crashed`);
  });
  page.on('requestfailed', (request) => {
    const url = request.url();
    const reason = request.failure()?.errorText || 'request failed';
    if (IGNORABLE_URL.test(url)) {
      diagnostics.warnings.push(`[font:${label}] ${url} — ${reason}`);
    } else {
      diagnostics.errors.push(`[requestfailed:${label}] ${url} — ${reason}`);
    }
  });
  page.on('response', (response) => {
    const status = response.status();
    if (status < 400) return;
    const url = response.url();
    if (IGNORABLE_URL.test(url)) {
      diagnostics.warnings.push(`[font:${label}] HTTP ${status} ${url}`);
    } else {
      diagnostics.errors.push(`[http:${label}] HTTP ${status} ${url}`);
    }
  });
}

async function getState(page) {
  return page.evaluate(() => {
    if (!window.__nyc || typeof window.__nyc.getState !== 'function') return null;
    return window.__nyc.getState();
  });
}

async function callApi(page, method, ...args) {
  return page.evaluate(
    async ({ methodName, methodArgs }) => {
      const api = window.__nyc;
      if (!api || typeof api[methodName] !== 'function') {
        throw new Error(`window.__nyc.${methodName} is missing`);
      }
      return await api[methodName](...methodArgs);
    },
    { methodName: method, methodArgs: args },
  );
}

async function settleFrames(page) {
  await page
    .evaluate(
      () =>
        new Promise((resolve) => {
          let finished = false;
          const finish = () => {
            if (finished) return;
            finished = true;
            clearTimeout(timer);
            resolve(undefined);
          };
          const timer = setTimeout(finish, 2200);
          requestAnimationFrame(() => requestAnimationFrame(finish));
        }),
    )
    .catch(() => undefined);
}

async function settle(page, ms = 1000) {
  await page.waitForTimeout(ms);
  await settleFrames(page);
}

async function waitState(page, predicate, label, timeout = 45_000) {
  const start = Date.now();
  let latest = null;
  let lastError = null;
  while (Date.now() - start < timeout) {
    try {
      latest = await getState(page);
      if (latest && predicate(latest)) return latest;
    } catch (error) {
      lastError = error;
    }
    await page.waitForTimeout(120).catch(() => undefined);
  }
  const brief = latest
    ? {
        preset: latest.preset,
        hour: latest.hour,
        weather: latest.weather?.kind,
        interior: latest.interior?.buildingId ?? null,
        player: latest.player,
        doors: latest.doors,
        dayCycle: latest.dayCycle,
        atmosphere: latest.atmosphere,
      }
    : null;
  throw new Error(
    `Timed out after ${timeout} ms waiting for ${label}. ` +
      `Last state: ${JSON.stringify(brief)}${lastError ? `; last error: ${lastError.message}` : ''}`,
  );
}

async function locatorVisible(locator) {
  if ((await locator.count()) === 0) return false;
  return locator
    .first()
    .evaluate((el) => {
      const style = getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      const cssVisible =
        typeof el.checkVisibility === 'function'
          ? el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })
          : true;
      return (
        cssVisible &&
        style.display !== 'none' &&
        style.visibility !== 'hidden' &&
        Number(style.opacity) > 0.01 &&
        rect.width > 0 &&
        rect.height > 0 &&
        rect.right > 0 &&
        rect.bottom > 0 &&
        rect.left < window.innerWidth &&
        rect.top < window.innerHeight
      );
    })
    .catch(() => false);
}

async function openPage(context, label, url) {
  const page = await context.newPage();
  page.setDefaultTimeout(ACTION_TIMEOUT);
  page.setDefaultNavigationTimeout(NAV_TIMEOUT);
  attachDiagnostics(page, label);

  log(`open ${label}: ${url}`);
  const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: NAV_TIMEOUT });
  if (response && !response.ok()) {
    throw new Error(`[${label}] Navigation returned HTTP ${response.status()} for ${url}`);
  }

  try {
    await page.waitForFunction(
      () => Boolean(window.__nyc && window.__nyc.ready === true),
      undefined,
      { timeout: READY_TIMEOUT },
    );
  } catch (error) {
    const appErrors = await page
      .evaluate(() => (Array.isArray(window.__nyc?.errors) ? window.__nyc.errors.slice(0, 8) : []))
      .catch(() => []);
    const recent = dedupe(diagnostics.errors).slice(-5).join(' | ');
    throw new Error(
      `[${label}] window.__nyc.ready was not reached within ${READY_TIMEOUT} ms. ` +
        `App errors: ${JSON.stringify(appErrors)}. Browser errors: ${recent || 'none'}. ` +
        `(${error?.message || error})`,
    );
  }

  await settleFrames(page);
  const appErrors = await page
    .evaluate(() => (Array.isArray(window.__nyc?.errors) ? window.__nyc.errors.slice(0, 20) : []))
    .catch(() => []);
  for (const message of appErrors) diagnostics.errors.push(`[app:${label}] ${normalize(message)}`);
  return page;
}

function assertCoreState(state, label) {
  assert.ok(state && typeof state === 'object', `${label}: getState() must return an object`);
  for (const key of FEATURE_KEYS) {
    assert.equal(state.features?.[key], true, `${label}: features.${key} must be true`);
  }
  assert.equal(state.seamless, true, `${label}: state.seamless must be true (rooms live in the map)`);
  assert.ok(Number.isInteger(state.total) && state.total >= 6000, `${label}: total must be >= 6000, got ${state.total}`);
  assert.equal(state.built, state.total, `${label}: every building must be built (${state.built}/${state.total})`);
  assert.equal(state.stats?.buildings, state.total, `${label}: stats.buildings must equal built buildings`);
  assert.ok(
    Number.isFinite(state.stats?.instances) && state.stats.instances > 1000,
    `${label}: procedural instances must be > 1000, got ${state.stats?.instances}`,
  );
  assert.ok(
    Number.isFinite(state.stats?.drawCalls) && state.stats.drawCalls >= 8 && state.stats.drawCalls <= 2400,
    `${label}: drawCalls out of sane range 8..2400, got ${state.stats?.drawCalls}`,
  );
  assert.ok(
    Number.isFinite(state.stats?.triangles) && state.stats.triangles > 100_000 && state.stats.triangles < 20_000_000,
    `${label}: triangles out of sane range, got ${state.stats?.triangles}`,
  );
  assert.ok(
    Number.isFinite(state.stats?.programs) && state.stats.programs >= 1 && state.stats.programs <= 140,
    `${label}: shader program count out of sane range, got ${state.stats?.programs}`,
  );
  assert.ok(Number.isFinite(state.stats?.fps) && state.stats.fps >= 0, `${label}: fps must be a finite number`);
  assert.equal(state.quality?.reflections !== undefined, true, `${label}: quality settings are missing`);
  assert.ok(state.doors?.count >= 6000, `${label}: every building needs a street door, got ${state.doors?.count}`);
  assert.equal(state.interiors?.embeddedInWorld, true, `${label}: interior rooms must be embedded in the world`);
  assert.ok(
    state.interiors?.shells >= 6000 && state.interiors?.shellTriangles > 50_000,
    `${label}: permanent hollow-room shells missing (${state.interiors?.shells} shells, ${state.interiors?.shellTriangles} tris)`,
  );
  assert.ok(
    state.interiors?.upperFloorBuildings >= 1000 && state.interiors?.maxStoreys >= 4 && state.interiors?.shellStoreys >= 12_000,
    `${label}: multi-storey shell data missing (${JSON.stringify({ upper: state.interiors?.upperFloorBuildings, max: state.interiors?.maxStoreys, storeys: state.interiors?.shellStoreys })})`,
  );
  assert.ok(
    state.streetLife?.pedestrians > 0 && state.streetLife?.sidewalkProps > 1000 && state.streetLife?.storefrontBays > 0,
    `${label}: street life counts missing (${JSON.stringify(state.streetLife)})`,
  );
  for (const field of ['kind', 'label', 'mode', 'precip', 'cloudCover', 'wetness', 'remainingHours']) {
    assert.notEqual(state.weather?.[field], undefined, `${label}: weather.${field} is missing`);
  }
  for (const field of ['sunIntensity', 'nightFactor', 'windowGlow', 'cloudCover', 'wetness', 'precip', 'fogDensity', 'exposure']) {
    assert.ok(Number.isFinite(state.atmosphere?.[field]), `${label}: atmosphere.${field} must be finite`);
  }
  assert.ok(state.dayCycle && Number.isFinite(state.dayCycle.speed) && Number.isFinite(state.dayCycle.hoursPerSecond), `${label}: dayCycle is missing`);
  assert.ok(Array.isArray(state.player?.position) && state.player.position.length === 3, `${label}: player.position is missing`);
}

function validateInterior(state, label) {
  const interior = state.interior;
  assert.ok(interior && typeof interior === 'object', `${label}: interior must be open`);
  for (const key of ['id', 'title', 'kind', 'buildingId', 'floorLabel']) {
    assert.ok(
      interior[key] !== undefined && interior[key] !== null && String(interior[key]).trim().length > 0,
      `${label}: interior.${key} must be non-empty, got ${JSON.stringify(interior[key])}`,
    );
  }
}

async function assertApiContract(page, label) {
  const missing = await page.evaluate(
    (methods) =>
      methods.filter((name) => {
        const api = window.__nyc;
        return !api || typeof api[name] !== 'function';
      }),
    API_METHODS,
  );
  assert.deepEqual(missing, [], `${label}: window.__nyc is missing methods: ${missing.join(', ')}`);
}

async function assertCanvasFullViewport(page, viewport, label) {
  const canvas = page.locator('#scene');
  assert.equal(await canvas.count(), 1, `${label}: exactly one #scene canvas is required`);
  const box = await canvas.boundingBox();
  assert.ok(box, `${label}: #scene must have a layout box`);
  assert.ok(
    Math.abs(box.x) <= 2 && Math.abs(box.y) <= 2 && Math.abs(box.width - viewport.width) <= 2 && Math.abs(box.height - viewport.height) <= 2,
    `${label}: canvas must fill the viewport (got ${JSON.stringify(box)}, expected ${viewport.width}x${viewport.height})`,
  );
}

async function shoot(page, fileName) {
  fs.mkdirSync(SHOTS_DIR, { recursive: true });
  const filePath = path.join(SHOTS_DIR, fileName);
  await page.screenshot({ path: filePath, type: 'png', fullPage: false, timeout: SHOT_TIMEOUT });
  const bytes = fs.statSync(filePath).size;
  const entry = { file: `screenshots/${fileName}`, bytes };
  report.screenshots.push(entry);
  assert.ok(bytes > 25 * 1024, `${fileName} is only ${bytes} bytes; the rendered frame is likely blank`);
  log(`screenshot ${fileName} (${Math.round(bytes / 1024)} KB)`);
  return entry;
}

/* ------------------------------ Minimal UI helpers ------------------------ */

async function readUiSnapshot(page) {
  return page.evaluate(() => {
    const root = document.getElementById('ui');
    if (!root) return null;
    const inViewport = (rect) =>
      rect.width > 0 && rect.height > 0 && rect.right > 0 && rect.bottom > 0 && rect.left < window.innerWidth && rect.top < window.innerHeight;
    const visible = (el) => {
      if (!el || el.closest('[hidden]')) return false;
      const style = getComputedStyle(el);
      const cssVisible =
        typeof el.checkVisibility === 'function'
          ? el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })
          : true;
      if (!cssVisible || style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) <= 0.01) {
        return false;
      }
      return inViewport(el.getBoundingClientRect());
    };
    const testIds = [...root.querySelectorAll('[data-testid]')].filter(visible).map((el) => el.dataset.testid);
    const texts = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const value = (node.nodeValue || '').trim();
      if (!value) continue;
      const parent = node.parentElement;
      if (!parent || !visible(parent)) continue;
      if (parent.closest('.sr-only, [data-skip-link]')) continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      const drawn = [...range.getClientRects()].some(
        (r) => r.width > 0 && r.height > 0 && r.right > 0 && r.bottom > 0 && r.left < window.innerWidth && r.top < window.innerHeight,
      );
      if (drawn) texts.push(value);
    }
    const gear = root.querySelector('[data-testid="settings-toggle"]');
    const g = gear ? gear.getBoundingClientRect() : null;
    const panel = root.querySelector('#nyc-settings');
    return {
      visibleTestIds: testIds,
      visibleText: texts.join(' ').replace(/\s+/g, ' ').trim(),
      gear:
        gear && g
          ? {
              label: gear.getAttribute('aria-label'),
              expanded: gear.getAttribute('aria-expanded'),
              width: Math.round(g.width),
              height: Math.round(g.height),
              rightGap: Math.round(window.innerWidth - g.right),
              topGap: Math.round(g.top),
              visible: visible(gear),
            }
          : null,
      panelHidden: panel ? panel.hidden : null,
      overflowX: Math.max(document.documentElement.scrollWidth, document.body ? document.body.scrollWidth : 0) - window.innerWidth,
    };
  });
}

async function waitLoadingGone(page) {
  await page.waitForFunction(
    () => {
      const el = document.querySelector('[data-testid="loading"]');
      if (!el) return false;
      return Boolean(el.hidden) || getComputedStyle(el).display === 'none';
    },
    undefined,
    { timeout: ACTION_TIMEOUT },
  );
}

async function assertMinimalUi(page, label) {
  const snap = await readUiSnapshot(page);
  assert.ok(snap, `${label}: #ui must exist`);
  assert.deepEqual(
    snap.visibleTestIds,
    ['settings-toggle'],
    `${label}: the only visible UI element on the scene must be the settings button, got ${JSON.stringify(snap.visibleTestIds)}`,
  );
  assert.equal(snap.visibleText, '', `${label}: no text, HUD or readout may sit on the scene, saw "${snap.visibleText}"`);
  assert.ok(snap.gear, `${label}: settings button must exist`);
  assert.equal(snap.gear.label, 'Settings', `${label}: settings button needs aria-label="Settings"`);
  assert.equal(snap.gear.expanded, 'false', `${label}: settings button must start closed`);
  assert.ok(snap.gear.visible, `${label}: settings button must be visible`);
  assert.ok(
    snap.gear.width >= 24 && snap.gear.width <= 46 && snap.gear.height >= 24 && snap.gear.height <= 46,
    `${label}: settings button should be small (got ${snap.gear.width}x${snap.gear.height})`,
  );
  assert.ok(
    snap.gear.rightGap >= -6 && snap.gear.rightGap <= 28 && snap.gear.topGap >= 0 && snap.gear.topGap <= 26,
    `${label}: settings button must sit in the top-right corner (right gap ${snap.gear.rightGap}px, top gap ${snap.gear.topGap}px)`,
  );
  assert.equal(snap.panelHidden, true, `${label}: settings panel must start hidden`);

  const legacyCount = await page.locator(LEGACY_SELECTORS.join(', ')).count();
  assert.equal(legacyCount, 0, `${label}: old HUD elements are still in the DOM (${legacyCount} matches)`);
  return snap;
}

async function collectUnnamedControls(page) {
  return page.evaluate(() => {
    const normalize = (text) => String(text ?? '').replace(/\s+/g, ' ').trim();
    const root = document.getElementById('ui');
    if (!root) return ['<no #ui>'];
    const controls = [...root.querySelectorAll('button, select, input, a[href], [role="button"]')];
    return controls
      .filter((el) => {
        if (el.closest('[hidden]')) return false;
        const style = getComputedStyle(el);
        const rect = el.getBoundingClientRect();
        const cssVisible =
          typeof el.checkVisibility === 'function'
            ? el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })
            : true;
        if (!cssVisible || style.display === 'none' || style.visibility === 'hidden') return false;
        if (Number(style.opacity) <= 0.01 || rect.width === 0 || rect.height === 0) return false;
        return rect.right > 0 && rect.bottom > 0 && rect.left < window.innerWidth && rect.top < window.innerHeight;
      })
      .filter((el) => {
        let name = normalize(el.getAttribute('aria-label') || el.getAttribute('title') || el.innerText || '');
        if (!name) {
          const ids = (el.getAttribute('aria-labelledby') || '').split(/\s+/).filter(Boolean);
          name = normalize(ids.map((id) => document.getElementById(id)?.textContent || '').join(' '));
        }
        if (!name && el.labels && el.labels.length > 0) {
          name = normalize([...el.labels].map((label) => label.textContent || '').join(' '));
        }
        if (!name && el.tagName === 'INPUT') name = normalize(el.getAttribute('aria-valuetext') || '');
        return name.length === 0;
      })
      .map((el) => el.outerHTML.slice(0, 160));
  });
}

async function accessibilitySmoke(page, label, { panelOpen = false } = {}) {
  const canvas = page.locator('#scene');
  const canvasLabel = normalize(await canvas.getAttribute('aria-label'));
  assert.ok(canvasLabel.length >= 20, `${label}: canvas needs a descriptive aria-label`);
  assert.notEqual(await canvas.getAttribute('tabindex'), null, `${label}: canvas needs tabindex so it can receive focus`);

  const positiveTabindex = await page
    .locator('[tabindex]')
    .evaluateAll((els) => els.filter((el) => Number(el.getAttribute('tabindex')) > 0).length);
  assert.equal(positiveTabindex, 0, `${label}: no element may use a positive tabindex`);

  assert.equal(await page.locator('a.skip-link').count(), 1, `${label}: a skip link must be present`);
  const sr = await page.evaluate(() => {
    const el = document.getElementById('sr-status');
    if (!el) return null;
    return { role: el.getAttribute('role'), live: el.getAttribute('aria-live'), className: el.className };
  });
  assert.ok(sr, `${label}: the #sr-status live region must exist`);
  assert.equal(sr.role, 'status', `${label}: #sr-status needs role=status`);
  assert.equal(sr.live, 'polite', `${label}: #sr-status needs aria-live=polite`);

  const unnamed = await collectUnnamedControls(page);
  assert.deepEqual(unnamed, [], `${label}: visible controls without accessible names: ${unnamed.join(' | ')}`);

  if (panelOpen) {
    const panelInfo = await page.getByTestId('settings-panel').evaluate((el) => ({
      role: el.getAttribute('role'),
      label: el.getAttribute('aria-label'),
      labelledby: el.getAttribute('aria-labelledby'),
    }));
    assert.equal(panelInfo.role, 'dialog', `${label}: settings panel needs role=dialog`);
    assert.ok(panelInfo.label || panelInfo.labelledby, `${label}: settings panel needs an accessible name`);

    const slider = await page.getByTestId('hour-slider').evaluate((el) => ({
      tag: el.tagName,
      type: el.getAttribute('type'),
      named: Boolean(el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.labels?.length),
      valuetext: el.getAttribute('aria-valuetext'),
    }));
    assert.equal(slider.tag, 'INPUT', `${label}: hour slider must be an input`);
    assert.equal(slider.type, 'range', `${label}: hour slider must be type=range`);
    assert.ok(slider.named, `${label}: hour slider needs an accessible name`);
    assert.ok(slider.valuetext, `${label}: hour slider needs aria-valuetext with the clock time`);

    const select = await page.getByTestId('weather-select').evaluate((el) => ({
      named: Boolean(el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.labels?.length),
    }));
    assert.ok(select.named, `${label}: weather select needs an accessible name`);
  }
}

/* --------------------------------- Still phase ---------------------------- */

async function runStillShots(context) {
  log('phase: deterministic still shots (day cycle + weather variety)');
  for (const shot of STILL_SHOTS) {
    const started = Date.now();
    const label = `still-${shot.file}`;
    const url = `${BASE_URL}/?shot=${shot.id}&still=1&ui=0&seed=20261227&hour=${shot.hour}&weather=${shot.weather}`;
    const page = await openPage(context, label, url);
    try {
      let state = await getState(page);
      assertCoreState(state, label);
      assert.equal(state.preset, shot.id, `${label}: shot parameter must select preset ${shot.id}`);
      assert.equal(state.interior, null, `${label}: still shots must start outdoors`);
      assert.equal(state.dayCycle.still, true, `${label}: still=1 must freeze the day cycle`);
      assert.ok(Math.abs(state.hour - shot.hour) <= 0.02, `${label}: hour must match the URL (${state.hour} vs ${shot.hour})`);
      assert.equal(state.weather.kind, shot.weather, `${label}: weather must match the URL`);
      assert.equal(state.weather.mode, shot.weather, `${label}: URL weather must pin the sky`);
      assert.equal(state.weather.auto, false, `${label}: pinned weather must not be auto`);
      assert.equal(state.walkMode, shot.id === 'seventh', `${label}: only the 7th Avenue view is the street walk`);

      const atm = state.atmosphere;
      const w = state.weather;
      if (shot.weather === 'rain' || shot.weather === 'storm') {
        assert.ok(w.precip >= 0.8 && atm.precip >= 0.75, `${label}: rain/storm must actually rain (precip ${atm.precip})`);
        assert.ok(w.wetness >= 0.9 && atm.wetness >= 0.9, `${label}: rainy streets must be wet (${atm.wetness})`);
        assert.ok(atm.cloudCover >= 0.95, `${label}: rain needs a solid cloud deck`);
      } else if (shot.weather === 'clear') {
        assert.ok(atm.cloudCover <= 0.1, `${label}: clear skies must be nearly cloudless (${atm.cloudCover})`);
        assert.ok(w.wetness <= 0.2 && atm.wetness <= 0.2, `${label}: clear weather starts dry (${atm.wetness})`);
        assert.ok(atm.sunIntensity > 2.0, `${label}: clear noon must be sunlit (sun ${atm.sunIntensity})`);
        assert.ok(atm.windowGlow < 0.45, `${label}: office windows should be mostly dark at clear noon (glow ${atm.windowGlow})`);
      } else if (shot.weather === 'overcast') {
        assert.ok(atm.cloudCover >= 0.8, `${label}: overcast needs heavy cloud (${atm.cloudCover})`);
        assert.ok(atm.precip <= 0.05, `${label}: overcast is dry`);
      } else if (shot.weather === 'fog') {
        assert.ok(atm.fogDensity > 0.0007, `${label}: fog must thicken the air (${atm.fogDensity})`);
      } else {
        assert.ok(atm.cloudCover > 0.2 && atm.cloudCover < 0.7, `${label}: partly cloudy sky (${atm.cloudCover})`);
        assert.ok(atm.precip <= 0.05, `${label}: partly cloudy is dry`);
      }

      await assertCanvasFullViewport(page, DESKTOP, label);
      const hiddenUi = await page.evaluate(() => {
        const root = document.getElementById('ui');
        if (!root) return 'missing';
        const style = getComputedStyle(root);
        return style.display === 'none' || root.getAttribute('aria-hidden') === 'true' ? 'hidden' : 'visible';
      });
      assert.equal(hiddenUi, 'hidden', `${label}: ui=0 must hide the UI for clean stills`);

      await settle(page, 1400);
      state = await getState(page);
      await shoot(page, shot.file);
      report.still.push({
        preset: shot.id,
        hour: shot.hour,
        weather: shot.weather,
        weatherState: pickWeather(state),
        dayCycle: state.dayCycle,
        durationMs: Date.now() - started,
        stats: pickStats(state),
      });
      log(`still ${shot.file} passed (${shot.weather} @ ${shot.hour}h)`);
    } finally {
      await page.close().catch(() => undefined);
    }
  }
}

/* ------------------------------- Main desktop flow ------------------------ */

async function findDoorByBuilding(page, buildingId) {
  return page.evaluate((id) => {
    const dbg = window.__nycVerify;
    if (!dbg || !dbg.doors) return null;
    let found = null;
    dbg.doors.anchors.forEach((a, i) => {
      if (!found && String(a.buildingId) === String(id)) {
        found = { index: i, x: a.x, z: a.z, nx: a.nx, nz: a.nz, buildingId: String(a.buildingId) };
      }
    });
    return found;
  }, buildingId);
}

async function startWalkSampler(page, doorIndex) {
  await page.evaluate((idx) => {
    const w = { samples: [], stop: false, raf: 0 };
    window.__verifyWalk = w;
    const tick = () => {
      if (w.stop || w.samples.length >= 600) return;
      const s = window.__nyc.getState();
      const open = s.doors.openDoors.find((d) => d.index === idx);
      w.samples.push({
        x: s.player.position[0],
        z: s.player.position[2],
        inside: s.player.inside,
        auto: s.player.autoWalking,
        camX: s.camera.position[0],
        camY: s.camera.position[1],
        camZ: s.camera.position[2],
        fov: s.camera.fov,
        open: open ? open.progress : 0,
        cuts: s.doors.cuts,
      });
      w.raf = requestAnimationFrame(tick);
    };
    w.raf = requestAnimationFrame(tick);
  }, doorIndex);
}

async function stopWalkSampler(page) {
  return page.evaluate(() => {
    const w = window.__verifyWalk;
    if (!w) return [];
    w.stop = true;
    cancelAnimationFrame(w.raf);
    return w.samples;
  });
}

async function runMainUiFlow(browser) {
  log('phase: minimal UI, settings, weather + day cycle, seamless doors');
  const context = await browser.newContext({ viewport: DESKTOP, deviceScaleFactor: 1 });
  context.setDefaultTimeout(ACTION_TIMEOUT);
  const started = Date.now();
  const page = await openPage(context, 'ui', `${BASE_URL}/?ui=1&seed=20261227`);

  const gear = page.getByTestId('settings-toggle');
  const panel = page.getByTestId('settings-panel');

  const openSettings = async () => {
    // Use aria-expanded, not visibility: the panel fades in, so a second click
    // during its opening animation would close it again.
    if ((await gear.getAttribute('aria-expanded')) !== 'true') await gear.click();
    await page.waitForFunction(
      () => {
        const p = document.getElementById('nyc-settings');
        if (!p || p.hidden) return false;
        const style = getComputedStyle(p);
        const rect = p.getBoundingClientRect();
        return Number(style.opacity) > 0.5 && rect.width > 0 && rect.height > 0;
      },
      undefined,
      { timeout: ACTION_TIMEOUT },
    );
    assert.equal(await gear.getAttribute('aria-expanded'), 'true', 'gear must report aria-expanded="true" when the panel is open');
  };

  const waitPanelClosed = async (label) => {
    await page.waitForFunction(
      () => {
        const p = document.getElementById('nyc-settings');
        return Boolean(p && (p.hidden || getComputedStyle(p).display === 'none'));
      },
      undefined,
      { timeout: ACTION_TIMEOUT },
    );
    assert.equal(await gear.getAttribute('aria-expanded'), 'false', `${label}: gear must report aria-expanded="false" when closed`);
  };

  const selectWeather = async (value) => {
    await page.getByTestId('weather-select').selectOption(value);
  };

  try {
    let state = await getState(page);
    assertCoreState(state, 'ui');
    await assertApiContract(page, 'ui');
    assert.equal(state.interior, null, 'app must open on the street, not inside a building');
    assert.equal(state.walkMode, true, 'app must open in the 7th Avenue street walk');
    await assertCanvasFullViewport(page, DESKTOP, 'ui');
    await waitLoadingGone(page);
    await settleFrames(page);

    report.mainState = {
      ...pickStats(state),
      features: state.features,
      qualityDefaults: state.quality,
      dayCycle: state.dayCycle,
      weatherStart: pickWeather(state),
    };

    // 1. Minimal UI: only the small settings button in the top-right corner.
    const uiSnap = await assertMinimalUi(page, 'desktop');
    log(`minimal UI passed (gear ${uiSnap.gear.width}x${uiSnap.gear.height}, ${uiSnap.gear.rightGap}px from the right)`);
    await accessibilitySmoke(page, 'desktop-closed');
    await shoot(page, '05-ui.png');

    // 2. Settings panel opens from the gear.
    await gear.click();
    await openSettings();
    await page.waitForFunction(() => document.getElementById('nyc-settings')?.hidden === false, undefined, { timeout: ACTION_TIMEOUT });
    const focusOnOpen = await page.evaluate(() => document.activeElement?.getAttribute('data-testid') || document.activeElement?.tagName || '');
    assert.equal(focusOnOpen, 'settings-close', 'opening settings should move focus into the panel');
    await accessibilitySmoke(page, 'desktop-open', { panelOpen: true });

    // Panel readouts and initial control states.
    assert.equal(normalize(await page.getByTestId('weather-now').innerText()), state.weather.label, 'weather readout must match the live sky');
    assert.equal(await page.getByTestId('speed-1').getAttribute('aria-pressed'), 'true', 'day cycle should start at 1×');
    assert.equal(await page.getByTestId('weather-select').inputValue(), 'auto', 'weather should start on Auto · random events');
    const weatherOptionCount = await page.getByTestId('weather-select').locator('option').count();
    assert.equal(weatherOptionCount, 8, 'weather select needs Auto plus seven weather kinds');

    // 3. Day cycle: 4× speeds the clock up, Off freezes it.
    await callApi(page, 'setHour', 13);
    await callApi(page, 'setDaySpeed', 4);
    const cycleStart = await waitState(page, (s) => s.dayCycle.speed === 4 && s.dayCycle.running === true, 'day cycle at 4×');
    assert.ok(cycleStart.dayCycle.hoursPerSecond > 0.1, `4× should advance ~0.133 h per second, got ${cycleStart.dayCycle.hoursPerSecond}`);
    const advanced = await waitState(
      page,
      (s) => s.hour > cycleStart.hour + 0.012,
      'the day cycle advances the hour on its own',
      60_000,
    );
    await page.getByTestId('speed-0').click();
    const frozen = await waitState(page, (s) => s.dayCycle.speed === 0 && s.dayCycle.running === false, 'day cycle paused');
    await page.waitForTimeout(400);
    const frozenAgain = await getState(page);
    assert.ok(Math.abs(frozenAgain.hour - frozen.hour) < 0.002, `Off must freeze the time of day (${frozen.hour} -> ${frozenAgain.hour})`);
    await callApi(page, 'setHour', 13);
    await waitState(page, (s) => Math.abs(s.hour - 13) < 0.01, 'time set to 13:00');
    log(`day cycle passed (now ${advanced.hour.toFixed(3)}h, then frozen)`);

    // 4. Weather: clear noon is bright; clear night turns the city lights on.
    await selectWeather('clear');
    const clearNoon = await waitState(
      page,
      (s) =>
        s.weather.mode === 'clear' &&
        s.weather.kind === 'clear' &&
        s.weather.auto === false &&
        s.atmosphere.precip < 0.05 &&
        s.atmosphere.cloudCover < 0.1 &&
        s.atmosphere.sunIntensity > 2.0,
      'clear noon in the app',
      60_000,
    );
    assert.ok(clearNoon.atmosphere.windowGlow < 0.45, `windows should be mostly dark at clear noon (glow ${clearNoon.atmosphere.windowGlow})`);
    assert.ok(clearNoon.weather.wetness < 0.9, 'dry-ish starting wetness under clear');
    const clearFog = clearNoon.atmosphere.fogDensity;
    assert.equal(normalize(await page.getByTestId('weather-now').innerText()), 'Clear', 'weather readout must say Clear');

    await callApi(page, 'setHour', 1);
    const clearNight = await waitState(
      page,
      (s) => Math.min(Math.abs(s.hour - 1), 24 - Math.abs(s.hour - 1)) < 0.05 && s.atmosphere.nightFactor > 0.9,
      'clear night in the app',
      60_000,
    );
    assert.ok(clearNight.atmosphere.sunIntensity < 0.1, `no direct sun at 01:00 (got ${clearNight.atmosphere.sunIntensity})`);
    assert.ok(clearNight.atmosphere.windowGlow > 0.9, `city windows must light up at night (glow ${clearNight.atmosphere.windowGlow})`);
    const clearNightWet = clearNight.weather.wetness;
    log(`day/night atmosphere passed (sun ${clearNoon.atmosphere.sunIntensity} at noon -> ${clearNight.atmosphere.sunIntensity} at 1h)`);

    // 5. Rain: wet streets, heavy cloud, more fog — then clear again dries slowly.
    await selectWeather('rain');
    const raining = await waitState(
      page,
      (s) =>
        s.weather.mode === 'rain' &&
        s.weather.kind === 'rain' &&
        s.weather.auto === false &&
        s.atmosphere.precip > 0.75 &&
        s.atmosphere.cloudCover > 0.95 &&
        s.weather.wetness >= 0.5,
      'rain in the app',
      60_000,
    );
    assert.ok(raining.atmosphere.fogDensity > clearFog * 1.5, `rain should thicken the haze (${raining.atmosphere.fogDensity} vs clear ${clearFog})`);
    assert.equal(normalize(await page.getByTestId('weather-now').innerText()), 'Rain', 'weather readout must say Rain');
    assert.ok(raining.weather.remainingHours > 0.1, 'pin should schedule a rain event lifetime');
    log(`rain passed (precip ${raining.atmosphere.precip}, wetness ${raining.weather.wetness}, fog ${raining.atmosphere.fogDensity})`);

    await selectWeather('clear');
    const afterRain = await waitState(
      page,
      (s) => s.weather.kind === 'clear' && s.atmosphere.precip < 0.05 && s.atmosphere.cloudCover < 0.1,
      'clear after rain',
      60_000,
    );
    assert.ok(
      afterRain.weather.wetness >= Math.min(clearNightWet, 0.4),
      `streets must not dry instantly when the sky clears (wetness ${afterRain.weather.wetness})`,
    );

    await selectWeather('auto');
    const autoAgain = await waitState(page, (s) => s.weather.mode === 'auto' && s.weather.auto === true, 'weather back on Auto');
    assert.equal(
      normalize(await page.getByTestId('weather-now').innerText()),
      autoAgain.weather.label,
      'auto weather readout must match the current front',
    );
    await selectWeather('partly');
    await waitState(page, (s) => s.weather.kind === 'partly' && s.weather.mode === 'partly', 'weather pinned to Partly cloudy');
    log('weather select + auto passed');

    // 6. Time-of-day slider and clock text.
    const clock = page.getByTestId('clock');
    assert.ok(await locatorVisible(clock), 'clock readout must be visible inside settings');
    const slider = page.getByTestId('hour-slider');
    await slider.evaluate((el, value) => {
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
      if (setter) setter.call(el, String(value));
      else el.value = String(value);
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    }, 21.5);
    const afterHour = await waitState(page, (s) => Math.abs(s.hour - 21.5) <= 0.06, 'hour slider set to 21.5');
    await page.waitForTimeout(150);
    const clockAfter = normalize(await clock.innerText());
    assert.equal(clockAfter, '21:30', `clock should read 21:30, got "${clockAfter}"`);
    const sliderValue = Number(await slider.inputValue());
    assert.ok(Math.abs(sliderValue - 21.5) <= 0.06, `hour-slider value should be 21.5, got ${sliderValue}`);

    await slider.focus();
    assert.ok(await slider.evaluate((el) => document.activeElement === el), 'hour slider must accept keyboard focus');
    const hourBeforeKey = afterHour.hour;
    await page.keyboard.press('ArrowRight');
    const afterKey = await waitState(page, (s) => s.hour > hourBeforeKey + 0.02, 'hour slider keyboard increment');
    const clockAfterKey = normalize(await clock.innerText());
    assert.notEqual(clockAfterKey, clockAfter, 'clock text must update on keyboard input');
    log(`hour slider passed (mouse set 21.30, ArrowRight -> ${afterKey.hour.toFixed(2)}h, clock ${clockAfterKey})`);

    // 7. View buttons (three clicks + one Enter press); each closes the panel and returns focus to the scene.
    for (const id of ['times', 'empire', 'skyline', 'seventh']) {
      await openSettings();
      const button = page.getByTestId(`preset-${id}`);
      assert.ok(await locatorVisible(button), `preset-${id} must be visible in settings`);
      if (id === 'empire') {
        await button.focus();
        assert.ok(await button.evaluate((el) => document.activeElement === el), 'preset-empire must be focusable');
        await page.keyboard.press('Enter');
      } else {
        await button.click();
      }
      await waitState(page, (s) => s.preset === id && s.walkMode === (id === 'seventh'), `view ${id}`);
      await waitPanelClosed(`view ${id}`);
      const focused = await page.evaluate(() => document.activeElement?.id || document.activeElement?.tagName || '');
      assert.equal(focused, 'scene', `choosing view ${id} must return focus to the scene`);
    }
    await openSettings();
    for (const id of PRESET_IDS) {
      const pressed = await page.getByTestId(`preset-${id}`).getAttribute('aria-pressed');
      assert.equal(pressed, String(id === 'seventh'), `preset-${id} aria-pressed should reflect the active view`);
    }
    log('view buttons passed (mouse + keyboard)');

    // 8. Render toggles.
    for (const [key, testId] of QUALITY_TOGGLES) {
      const toggle = page.getByTestId(testId);
      assert.ok(await locatorVisible(toggle), `${testId} must be visible inside the open settings panel`);
      const initial = (await getState(page)).quality[key];
      assert.equal(typeof initial, 'boolean', `quality.${key} must be boolean`);
      await toggle.click();
      await waitState(page, (s) => s.quality[key] === !initial, `${testId} changes quality.${key} to ${!initial}`);
      assert.equal(await toggle.getAttribute('aria-pressed'), String(!initial), `${testId} aria-pressed must follow the toggle`);
      await toggle.click();
      await waitState(page, (s) => s.quality[key] === initial, `${testId} restores quality.${key} to ${initial}`);
      assert.equal(await toggle.getAttribute('aria-pressed'), String(initial), `${testId} aria-pressed must be restored`);
    }
    log('six render toggles passed');

    // 9. Auto tour and reset view.
    const tourButton = page.getByTestId('toggle-autoTour');
    await tourButton.click();
    await waitState(page, (s) => s.autoTour === true, 'auto tour on');
    assert.equal(await tourButton.getAttribute('aria-pressed'), 'true', 'auto tour must report aria-pressed="true"');
    await tourButton.click();
    await waitState(page, (s) => s.autoTour === false, 'auto tour off');
    assert.equal(await tourButton.getAttribute('aria-pressed'), 'false', 'auto tour must report aria-pressed="false"');
    await page.getByTestId('reset-view').click();
    await settleFrames(page);
    // Back to the street walk for the door tests; choosing a view closes the panel.
    await openSettings();
    await page.getByTestId('preset-seventh').click();
    await waitState(page, (s) => s.preset === 'seventh' && s.walkMode === true, 'back on 7th Avenue');
    await waitPanelClosed('preset-seventh');
    log('auto tour + reset view passed');

    // 10. Orbit drag still turns the camera on the non-walk views.
    await callApi(page, 'setPreset', 'times');
    await settleFrames(page);
    await waitState(page, (s) => s.preset === 'times' && s.walkMode === false && s.interior === null, 'Times Square orbit view');
    const beforeDrag = await getState(page);
    const canvasBox = await page.locator('#scene').boundingBox();
    assert.ok(canvasBox, 'canvas must have a bounding box for pointer drag');
    const startX = canvasBox.x + canvasBox.width * 0.56;
    const startY = canvasBox.y + canvasBox.height * 0.44;
    await page.mouse.move(startX, startY);
    await page.mouse.down();
    await page.mouse.move(startX + 30, startY + 8, { steps: 4 });
    await page.mouse.move(startX + 170, startY + 36, { steps: 12 });
    await page.mouse.up();
    await page.waitForTimeout(400);
    const afterDrag = await getState(page);
    const dragDelta =
      dist3(beforeDrag.camera?.position, afterDrag.camera?.position) + dist3(beforeDrag.camera?.target, afterDrag.camera?.target);
    assert.ok(dragDelta > 0.2, `dragging the canvas must move the orbit camera (delta ${dragDelta.toFixed(4)})`);
    report.ui.pointerDragDelta = Number(dragDelta.toFixed(4));
    log(`orbit drag passed (camera delta ${dragDelta.toFixed(2)})`);

    // 11. Escape closes the settings panel and returns focus to the gear.
    await openSettings();
    await page.keyboard.press('Escape');
    await waitPanelClosed('Escape closes settings');
    const focusAfterEsc = await page.evaluate(() => document.activeElement?.getAttribute('data-testid') || '');
    assert.equal(focusAfterEsc, 'settings-toggle', 'Escape should return focus to the settings button');

    // Restore speed for the rest of the run; keep a calm partly cloudy sky.
    await callApi(page, 'setHour', 18.6);
    await callApi(page, 'setDaySpeed', 1);
    await callApi(page, 'setWeather', 'partly');
    log('settings panel, a11y and world controls passed');

    /* ------------------------- Seamless door walk-in ------------------------- */

    // 12. Walk into the hero building by holding W: the door opens by itself and
    //     the walker crosses the threshold in the same continuous step sequence.
    const heroDoor = await findDoorByBuilding(page, HERO_ID);
    assert.ok(heroDoor, 'hero building must have a street door');
    assert.equal(await callApi(page, 'goToDoor', HERO_ID), true, 'goToDoor(hero) must resolve');
    const walked = await (async () => {
      await settleFrames(page);
      const startState = await waitState(
        page,
        (s) => s.walkMode === true && s.interior === null && s.player.inside === -1 && s.preset === 'seventh',
        'standing 3 m outside the hero door',
      );
      const startDist = xzDist(startState.player.position, [heroDoor.x, 0, heroDoor.z]);
      assert.ok(startDist >= 2.8 && startDist <= 3.2, `test setup must start 3 m outside the door (got ${startDist.toFixed(2)} m)`);
      const startSide = (startState.player.position[0] - heroDoor.x) * heroDoor.nx + (startState.player.position[2] - heroDoor.z) * heroDoor.nz;
      assert.ok(startSide > 2.7, 'walker must start outside the door');
      const alreadyOpen = startState.doors.openDoors.find((d) => d.index === heroDoor.index);
      assert.ok(!alreadyOpen || alreadyOpen.progress < 0.05, 'the hero door must begin closed');

      await startWalkSampler(page, heroDoor.index);
      await page.keyboard.down('ShiftLeft');
      await page.keyboard.down('KeyW');
      let insideState = null;
      const deadline = Date.now() + WALK_TIMEOUT;
      try {
        while (Date.now() < deadline) {
          const s = await getState(page);
          if (s && s.interior !== null && s.player.inside === heroDoor.index) {
            insideState = s;
            break;
          }
          await page.waitForTimeout(160);
        }
      } finally {
        await page.keyboard.up('KeyW').catch(() => undefined);
        await page.keyboard.up('ShiftLeft').catch(() => undefined);
      }
      const samples = await stopWalkSampler(page);
      assert.ok(insideState, `holding W from 3 m outside must walk through the door within ${WALK_TIMEOUT} ms`);
      return { startState, insideState, samples };
    })();

    const { insideState, samples } = walked;
    assert.ok(samples.length >= 3, `walk sampler must capture the crossing (got ${samples.length} frames)`);
    const crossing = samples.findIndex((s) => s.inside === heroDoor.index);
    assert.ok(crossing > 0, 'the sampler must show the frame where the walker enters the room');
    assert.equal(samples[crossing - 1].inside, -1, 'the frame before crossing must still be outside');
    let maxStep = 0;
    for (let i = 1; i < samples.length; i++) {
      const step = Math.hypot(samples[i].x - samples[i - 1].x, samples[i].z - samples[i - 1].z);
      if (step > maxStep) maxStep = step;
    }
    for (const s of samples) {
      assert.ok(Math.abs(s.camX - s.x) < 0.06 && Math.abs(s.camZ - s.z) < 0.06, 'camera must stay attached to the walker (no cut)');
      assert.ok(Math.abs(s.fov - 62) < 1.2, `field of view must stay at 62° while walking in (got ${s.fov})`);
      assert.ok(Math.abs(s.camY - 1.68) < 0.14, `eye height must stay level while walking in (got ${s.camY})`);
      assert.equal(s.auto, false, 'manual walking must never switch to auto-walk');
    }
    assert.ok(maxStep <= 1.2, `walk-in must be continuous: largest frame step was ${maxStep.toFixed(2)} m (run step max ~1.08 m)`);
    const crossStep = Math.hypot(samples[crossing].x - samples[crossing - 1].x, samples[crossing].z - samples[crossing - 1].z);
    assert.ok(crossStep <= 1.2, `the threshold step must be a normal walking step, got ${crossStep.toFixed(2)} m`);
    assert.ok(samples[crossing].open > 0.42, `the door must be open when crossing the threshold (progress ${samples[crossing].open})`);
    assert.ok(samples[crossing].cuts >= 1, 'the facade must be cut open at the doorway while walking through');
    log(
      `continuous walk-in passed (${samples.length} frames, crossing step ${crossStep.toFixed(2)} m, max step ${maxStep.toFixed(2)} m, ` +
        `door ${samples[crossing].open} open, cuts ${samples[crossing].cuts})`,
    );

    await settleFrames(page);
    const inside = await waitState(
      page,
      (s) => s.interior !== null && s.player.inside === heroDoor.index && s.player.autoWalking === false,
      'inside the hero building after walking through the door',
    );
    validateInterior(inside, 'hero interior');
    assert.equal(String(inside.interior.buildingId), HERO_ID, 'walk-in must enter the building whose door was used');
    const insideSide = (inside.player.position[0] - heroDoor.x) * heroDoor.nx + (inside.player.position[2] - heroDoor.z) * heroDoor.nz;
    assert.ok(insideSide < -0.1, `walker must stand inside the footprint (side ${insideSide.toFixed(2)})`);
    assert.ok(inside.doors.openDoors.some((d) => d.index === heroDoor.index && d.progress > 0.9), 'the door must stay open while inside');
    assert.ok(inside.doors.open >= 0.9, 'doors.open must report the room door open while inside');
    assert.ok(inside.streaming.loaded.includes(heroDoor.index), 'the room must be streamed inside the real footprint');
    assert.equal(await locatorVisible(page.getByTestId('loading')), false, 'walking in must never show a loading veil');
    const modal = await page.evaluate(() => document.body.dataset.mode || '');
    assert.equal(modal, 'interior', 'body[data-mode="interior"] while inside');
    assert.equal(inside.interior.subtitle?.length > 0, true, 'interior info needs a subtitle');

    await page.evaluate(() => {
      if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    });
    await settle(page, 900);
    await shoot(page, '07-interior.png');
    log(`hero interior reached on foot: ${inside.interior.kind} (${inside.interior.title})`);

    // Walking on inside the room moves the camera without leaving it.
    const beforeDeep = await getState(page);
    await page.keyboard.down('KeyW');
    let deep = beforeDeep;
    const deepDeadline = Date.now() + 45_000;
    try {
      while (Date.now() < deepDeadline) {
        await settleFrames(page);
        deep = await getState(page);
        const moved = xzDist(deep.camera.position, beforeDeep.camera.position);
        if (moved > 0.25) break;
      }
    } finally {
      await page.keyboard.up('KeyW').catch(() => undefined);
    }
    await settleFrames(page);
    deep = await getState(page);
    const deepMoved = xzDist(deep.camera.position, beforeDeep.camera.position);
    assert.equal(deep.player.inside, heroDoor.index, 'walking further must stay inside the room');
    assert.ok(deepMoved > 0.2, `W must keep walking inside the room (moved ${deepMoved.toFixed(2)} m)`);
    log(`walked ${deepMoved.toFixed(2)} m further inside the lobby`);

    // 12b. Real upper-floor rooms: climb the staircase on foot to floor 2, check
    //      the floor height, label, camera height and lights, then enter the
    //      partitioned room on that floor.
    const frame = await page.evaluate((idx) => window.__nycVerify.interiorFrame(idx), heroDoor.index);
    assert.ok(frame, 'streamed hero interior must expose its storey frame');
    assert.ok(frame.floors.length >= 2, `hero building must have upper storeys, got ${frame.floors.length}`);
    const sh = frame.shaft;
    const zM = (sh.zBack + sh.zFront) / 2;
    const topX = sh.xTop - 0.42;
    const botX = sh.xBottom + 0.55;
    const zOut = sh.zFront + 0.85;
    // Climb one flight on foot: right-hand landing, up the straight ramp, out onto floor 2,
    // then cross the open office to a spot that shows desks, sofa and the meeting room.
    const climbPts = [
      { x: botX, z: zOut },
      { x: botX, z: zM },
      { x: topX, z: zM },
      { x: topX, z: zOut },
      { x: frame.width / 2 - 2.1, z: 0.4 },
      { x: 3.0, z: 0.4 },
    ];
    const sent = await page.evaluate(
      ({ idx, pts }) => window.__nycVerify.walkToLocal(idx, pts),
      { idx: heroDoor.index, pts: climbPts },
    );
    assert.equal(sent, true, 'walkToLocal must start the auto-walk up the stairs');
    let maxFloorY = 0;
    let sawStorey2 = false;
    const climbDeadline = Date.now() + WALK_TIMEOUT;
    let upper = null;
    while (Date.now() < climbDeadline) {
      const st = await getState(page);
      if (st && st.player.inside === heroDoor.index) {
        maxFloorY = Math.max(maxFloorY, st.player.floorY || 0);
        if (st.player.storey === 2) sawStorey2 = true;
        if (st.player.storey === 2 && st.player.autoWalking === false) {
          upper = st;
          break;
        }
      }
      await page.waitForTimeout(140);
    }
    assert.ok(upper, `walker must climb the stairs on foot to floor 2 (max floorY seen ${maxFloorY.toFixed(2)}, saw storey 2: ${sawStorey2})`);
    validateInterior(upper, 'upper floor');
    assert.equal(upper.player.storey, 2, 'player.storey must report floor 2');
    assert.ok(upper.player.storeys === frame.floors.length, 'player.storeys must match the modelled storeys');
    assert.ok(upper.player.floorY > 2.9, `floor 2 must sit at real height above the street (got ${upper.player.floorY})`);
    assert.ok(Math.abs(upper.camera.position[1] - (upper.player.floorY + 1.68)) < 0.16, `eye height must ride on the upper floor (camY ${upper.camera.position[1]}, floorY ${upper.player.floorY})`);
    assert.notEqual(upper.interior.floorLabel, inside.interior.floorLabel, 'floor 2 must have its own room label');
    assert.ok(/floor 2/i.test(upper.interior.floorLabel), `floor 2 label expected, got "${upper.interior.floorLabel}"`);
    assert.equal(upper.interior.storey, 2, 'interior.storey must report 2 on floor 2');
    assert.equal(upper.player.inside, heroDoor.index, 'climbing the stairs must stay inside the same building');
    await settle(page, 700);
    await shoot(page, '11-upper-floor.png');
    log(`climbed the stairs to "${upper.interior.floorLabel}" at floorY ${upper.player.floorY.toFixed(2)} m (camY ${upper.camera.position[1].toFixed(2)})`);

    // Partitioned room on floor 2 (meeting room or bedroom): walk in through its doorway.
    const roomsOn2 = frame.floors[1]?.rooms || [];
    if (roomsOn2.length > 0) {
      const room = roomsOn2[0];
      const roomPts = [
        { x: room.doorX, z: room.doorZ - 0.9 },
        { x: room.doorX, z: room.doorZ },
        { x: room.doorX + 0.35, z: room.doorZ + 0.75 },
      ];
      const sentRoom = await page.evaluate(
        ({ idx, pts }) => window.__nycVerify.walkToLocal(idx, pts),
        { idx: heroDoor.index, pts: roomPts },
      );
      assert.equal(sentRoom, true, 'walkToLocal must start the walk into the upper-floor room');
      let inRoom = null;
      const roomDeadline = Date.now() + WALK_TIMEOUT;
      while (Date.now() < roomDeadline) {
        const st = await getState(page);
        if (st && st.player.inside === heroDoor.index && st.player.storey === 2 && st.player.autoWalking === false) {
          inRoom = st;
          break;
        }
        await page.waitForTimeout(140);
      }
      assert.ok(inRoom, 'walker must walk through the doorway into the partitioned room on floor 2');
      const roomSide = (inRoom.player.position[0] - heroDoor.x) * heroDoor.nx + (inRoom.player.position[2] - heroDoor.z) * heroDoor.nz;
      const inFrame = await page.evaluate(
        ({ idx, room }) => {
          const dbg = window.__nycVerify;
          const f = dbg.interiorFrame(idx);
          const dx = dbg.walkPos.x - f.ox;
          const dz = dbg.walkPos.z - f.oz;
          const lx = dx * f.cos - dz * f.sin;
          const lz = dx * f.sin + dz * f.cos;
          return { lx, lz, ok: lx > room.minX && lx < room.maxX && lz > room.minZ && lz < room.maxZ };
        },
        { idx: heroDoor.index, room },
      );
      assert.equal(inFrame.ok, true, `walker must stand inside the partitioned room (${JSON.stringify(inFrame)}), side ${roomSide.toFixed(2)}`);
      log(`entered the floor-2 room through its 1.2 m doorway (local ${inFrame.lx.toFixed(2)}, ${inFrame.lz.toFixed(2)})`);
      await page.evaluate(() => {
        if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
      });
      await settle(page, 500);
      await shoot(page, '12-upper-room.png');
    }
    report.interiors.upperFloor = {
      storeys: frame.floors.length,
      floorLabels: frame.floors.map((f) => f.label),
      reachedStorey: upper.player.storey,
      floorY: upper.player.floorY,
      cameraY: Number(upper.camera.position[1].toFixed(3)),
      enteredPartitionedRoom: roomsOn2.length > 0,
    };

    // Escape walks back out through the same door (no teleport through walls).
    // From floor 2 the walker descends the real staircase before reaching the street.
    await page.keyboard.press('Escape');
    const outside = await waitState(
      page,
      (s) => s.interior === null && s.player.inside === -1 && s.player.autoWalking === false,
      'Escape descends the stairs and steps back out onto the street',
      EXIT_TIMEOUT,
    );
    assert.ok(Math.abs(outside.player.floorY) < 0.05, `back on the street the walker must be at ground level (floorY ${outside.player.floorY})`);
    const outsideSide = (outside.player.position[0] - heroDoor.x) * heroDoor.nx + (outside.player.position[2] - heroDoor.z) * heroDoor.nz;
    assert.ok(outsideSide > 2.0, `after Escape the walker must be back on the street (side ${outsideSide.toFixed(2)})`);
    assert.equal(outside.walkMode, true, 'after stepping out the camera must stay in the street walk');
    assert.ok(Math.abs(outside.camera.fov - 62) < 1.2, 'field of view must not cut on the way out');
    assert.ok(
      outside.doors.openDoors.some((d) => d.index === heroDoor.index && d.progress > 0.5),
      'the door stays open right after stepping out',
    );
    const floorMode = await page.evaluate(() => document.body.dataset.mode || '');
    assert.equal(floorMode, '', 'body[data-mode] must be cleared on the street');

    // Walk away from the door: it swings shut behind the walker.
    await page.keyboard.down('ShiftLeft');
    await page.keyboard.down('KeyW');
    let far = outside;
    const farDeadline = Date.now() + 60_000;
    try {
      while (Date.now() < farDeadline) {
        const s = await getState(page);
        far = s;
        if (xzDist(s.player.position, [heroDoor.x, 0, heroDoor.z]) > 5.0) break;
        await page.waitForTimeout(150);
      }
    } finally {
      await page.keyboard.up('KeyW').catch(() => undefined);
      await page.keyboard.up('ShiftLeft').catch(() => undefined);
    }
    const farDist = xzDist(far.player.position, [heroDoor.x, 0, heroDoor.z]);
    assert.ok(farDist > 4.9, `walking away must leave the 4.2 m doorstep zone (got ${farDist.toFixed(2)} m)`);
    const shut = await waitState(
      page,
      (s) => s.interior === null && !s.doors.openDoors.some((d) => d.index === heroDoor.index && d.progress > 0.5),
      'the hero door closes after walking away',
      90_000,
    );
    assert.equal(shut.interior, null, 'door closing must not put the walker inside');
    log(`walk-out + door closing passed (${outsideSide.toFixed(2)} m outside on exit, now ${farDist.toFixed(2)} m away)`);

    report.interiors.hero = {
      index: heroDoor.index,
      ...inside.interior,
      startDistanceM: Number(xzDist(walked.startState.player.position, [heroDoor.x, 0, heroDoor.z]).toFixed(2)),
      insideSideM: Number(insideSide.toFixed(2)),
      exitSideM: Number(outsideSide.toFixed(2)),
      framesSampled: samples.length,
      maxFrameStepM: Number(maxStep.toFixed(3)),
      crossingStepM: Number(crossStep.toFixed(3)),
      crossingDoorOpen: samples[crossing].open,
      crossingCuts: samples[crossing].cuts,
      deepWalkM: Number(deepMoved.toFixed(2)),
      doorClosedAfterLeaving: true,
      loadingShown: false,
    };

    // 13. Clicking a closed street door opens it (and does not move the walker).
    assert.equal(await callApi(page, 'goToDoor', HERO_ID), true, 'goToDoor(hero) for click test');
    await settleFrames(page);
    await waitState(
      page,
      (s) =>
        s.walkMode === true &&
        s.interior === null &&
        s.player.inside === -1 &&
        Math.abs(xzDist(s.player.position, [heroDoor.x, 0, heroDoor.z]) - 3) < 0.2 &&
        !s.doors.openDoors.some((d) => d.index === heroDoor.index && d.progress > 0.05),
      'click-door setup (closed door 3 m ahead)',
    );
    const clickNdc = await page.evaluate((idx) => {
      const dbg = window.__nycVerify;
      if (!dbg || !dbg.THREE || !dbg.doors) return null;
      const THREE = dbg.THREE;
      const camera = dbg.camera;
      const doors = dbg.doors;
      const a = doors.anchors[idx];
      camera.updateMatrixWorld(true);
      const ray = new THREE.Raycaster();
      const ndc = new THREE.Vector2();
      const center = new THREE.Vector3(a.x, 1.45, a.z).project(camera);
      let best = null;
      for (let gy = 0.45; gy >= -0.55 && !best; gy -= 0.04) {
        for (let gx = -0.5; gx <= 0.5 && !best; gx += 0.03) {
          ndc.set(center.x + gx, center.y + gy);
          ray.setFromCamera(ndc, camera);
          const hit = doors.pick(ray);
          if (hit && hit.index === idx) best = { nx: ndc.x, ny: ndc.y };
        }
      }
      return best;
    }, heroDoor.index);
    assert.ok(clickNdc, 'the closed hero door must be pickable from 3 m in front of it');
    const clickBox = await page.locator('#scene').boundingBox();
    const clickX = clickBox.x + ((clickNdc.nx + 1) / 2) * clickBox.width;
    const clickY = clickBox.y + ((1 - clickNdc.ny) / 2) * clickBox.height;
    await page.mouse.move(clickX, clickY);
    await page.waitForTimeout(300);
    await page.mouse.down();
    await page.mouse.up();
    const clicked = await waitState(
      page,
      (s) => s.doors.openDoors.some((d) => d.index === heroDoor.index && d.progress > 0.6),
      'clicking the street door opens it',
      60_000,
    );
    assert.equal(clicked.interior, null, 'clicking a door must only open it, not teleport inside');
    assert.equal(clicked.player.inside, -1, 'clicking a door must not move the walker through the threshold');
    const clickDist = xzDist(clicked.player.position, [heroDoor.x, 0, heroDoor.z]);
    assert.ok(clickDist > 2.6, `clicking the door must not move the walker (still ${clickDist.toFixed(2)} m outside)`);
    log(`click-to-open passed (door progress ${clicked.doors.openDoors.find((d) => d.index === heroDoor.index)?.progress}, walker stayed ${clickDist.toFixed(2)} m outside)`);

    // 14. E opens a nearby door without teleporting.
    const secondDoor = await findDoorByBuilding(page, SECOND_ID);
    assert.ok(secondDoor, 'second building must have a street door');
    assert.equal(await callApi(page, 'goToDoor', SECOND_ID), true, 'goToDoor(second) must resolve');
    await settleFrames(page);
    await waitState(
      page,
      (s) => s.walkMode === true && s.interior === null && s.player.inside === -1 && Math.abs(xzDist(s.player.position, [secondDoor.x, 0, secondDoor.z]) - 3) < 0.2,
      'E-key setup',
    );
    await page.keyboard.press('e');
    const eOpened = await waitState(
      page,
      (s) => s.doors.openDoors.some((d) => d.index === secondDoor.index && d.progress > 0.6),
      'E opens the nearby door',
      60_000,
    );
    assert.equal(eOpened.interior, null, 'E must open the door without teleporting');
    const eDist = xzDist(eOpened.player.position, [secondDoor.x, 0, secondDoor.z]);
    assert.ok(eDist > 2.6, `E must not move the walker (still ${eDist.toFixed(2)} m outside)`);
    log('E-key door opening passed');

    report.ui.clickDoor = { buildingId: HERO_ID, stayedOutsideM: Number(clickDist.toFixed(2)), opened: true };
    report.ui.eKey = { buildingId: SECOND_ID, stayedOutsideM: Number(eDist.toFixed(2)), opened: true };

    // 15. Landmark walk-in through the API (NYPL): the same walker auto-walks
    //     through the real door, never teleports; exitInterior walks back out.
    const nyplDoor = await findDoorByBuilding(page, NYPL_ID);
    assert.ok(nyplDoor, 'the New York Public Library building must have a street door');
    assert.equal(await callApi(page, 'enterBuilding', 'poi:nypl'), true, 'enterBuilding("poi:nypl") must start the walk-in');
    const libStart = await getState(page);
    assert.ok(libStart.interior === null || libStart.player.autoWalking, 'enterBuilding must walk, not jump inside');
    if (libStart.interior !== null) {
      assert.equal(libStart.player.autoWalking, true, 'if already inside, the walker is still finishing the auto-walk');
    }
    const insideLib = await waitState(
      page,
      (s) =>
        s.interior !== null &&
        String(s.interior.buildingId) === NYPL_ID &&
        s.player.inside === nyplDoor.index &&
        s.player.autoWalking === false,
      'inside the NYPL after auto-walking through its door',
      WALK_TIMEOUT,
    );
    validateInterior(insideLib, 'nypl interior');
    assert.ok(
      /librar/i.test(`${insideLib.interior.kind} ${insideLib.interior.title}`),
      `NYPL interior should be the library, got kind="${insideLib.interior.kind}" title="${insideLib.interior.title}"`,
    );
    const libInward = -((insideLib.player.position[0] - nyplDoor.x) * nyplDoor.nx + (insideLib.player.position[2] - nyplDoor.z) * nyplDoor.nz);
    assert.ok(libInward > 1.0, `walker must end up inside the library footprint (inward ${libInward.toFixed(2)} m)`);
    assert.ok(insideLib.streaming.loaded.includes(nyplDoor.index), 'the library room must be streamed in world space');
    assert.ok(insideLib.doors.openDoors.some((d) => d.index === nyplDoor.index && d.progress > 0.9), 'NYPL door must stay open while inside');
    await page.evaluate(() => {
      if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    });
    await settle(page, 900);
    await shoot(page, '08-interior-second.png');

    assert.equal(await callApi(page, 'exitInterior'), true, 'exitInterior must start walking back out');
    const libOut = await waitState(
      page,
      (s) => s.interior === null && s.player.inside === -1 && s.player.autoWalking === false,
      'back on the street from the NYPL',
      WALK_TIMEOUT,
    );
    const libSide = (libOut.player.position[0] - nyplDoor.x) * nyplDoor.nx + (libOut.player.position[2] - nyplDoor.z) * nyplDoor.nz;
    assert.ok(libSide > 2.0, `exitInterior must leave the walker on the street outside NYPL (side ${libSide.toFixed(2)})`);
    assert.equal(libOut.walkMode, true, 'after leaving the library the camera stays in the street walk');
    log(`NYPL landmark walk-in/out passed (${insideLib.interior.kind}, ${libInward.toFixed(2)} m inside, ${libSide.toFixed(2)} m outside on exit)`);

    report.interiors.nypl = {
      index: nyplDoor.index,
      ...insideLib.interior,
      inwardM: Number(libInward.toFixed(2)),
      exitSideM: Number(libSide.toFixed(2)),
      autoWalkedIn: true,
      autoWalkedOut: true,
    };

    // 15b. Non-office building (shopfront 1024798): real shop floor, stairs up to
    //      the apartment storeys, and the partitioned bedroom on floor 2.
    assert.equal(await callApi(page, 'enterBuilding', SECOND_ID), true, 'enterBuilding(second) must start the shop walk-in');
    const shopIn = await waitState(
      page,
      (s) =>
        s.interior !== null &&
        String(s.interior.buildingId) === SECOND_ID &&
        s.player.inside === secondDoor.index &&
        s.player.autoWalking === false,
      'inside the shop building after auto-walking in',
      WALK_TIMEOUT,
    );
    validateInterior(shopIn, 'shop interior');
    const shopFrame = await page.evaluate((idx) => window.__nycVerify.interiorFrame(idx), secondDoor.index);
    assert.ok(shopFrame && shopFrame.floors.length >= 2, `shop building must have upper storeys, got ${shopFrame?.floors?.length}`);
    const ssh = shopFrame.shaft;
    const szM = (ssh.zBack + ssh.zFront) / 2;
    const sTopX = ssh.xTop - 0.42;
    const sBotX = ssh.xBottom + 0.55;
    const szOut = ssh.zFront + 0.85;
    const shopClimb = [
      { x: sBotX, z: szOut },
      { x: sBotX, z: szM },
      { x: sTopX, z: szM },
      { x: sTopX, z: szOut },
    ];
    assert.equal(
      await page.evaluate(({ idx, pts }) => window.__nycVerify.walkToLocal(idx, pts), { idx: secondDoor.index, pts: shopClimb }),
      true,
      'walkToLocal must start the shop stair climb',
    );
    let shopUpper = null;
    const shopDeadline = Date.now() + WALK_TIMEOUT;
    while (Date.now() < shopDeadline) {
      const st = await getState(page);
      if (st && st.player.inside === secondDoor.index && st.player.storey === 2 && !st.player.autoWalking) {
        shopUpper = st;
        break;
      }
      await page.waitForTimeout(140);
    }
    assert.ok(shopUpper, 'walker must climb the shop stairs on foot to floor 2');
    validateInterior(shopUpper, 'shop upper floor');
    assert.ok(shopUpper.player.floorY > 2.9, `shop floor 2 must sit above the street (got ${shopUpper.player.floorY})`);
    assert.ok(Math.abs(shopUpper.camera.position[1] - (shopUpper.player.floorY + 1.68)) < 0.16, 'eye height must ride on the shop upper floor');
    assert.ok(/floor 2/i.test(shopUpper.interior.floorLabel), `shop floor 2 label expected, got "${shopUpper.interior.floorLabel}"`);
    assert.notEqual(shopUpper.interior.floorLabel, shopIn.interior.floorLabel, 'shop upper floor must have its own room label');
    const shopRooms = shopFrame.floors[1]?.rooms || [];
    if (shopRooms.length > 0) {
      const room = shopRooms[0];
      const roomPts = [
        { x: room.doorX, z: room.doorZ - 0.9 },
        { x: room.doorX, z: room.doorZ },
        { x: room.doorX + 0.3, z: room.doorZ + 0.7 },
      ];
      assert.equal(
        await page.evaluate(({ idx, pts }) => window.__nycVerify.walkToLocal(idx, pts), { idx: secondDoor.index, pts: roomPts }),
        true,
        'walkToLocal must start the walk into the shop-floor room',
      );
      let shopRoom = null;
      const roomDeadline = Date.now() + WALK_TIMEOUT;
      while (Date.now() < roomDeadline) {
        const st = await getState(page);
        if (st && st.player.inside === secondDoor.index && st.player.storey === 2 && !st.player.autoWalking) {
          shopRoom = st;
          break;
        }
        await page.waitForTimeout(140);
      }
      assert.ok(shopRoom, 'walker must walk through the doorway into the partitioned room on shop floor 2');
      const inShopRoom = await page.evaluate(
        ({ idx, room }) => {
          const dbg = window.__nycVerify;
          const f = dbg.interiorFrame(idx);
          const dx = dbg.walkPos.x - f.ox;
          const dz = dbg.walkPos.z - f.oz;
          const lx = dx * f.cos - dz * f.sin;
          const lz = dx * f.sin + dz * f.cos;
          return { lx, lz, ok: lx > room.minX && lx < room.maxX && lz > room.minZ && lz < room.maxZ };
        },
        { idx: secondDoor.index, room },
      );
      assert.equal(inShopRoom.ok, true, `walker must stand inside the shop-floor room (${JSON.stringify(inShopRoom)})`);
      await page.evaluate(() => {
        if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
      });
      await settle(page, 500);
      await shoot(page, '13-apartment.png');
      log(`shop building: climbed to "${shopUpper.interior.floorLabel}" and entered its bedroom (local ${inShopRoom.lx.toFixed(2)}, ${inShopRoom.lz.toFixed(2)})`);
    }
    // Escape walks down the shop stairs and out to the street.
    await page.keyboard.press('Escape');
    const shopOut = await waitState(
      page,
      (s) => s.interior === null && s.player.inside === -1 && !s.player.autoWalking,
      'Escape leaves the shop building onto the street',
      EXIT_TIMEOUT,
    );
    assert.ok(Math.abs(shopOut.player.floorY) < 0.05, 'back on the street after the shop visit the walker is at ground level');
    report.interiors.shop = {
      buildingId: SECOND_ID,
      storeys: shopFrame.floors.length,
      groundLabel: shopIn.interior.floorLabel,
      floor2Label: shopUpper.interior.floorLabel,
      floorY: shopUpper.player.floorY,
      partitionedRooms: shopRooms.length,
      exitedToStreet: true,
    };

    // 16. Restore the default live state and check nothing errored.
    await callApi(page, 'setWeather', 'auto');
    await callApi(page, 'setDaySpeed', 1);
    const finalState = await waitState(
      page,
      (s) => s.weather.mode === 'auto' && s.weather.auto === true && s.dayCycle.speed === 1 && s.dayCycle.running === true,
      'auto weather + normal day speed restored',
    );
    assert.equal(finalState.interior, null, 'test must finish on the street');
    const appErrors = await page.evaluate(() => (Array.isArray(window.__nyc.errors) ? window.__nyc.errors.slice(0, 20) : ['missing errors[]']));
    assert.deepEqual(appErrors, [], `app-reported errors must be empty: ${appErrors.join(' | ')}`);

    report.ui = {
      ...report.ui,
      minimal: {
        visibleTestIds: uiSnap.visibleTestIds,
        visibleText: uiSnap.visibleText,
        gear: uiSnap.gear,
        legacyElements: 0,
      },
      settingsOpened: true,
      focusOnOpen,
      dayCycle: {
        speed4HourRate: cycleStart.dayCycle.hoursPerSecond,
        hourAdvanced: Number((advanced.hour - cycleStart.hour).toFixed(4)),
        offFrozen: true,
      },
      weather: {
        clearNoon: { sun: clearNoon.atmosphere.sunIntensity, glow: clearNoon.atmosphere.windowGlow, cloud: clearNoon.atmosphere.cloudCover },
        clearNight: { sun: clearNight.atmosphere.sunIntensity, glow: clearNight.atmosphere.windowGlow, night: clearNight.atmosphere.nightFactor },
        rain: { precip: raining.atmosphere.precip, wetness: raining.weather.wetness, fog: raining.atmosphere.fogDensity },
        autoRestored: true,
      },
      hourAfterSliderInput: afterHour.hour,
      hourAfterArrowKey: afterKey.hour,
      clockAfter,
      clockAfterKey,
      presetClicks: PRESET_IDS,
      keyboardPreset: 'empire',
      togglesTested: QUALITY_TOGGLES.map(([key]) => key),
      autoTourToggled: true,
      resetViewClicked: true,
      escapeClosesSettings: true,
      accessibilitySmoke: true,
      final: { hour: finalState.hour, weather: pickWeather(finalState), dayCycle: finalState.dayCycle },
    };
    report.timingsMs.mainUi = Date.now() - started;
  } finally {
    await context.close().catch(() => undefined);
  }
}

/* ---------------------------------- Mobile flow ---------------------------- */

async function runMobileFlow(browser) {
  log('phase: mobile layout');
  const context = await browser.newContext({
    viewport: MOBILE,
    deviceScaleFactor: 1,
    isMobile: true,
    hasTouch: true,
  });
  context.setDefaultTimeout(ACTION_TIMEOUT);
  const started = Date.now();
  const page = await openPage(context, 'mobile', `${BASE_URL}/?ui=1&seed=20261227&still=1&hour=18.6&weather=partly`);

  try {
    const state = await getState(page);
    assertCoreState(state, 'mobile');
    assert.equal(state.interior, null, 'mobile view must open on the street');
    assert.equal(state.preset, 'seventh', 'mobile view must open on the 7th Avenue walk');
    assert.equal(state.weather.kind, 'partly', 'mobile still weather must be partly cloudy');
    await assertCanvasFullViewport(page, MOBILE, 'mobile');
    await waitLoadingGone(page);
    await settleFrames(page);

    const snap = await assertMinimalUi(page, 'mobile');
    assert.ok(snap.overflowX <= 2, `Mobile layout must not overflow horizontally (overflow ${snap.overflowX}px)`);
    log('mobile minimal UI passed');
    await shoot(page, '06-mobile.png');

    // The settings sheet opens from the gear, fits the screen and is fully labelled.
    await page.getByTestId('settings-toggle').click();
    await page.waitForFunction(
      () => {
        const p = document.getElementById('nyc-settings');
        if (!p || p.hidden) return false;
        const style = getComputedStyle(p);
        const rect = p.getBoundingClientRect();
        return Number(style.opacity) > 0.5 && rect.width > 0 && rect.height > 0;
      },
      undefined,
      { timeout: ACTION_TIMEOUT },
    );
    assert.equal(await page.getByTestId('settings-toggle').getAttribute('aria-expanded'), 'true', 'mobile gear must report aria-expanded="true"');
    const panelBox = await page.getByTestId('settings-panel').boundingBox();
    assert.ok(panelBox, 'mobile settings panel must have a box');
    assert.ok(
      panelBox.x >= -1 && panelBox.x + panelBox.width <= MOBILE.width + 1 && panelBox.y >= -1 && panelBox.y + panelBox.height <= MOBILE.height + 1,
      `mobile settings panel must fit inside the viewport (got ${JSON.stringify(panelBox)})`,
    );
    const unnamed = await collectUnnamedControls(page);
    assert.deepEqual(unnamed, [], `mobile settings controls without accessible names: ${unnamed.join(' | ')}`);
    assert.ok(await locatorVisible(page.getByTestId('hour-slider')), 'hour slider must be visible in the mobile sheet');
    assert.ok(await locatorVisible(page.getByTestId('weather-select')), 'weather select must be visible in the mobile sheet');

    // Close with the close button.
    await page.getByTestId('settings-close').click();
    await page.waitForFunction(
      () => {
        const p = document.getElementById('nyc-settings');
        return Boolean(p && (p.hidden || getComputedStyle(p).display === 'none'));
      },
      undefined,
      { timeout: ACTION_TIMEOUT },
    );
    assert.equal(await page.getByTestId('settings-toggle').getAttribute('aria-expanded'), 'false', 'mobile gear must report aria-expanded="false" after closing');
    const afterClose = await readUiSnapshot(page);
    assert.deepEqual(afterClose.visibleTestIds, ['settings-toggle'], 'only the gear may remain visible on mobile after closing settings');

    report.mobile = {
      viewport: MOBILE,
      stats: pickStats(state),
      horizontalOverflowPx: snap.overflowX,
      gear: snap.gear,
      settingsPanel: panelBox,
      minimalUi: true,
      durationMs: Date.now() - started,
    };
    log('mobile layout passed');
  } finally {
    await context.close().catch(() => undefined);
  }
}

async function main() {
  await ensureServerReachable();
  const browser = await launchBrowser();
  let failure = null;

  try {
    if (process.env.VERIFY_SKIP_STILLS !== '1') {
      const stillContext = await browser.newContext({ viewport: DESKTOP, deviceScaleFactor: 1 });
      stillContext.setDefaultTimeout(ACTION_TIMEOUT);
      try {
        const started = Date.now();
        await runStillShots(stillContext);
        report.timingsMs.stillShots = Date.now() - started;
      } finally {
        await stillContext.close().catch(() => undefined);
      }
    }

    if (process.env.VERIFY_SKIP_MAIN !== '1') {
      await runMainUiFlow(browser);
      await runMobileFlow(browser);
    }

    const uniqueErrors = dedupe(diagnostics.errors);
    if (uniqueErrors.length > 0) {
      throw new Error(
        `Browser reported ${uniqueErrors.length} error(s):\n` + uniqueErrors.slice(0, 12).join('\n'),
      );
    }
  } catch (error) {
    failure = error;
  } finally {
    await browser.close().catch(() => undefined);
  }

  const uniqueErrors = dedupe(diagnostics.errors);
  const uniqueWarnings = dedupe(diagnostics.warnings);
  report.ok = failure === null;
  report.durationMs = Date.now() - T0;
  report.timingsMs.total = report.durationMs;
  report.errors = uniqueErrors;
  report.warnings = uniqueWarnings;
  report.screenshots.sort((a, b) => a.file.localeCompare(b.file));
  if (failure) {
    report.failure = {
      message: normalize(failure?.message || failure),
      stack: String(failure?.stack || '')
        .split('\n')
        .slice(0, 8)
        .join('\n'),
    };
  }

  console.log(JSON.stringify(report, null, 2));
  process.exit(failure ? 1 : 0);
}

await main();
