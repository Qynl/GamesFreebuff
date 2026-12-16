// Visual review: the Still in view, locker interior, in-engine jumpscare frame.
import { openGame, shot, snap, reportLogs } from './harness.mjs';

const { browser, page, logs } = await openGame({
  params: 'adaptive=0&mute=1&seed=BLACKWATER-01&quality=medium',
  width: 1280,
  height: 720,
});
await page.waitForTimeout(2200);
await page.click('#btn-start');
await page.waitForFunction(() => window.__LR.snapshot().phase === 'playing', null, { timeout: 60000 });
await page.waitForTimeout(800);

await page.evaluate(() => {
  window.__LR.debug.completeBreaker();
  window.__LR.debug.completeBeacon(0);
  window.__LR.debug.completeBeacon(1);
  window.__LR.debug.setStillActive(true, 2);
  window.__LR.debug.placeStillAhead(5.2, 'stalk', 2);
});
await page.waitForTimeout(1200);
await page.evaluate(() => {
  const st = window.__LR.snapshot().still;
  window.__LR.lookAt(st.x, 1.7, st.z);
});
await page.waitForTimeout(1200);
const s = await snap(page);
console.log('STILL', JSON.stringify(s.still));
console.log('still shot ms', await shot(page, '30-still'));

await page.evaluate(() => window.__LR.teleportTo('locker', 0));
await page.waitForFunction(() => window.__LR.snapshot().prompt?.id?.startsWith('locker:'), null, { timeout: 30000 });
await page.keyboard.press('e');
await page.waitForFunction(() => window.__LR.snapshot().position?.hidden === true, null, { timeout: 30000 });
await page.waitForTimeout(500);
console.log('locker shot ms', await shot(page, '31-locker'));
await page.keyboard.press('e');
await page.waitForTimeout(500);

await page.evaluate(() => {
  // Hold the in-engine scare at mid-lunge: the software renderer needs ~2 s per frame.
  window.__LR.debug.setStillActive(false);
  window.__LR.teleportTo('spawn');
  window.__LR.triggerScare('jumpscare');
  window.__LR.debug.holdScare(0.42);
});
await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
await page.waitForTimeout(300);
console.log('jumpscare shot ms', await shot(page, '32-jumpscare'));
await page.evaluate(() => window.__LR.debug.holdScare(null));

reportLogs(logs);
await browser.close();
