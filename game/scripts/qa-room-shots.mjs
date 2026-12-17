// Screenshots of mapped rooms. LR_Q=high for final evidence; LR_ROOMS=0,1,... for a subset. Usage: LR_ROOMS=0,1,2,3 node scripts/qa-room-shots.mjs
// Each frame is checked for brightness in the central region; a black frame retries with the next vantage.
import { openGame, snap, reportLogs } from './harness.mjs';
import fs from 'node:fs';

const OUT = process.env.LR_OUT || '../evidence/last-return';
const only = (process.env.LR_ROOMS || '0,1,2,3,4,5,6,7,8').split(',').map(Number);
const { browser, page, logs } = await openGame({
  params: `adaptive=0&mute=1&seed=BLACKWATER-01&quality=${process.env.LR_Q || 'high'}`,
  width: 1152,
  height: 648,
});
const waitSim = async (seconds, timeout = 90000) => {
  const start = await page.evaluate(() => window.__LR.snapshot().simNow);
  await page.waitForFunction((t) => window.__LR.snapshot().simNow >= t, start + seconds, { timeout, polling: 100 });
};
// Mean luminance of the middle of the frame (HUD excluded) from a PNG buffer.
const brightness = async (buf) =>
  page.evaluate(async (b64) => {
    const img = new Image();
    img.src = 'data:image/png;base64,' + b64;
    await img.decode();
    const cv = document.createElement('canvas');
    cv.width = 96;
    cv.height = 54;
    const ctx = cv.getContext('2d');
    ctx.drawImage(img, img.width * 0.18, img.height * 0.2, img.width * 0.64, img.height * 0.56, 0, 0, 96, 54);
    const d = ctx.getImageData(0, 0, 96, 54).data;
    let sum = 0;
    for (let i = 0; i < d.length; i += 4) sum += 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
    return +(sum / (d.length / 4)).toFixed(2);
  }, buf.toString('base64'));

await page.waitForTimeout(2500);
await page.click('#btn-start');
await page.waitForFunction(() => window.__LR.snapshot().phase === 'playing', null, { timeout: 60000 });
await page.waitForTimeout(1200);
const rooms = await page.evaluate(() => window.__LR.layout.roomList);
for (const id of only) {
  const r = rooms.find((x) => x.id === id);
  if (!r) continue;
  const slug = r.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const name = `new-room-${id}-${slug}`;
  let done = false;
  for (let attempt = 0; attempt < 8 && !done; attempt++) {
    await page.evaluate(() => window.__LR.debug.clearGhosts());
    await page.evaluate(
      ([rid, att]) => {
        window.__LR.debug.giveBattery(100);
        window.__LR.debug.clearPulse();
        window.__LR.debug.viewRoom(rid, 0, -0.02, att);
      },
      [id, attempt],
    );
    await page.evaluate(() => document.querySelector('#toast')?.classList.remove('show'));
    await page.waitForTimeout(900);
    await page.keyboard.press('q');
    await page.waitForFunction(() => window.__LR.snapshot().pulseActive === true, null, { timeout: 30000, polling: 100 });
    await waitSim(0.22, 60000);
    let buf;
    try {
      buf = await page.screenshot({ type: 'png', timeout: 90000 });
    } catch (err) {
      console.log(`  retry room ${id} attempt ${attempt} · screenshot failed: ${String(err).split('\n')[0]}`);
      continue;
    }
    const lum = await brightness(buf);
    if (lum < 5) {
      console.log(`  retry room ${id} attempt ${attempt} · luminance ${lum}`);
      continue;
    }
    fs.writeFileSync(`${OUT}/${name}.png`, buf);
    const s = await snap(page);
    const pts = await page.evaluate((rid) => window.__LR.debug.roomSurvey(rid), id);
    const pos = s.position;
    console.log(
      `SHOT ${name} · ${r.name} · ${r.theme}/${r.shape}/${r.feature} h=${r.ceiling} · area ${pts.areaM2} m² surveyed=${pts.mapped} · HUD "${(await page.textContent('#hud-room')) || ''}" · vantage ${attempt} (${pos?.x}, ${pos?.z}) · luminance ${lum}`,
    );
    done = true;
  }
  if (!done) console.log(`FAILED to frame ${r.name}`);
}
reportLogs(logs);
await browser.close();
