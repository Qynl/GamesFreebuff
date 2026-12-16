// Frame-time bench across quality tiers. Software WebGL (SwiftShader) numbers are for regression,
// not for predicting GPU frame rates.
import { openGame } from './harness.mjs';
import fs from 'node:fs';
const OUT = '../evidence/last-return/bench.json';
const configs = [
  { tier: 'low', width: 960, height: 540 },
  { tier: 'medium', width: 1280, height: 720 },
  { tier: 'high', width: 1280, height: 720 },
];
const results = [];
for (const cfg of configs) {
  const { browser, page, logs } = await openGame({ params: `adaptive=0&mute=1&seed=BLACKWATER-01&quality=${cfg.tier}`, width: cfg.width, height: cfg.height });
  await page.waitForTimeout(2000);
  await page.evaluate(() => window.__LR.start('BLACKWATER-01', 'guided'));
  await page.waitForFunction(() => window.__LR.snapshot().phase === 'playing', null, { timeout: 60000 });
  await page.waitForTimeout(1200);
  const gpu = await page.evaluate(() => {
    const gl = document.querySelector('#scene').getContext('webgl2') || document.querySelector('#scene').getContext('webgl');
    const ext = gl && gl.getExtension('WEBGL_debug_renderer_info');
    return gl ? (ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)) : 'no-gl';
  });
  const b = await page.evaluate(() => window.__LR.bench(4));
  const s = await page.evaluate(() => window.__LR.snapshot());
  results.push({ tier: cfg.tier, viewport: `${cfg.width}x${cfg.height}`, gpu, bench: b, snapshot: { render: s.render, world: s.world, perf: s.perf }, consoleIssues: logs.length });
  await browser.close();
}
const out = {
  capturedAt: new Date().toISOString(),
  note: 'Headless Chromium on this VM uses SwiftShader (CPU) WebGL2. Frame times are not representative of hardware GPUs. adaptive=0 fixes render scale.',
  results,
};
fs.writeFileSync(OUT, JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 1));
