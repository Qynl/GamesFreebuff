// Captures candidate hub card frames: calm corridor, LiDAR pulse, and a close Still.
import { openGame, shot, snap, reportLogs } from './harness.mjs';
const { browser, page, logs } = await openGame({ params: 'adaptive=0&mute=1&seed=BLACKWATER-01&quality=medium', width: 1280, height: 720 });
await page.waitForTimeout(2200);
await page.click('#btn-start');
await page.waitForFunction(() => window.__LR.snapshot().phase === 'playing', null, { timeout: 60000 });
await page.waitForTimeout(900);
await page.evaluate(() => window.__LR.teleportTo('breaker'));
await page.waitForTimeout(900);
console.log('a ms', await shot(page, 'card-a'));
await page.keyboard.press('q');
await page.waitForTimeout(180);
console.log('b ms', await shot(page, 'card-b'));
const sp = await snap(page);
console.log('pulse', sp.pulseActive, sp.pulsesFired);
await page.evaluate(() => {
  window.__LR.debug.completeBreaker();
  window.__LR.debug.setStillActive(true, 3);
  window.__LR.debug.placeStillAhead(4.2, 'chase', 3);
});
await page.waitForTimeout(700);
await page.evaluate(() => {
  const st = window.__LR.snapshot().still;
  window.__LR.lookAt(st.x, 1.95, st.z);
});
await page.waitForTimeout(700);
console.log('c ms', await shot(page, 'card-c'));
console.log('still', JSON.stringify((await snap(page)).still));
reportLogs(logs);
await browser.close();
