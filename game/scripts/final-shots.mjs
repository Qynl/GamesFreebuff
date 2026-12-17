// Final high-quality evidence frames for the visual overhaul. Usage: LR_Q=high node scripts/final-shots.mjs
// Writes title-high.png, start-high.png, pulse-hydro.png, still-dorm.png, still-close.png into OUT.
import fs from 'node:fs';
import { openGame, shot, reportLogs, OUT } from './harness.mjs';

const quality = process.env.LR_Q || 'high';
const raf2 = (page) => page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
const freeze = async (page) => {
  await raf2(page);
  await page.evaluate(() => {
    window.__LR.debug.clearDread();
    window.__LR.debug.freezeSim(true);
  });
  await page.waitForTimeout(200);
  await raf2(page);
};
const unfreeze = async (page) => {
  await page.evaluate(() => window.__LR.debug.freezeSim(false));
  await page.waitForTimeout(150);
  await raf2(page);
};
async function cap(page, name, minBytes = 250000) {
  for (let i = 0; i < 2; i++) {
    const t = Date.now();
    await shot(page, name);
    const size = fs.statSync(`${OUT}/${name}.png`).size;
    if (size > minBytes) return `${Date.now() - t} ms, ${Math.round(size / 1024)} KiB`;
    console.log(`retry ${name}: only ${size} bytes`);
    await raf2(page);
  }
  return 'last attempt';
}

const { browser, page, logs, readyMs } = await openGame({
  params: `adaptive=0&mute=1&seed=BLACKWATER-01&quality=${quality}`,
  width: 1280,
  height: 720,
});
console.log('readyMs', readyMs);
await page.waitForTimeout(2400);
console.log('title-high', await cap(page, 'title-high'));
await page.click('#btn-start').catch(() => {});
await page.evaluate(() => window.__LR.start());
await page.waitForFunction(() => window.__LR.snapshot().phase === 'playing', null, { timeout: 90000 });
await page.waitForTimeout(2200);
await freeze(page);
console.log('start-high', await cap(page, 'start-high'));
console.log('start-snap', JSON.stringify(await page.evaluate(() => {
  const s = window.__LR.snapshot();
  return { room: s.room, render: s.render, world: { triangles: s.world.triangles, activeLights: s.world.activeLights, activeShadowLights: s.world.activeShadowLights, colliders: s.world.colliders } };
})));
await unfreeze(page);

const rooms = await page.evaluate(() => window.__LR.layout.roomList.map((r) => ({ id: r.id, name: r.name, theme: r.theme })));
const hydro = rooms.find((x) => x.theme === 'hydro') || rooms[0];
await page.evaluate((id) => window.__LR.debug.viewRoom(id, 0, 0), hydro.id);
await page.waitForTimeout(1500);
await page.keyboard.press('q');
await page.waitForTimeout(280);
await freeze(page);
console.log('pulse-hydro', await cap(page, 'pulse-hydro'));
console.log('pulse-snap', JSON.stringify(await page.evaluate(() => {
  const s = window.__LR.snapshot();
  return { pulseActive: s.pulseActive, pulseFlash: s.pulseFlash, surveyed: s.surveyed, points: s.render?.points };
})));
await unfreeze(page);

const dorm = rooms.find((x) => x.theme === 'dorm') || rooms[0];
for (const [dist, file] of [[5.2, 'still-dorm'], [3.0, 'still-close']]) {
  await page.evaluate((id) => window.__LR.debug.viewRoom(id, 0, 0), dorm.id);
  await page.waitForTimeout(1200);
  await page.evaluate((d) => {
    window.__LR.debug.setStillActive(true, 2);
    window.__LR.debug.placeStillAhead(d, 'stalk', 2);
  }, dist);
  await page.waitForTimeout(1300);
  await page.evaluate(() => {
    const st = window.__LR.snapshot().still;
    if (st) window.__LR.lookAt(st.x, 1.65, st.z);
    window.__LR.debug.setStillRim(0.85);
  });
  await page.waitForTimeout(1300);
  await freeze(page);
  console.log(file, await cap(page, file));
  await unfreeze(page);
}
await page.evaluate(() => {
  window.__LR.debug.setStillRim(null);
  window.__LR.debug.setStillActive(false);
});
reportLogs(logs);
await browser.close();
