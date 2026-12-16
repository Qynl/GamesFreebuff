// Visual evidence for the LiDAR / room-variety / scare pass (high quality, 1280x720).
// Captures: pulse in two different rooms, measured-room map, scripted apparition, theme event.
// Usage: node scripts/shots-pass5.mjs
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
const dorm = rooms.find((r) => r.theme === 'dorm');

// 1. Pulse in a hydroponics room.
await page.evaluate((r) => window.__LR.teleport(r.wx, r.wz, 0), hydro);
await page.waitForTimeout(700);
await page.evaluate((r) => window.__LR.lookAt(r.wx, 1.45, r.wz + 2.4), hydro);
await page.keyboard.press('q');
await page.waitForTimeout(420);
await freeze(page);
console.log('hydro', JSON.stringify(await page.evaluate(() => ({ room: window.__LR.snapshot().room, surveyed: window.__LR.snapshot().surveyedRooms, pulse: window.__LR.snapshot().pulseActive }))));
console.log('after-pulse-hydro', await solidShot(page, 'after-pulse-hydro', 1000000, async () => { await unfreeze(page); await freeze(page); }));
await unfreeze(page);

// 2. Pulse in a chapel room, after clearing the previous pulse.
await page.evaluate(() => window.__LR.debug.clearPulse());
await page.evaluate((r) => window.__LR.teleport(r.wx, r.wz, 0), chapel);
await page.waitForTimeout(700);
await page.evaluate((r) => window.__LR.lookAt(r.wx, 1.45, r.wz + 2.4), chapel);
await page.keyboard.press('q');
await page.waitForTimeout(420);
await freeze(page);
console.log('chapel', JSON.stringify(await page.evaluate(() => ({ room: window.__LR.snapshot().room, surveyed: window.__LR.snapshot().surveyedRooms, pulse: window.__LR.snapshot().pulseActive }))));
console.log('after-pulse-chapel', await solidShot(page, 'after-pulse-chapel', 1000000, async () => { await unfreeze(page); await freeze(page); }));
await unfreeze(page);

// 3. Map modal with three measured rooms and six unnamed.
await page.evaluate(() => window.__LR.openMap());
await page.waitForTimeout(700);
console.log('after-map', await solidShot(page, 'after-map', 90000));
await page.evaluate(() => window.__LR.closeModal());
await page.evaluate(() => window.__LR.debug.clearPulse());
await page.waitForTimeout(400);

// 4. Scripted apparition in the dark.
await page.evaluate((r) => window.__LR.teleport(r.wx, r.wz, 0), dorm);
await page.waitForTimeout(700);
await page.evaluate(() => window.__LR.debug.clearGhosts());
await page.evaluate(() => window.__LR.debug.forceGlimpse(4));
await page.waitForTimeout(700);
await page.evaluate(() => {
  const st = window.__LR.snapshot().still;
  window.__LR.lookAt(st.x, 1.75, st.z);
});
await page.waitForTimeout(700);
await page.evaluate(() => {
  const st = window.__LR.snapshot().still;
  window.__LR.lookAt(st.x, 1.75, st.z);
});
await freeze(page);
console.log('glimpse', JSON.stringify(await page.evaluate(() => window.__LR.snapshot().still)));
console.log('after-glimpse', await solidShot(page, 'after-glimpse', 1000000, async () => { await unfreeze(page); await freeze(page); }));
await unfreeze(page);

// 5. Theme event ghost in the staff quarters (lullaby + lamp flicker + gaze ghost).
await page.evaluate(() => window.__LR.debug.clearGhosts());
await page.evaluate((r) => window.__LR.teleport(r.wx, r.wz, 0), dorm);
await page.waitForTimeout(500);
await page.evaluate(() => window.__LR.triggerScare('theme'));
await page.waitForTimeout(420);
await freeze(page);
console.log('after-theme-dorm', await solidShot(page, 'after-theme-dorm', 1000000, async () => { await unfreeze(page); await freeze(page); }));

reportLogs(logs);
await browser.close();
