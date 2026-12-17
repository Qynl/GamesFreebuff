// Field survey, room mapping, scripted apparition and scare variety QA.
// Usage: node scripts/qa-scan.mjs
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
const waitSim = async (seconds, timeout = 60000) => {
  const start = await page.evaluate(() => window.__LR.snapshot().simNow);
  await page.waitForFunction((t) => window.__LR.snapshot().simNow >= t, start + seconds, { timeout, polling: 100 });
};
const waitFor = async (fn, timeout = 45000, arg = null) => {
  await page.waitForFunction(fn, arg, { timeout, polling: 100 });
};
const state = () => snap(page);

await page.waitForTimeout(2200);
await page.click('#btn-start');
await waitFor(() => window.__LR.snapshot().phase === 'playing');
await page.waitForTimeout(900);

// Layout: pick one room of two different themes (hydro and chapel exist in BLACKWATER-01).
const rooms = await page.evaluate(() => window.__LR.layout.roomList.map((r) => ({ id: r.id, name: r.name, theme: r.theme, wx: r.wx, wz: r.wz })));
const hydro = rooms.find((r) => r.theme === 'hydro');
const chapel = rooms.find((r) => r.theme === 'chapel');
check('layout has hydro and chapel rooms', !!hydro && !!chapel, rooms.map((r) => r.theme).join(','));

let s = await state();
check('world geometry built with no point cloud', s.world.triangles > 20000 && s.render.points === 0 && s.world.activeLights >= 1, `triangles ${s.world.triangles}, points ${s.render.points}, lights ${s.world.activeLights}`);
check('start room is measured', s.surveyed === 1 && s.surveyedRooms.length === 1, `surveyed ${s.surveyedRooms.join(',')}`);
await waitSim(0.35);
const hudRoom = await page.textContent('#hud-room');
check('HUD room shows measured state', /MEASURED/.test(hudRoom || '') && !/UNMEASURED/.test(hudRoom || ''), hudRoom || '');

// Survey a hydroponics room with a pulse, then a chapel room with a second pulse.
await page.evaluate((r) => window.__LR.teleport(r.wx, r.wz, 0), hydro);
await waitSim(0.25);
await page.keyboard.press('q');
await waitSim(0.25);
s = await state();
check('pulse in hydro room maps it', s.surveyedRooms.includes(hydro.id), `surveyed ${s.surveyedRooms.join(',')}`);
const hudHydro = (await page.textContent('#hud-room')) || '';
check(
  'hydro HUD shows measured state',
  hudHydro.toUpperCase().includes(hydro.name.toUpperCase()) && /· MEASURED/.test(hudHydro) && !/UNMEASURED/.test(hudHydro),
  hudHydro,
);
check('hydro pulse drives a real light flash', s.pulseActive === true && s.pulseFlash > 0 && s.render.points === 0, `pulse ${s.pulseActive}, flash ${s.pulseFlash}, points ${s.render.points}`);
await waitSim(1.25);
await page.evaluate((r) => window.__LR.teleport(r.wx, r.wz, 0), chapel);
await waitSim(0.25);
await page.keyboard.press('q');
await waitSim(0.25);
s = await state();
check('pulse in chapel room maps it', s.surveyedRooms.includes(chapel.id), `surveyed ${s.surveyedRooms.join(',')}`);
check('two rooms mapped by pulses', s.surveyed >= 3, `${s.surveyed} / ${rooms.length}`);
await waitSim(1.3);

