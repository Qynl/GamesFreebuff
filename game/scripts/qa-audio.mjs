// Adaptive score and soundscape QA. Runs with real audio (no mute=1) and reads the meter
// after the master compressor: title -> explore -> chase -> director silence -> release -> endings.
// Usage: node scripts/qa-audio.mjs
import { openGame, reportLogs } from './harness.mjs';

const { browser, page, logs } = await openGame({
  params: 'adaptive=0&seed=BLACKWATER-01&quality=low',
  width: 640,
  height: 360,
});
let failures = 0;
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ' · ' + detail : ''}`);
  if (!ok) failures++;
};
const meter = () => page.evaluate(() => window.__LR.debug.audio());
const wait = (ms) => page.waitForTimeout(ms);

await wait(1500);

// 1. Title score. audioInit mirrors the first title button hover/click that unlocks WebAudio.
const mInit = await page.evaluate(() => window.__LR.debug.audioInit());
check('audio context runs', mInit.ready === true && mInit.state === 'running', `${mInit.state}`);
check('title score mode', mInit.mode === 'title', mInit.mode);
await wait(2800);
const t1 = await meter();
check('title score schedules notes', t1.scheduled >= 6 && t1.beat > 0, `scheduled ${t1.scheduled}, beat ${t1.beat}`);
check('title score is audible', t1.rms > 0.008 && t1.peak > 0.02, `rms ${t1.rms}, peak ${t1.peak}`);

// 2. Start a run -> explore score.
await page.evaluate(() => document.querySelector('#btn-start')?.click());
await page.waitForFunction(() => window.__LR.snapshot().phase === 'playing', null, { timeout: 60000 });
await wait(2800);
const e1 = await meter();
check('explore score mode after start', e1.mode === 'explore', e1.mode);
check('explore score schedules notes', e1.scheduled > t1.scheduled + 5, `${t1.scheduled} -> ${e1.scheduled}`);
check('explore score is audible', e1.rms > 0.006, `rms ${e1.rms}, peak ${e1.peak}`);
check('explore score bus level', e1.musicGain > 0.6, `musicGain ${e1.musicGain}`);

// 3. Chase: the Still placed in chase state switches the score to the ostinato.
await page.evaluate(() => {
  window.__LR.debug.completeBreaker();
  window.__LR.debug.setStillActive(true, 2);
  window.__LR.debug.placeStillAhead(5.2, 'chase', 2);
});
await page.waitForFunction(() => window.__LR.snapshot().still?.state === 'chase', null, { timeout: 20000 }).catch(() => {});
await wait(1900);
const c1 = await meter();
const stillState = await page.evaluate(() => window.__LR.snapshot().still?.state);
check('chase score mode', c1.mode === 'chase', `${c1.mode} / still ${stillState}`);
check('chase score schedules faster', c1.scheduled - e1.scheduled >= 10, `${e1.scheduled} -> ${c1.scheduled}`);
check('chase switches score section', c1.sections > e1.sections, `sections ${e1.sections} -> ${c1.sections}`);
check('chase score is audible', c1.rms > 0.008, `rms ${c1.rms}, peak ${c1.peak}`);

// 4. Director silence: collapse the quiet timer, speed time, catch the silence phase and read the ducked meter.
await page.evaluate(() => {
  window.__LR.debug.setStillActive(false);
  window.__LR.debug.clearGhosts();
  window.__LR.setTimeScale(3);
  window.__LR.debug.dreadNow();
});
await page.waitForFunction(() => window.__LR.debug.dread().phase === 'silence', null, { timeout: 90000, polling: 40 });
await wait(150);
const s1 = await meter();
const d1 = await page.evaluate(() => window.__LR.debug.dread());
check('director silence active', d1.phase === 'silence' && d1.audioSilence === true, `${d1.phase}`);
check('score ducks in silence', s1.rms < Math.max(0.012, e1.rms * 0.45), `silence rms ${s1.rms} vs explore ${e1.rms}`);
check('silence ducks music bus', s1.musicGain < 0.06, `musicGain ${s1.musicGain}`);

// 5. Release: after the silence ends the score comes back.
await page.waitForFunction(() => window.__LR.debug.dread().phase !== 'silence', null, { timeout: 30000, polling: 40 });
await wait(1500);
const r1 = await meter();
check('score returns after silence', r1.rms > s1.rms * 1.4, `silence ${s1.rms} -> release ${r1.rms}`);
check('release restores music bus', r1.musicGain > 0.5, `musicGain ${r1.musicGain}`);

// 6. Extraction ending cue.
await page.evaluate(() => {
  window.__LR.setTimeScale(1);
  window.__LR.debug.finish(true);
});
await page.waitForFunction(() => window.__LR.snapshot().phase === 'ended', null, { timeout: 20000 });
await wait(1500);
const g1 = await meter();
check('extraction ending cue mode', g1.mode === 'ended-good', g1.mode);
check('extraction ending cue schedules notes', g1.scheduled > r1.scheduled + 5, `${r1.scheduled} -> ${g1.scheduled}`);
check('extraction ending cue is audible', g1.rms > 0.006, `rms ${g1.rms}, peak ${g1.peak}`);
check('ending cue uses a fresh section at full level', g1.sections > r1.sections && g1.musicGain > 0.6, `sections ${r1.sections} -> ${g1.sections}, musicGain ${g1.musicGain}`);

// 7. Failure ending cue on a fresh run.
await page.evaluate(() => window.__LR.start('BLACKWATER-01', 'field'));
await page.waitForFunction(() => window.__LR.snapshot().phase === 'playing', null, { timeout: 60000 });
await wait(600);
await page.evaluate(() => window.__LR.debug.finish(false));
await page.waitForFunction(() => window.__LR.snapshot().phase === 'ended', null, { timeout: 20000 });
await wait(1500);
const b1 = await meter();
check('failure ending cue mode', b1.mode === 'ended-bad', b1.mode);
check('failure ending cue schedules notes', b1.scheduled > g1.scheduled + 5, `${g1.scheduled} -> ${b1.scheduled}`);
check('failure ending cue is audible', b1.rms > 0.006, `rms ${b1.rms}, peak ${b1.peak}`);

// 8. Back to title restores the title score.
await page.evaluate(() => window.__LR.title('BLACKWATER-01'));
await page.waitForFunction(() => window.__LR.snapshot().phase === 'title', null, { timeout: 30000 });
await wait(1600);
const t2 = await meter();
check('return to title restores title score', t2.mode === 'title' && t2.scheduled > b1.scheduled + 2, `${t2.mode}, ${b1.scheduled} -> ${t2.scheduled}`);
check('return to title restores score bus on a fresh section', t2.musicGain > 0.6 && t2.sections > b1.sections, `musicGain ${t2.musicGain}, sections ${b1.sections} -> ${t2.sections}`);

check('no console errors', logs.length === 0, `${logs.length} logs`);
reportLogs(logs);
console.log('FAILURES', failures);
await browser.close();
process.exit(failures ? 1 : 0);
