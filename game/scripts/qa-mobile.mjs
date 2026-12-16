// Mobile layout + touch controls QA (390x844, coarse pointer).
import { openGame, shot, snap, reportLogs } from './harness.mjs';
const { browser, page, logs } = await openGame({
  params: 'adaptive=0&mute=1&seed=BLACKWATER-01&quality=low',
  width: 390,
  height: 844,
  touch: true,
  mobile: true,
});
let failures = 0;
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ' · ' + detail : ''}`);
  if (!ok) failures++;
};
const waitFor = async (fn, timeout = 45000, arg = null) => page.waitForFunction(fn, arg, { timeout, polling: 100 });
const overflow = () => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
await page.waitForTimeout(2400);
check('mobile title visible', await page.isVisible('#title'));
check('title no horizontal overflow', (await overflow()) <= 1, `${await overflow()}px`);
await shot(page, '63-mobile-title');
await page.tap('#btn-start');
await waitFor(() => window.__LR.snapshot().phase === 'playing', 60000);
await page.waitForTimeout(900);
const s1 = await snap(page);
check('touch controls visible', await page.isVisible('#touch'));
check('touch controls exposed to assistive tech', (await page.getAttribute('#touch', 'aria-hidden')) === 'false');
check('touch detected', s1.touch === true);
check('game no horizontal overflow', (await overflow()) <= 1, `${await overflow()}px`);
const btns = await page.evaluate(() => [...document.querySelectorAll('.touch-btn')].map((b) => { const r = b.getBoundingClientRect(); return { label: b.textContent, ok: r.left >= 0 && r.top >= 0 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1 }; }));
check('touch buttons inside viewport', btns.every((b) => b.ok), btns.map((b) => `${b.label}:${b.ok}`).join(' '));
await shot(page, '64-mobile-game');
const before = await snap(page);
const touchCenter = (name) => page.evaluate((n) => {
  const b = document.querySelector(`[data-touch="${n}"]`);
  const r = b.getBoundingClientRect();
  return [r.x + r.width / 2, r.y + r.height / 2];
}, name);
let pt = await touchCenter('pulse');
await page.touchscreen.tap(pt[0], pt[1]);
await page.waitForTimeout(700);
const after = await snap(page);
check('touch pulse works', after.pulsesFired === before.pulsesFired + 1, `${before.pulsesFired} -> ${after.pulsesFired}`);
pt = await touchCenter('map');
await page.touchscreen.tap(pt[0], pt[1]);
await waitFor(() => window.__LR.modal === 'map');
check('touch map opens', true);
const mapOverflow = await page.evaluate(() => { const p = document.querySelector('#modal-panel'); return p ? p.scrollWidth - p.clientWidth : -1; });
check('map fits mobile panel', mapOverflow <= 1, `${mapOverflow}px`);
await shot(page, '65-mobile-map');
await page.evaluate(() => window.__LR.closeModal());
await page.waitForTimeout(500);
check('map closes', (await snap(page)).modal === null);
reportLogs(logs);
console.log('FAILURES', failures);
await browser.close();
process.exit(failures ? 1 : 0);
