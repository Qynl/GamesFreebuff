// End-to-end gameplay QA: real keyboard input, holds, keypad, archive, core, extraction.
// Usage: node scripts/qa-core.mjs
import { openGame, shot, snap, reportLogs } from './harness.mjs';

const { browser, page, logs } = await openGame({
  params: 'adaptive=0&mute=1&seed=BLACKWATER-01&quality=low',
  width: 960,
  height: 540,
});
let failures = 0;
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ' · ' + detail : ''}`);
  if (!ok) failures++;
};
const waitSim = async (seconds, timeout = 60000) => {
  const start = await page.evaluate(() => window.__LR.snapshot().simNow);
  await page.waitForFunction((t) => window.__LR.snapshot().simNow >= t, start + seconds, { timeout, polling: 100 });
};
const waitFor = async (fn, timeout = 45000, arg = null) => {
  await page.waitForFunction(fn, arg, { timeout, polling: 100 });
};
const state = () => snap(page);
const closeModal = async () => {
  await page.evaluate(() => window.__LR.closeModal());
  await page.waitForTimeout(350);
};

await page.waitForTimeout(2200);
check('title visible', await page.isVisible('#title'));
await page.click('#btn-start');
await waitFor(() => window.__LR.snapshot().phase === 'playing');
await page.waitForTimeout(1200);
let s = await state();
check('run starts', s.phase === 'playing', `${s.siteName} / ${s.seed}`);
check('world generated', !!(s.world && s.world.triangles > 20000 && s.world.activeLights >= 1), `triangles ${s.world?.triangles}, lights ${s.world?.activeLights}`);
check('no point-cloud rendering', s.render.points === 0, `${s.render.points} points rendered`);
check('mouse look guard is active', !!s.look && s.look.rejected === 0, JSON.stringify(s.look));
check('HUD visible', await page.isVisible('#hud'));
check('torch on', s.torchOn === true);

// Movement with real keyboard input.
const p0 = (await state()).position;
await page.keyboard.down('w');
await waitSim(0.7);
await page.keyboard.up('w');
await page.waitForTimeout(300);
const p1 = (await state()).position;
const moved = Math.hypot(p1.x - p0.x, p1.z - p0.z);
check('WASD moves player', moved > 0.15, `${moved.toFixed(2)} m`);

// Pulse via real key.
const beforePulse = await state();
await page.keyboard.press('q');
await page.waitForTimeout(500);
s = await state();
check('Q fires field pulse', s.pulsesFired === beforePulse.pulsesFired + 1, `battery ${beforePulse.battery} -> ${s.battery}`);
check('pulse costs cell', s.battery < beforePulse.battery, `${s.battery}`);

// Breaker hold.
await page.evaluate(() => window.__LR.teleportTo('breaker'));
await waitFor(() => window.__LR.snapshot().prompt?.id === 'breaker');
check('breaker prompt', true);
await page.keyboard.down('e');
await waitFor(() => window.__LR.snapshot().breakerOn, 60000);
await page.keyboard.up('e');
s = await state();
check('breaker resets on hold', s.breakerOn === true);
check('Still wakes after breaker', s.still?.active === true, `level ${s.still?.level}`);

// Three beacons.
for (let i = 0; i < 3; i++) {
  await page.evaluate((n) => window.__LR.teleportTo('beacon', n), i);
  await waitFor(() => window.__LR.snapshot().prompt?.id?.startsWith('beacon:'));
  await page.keyboard.down('e');
  await waitFor((n) => window.__LR.snapshot().beaconsOn[n] === true, 60000, i).catch(() => {});
  await page.keyboard.up('e');
  await page.waitForTimeout(400);
  s = await state();
  check(`beacon ${i + 1} aligned`, s.beaconsOn[i] === true);
}
s = await state();
check('third beacon starts lockdown', s.lockdown === true);
check('Still escalates', s.still?.level >= 3, `level ${s.still?.level}`);

// Archive keypad: wrong code then correct code.
await page.evaluate(() => window.__LR.teleportTo('archive'));
await waitFor(() => window.__LR.snapshot().prompt?.id?.startsWith('keypad:'));
await page.keyboard.press('e');
await waitFor(() => window.__LR.modal === 'keypad');
check('keypad opens', true);
const code = await page.evaluate(() => window.__LR.layout.archive.code);
const wrong = code === '0000' ? '1111' : '0000';
for (const ch of wrong) await page.evaluate((k) => window.__LR.keypadKey(k), ch);
await page.evaluate(() => window.__LR.keypadKey('OK'));
await page.waitForTimeout(500);
s = await state();
check('wrong code refused', s.archiveUnlocked === false && s.composure < 100, `composure ${s.composure}`);
check('wrong code stays in keypad', s.modal === 'keypad');
await shot(page, '10-keypad');
for (const ch of code) await page.evaluate((k) => window.__LR.keypadKey(k), ch);
await page.evaluate(() => window.__LR.keypadKey('OK'));
await waitFor(() => window.__LR.snapshot().archiveUnlocked === true, 30000);
await page.waitForTimeout(1200);
s = await state();
check('correct code unseals archive', s.archiveUnlocked === true);
check('keypad closes after accept', s.modal === null, `modal ${s.modal}`);

// Core.
await page.evaluate(() => window.__LR.teleportTo('core'));
await waitFor(() => window.__LR.snapshot().prompt?.id === 'core');
await page.keyboard.down('e');
await waitFor(() => window.__LR.snapshot().coreTaken === true, 60000);
await page.keyboard.up('e');
s = await state();
check('core can be taken', s.coreTaken === true);

// One real echo, note and cache.
await page.evaluate(() => window.__LR.teleportTo('echo', 0));
await waitFor(() => window.__LR.snapshot().prompt?.id?.startsWith('echo:'));
await page.keyboard.down('e');
await waitFor(() => window.__LR.snapshot().echoes[0] >= 1, 60000);
await page.keyboard.up('e');
await waitFor(() => window.__LR.modal === 'echo');
check('echo recovered', (await state()).echoes[0] >= 1);
await shot(page, '11-echo');
await closeModal();

await page.evaluate(() => window.__LR.teleportTo('note', 0));
await waitFor(() => window.__LR.snapshot().prompt?.id?.startsWith('note:'));
await page.keyboard.press('e');
await waitFor(() => window.__LR.modal === 'note');
check('note opens', true);
await shot(page, '12-note');
await closeModal();

await page.evaluate(() => window.__LR.teleportTo('cache', 0));
await waitFor(() => window.__LR.snapshot().prompt?.id?.startsWith('cache:'));
await page.keyboard.down('e');
await waitFor(() => window.__LR.snapshot().caches[0] >= 1, 60000);
await page.keyboard.up('e');
check('cache opens', (await state()).caches[0] >= 1);

// Map and pause.
await page.keyboard.press('m');
await waitFor(() => window.__LR.modal === 'map');
check('map opens', true);
await shot(page, '13-map');
await closeModal();
await page.keyboard.press('Escape');
await waitFor(() => window.__LR.modal === 'pause');
check('pause opens', true);
await shot(page, '14-pause');
await page.evaluate(() => window.__LR.modalAction('pause-resume'));
await page.waitForTimeout(500);
check('pause resumes', (await state()).modal === null);

// Fill echoes for the best ending, then extract via the real lift hold.
await page.evaluate(() => window.__LR.debug.collectEchoes(99));
s = await state();
check('echo count reaches ending threshold', s.echoes[0] >= 5, `${s.echoes[0]}/${s.echoes[1]}`);
await page.evaluate(() => window.__LR.teleportTo('lift'));
await waitFor(() => window.__LR.snapshot().prompt?.id === 'lift');
await page.keyboard.down('e');
await waitFor(() => window.__LR.snapshot().phase === 'ended', 90000);
await page.keyboard.up('e');
s = await state();
check('extraction ends run', s.phase === 'ended');
check('summary opens', s.modal === 'summary');
const summary = await page.evaluate(() => ({
  title: document.querySelector('.summary-title')?.textContent,
  rank: document.querySelector('.summary-rank b')?.textContent,
  stats: document.querySelector('.summary-stats')?.textContent?.replace(/\s+/g, ' ').trim(),
}));
console.log('SUMMARY', JSON.stringify(summary));
check('Last Return ending', summary.title === 'Last Return', summary.title ?? 'missing');
check('rank awarded', /^[SABCD]$/.test(summary.rank ?? ''), summary.rank ?? 'missing');
await shot(page, '15-summary');

// Persistence after reload.
const saved = await page.evaluate(() => {
  const raw = localStorage.getItem('last-return.save.v1');
  return raw ? JSON.parse(raw) : null;
});
check('save persisted', !!saved && saved.archive.length > 0 && saved.runs.length > 0, `archive ${saved?.archive?.length} runs ${saved?.runs?.length}`);

reportLogs(logs);
console.log('FAILURES', failures);
await browser.close();
process.exit(failures ? 1 : 0);