// Map modal reflects measured rooms.
await page.evaluate(() => window.__LR.openMap());
await page.waitForTimeout(350);
s = await state();
const mapText = (await page.textContent('#modal-root')) || '';
check('map opens', s.modal === 'map');
check('map lists measured room count', mapText.includes(`${s.surveyed} / ${rooms.length} measured`), `${s.surveyed} / ${rooms.length}`);
const labels = await page.evaluate(() => window.__LR.debug.mapLabels());
const unmappedIds = rooms.filter((r) => !s.surveyedRooms.includes(r.id)).map((r) => r.id);
const unmappedOk = unmappedIds.every((id) => labels.find((l) => l.id === id)?.label === 'UNMEASURED');
const mappedOk = s.surveyedRooms.every((id) => labels.find((l) => l.id === id)?.label === rooms.find((r) => r.id === id).name.toUpperCase());
check('map labels unmapped rooms UNMEASURED', unmappedIds.length > 0 && unmappedOk, `${unmappedIds.length} unmapped`);
check('map labels measured rooms by name', mappedOk, `${s.surveyedRooms.length} measured`);
await page.evaluate(() => window.__LR.closeModal());
await page.waitForTimeout(350);
const all = await page.evaluate(() => window.__LR.debug.surveyAll());
check('surveyAll maps every room', all === rooms.length, `${all} / ${rooms.length}`);

// Blackout scare dims the lamps and is reported in the snapshot.
const blk = await page.evaluate(() => window.__LR.triggerScare('blackout'));
s = await state();
check('blackout scare fires', blk === true && s.world.blackout === true, `blackout ${s.world.blackout}`);

// Theme events fire for each theme.
const themeOk = await page.evaluate(() => ['intake', 'lab', 'hydro', 'dorm', 'chapel', 'utility'].every((t) => window.__LR.debug.themeEvent(t)));
check('all six theme events run', themeOk === true);

// Scripted apparition: appears in view, holds while observed, dissolves under a pulse.
await page.evaluate((r) => window.__LR.teleport(r.wx, r.wz, 0), hydro);
await waitSim(0.4);
await page.evaluate(() => window.__LR.debug.clearGhosts());
const placed = await page.evaluate(() => window.__LR.debug.forceGlimpse(4));
check('apparition places in view', placed === true);
await waitFor(() => window.__LR.snapshot().still.glimpse === true, 15000);
await page.evaluate(() => {
  const st = window.__LR.snapshot().still;
  window.__LR.lookAt(st.x, 1.75, st.z);
});
await waitFor(() => window.__LR.snapshot().still.observed === true, 15000);
s = await state();
check('apparition is held by the stare', s.still.glimpse === true && s.still.observed === true, `dist ${s.still.distance} m`);
const obsBefore = s.still.distance;
await waitSim(0.6);
s = await state();
check('apparition stays frozen while observed', s.still.glimpse === true && Math.abs(s.still.distance - obsBefore) < 0.05, `${obsBefore} -> ${s.still.distance}`);
await page.keyboard.press('q');
await waitSim(0.3);
s = await state();
check('pulse dissolves the apparition', s.still.glimpse === false, `glimpse ${s.still.glimpse}`);

// Scare director: a full bag of nine distinct scare kinds without immediate repeats.
await page.evaluate(() => window.__LR.debug.clearGhosts());
const kinds = [];
for (let i = 0; i < 9; i++) {
  await page.evaluate(() => window.__LR.debug.clearGhosts());
  kinds.push(await page.evaluate(() => window.__LR.debug.nextScare()));
}
const unique = new Set(kinds).size;
let repeats = 0;
for (let i = 1; i < kinds.length; i++) if (kinds[i] === kinds[i - 1]) repeats++;
check('scare bag cycles distinct kinds', unique === 9, `${unique} distinct: ${kinds.join(' > ')}`);
check('scare bag avoids immediate repeats', repeats === 0, `repeats ${repeats}`);

// New SFX hooks return without errors (muted context is safe in headless).
const sfx = await page.evaluate(() =>
  ['knock', 'musicbox', 'steam', 'rustle', 'intercom', 'steps', 'theme'].every((k) => window.__LR.triggerScare(k) === true),
);
check('new audio / theme scare triggers respond', sfx === true);
check('no console errors', logs.length === 0, `${logs.length} logs`);
reportLogs(logs);
console.log('FAILURES', failures);
await browser.close();
process.exit(failures ? 1 : 0);
