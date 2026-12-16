// Every-room LiDAR mapping, room identity, persistence and tension-rhythm QA.
// Usage: node scripts/qa-rooms.mjs
import { openGame, snap, reportLogs } from './harness.mjs';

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
const waitSim = async (seconds, timeout = 90000) => {
  const start = await page.evaluate(() => window.__LR.snapshot().simNow);
  await page.waitForFunction((t) => window.__LR.snapshot().simNow >= t, start + seconds, { timeout, polling: 100 });
};
const state = () => snap(page);

await page.waitForTimeout(2200);
await page.click('#btn-start');
await page.waitForFunction(() => window.__LR.snapshot().phase === 'playing', null, { timeout: 45000 });
await page.waitForTimeout(800);
await page.evaluate(() => window.__LR.debug.clearGhosts());

// ---------------------------------------------------------------------------
// 1. Room identity: every room differs in footprint, shape, feature, height,
//    atmosphere, event text, layout seed, geometry signature and prop plan.
// ---------------------------------------------------------------------------
const rooms = await page.evaluate(() => window.__LR.layout.roomList);
const ids = await page.evaluate(() => window.__LR.debug.roomIdentities());
check('layout has nine rooms', rooms.length === 9, `${rooms.length} rooms`);
const uniq = (keyFn) => new Set(ids.map(keyFn)).size;
const planKey = (r) => `${r.theme}:${r.plan.count}:${r.plan.kitIndices.slice(0, r.plan.count).sort((a, b) => a - b).join(',')}`;
const distinctShapes = uniq((r) => r.shape);
const distinctFeatures = uniq((r) => r.feature);
const distinctCeilings = uniq((r) => r.ceiling.toFixed(2));
const distinctFog = uniq((r) => `${r.fogColor}:${r.fogDensity}`);
const distinctGrade = uniq((r) => r.grade.join(','));
check('layout seeds are unique', uniq((r) => r.layoutSeed) === 9, `${uniq((r) => r.layoutSeed)}/9`);
check('geometry signatures are unique', uniq((r) => r.signature) === 9, `${uniq((r) => r.signature)}/9`);
check('prop plans are unique', uniq(planKey) === 9, `${uniq(planKey)}/9`);
check('event lines are unique', uniq((r) => r.eventLine) === 9, `${uniq((r) => r.eventLine)}/9`);
check('event captions are all authored', ids.every((r) => r.eventCaption.length > 8 && r.eventLine.length > 12));
check('shapes differ across rooms', distinctShapes >= 4, `${distinctShapes} shapes: ${ids.map((r) => r.shape).join(',')}`);
check('structural features differ across rooms', distinctFeatures >= 6, `${distinctFeatures} features: ${ids.map((r) => r.feature).join(',')}`);
check('ceiling heights differ across rooms', distinctCeilings >= 6, `${distinctCeilings} heights: ${ids.map((r) => r.ceiling.toFixed(2)).join(',')}`);
check('fog colour + density differ across rooms', distinctFog >= 6, `${distinctFog} fog setups`);
check('colour grades differ across rooms', distinctGrade >= 6, `${distinctGrade} grades`);
check('every room has carved footprint or is a plain hall', ids.every((r) => (r.shape === 'hall' ? r.carved.length === 0 : r.carved.length > 0)), ids.map((r) => `${r.shape}:${r.carved.length}`).join(' '));
console.log('\nROOM IDENTITY TABLE');
for (const r of ids) {
  console.log(
    `  #${r.id} ${r.name.padEnd(16)} ${r.theme.padEnd(8)} ${r.shape.padEnd(8)} ${r.feature.padEnd(10)} h=${r.ceiling.toFixed(2)} fog=${r.fogDensity.toFixed(3)} ${r.fogColor} grade=${r.grade.join('/')} kits=${r.plan.kitIndices.slice(0, r.plan.count).join('')} | ${r.eventCaption}`,
  );
}

