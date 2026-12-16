// Visual review capture: title + opening gameplay frames.
// Usage: node scripts/shots.mjs [set]
import { openGame, shot, snap, reportLogs } from './harness.mjs';

const set = process.argv[2] || 'start';
const quality = process.argv[3] || 'medium';
const { browser, page, logs, readyMs } = await openGame({ params: `adaptive=0&mute=1&seed=BLACKWATER-01&quality=${quality}` });
console.log('readyMs', readyMs);

if (set === 'look' || set === 'start') {
  await page.waitForTimeout(2200);
  if (set === 'start') console.log('title shot ms', await shot(page, '00-smoke-title'));
  await page.evaluate(() => window.__LR.start('BLACKWATER-01', 'guided'));
  await page.waitForTimeout(2000);
  console.log('start shot ms', await shot(page, `01-start-${quality}`));
  const s1 = await snap(page);
  console.log('start', JSON.stringify({ room: s1.room, render: s1.render, world: s1.world, perf: s1.perf }));
  await page.evaluate(() => window.__LR.teleportTo('breaker'));
  await page.waitForTimeout(1800);
  console.log('breaker shot ms', await shot(page, `02-breaker-${quality}`));
  const s2 = await snap(page);
  console.log('breaker', JSON.stringify({ room: s2.room, prompt: s2.prompt?.label, perf: s2.perf, battery: s2.battery }));
}

if (set === 'start') {
  console.log('title shot ms', await shot(page, '00-smoke-title'));
  await page.evaluate(() => window.__LR.start('BLACKWATER-01', 'guided'));
  await page.waitForTimeout(1400);
  console.log('start shot ms', await shot(page, '01-start'));
  const s1 = await snap(page);
  console.log('start', JSON.stringify({ phase: s1.phase, room: s1.room, pos: s1.position, render: s1.render, world: s1.world, perf: s1.perf }));
  await page.evaluate(() => window.__LR.teleportTo('breaker'));
  await page.waitForTimeout(1000);
  console.log('breaker shot ms', await shot(page, '02-breaker'));
  const s2 = await snap(page);
  console.log('breaker', JSON.stringify({ room: s2.room, prompt: s2.prompt, perf: s2.perf, battery: s2.battery }));
  await page.evaluate(() => window.__LR.pulse());
  await page.waitForTimeout(350);
  console.log('pulse shot ms', await shot(page, '03-pulse'));
  const s3 = await snap(page);
  console.log('pulse', JSON.stringify({ pulseActive: s3.pulseActive, pulsesFired: s3.pulsesFired, render: s3.render, perf: s3.perf }));
}

reportLogs(logs);
await browser.close();
