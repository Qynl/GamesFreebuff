import { openGame, shot, reportLogs } from './harness.mjs';
const { browser, page, logs } = await openGame({ params: 'adaptive=0&mute=1&seed=BLACKWATER-01&quality=medium', width: 1280, height: 720 });
await page.waitForTimeout(2200);
await page.click('#btn-start');
await page.waitForFunction(() => window.__LR.snapshot().phase === 'playing', null, { timeout: 60000 });
await page.waitForTimeout(800);
await page.evaluate(() => window.__LR.teleportTo('locker', 0));
await page.waitForFunction(() => window.__LR.snapshot().prompt?.id?.startsWith('locker:'), null, { timeout: 30000 });
await page.keyboard.press('e');
await page.waitForFunction(() => window.__LR.snapshot().position?.hidden === true, null, { timeout: 30000 });
await page.waitForTimeout(500);
console.log('locker ms', await shot(page, '31-locker'));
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
console.log('jumpscare ms', await shot(page, '32-jumpscare'));
await page.evaluate(() => window.__LR.debug.holdScare(null));
reportLogs(logs);
await browser.close();
