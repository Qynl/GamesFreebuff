// Local visual check harness. Usage: node tools/shot.mjs "<query>" <outfile> [width] [height] [dpr] [waitMs]
import { chromium } from 'playwright';

const [, , query = 'shot=signature', out = '/tmp/shot.png', w = '1600', h = '900', dpr = '1', waitMs = '0'] = process.argv;
const browser = await chromium.launch({
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl'],
});
const context = await browser.newContext({
  viewport: { width: Number(w), height: Number(h) },
  deviceScaleFactor: Number(dpr),
});
const page = await context.newPage();
const logs = [];
page.on('console', (m) => {
  if (m.type() === 'error' || m.type() === 'warning') logs.push(`[${m.type()}] ${m.text()}`);
});
page.on('pageerror', (e) => logs.push(`[pageerror] ${e.message}`));
const url = `http://127.0.0.1:5173/?${query}`;
await page.goto(url, { waitUntil: 'load', timeout: 60000 });
try {
  await page.waitForFunction(() => window.__ready === true, null, { timeout: 90000 });
} catch (e) {
  logs.push('[timeout] __ready not set');
}
if (Number(waitMs) > 0) await page.waitForTimeout(Number(waitMs));
else await page.waitForTimeout(350);
await page.screenshot({ path: out });
const info = await page.evaluate(() => {
  const t = window.__tidefall;
  const gl = t?.renderer?.gl;
  return {
    state: t?.state,
    ready: window.__ready,
    frames: t?.renderer?.frames,
    wh: [t?.renderer?.width, t?.renderer?.height],
    hdr: t?.renderer?.hdr,
    samples: t?.renderer?.samples,
    glErr: gl ? gl.getError() : null,
    ride: t?.ride
      ? {
          mode: t.ride.mode,
          d: +t.ride.d.toFixed(2),
          p: +t.ride.p.toFixed(2),
          vx: +t.ride.vx.toFixed(1),
          barrel: +t.ride.barrel.toFixed(2),
          score: Math.round(t.ride.score),
          finished: t.ride.finished,
        }
      : null,
    cam: t?.camera
      ? {
          mode: t.camera.mode,
          pos: Array.from(t.camera.pos).map((v) => +v.toFixed(1)),
          target: Array.from(t.camera.target).map((v) => +v.toFixed(1)),
          fov: +t.camera.fov.toFixed(1),
        }
      : null,
  };
});
console.log(JSON.stringify(info));
if (logs.length) console.log(logs.join('\n'));
await browser.close();
