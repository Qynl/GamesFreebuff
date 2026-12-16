// High-quality evidence for the LiDAR pulse in two different themed rooms.
// Usage: node scripts/shots-pulse.mjs
import fs from 'node:fs';
import { openGame, shot, snap, reportLogs, OUT } from './harness.mjs';

async function solidShot(page, name, minBytes = 1000000, onRetry = null) {
  for (let i = 0; i < 4; i++) {
    const ms = await shot(page, name);
    const size = fs.statSync(`${OUT}/${name}.png`).size;
    if (size > minBytes) return `${ms} ms, ${Math.round(size / 1024)} KiB (try ${i + 1})`;
    console.log(`retry ${name}: only ${size} bytes (need > ${minBytes})`);
    if (onRetry) await onRetry();
    else {
      await page.waitForTimeout(200);
      await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
    }
  }
  return 'used last attempt';
}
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

const { browser, page, logs } = await openGame({
  params: 'adaptive=0&mute=1&seed=BLACKWATER-01&quality=high',
  width: 1280,
  height: 720,
});
await page.waitForTimeout(2400);
await page.click('#btn-start');
await page.waitForFunction(() => window.__LR.snapshot().phase === 'playing', null, { timeout: 90000 });
await page.waitForTimeout(900);
const rooms = await page.evaluate(() => window.__LR.layout.roomList.map((r) => ({ id: r.id, name: r.name, theme: r.theme, wx: r.wx, wz: r.wz })));
const hydro = rooms.find((r) => r.theme === 'hydro');
const chapel = rooms.find((r) => r.theme === 'chapel');

for (const [key, room] of [['hydro', hydro], ['chapel', chapel]]) {
  await page.evaluate(() => window.__LR.debug.clearPulse());
  await page.evaluate((r) => window.__LR.teleport(r.wx, r.wz, 0), room);
  await page.waitForTimeout(700);
  await page.evaluate((r) => window.__LR.lookAt(r.wx, 1.45, r.wz + 2.4), room);
  await page.keyboard.press('q');
  await page.waitForTimeout(420);
  await freeze(page);
  console.log(key, JSON.stringify(await page.evaluate(() => ({ room: window.__LR.snapshot().room, surveyed: window.__LR.snapshot().surveyedRooms, pulse: window.__LR.snapshot().pulseActive }))));
  console.log(`after-pulse-${key}`, await solidShot(page, `after-pulse-${key}`, 1000000, async () => { await unfreeze(page); await freeze(page); }));
  await unfreeze(page);
}
console.log('final', JSON.stringify((await snap(page)).surveyedRooms));
reportLogs(logs);
await browser.close();
