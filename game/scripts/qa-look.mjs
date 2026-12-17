// In-browser mouse-look guard QA: pointer-lock spike rejection, accepted motion, queue cap and drain.
// Usage: node scripts/qa-look.mjs   (uses the real rendered page at low quality)
import { openGame, reportLogs } from './harness.mjs';

const { browser, page, logs } = await openGame({
  params: 'adaptive=0&mute=1&seed=BLACKWATER-01&quality=low',
  width: 960,
  height: 540,
});
let failures = 0;
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ' · ' + detail : ''}`);
  if (!ok) failures++;
};
const waitFor = async (fn, timeout = 30000, arg = null) => page.waitForFunction(fn, arg, { timeout, polling: 100 });
const raf = (n = 1) => page.evaluate((count) => new Promise((res) => {
  let k = 0;
  const step = () => (++k >= count ? res(1) : requestAnimationFrame(step));
  requestAnimationFrame(step);
}), n);

await waitFor(() => window.__LR.snapshot().phase === 'title');
await page.waitForTimeout(500);
await page.click('#btn-start');
await waitFor(() => window.__LR.snapshot().phase === 'playing', 60000);
await page.waitForTimeout(700);
let locked = await page.evaluate(() => document.pointerLockElement === document.querySelector('#scene'));
if (!locked) {
  await page.mouse.click(480, 300);
  await page.waitForTimeout(400);
  locked = await page.evaluate(() => document.pointerLockElement === document.querySelector('#scene'));
}
check('pointer lock engages on start in headless Chromium', locked);
if (!locked) {
  reportLogs(logs);
  console.log('FAILURES', failures);
  await browser.close();
  process.exit(1);
}
await page.waitForTimeout(180);
const move = (dx, dy) => page.evaluate(([mx, my]) => {
  const ev = new MouseEvent('mousemove', { bubbles: true });
  Object.defineProperty(ev, 'movementX', { value: mx });
  Object.defineProperty(ev, 'movementY', { value: my });
  document.dispatchEvent(ev);
}, [dx, dy]);
const state = () => page.evaluate(() => {
  const s = window.__LR.snapshot();
  return { yaw: s.position?.yaw ?? 0, pitch: s.position?.pitch ?? 0, look: s.look };
});

const a = await state();
await move(900, 0);
await raf(2);
const b = await state();
check('single 900 px spike is rejected', b.look.rejected === a.look.rejected + 1, `rejected ${a.look.rejected} -> ${b.look.rejected}`);
check('rejected spike does not move the view', Math.abs(b.yaw - a.yaw) < 0.002, `yaw ${a.yaw} -> ${b.yaw}`);

await move(0, 700);
await raf(2);
const c = await state();
check('vertical 700 px spike is rejected', c.look.rejected === b.look.rejected + 1 && Math.abs(c.pitch - b.pitch) < 0.002);

await move(60, 0);
await raf(1);
const d = await state();
check('normal 60 px move is accepted and queued', d.look.accepted === c.look.accepted + 1 && d.look.buffered > 0, `buffered ${d.look.buffered.toFixed(1)} px`);
await raf(8);
const e = await state();
check('accepted move turns the view', Math.abs(e.yaw - c.yaw) > 0.02, `yaw ${c.yaw} -> ${e.yaw}`);
check('queue drains to zero after smoothing', e.look.buffered === 0, `buffered ${e.look.buffered.toFixed(2)} px`);

// Burst: 30 events x 20 px = 600 px; the queue must cap at 360 px.
for (let i = 0; i < 30; i++) await move(20, 0);
const f = await state();
check('burst queue is capped at 360 px', f.look.buffered > 300 && f.look.buffered <= 360.5, `buffered ${f.look.buffered.toFixed(1)} px`);
await raf(10);
const g = await state();
check('burst drains to zero through the smoothing queue', g.look.buffered === 0, `yaw ${f.yaw} -> ${g.yaw}, buffered ${g.look.buffered.toFixed(2)}`);

// Pointer-lock loss clears queued motion.
await move(120, 0);
const h = await state();
await page.evaluate(() => document.exitPointerLock());
await waitFor(() => document.pointerLockElement === null, 10000);
await page.waitForTimeout(250);
const j = await state();
check('lock loss clears the look queue', j.look.buffered === 0, `buffered was ${h.look.buffered.toFixed(1)} px, now ${j.look.buffered.toFixed(1)} px`);

reportLogs(logs);
console.log('FAILURES', failures);
await browser.close();
process.exit(failures ? 1 : 0);