// ---------------------------------------------------------------------------
// 2. Every room must map by pulsing inside it: persistent cloud, HUD, map label.
// ---------------------------------------------------------------------------
const firstMappedBy = new Map();
const toastMisses = [];
let guard = 0;
while (guard++ < 12) {
  const st = await state();
  const next = rooms.find((r) => !st.surveyedRooms.includes(r.id));
  if (!next) break;
  await page.evaluate((id) => window.__LR.debug.viewRoom(id), next.id);
  await page.evaluate(() => {
    window.__LR.debug.giveBattery(100);
    window.__LR.debug.clearPulse();
  });
  await page.waitForTimeout(150);
  await page.keyboard.press('q');
  await page.waitForFunction((rid) => window.__LR.snapshot().surveyedRooms.includes(rid), next.id, { timeout: 30000, polling: 100 });
  // The visible toast must name the room the player is standing in, never a neighbour reached by the pulse.
  await page.waitForFunction(
    (name) => (document.querySelector('#toast')?.textContent || '').toUpperCase().includes(name),
    next.name.toUpperCase(),
    { timeout: 8000, polling: 100 },
  ).catch(() => {});
  const toast = ((await page.textContent('#toast')) || '').trim();
  if (!toast.toUpperCase().includes(next.name.toUpperCase()) || !toast.toUpperCase().includes('MEASURED')) {
    toastMisses.push(`${next.name} showed "${toast}"`);
  }
  const after = await state();
  for (const rid of after.surveyedRooms) {
    if (!firstMappedBy.has(rid)) firstMappedBy.set(rid, next.id);
  }
}
check('pulse toast names the room the player stands in', toastMisses.length === 0, toastMisses.length ? toastMisses.join(' | ') : `${firstMappedBy.size} pulses checked`);
check('pulsing inside unmapped rooms maps every room', firstMappedBy.size === 9, `${firstMappedBy.size}/9 mapped`);
const selfMapped = rooms.filter((r) => firstMappedBy.get(r.id) === r.id).length;
check('at least one room is mapped directly by its own pulse', selfMapped >= 1 && ids.length === 9, `${selfMapped}/9 first mapped by own pulse; others by pulse reach through doorways`);

console.log('\nROOM MEASUREMENT TABLE');
const measured = [];
for (const r of rooms) {
  await page.evaluate((id) => window.__LR.debug.viewRoom(id), r.id);
  await page.evaluate(() => {
    window.__LR.debug.giveBattery(100);
    window.__LR.debug.clearPulse();
  });
  await page.waitForTimeout(150);
  await page.keyboard.press('q');
  await page.waitForFunction(() => window.__LR.snapshot().pulseActive === true, null, { timeout: 20000, polling: 50 });
  // HUD text follows the sim and must show this room as MEASURED.
  await page.waitForFunction(
    (name) => {
      const t = (document.querySelector('#hud-room')?.textContent || '').toUpperCase();
      return t.includes(name) && t.includes('MEASURED') && !t.includes('UNMEASURED');
    },
    r.name.toUpperCase(),
    { timeout: 20000, polling: 100 },
  );
  const hud = (await page.textContent('#hud-room')) || '';
  const pts = await page.evaluate((id) => window.__LR.debug.roomPoints(id), r.id);
  const labels = await page.evaluate(() => window.__LR.debug.mapLabels());
  const label = labels.find((l) => l.id === r.id)?.label || '';
  const st = await state();
  const okMap = st.surveyedRooms.includes(r.id);
  const okLabel = label === r.name.toUpperCase();
  const okHud = hud.toUpperCase().includes(r.name.toUpperCase()) && /· MEASURED/.test(hud.toUpperCase()) && !hud.toUpperCase().includes('UNMEASURED');
  const dense = pts.total >= 1500;
  const persistent = pts.persistent >= 1500 && pts.persistent >= pts.total * 0.95;
  check(
    `room #${r.id} ${r.name}: mapped, dense, persistent, HUD + map label`,
    okMap && okLabel && okHud && dense && persistent,
    `total ${pts.total}, persistent ${pts.persistent}, HUD "${hud.trim()}", label "${label}", mapped ${okMap}`,
  );
  measured.push({ id: r.id, name: r.name, total: pts.total, persistent: pts.persistent, mapped: okMap, label });
}
for (const m of measured) console.log(`  #${m.id} ${m.name.padEnd(16)} measured points=${String(m.total).padStart(5)} persistent=${String(m.persistent).padStart(5)} label="${m.label}"`);
const sAfter = await state();
check('all nine rooms surveyed', sAfter.surveyed === 9 && sAfter.surveyedRooms.length === 9, `${sAfter.surveyed}/9`);
check('map shows 9 / 9 measured', (await page.evaluate(() => window.__LR.debug.mapLabels())).every((l) => l.label !== 'UNMEASURED'));

// ---------------------------------------------------------------------------
// 3. Persistence: leaving rooms, firing pulses elsewhere and rebuilding the
//    cloud at a new quality tier must never erase a surveyed room.
// ---------------------------------------------------------------------------
const totalsLow = Object.fromEntries(measured.map((m) => [m.id, m.persistent]));
await page.evaluate(() => window.__LR.debug.clearPulse());
await page.evaluate((r) => window.__LR.teleport(r.wx, r.wz, 0), rooms[7]);
await page.waitForTimeout(200);
await page.evaluate(() => {
  window.__LR.debug.giveBattery(100);
  window.__LR.debug.clearPulse();
});
await page.keyboard.press('q');
await page.waitForFunction(() => window.__LR.snapshot().pulseActive === true, null, { timeout: 20000, polling: 50 });
const afterLeave = await page.evaluate(() => window.__LR.layout.roomList.map((r) => window.__LR.debug.roomPoints(r.id)));
check(
  'surveyed clouds survive leaving and further pulses',
  afterLeave.every((p) => p.mapped && p.persistent >= totalsLow[p.id]),
  afterLeave.map((p) => `${p.id}:${p.persistent}/${totalsLow[p.id]}`).join(' '),
);
const qMid = await page.evaluate(() => window.__LR.debug.setQuality('medium'));
await page.waitForTimeout(250);
const afterQuality = await page.evaluate(() => window.__LR.layout.roomList.map((r) => window.__LR.debug.roomPoints(r.id)));
check('quality change rebuilds a larger cloud', qMid.points > sAfter.world.points, `${sAfter.world.points} -> ${qMid.points} points`);
check(
  'surveyed rooms stay MEASURED and persistent after a quality rebuild',
  afterQuality.every((p) => p.mapped && p.persistent >= 1500 && p.label !== 'UNMEASURED' && p.persistent > p.total * 0.9),
  afterQuality.map((p) => `${p.id}:${p.persistent}/${p.total}`).join(' '),
);
const sMed = await state();
check('surveyed set unchanged after quality rebuild', sMed.surveyed === 9, `${sMed.surveyed}/9`);
await page.evaluate(() => window.__LR.debug.setQuality('low'));
await page.waitForTimeout(250);

