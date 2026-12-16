// Visual evidence for the score / soundscape / atmosphere pass (high quality, 1280x720).
// Usage: AV_SET=title|rooms|scare|summary node scripts/shots-av.mjs
import fs from 'node:fs';
import { openGame, shot, reportLogs, OUT } from './harness.mjs';

const set = process.env.AV_SET || 'title';
const raf2 = (page) => page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
const freeze = async (page) => {
  await raf2(page);
  await page.evaluate(() => {
    window.__LR.debug.clearDread();
    window.__LR.debug.freezeSim(true);
  });
  await page.waitForTimeout(250);
  await raf2(page);
};
const unfreeze = async (page) => {
  await page.evaluate(() => window.__LR.debug.freezeSim(false));
  await page.waitForTimeout(150);
  await raf2(page);
};
async function solidShot(page, name, minBytes = 900000) {
  for (let i = 0; i < 3; i++) {
    const ms = await shot(page, name);
    const size = fs.statSync(`${OUT}/${name}.png`).size;
    if (size > minBytes) return `${ms} ms, ${Math.round(size / 1024)} KiB`;
    console.log(`retry ${name}: only ${size} bytes`);
    await raf2(page);
  }
  return 'used last attempt';
}

const { browser, page, logs } = await openGame({
  params: 'adaptive=0&mute=1&seed=BLACKWATER-01&quality=high',
  width: 1280,
  height: 720,
});
await page.waitForTimeout(2400);

if (set === 'title') {
  console.log('av-title', await solidShot(page, 'av-title', 500000));
  // Trigger the title apparition now instead of waiting for its timer (sim time is slow on SwiftShader).
  await page.evaluate(() => window.__LR.debug.titleGhost());
  await page.waitForFunction(() => (window.__LR.snapshot().world?.ghosts ?? 0) > 0, null, { timeout: 60000, polling: 100 });
  await page.waitForTimeout(600);
  console.log('title ghosts', await page.evaluate(() => window.__LR.snapshot().world?.ghosts));
  console.log('av-title-ghost', await solidShot(page, 'av-title-ghost', 500000));
} else {
  await page.evaluate(() => document.querySelector('#btn-start')?.click());
  await page.waitForFunction(() => window.__LR.snapshot().phase === 'playing', null, { timeout: 90000 });
  await page.waitForTimeout(900);
  const rooms = await page.evaluate(() => window.__LR.layout.roomList.map((r) => ({ id: r.id, name: r.name, theme: r.theme, wx: r.wx, wz: r.wz })));
  const hydro = rooms.find((r) => r.theme === 'hydro');
  const chapel = rooms.find((r) => r.theme === 'chapel');
  const dorm = rooms.find((r) => r.theme === 'dorm');

  if (set === 'rooms') {
    console.log('av-start', await solidShot(page, 'av-start', 500000));
    await page.evaluate((r) => window.__LR.teleport(r.wx, r.wz, 0), hydro);
    await page.waitForTimeout(700);
    await page.evaluate((r) => window.__LR.lookAt(r.wx, 1.45, r.wz + 2.4), hydro);
    await page.keyboard.press('q');
    await page.waitForTimeout(420);
    await freeze(page);
    console.log('av-hydro-pulse', await solidShot(page, 'av-hydro-pulse', 500000));
    await unfreeze(page);
    await page.evaluate(() => window.__LR.debug.clearPulse());
    await page.evaluate((r) => window.__LR.teleport(r.wx, r.wz, 0), chapel);
    await page.waitForTimeout(700);
    await page.evaluate((r) => window.__LR.lookAt(r.wx, 1.45, r.wz + 2.4), chapel);
    await page.keyboard.press('q');
    await page.waitForTimeout(420);
    await freeze(page);
    console.log('av-chapel-pulse', await solidShot(page, 'av-chapel-pulse', 500000));
    await unfreeze(page);
  } else if (set === 'scare') {
    await page.evaluate(() => {
      window.__LR.debug.completeBreaker();
      window.__LR.debug.completeBeacon(0);
      window.__LR.debug.completeBeacon(1);
      window.__LR.debug.setStillActive(true, 2);
      window.__LR.debug.placeStillAhead(5.2, 'stalk', 2);
    });
    await page.waitForTimeout(900);
    await page.evaluate(() => {
      const st = window.__LR.snapshot().still;
      if (st) window.__LR.lookAt(st.x, 1.7, st.z);
    });
    await page.waitForTimeout(700);
    await freeze(page);
    console.log('av-still', await solidShot(page, 'av-still', 500000));
    await unfreeze(page);
    await page.evaluate(() => {
      window.__LR.debug.setStillActive(false);
      window.__LR.teleportTo('spawn');
      window.__LR.setLook(window.__LR.snapshot().position.yaw, 0);
      window.__LR.debug.holdScare(0.42);
    });
    await raf2(page);
    await page.waitForTimeout(200);
    console.log('av-jumpscare', await solidShot(page, 'av-jumpscare', 400000));
    await page.evaluate(() => window.__LR.debug.holdScare(null));
  } else if (set === 'summary') {
    await page.evaluate((r) => window.__LR.teleport(r.wx, r.wz, 0), dorm);
    await page.waitForTimeout(600);
    await page.evaluate(() => window.__LR.debug.finish(true));
    await page.waitForTimeout(900);
    console.log('av-summary', await solidShot(page, 'av-summary', 60000));
  }
}

reportLogs(logs);
await browser.close();
