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
  window.__LR.triggerScare('jumpscare');
  // Hold the overlay open: the real timer removes it, and the software renderer needs ~2 s per frame.
  window.__holdScare = window.setInterval(() => {
    const js = document.querySelector('#jumpscare');
    if (!js) return;
    js.classList.remove('hidden');
    js.classList.add('active');
    js.style.animation = 'none';
    const img = document.querySelector('#js-img');
    if (img) {
      img.style.animation = 'none';
      img.style.opacity = '1';
      img.style.transform = 'scale(1.08)';
    }
    const glitch = js.querySelector('.js-glitch');
    if (glitch) glitch.style.animation = 'none';
  }, 16);
});
await page.waitForTimeout(300);
console.log('jumpscare ms', await shot(page, '32-jumpscare'));
await page.evaluate(() => clearInterval(window.__holdScare));
reportLogs(logs);
await browser.close();