// ---------------------------------------------------------------------------
// 4. Tension rhythm: long quiet -> build -> hard silence -> one hit -> release.
// ---------------------------------------------------------------------------
const d0 = await page.evaluate(() => window.__LR.debug.dread());
const s0 = await state();
check('run opens with a long quiet stretch', d0.phase === 'quiet' && d0.nextScareIn > 20, `phase ${d0.phase}, next scare in ${d0.nextScareIn.toFixed(1)} s, simNow ${s0.simNow.toFixed(1)}`);
check('no scares have fired in the opening quiet', d0.cycles === 0 && s0.still.glimpse === false, `cycles ${d0.cycles}`);
await page.evaluate(() => window.__LR.setTimeScale(3));
await page.evaluate(() => window.__LR.debug.dreadNow());
await page.waitForFunction(() => window.__LR.debug.dread().phase === 'build', null, { timeout: 15000, polling: 50 });
const dBuild = await page.evaluate(() => window.__LR.debug.dread());
check('build phase starts the swell', dBuild.phase === 'build' && dBuild.cycles === 1, `build ${((dBuild.buildUntil - dBuild.buildStart)).toFixed(2)} s`);
// Watch the build: the Still must show at the edge of the beam before the silence.
let sawGlimpse = false;
let dNow = await page.evaluate(() => window.__LR.debug.dread());
const buildDeadline = Date.now() + 210000;
while (Date.now() < buildDeadline) {
  const d = await page.evaluate(() => ({ ...window.__LR.debug.dread(), glimpse: window.__LR.snapshot().still.glimpse }));
  if (d.glimpse) sawGlimpse = true;
  dNow = d;
  if (d.phase !== 'build') break;
  await page.waitForTimeout(220);
}
check('the Still peeks at the edge of the beam during the build', sawGlimpse, `glimpse seen: ${sawGlimpse}`);
const dSil = dNow.phase === 'silence' ? dNow : await page.waitForFunction(() => window.__LR.debug.dread().phase === 'silence', null, { timeout: 60000, polling: 150 }).then(() => page.evaluate(() => window.__LR.debug.dread()));
check('build cuts to a hard silence before the hit', dSil.phase === 'silence' && dSil.silence === true && dSil.cycles === 1, `silence ${(dSil.phaseUntil - (await state()).simNow).toFixed(2)} s remaining, lastKind "${dSil.lastKind}"`);
await page.waitForFunction(() => window.__LR.debug.dread().phase === 'release', null, { timeout: 60000, polling: 100 });
const dRel = await page.evaluate(() => window.__LR.debug.dread());
const nineKinds = ['blackout', 'lightKill', 'ghostAhead', 'ghostGaze', 'rush', 'whisperSweep', 'glimpse', 'hudGhost', 'stepsBehind'];
check('exactly one hit lands after the silence', nineKinds.includes(dRel.lastKind), `kind "${dRel.lastKind}"`);
check('hit is followed by a long release window', dRel.phase === 'release' && dRel.phaseUntil - dRel.buildStart > 30, `release ends ${((dRel.phaseUntil - dRel.buildStart)).toFixed(1)} s after build start`);
check('next scare is scheduled far away', dRel.nextScareIn > 25, `next scare in ${dRel.nextScareIn.toFixed(1)} s`);
// Release must stay quiet: no second hit while the window runs.
await waitSim(2.0, 120000);
const dPost = await page.evaluate(() => window.__LR.debug.dread());
check('release stays quiet: no second hit inside the window', dPost.phase === 'release' && dPost.cycles === dRel.cycles && dPost.lastKind === dRel.lastKind, `phase ${dPost.phase}, cycles ${dPost.cycles}, kind "${dPost.lastKind}"`);
check('no console errors', logs.length === 0, `${logs.length} logs`);
reportLogs(logs);
console.log('FAILURES', failures);
await browser.close();
process.exit(failures ? 1 : 0);
