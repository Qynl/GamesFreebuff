// The Still, lockers, jumpscare and failure ending QA.
import { openGame, shot, snap, reportLogs } from './harness.mjs';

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
const waitSim = async (seconds, timeout = 60000) => {
  const start = await page.evaluate(() => window.__LR.snapshot().simNow);
  await page.waitForFunction((t) => window.__LR.snapshot().simNow >= t, start + seconds, { timeout, polling: 100 });
};
const waitFor = async (fn, timeout = 60000, arg = null) => {
  await page.waitForFunction(fn, arg, { timeout, polling: 100 });
};
const state = () => snap(page);

await page.waitForTimeout(2200);
await page.click('#btn-start');
await waitFor(() => window.__LR.snapshot().phase === 'playing');
await page.waitForTimeout(800);

// Locker hide / exit.
await page.evaluate(() => window.__LR.teleportTo('locker', 0));
await waitFor(() => window.__LR.snapshot().prompt?.id?.startsWith('locker:'));
await page.keyboard.press('e');
await waitFor(() => window.__LR.snapshot().position?.hidden === true);
let s = await state();
check('locker hides player', s.position.hidden === true);
check('locker overlay visible', await page.isVisible('#locker-view'));
await shot(page, '50-locker');
await page.keyboard.press('e');
await waitFor(() => window.__LR.snapshot().position?.hidden === false);
check('locker exit works', (await state()).position.hidden === false);

// Wake the Still and stage it in view.
await page.evaluate(() => {
  window.__LR.debug.completeBreaker();
  window.__LR.debug.completeBeacon(0);
  window.__LR.debug.completeBeacon(1);
  window.__LR.debug.setStillActive(true, 2);
  window.__LR.debug.placeStillAhead(5.2, 'stalk', 2);
});
await waitFor(() => window.__LR.snapshot().still?.visible === true);
await page.waitForTimeout(800);
s = await state();
check('Still becomes visible', s.still?.visible === true, `${s.still?.distance} m / ${s.still?.state}`);
await shot(page, '51-still');

// Gaze freezes it.
await page.evaluate(() => {
  const st = window.__LR.snapshot().still;
  window.__LR.lookAt(st.x, 1.7, st.z);
});
await waitSim(1.0);
const gazeA = await state();
await waitSim(1.2);
const gazeB = await state();
const freezeDist = Math.hypot(gazeB.still.x - gazeA.still.x, gazeB.still.z - gazeA.still.z);
check('gaze freezes the Still', freezeDist < 0.08, `moved ${freezeDist.toFixed(3)} m, observed ${gazeB.still.observed}`);

// Pulse stuns / displaces it.
await page.evaluate(() => window.__LR.pulse());
await page.waitForTimeout(1200);
await waitFor(() => {
  const st = window.__LR.snapshot().still;
  return st && (st.state === 'stunned' || st.distance > 6.5);
}, 30000).catch(() => {});
s = await state();
check('pulse disrupts the Still', s.still?.state === 'stunned' || s.still?.distance > 6.5, `${s.still?.state} / ${s.still?.distance} m`);

// Actual attack path: reset the stun, put it close, look away, let it close.
await page.evaluate(() => {
  window.__LR.debug.setStillActive(true, 3);
  window.__LR.debug.placeStillAhead(2.6, 'chase', 3);
  window.__LR.debug.setComposure(60);
  const p = window.__LR.snapshot().position;
  window.__LR.setLook(p.yaw + Math.PI, 0);
});
await waitFor(() => window.__LR.snapshot().composure <= 20 || window.__LR.snapshot().phase === 'ended', 120000).catch(() => {});
s = await state();
check('Still attack drains composure', s.composure <= 20 || s.phase === 'ended', `composure ${s.composure}, phase ${s.phase}, still ${s.still?.state} ${s.still?.distance}m`);
const jsClass = await page.evaluate(() => {
  window.__LR.triggerScare('jumpscare');
  return document.querySelector('#jumpscare')?.className ?? '';
});
check('jumpscare overlay activates', jsClass.includes('active') && !jsClass.includes('hidden'), jsClass);

// Hold the in-engine scare frame for a visual check; remove the world Still so only the scare rig shows.
await page.evaluate(() => {
  // Remove the world Still and stand in the open intake room so the scare rig is not hidden by a wall.
  window.__LR.debug.setStillActive(false);
  window.__LR.teleportTo('spawn');
  window.__LR.setLook(window.__LR.snapshot().position.yaw, 0);
  window.__LR.debug.holdScare(0.42);
});
// Wait two real frames so the held in-engine scare is drawn on the canvas before capture.
await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
await page.waitForTimeout(200);
await shot(page, '52-jumpscare');
await page.evaluate(() => window.__LR.debug.holdScare(null));

// Failure ending.
await page.evaluate(() => {
  window.__LR.debug.setComposure(5);
  window.__LR.triggerScare('attack');
});
await waitFor(() => window.__LR.snapshot().phase === 'ended', 90000);
s = await state();
check('zero composure ends run', s.phase === 'ended');
check('failure summary opens', s.modal === 'summary');
const summary = await page.evaluate(() => ({
  title: document.querySelector('.summary-title')?.textContent,
  failed: document.querySelector('.summary-title')?.classList.contains('failed'),
  rank: document.querySelector('.summary-rank b')?.textContent,
}));
console.log('FAILURE SUMMARY', JSON.stringify(summary));
check('failure title', summary.title === 'Composure Lost', summary.title ?? 'missing');
check('failure styling', summary.failed === true);
await shot(page, '23-failure');

reportLogs(logs);
console.log('FAILURES', failures);
await browser.close();
process.exit(failures ? 1 : 0);
