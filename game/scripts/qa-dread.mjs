// Natural-timer dread rhythm QA: the opening quiet expires on its own (no debug.dreadNow).
// Observes quiet -> build (edge-of-beam glimpse) -> silence -> exactly one hit -> release -> quiet
// and confirms zero hits during release and the following quiet.
// Usage: node scripts/qa-dread.mjs   (LR_DREAD_SEED overrides the site seed)
import { openGame, snap, reportLogs } from './harness.mjs';

const seed = process.env.LR_DREAD_SEED || 'BLACKWATER-01';
const { browser, page, logs } = await openGame({
  params: `adaptive=0&mute=1&seed=${seed}&quality=low`,
  width: 320,
  height: 180,
});
let failures = 0;
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ' · ' + detail : ''}`);
  if (!ok) failures++;
};
const t0 = Date.now();
const stamp = () => `${((Date.now() - t0) / 1000).toFixed(0)}s`;
const dread = () => page.evaluate(() => window.__LR.debug.dread());
const NINE = ['blackout', 'lightKill', 'ghostAhead', 'ghostGaze', 'rush', 'whisperSweep', 'glimpse', 'hudGhost', 'stepsBehind'];

await page.waitForTimeout(1500);
await page.click('#btn-start');
await page.waitForFunction(() => window.__LR.snapshot().phase === 'playing', null, { timeout: 45000 });
await page.evaluate(() => {
  window.__LR.debug.clearGhosts();
  window.__LR.setTimeScale(3);
});
await page.waitForTimeout(300);

const d0 = await dread();
const s0 = await snap(page);
console.log(`[${stamp()}] start: simNow ${s0.simNow.toFixed(2)} dread ${JSON.stringify(d0)}`);
check(
  'opens in quiet with the natural opening timer',
  d0.phase === 'quiet' && d0.cycles === 0 && d0.nextScareIn > 20 && d0.audioSilence === false,
  `phase ${d0.phase}, cycles ${d0.cycles}, next scare in ${d0.nextScareIn.toFixed(1)} s`,
);

// 1. Let the opening quiet expire on its own. This script never calls debug.dreadNow().
let d = d0;
const deadlineBuild = Date.now() + 150000;
while (Date.now() < deadlineBuild) {
  d = await dread();
  if (d.phase !== 'quiet') break;
  await page.waitForTimeout(300);
}
const dBuild = await dread();
check(
  'opening quiet expires on its own into build',
  dBuild.phase === 'build' && dBuild.cycles === 1 && dBuild.nextScareIn === 0,
  `phase ${dBuild.phase}, cycles ${dBuild.cycles}, build ${(dBuild.buildUntil - dBuild.buildStart).toFixed(2)} s, at ${stamp()}`,
);

// 2. Watch the build until it cuts to silence: the Still must peek at the edge of the beam.
let sawGlimpse = false;
let glimpseAt = 0;
let silenceSeen = false;
let silAudio = false;
let silCycles = 0;
const deadlineSil = Date.now() + 60000;
while (Date.now() < deadlineSil) {
  const m = await page.evaluate(() => ({
    d: window.__LR.debug.dread(),
    glimpse: window.__LR.snapshot().still?.glimpse === true,
  }));
  if (m.glimpse && !sawGlimpse) {
    sawGlimpse = true;
    glimpseAt = Date.now();
  }
  d = m.d;
  if (d.phase === 'silence') {
    silenceSeen = true;
    silAudio = d.audioSilence === true;
    silCycles = d.cycles;
    break;
  }
  if (d.phase !== 'build') break;
  await page.waitForTimeout(150);
}
check(
  'the Still peeks at the edge of the beam during the build',
  sawGlimpse,
  sawGlimpse ? `glimpse seen at ${((glimpseAt - t0) / 1000).toFixed(0)}s` : 'glimpse never seen',
);
check(
  'build cuts to silence on both the visual and audio phase',
  silenceSeen && silAudio && silCycles === 1,
  `silence=${silenceSeen}, audioSilence=${silAudio}, cycles=${silCycles}, at ${stamp()}`,
);

// 3. Exactly one hit lands, then a long release window.
await page.waitForFunction(() => window.__LR.debug.dread().phase === 'release', null, { timeout: 30000, polling: 100 });
const dRel = await page.evaluate(() => ({ ...window.__LR.debug.dread(), simNow: window.__LR.snapshot().simNow }));
const relSim = dRel.simNow;
check(
  'exactly one hit lands after the silence',
  NINE.includes(dRel.lastKind) && dRel.cycles === 1,
  `kind "${dRel.lastKind}", cycles ${dRel.cycles}, hit at ${stamp()}`,
);
check(
  'hit starts the release window with no audio duck and no scheduled scare',
  dRel.phase === 'release' && dRel.phaseRemaining > 20 && dRel.audioSilence === false && dRel.nextScareIn === 0,
  `phase ${dRel.phase}, release ${dRel.phaseRemaining.toFixed(1)} s remaining, audioSilence=${dRel.audioSilence}, nextScareIn=${dRel.nextScareIn}`,
);

// 4. Poll the whole release until quiet returns: cycles and lastKind must never change.
let releaseHits = 0;
const cyclesSeen = dRel.cycles;
const kindSeen = dRel.lastKind;
let releaseEnforced = true;
let phaseNow = 'release';
const releaseDeadline = Date.now() + 200000;
while (Date.now() < releaseDeadline) {
  const m = await page.evaluate(() => ({ d: window.__LR.debug.dread(), simNow: window.__LR.snapshot().simNow }));
  if (m.d.cycles !== cyclesSeen || m.d.lastKind !== kindSeen) releaseHits++;
  if (m.d.phase === 'release' && m.d.audioSilence) releaseEnforced = false;
  phaseNow = m.d.phase;
  if (m.d.phase === 'quiet') break;
  await page.waitForTimeout(350);
}
const relElapsed = (await snap(page)).simNow - relSim;
check(
  'release stays quiet to the end: zero hits after the one',
  releaseHits === 0 && phaseNow === 'quiet' && relElapsed > 25,
  `release ran ${relElapsed.toFixed(1)} sim s, extra hits ${releaseHits}, ended in ${phaseNow} at ${stamp()}`,
);
check('release never re-ducks the audio after the hit', releaseEnforced, 'audioSilence stayed false through release');

// 5. The following quiet schedules the next scare far out and never stacks a hit.
const quietStart = await page.evaluate(() => ({ d: window.__LR.debug.dread(), simNow: window.__LR.snapshot().simNow }));
check(
  'following quiet schedules the next scare far away',
  quietStart.d.phase === 'quiet' && quietStart.d.nextScareIn > 15 && quietStart.d.audioSilence === false,
  `next scare in ${quietStart.d.nextScareIn.toFixed(1)} s, audioSilence=${quietStart.d.audioSilence}`,
);
await page.waitForFunction((t) => window.__LR.snapshot().simNow >= t, quietStart.simNow + 3, { timeout: 60000, polling: 200 });
const dQ = await dread();
check(
  'no hit during the following quiet',
  dQ.phase === 'quiet' && dQ.cycles === 1 && dQ.lastKind === dRel.lastKind && dQ.nextScareIn > 10,
  `phase ${dQ.phase}, cycles ${dQ.cycles}, kind "${dQ.lastKind}", next scare in ${dQ.nextScareIn.toFixed(1)} s, at ${stamp()}`,
);
check('no console errors', logs.length === 0, `${logs.length} logs`);
reportLogs(logs);
console.log('FAILURES', failures);
await browser.close();
process.exit(failures ? 1 : 0);
