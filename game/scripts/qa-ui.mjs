// Title modals, settings persistence, seed rebuild, pause settings flow.
import { openGame, shot, snap, reportLogs } from './harness.mjs';

const { browser, page, logs } = await openGame({
  params: 'adaptive=0&mute=1&seed=BLACKWATER-01&quality=medium',
  width: 1280,
  height: 720,
});
let failures = 0;
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ' · ' + detail : ''}`);
  if (!ok) failures++;
};
const waitFor = async (fn, timeout = 30000, arg = null) => page.waitForFunction(fn, arg, { timeout, polling: 100 });
// Software WebGL can drop below 1 FPS at medium/high, so Playwright's stability wait can time out on static buttons.
const click = (sel) => page.locator(sel).first().click({ force: true, timeout: 60000 });

await page.waitForTimeout(2300);
check('boot overlay hidden', await page.evaluate(() => document.querySelector('#boot')?.classList.contains('hidden')));
check('title visible', await page.isVisible('#title'));
const caseMeta = await page.evaluate(() => ({
  boot: document.querySelector('#boot-build')?.textContent ?? '',
  title: document.querySelector('#title-case')?.textContent?.trim() ?? '',
}));
check('boot case matches title case', caseMeta.title.length > 0 && caseMeta.boot.includes(`CASE ${caseMeta.title}`), `${caseMeta.boot} / title ${caseMeta.title}`);
const titleSeedStart = await page.evaluate(() => window.__LR.snapshot().titleSeed);
await shot(page, '40-title');

// Field manual.
await page.click('#btn-title-help');
await waitFor(() => window.__LR.modal === 'help');
check('field manual opens', true);
await shot(page, '41-manual');
await page.evaluate(() => window.__LR.closeModal());
await waitFor(() => window.__LR.modal === null);

// Settings: change quality, reduced flashes, HUD scale; verify persistence.
await page.click('#btn-title-settings');
await waitFor(() => window.__LR.modal === 'settings');
check('settings opens', true);
await page.waitForTimeout(250);
const dialogMeta = await page.evaluate(() => {
  const panel = document.querySelector('#modal-panel');
  return { label: panel?.getAttribute('aria-label') ?? '', focusInside: !!panel?.contains(document.activeElement) };
});
check('modal has accessible name', dialogMeta.label.length > 2, dialogMeta.label);
let trapped = true;
for (let i = 0; i < 10; i++) {
  await page.keyboard.press('Tab');
  const inside = await page.evaluate(() => document.querySelector('#modal-panel')?.contains(document.activeElement) ?? false);
  if (!inside) trapped = false;
}
check('modal keeps keyboard focus inside', trapped, dialogMeta.focusInside ? 'focus starts inside' : 'focus starts outside');
await click('[data-seg="quality"][data-val="low"]');
await click('[data-setting="reducedFlashes"]');
await page.evaluate(() => {
  const el = document.querySelector('[data-setting="hudScale"]');
  el.value = '1.15';
  el.dispatchEvent(new Event('input', { bubbles: true }));
});
await page.waitForTimeout(300);
const settings = await page.evaluate(() => {
  const raw = localStorage.getItem('last-return.save.v1');
  return raw ? JSON.parse(raw).settings : null;
});
check('quality setting applies', settings?.quality === 'low', settings?.quality);
check('reduced flashes applies', settings?.reducedFlashes === true);
check('HUD scale applies', Math.abs((settings?.hudScale ?? 0) - 1.15) < 0.01, String(settings?.hudScale));
const hudScaleVar = await page.evaluate(() => getComputedStyle(document.querySelector('#hud')).getPropertyValue('--hud-scale').trim());
check('HUD scale variable set', hudScaleVar === '1.15', hudScaleVar);
await shot(page, '42-settings');
await page.evaluate(() => window.__LR.closeModal());
await waitFor(() => window.__LR.modal === null);

// Archive (empty in a fresh context).
await page.click('#btn-title-archive');
await waitFor(() => window.__LR.modal === 'archive');
check('archive opens', true);
const lockedCount = await page.locator('.archive-entry.locked').count();
check('archive lists locked slots', lockedCount > 0, `${lockedCount} slots`);
await shot(page, '43-archive');
await page.evaluate(() => window.__LR.closeModal());
await waitFor(() => window.__LR.modal === null);

// Seed rebuild.
await page.fill('#seed-input', 'NIGHT-SHIFT-99');
await page.press('#seed-input', 'Enter');
await waitFor(() => window.__LR.snapshot().titleSeed === 'NIGHT-SHIFT-99' && window.__LR.snapshot().seed === 'NIGHT-SHIFT-99', 45000);
const s1 = await snap(page);
check('seed rebuilds site', s1.titleSeed === 'NIGHT-SHIFT-99', `${s1.siteName} / ${s1.seed}`);
check('seed changed', titleSeedStart !== 'NIGHT-SHIFT-99');

// Mode select and start.
await click('[data-mode="deep"]');
check('mode button activates', await page.evaluate(() => document.querySelector('.mode-btn.active')?.dataset.mode === 'deep'));
await click('#btn-start');
await waitFor(() => window.__LR.snapshot().phase === 'playing', 60000);
await page.waitForTimeout(700);
let s2 = await snap(page);
check('deep mode starts', s2.mode === 'deep', s2.mode);
check('rebuild used low quality', s2.render.quality === 'low', s2.render.quality);

// Pause -> settings -> back -> resume.
await page.keyboard.press('Escape');
await waitFor(() => window.__LR.modal === 'pause');
check('pause opens', true);
await click('[data-action="pause-settings"]');
await waitFor(() => window.__LR.modal === 'settings');
check('pause settings opens', true);
const beforeQuality = await snap(page);
await click('[data-seg="quality"][data-val="high"]');
await page.waitForTimeout(600);
const afterQuality = await snap(page);
check(
  'quality switch applies high-tier lighting effects in place',
  afterQuality.render.quality === 'high' &&
    afterQuality.render.effects?.ao === true &&
    afterQuality.render.effects?.bloom > beforeQuality.render.effects?.bloom &&
    afterQuality.render.effects?.halation > beforeQuality.render.effects?.halation &&
    afterQuality.world.activeShadowLights >= 1 &&
    afterQuality.world.triangles === beforeQuality.world.triangles &&
    afterQuality.surveyed === beforeQuality.surveyed,
  `${beforeQuality.render.quality} ao=${beforeQuality.render.effects?.ao} shadowSpots=${beforeQuality.world.activeShadowLights} -> ${afterQuality.render.quality} ao=${afterQuality.render.effects?.ao} shadowSpots=${afterQuality.world.activeShadowLights}, triangles ${afterQuality.world.triangles}`,
);
check(
  'no point cloud rendered on any quality tier',
  beforeQuality.render.points === 0 && afterQuality.render.points === 0,
  `low ${beforeQuality.render.points} pts, high ${afterQuality.render.points} pts`,
);
await page.evaluate(() => window.__LR.closeModal());
await waitFor(() => window.__LR.modal === 'pause');
check('settings returns to pause', true);
await click('[data-action="pause-resume"]');
await waitFor(() => window.__LR.modal === null);
await page.waitForTimeout(400);
s2 = await snap(page);
check('resume returns to play', s2.phase === 'playing' && s2.modal === null);

// Pause -> title keeps settings.
await page.keyboard.press('Escape');
await waitFor(() => window.__LR.modal === 'pause');
await click('[data-action="pause-title"]');
await waitFor(() => window.__LR.snapshot().phase === 'title', 45000);
check('return to title works', (await snap(page)).phase === 'title');
const persisted = await page.evaluate(() => JSON.parse(localStorage.getItem('last-return.save.v1') || '{}').settings?.quality);
check('settings persist across runs', persisted === 'high', persisted);

reportLogs(logs);
console.log('FAILURES', failures);
await browser.close();
process.exit(failures ? 1 : 0);
