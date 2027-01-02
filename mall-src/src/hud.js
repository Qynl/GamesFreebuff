/* DOM HUD, prompts, toasts, result card and the live floor-plan minimap. */
import { FLOOR_H } from './core.js';

const $ = (id) => document.getElementById(id);

const ZONE_KICKER = {
  atrium: 'GROUND FLOOR · THE HEART OF THE MALL',
  clothing: 'NORTH CONCOURSE · FASHION',
  volt: 'NORTH CONCOURSE · TECHNOLOGY',
  toys: 'NORTH CONCOURSE · TOYS',
  market: 'NORTH CONCOURSE · GROCERY',
  food: 'GROUND FLOOR · DINING',
  parking: 'GROUND FLOOR · GARAGE P2',
  cinema: 'SKY DECK · CINEMA',
  security: 'SKY DECK · STAFF ONLY',
};

/* ---------- static floor plan ---------- */
function drawBaseMap(level) {
  const c = document.createElement('canvas'); c.width = c.height = 360;
  const x = c.getContext('2d');
  const S = 360 / 64.4, ox = 32.2, oy = 24.0, oyPad = (360 - 48.2 * S) / 2;
  const X = (wx) => (wx + ox) * S, Y = (wz) => (wz + oy) * S + oyPad;
  const rect = (x1, z1, x2, z2, fill, stroke, lw = 1) => {
    x.beginPath(); x.rect(X(x1), Y(z1), (x2 - x1) * S, (z2 - z1) * S);
    if (fill) { x.fillStyle = fill; x.fill(); }
    if (stroke) { x.strokeStyle = stroke; x.lineWidth = lw; x.stroke(); }
  };
  const label = (wx, wz, text, color = 'rgba(247,241,230,0.45)', size = 8) => {
    x.fillStyle = color; x.font = `800 ${size}px "Manrope Variable", sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(text, X(wx), Y(wz));
  };
  x.fillStyle = '#070c17'; x.fillRect(0, 0, 360, 360);
  // faint grid
  x.strokeStyle = 'rgba(120,150,200,0.06)'; x.lineWidth = 1;
  for (let gx = -30; gx <= 30; gx += 6) { x.beginPath(); x.moveTo(X(gx), 0); x.lineTo(X(gx), 360); x.stroke(); }
  for (let gz = -22; gz <= 22; gz += 6) { x.beginPath(); x.moveTo(0, Y(gz)); x.lineTo(360, Y(gz)); x.stroke(); }

  if (level === 0) {
    rect(-31.44, -23.44, 31.44, 23.38, 'rgba(10,16,28,0.9)', null);
    rect(-31.44, -23.44, -19.95, -11.0, '#1a2740', 'rgba(242,200,121,0.32)');
    rect(-19.95, -23.44, -8.25, -11.0, '#17253d', 'rgba(111,230,255,0.4)');
    rect(8.25, -23.44, 19.7, -11.0, '#24203a', 'rgba(255,190,120,0.38)');
    rect(19.7, -23.44, 31.44, -11.0, '#152b2c', 'rgba(125,255,182,0.34)');
    rect(-31.44, -11.0, 31.44, 11.6, '#111c31', 'rgba(150,180,230,0.18)');
    rect(-31.44, 11.6, 14.62, 23.38, '#1a1a2b', 'rgba(255,176,102,0.28)');
    rect(14.62, 11.6, 31.44, 23.38, '#101a2b', 'rgba(120,150,255,0.3)');
    label(-25.7, -17.2, 'CLOTHING', 'rgba(255,220,200,0.55)'); label(-14.1, -17.2, 'VOLT', 'rgba(160,236,255,0.62)');
    label(14.0, -17.2, 'TOYS', 'rgba(255,220,160,0.6)'); label(25.6, -17.2, 'MARKET', 'rgba(150,255,195,0.55)');
    label(-24.5, 21.9, 'SKY COURT', 'rgba(255,200,150,0.5)'); label(23.0, 22.6, 'P2', 'rgba(160,185,255,0.55)', 9); label(0, 1.3, 'ATRIUM', 'rgba(200,215,240,0.38)');
    // escalator markers
    for (const [ex, up] of [[-18, 1], [18, -1]]) {
      x.fillStyle = up ? 'rgba(242,200,121,0.55)' : 'rgba(242,200,121,0.3)';
      x.fillRect(X(ex) - 4, Y(6.4), 8, (11.4 - 6.4) * S);
      x.fillStyle = '#0b1220'; x.font = '900 9px "Manrope Variable", sans-serif'; x.textAlign = 'center'; x.fillText(up ? '▲' : '▼', X(ex), Y(9.0));
    }
    // elevator shaft
    rect(22.2, 14.8, 25.8, 17.2, 'rgba(242,200,121,0.22)', 'rgba(242,200,121,0.7)');
    label(24.0, 16.0, 'LIFT', 'rgba(255,230,180,0.9)', 7);
  } else {
    rect(-26.0, 11.62, 26.0, 18.0, '#1b2338', 'rgba(242,200,121,0.4)');
    rect(-9.6, 18.0, 9.6, 27.4, '#231c38', 'rgba(255,180,150,0.4)');
    rect(-26.0, 14.3, -22.3, 17.8, '#142c39', 'rgba(111,230,255,0.5)');
    label(0, 24.7, 'LUMIÈRE', 'rgba(255,215,190,0.5)'); label(-24.15, 16.05, 'CCTV', 'rgba(140,235,255,0.85)', 7);
    label(-14, 12.5, 'SKY DECK', 'rgba(210,220,240,0.4)'); label(14, 12.5, 'SKY DECK', 'rgba(210,220,240,0.4)');
    for (const ex of [-18, 18]) {
      x.fillStyle = 'rgba(242,200,121,0.45)'; x.fillRect(X(ex) - 4, Y(13.9), 8, 4);
    }
    rect(22.2, 14.8, 25.8, 17.2, 'rgba(242,200,121,0.22)', 'rgba(242,200,121,0.7)');
    label(24.0, 16.0, 'LIFT', 'rgba(255,230,180,0.9)', 7);
  }
  // outer line
  x.strokeStyle = 'rgba(150,175,220,0.25)'; x.lineWidth = 1.4; x.strokeRect(X(-31.44), Y(-23.44), 62.88 * S, 46.82 * S);
  return { canvas: c, X, Y };
}

export function createHud(world) {
  const el = {
    body: document.body,
    objective: $('objective-text'), dist: $('objective-dist'), pips: [...document.querySelectorAll('#loot-pips .pip')],
    timer: $('timer-val'), alertChip: $('alert-chip'), alertText: $('alert-text'),
    cashVal: $('cash-val'), cashCount: $('cash-count'), wanted: $('wanted-chip'), wantedStars: [...document.querySelectorAll('#wanted-stars i')],
    reticle: $('reticle'), ring: $('detect-ring'), arc: $('detect-arc'),
    prompt: $('prompt'), promptKey: $('prompt-key'), promptText: $('prompt-text'),
    banner: $('area-banner'), bannerK: $('area-kicker'), bannerN: $('area-name'),
    toast: $('toast'), ammo: $('ammo-count'), minimap: $('minimap'), mapLabel: $('minimap-label'),
    veil: $('hide-veil'), flash: $('flash'),
    title: $('title'), howto: $('howto'), pause: $('pause'), result: $('result'),
    titleBest: $('title-best'), pauseBest: $('pause-best'),
    resultKicker: $('result-kicker'), resultTitle: $('result-title'), resultCopy: $('result-copy'), resultStats: $('result-stats'),
    hint: document.getElementById('hints'),
  };
  el.resultCard = el.result.querySelector('.modal-card');
  const ctx2d = el.minimap.getContext('2d');
  const maps = { 0: drawBaseMap(0), 1: drawBaseMap(1) };
  let toastTimer = 0, bannerTimer = 0, lastPrompt = '', lastAlert = '', lastObjective = '', lastDist = '', lastTime = '', lastAmmo = -1, lastMapLevel = -1;
  let lastCash = '', lastLootCount = '', lastWanted = -1, lastWantedPulse = false;
  const cache = {};

  function openOverlay(which, on) { el[which].classList.toggle('open', on); }
  function setState(state) {
    for (const s of ['title', 'playing', 'paused', 'result']) el.body.classList.toggle('state-' + s, s === state);
    cache.state = state;
    if (state !== 'title') openOverlay('title', false);
  }
  function openTitle() { setState('title'); openOverlay('title', true); openOverlay('pause', false); openOverlay('result', false); }
  function openPause(best) { setState('paused'); openOverlay('pause', true); if (best) el.pauseBest.textContent = best; }
  function closePause() { openOverlay('pause', false); setState('playing'); }

  function setObjective(text, loot, distText) {
    if (text !== lastObjective) { lastObjective = text; el.objective.textContent = text; }
    if (distText !== lastDist) { lastDist = distText; el.dist.textContent = distText || ''; }
    if (cache.loot !== loot) { cache.loot = loot; el.pips.forEach((p, i) => p.classList.toggle('on', i < loot)); }
  }
  function setTimer(sec) {
    const s = Math.max(0, Math.floor(sec)); const str = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    if (str !== lastTime) { lastTime = str; el.timer.textContent = str; }
  }
  function setAmmo(n) { if (n !== lastAmmo) { lastAmmo = n; el.ammo.textContent = String(n); } }
  function setCash(n, items, total) {
    if (!el.cashVal) return;
    const str = '$' + Math.max(0, Math.round(n)).toLocaleString('en-US');
    if (str !== lastCash) { lastCash = str; el.cashVal.textContent = str; }
    const cnt = `${items}/${total}`;
    if (cnt !== lastLootCount) { lastLootCount = cnt; if (el.cashCount) el.cashCount.textContent = cnt; }
  }
  function setWanted(n, pulse) {
    if (!el.wanted || !el.wantedStars.length) return;
    if (n === lastWanted && pulse === lastWantedPulse) return;
    lastWanted = n; lastWantedPulse = pulse;
    el.wanted.classList.toggle('show', n > 0);
    el.wanted.classList.toggle('pulse', !!pulse && n > 0);
    el.wantedStars.forEach((s, i) => s.classList.toggle('on', i < n));
  }
  function setAlert(kind, text) {
    const key = kind + '|' + text;
    if (key === lastAlert) return;
    lastAlert = key;
    el.alertChip.className = 'chip alert-chip ' + kind;
    el.alertText.textContent = text;
  }
  function setPrompt(show, key, text) {
    el.reticle.classList.toggle('hot', !!show);
    const sig = show ? key + '|' + text : '';
    if (sig === lastPrompt) return;
    lastPrompt = sig;
    el.prompt.classList.toggle('show', !!show);
    if (show) { el.promptKey.textContent = key; el.promptText.textContent = text; }
  }
  function setRing(progress, hot) {
    if (progress <= 0.02) { el.ring.classList.remove('show'); return; }
    el.ring.classList.add('show');
    el.ring.classList.toggle('hot', !!hot);
    el.arc.style.strokeDashoffset = String(113.1 * (1 - Math.min(1, progress)));
  }
  function toast(text, kind = '', ms = 2600) {
    el.toast.textContent = text;
    el.toast.className = 'show ' + kind;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.toast.className = kind; }, ms);
  }
  function banner(kicker, name, ms = 2700) {
    el.bannerK.textContent = kicker; el.bannerN.textContent = name;
    el.banner.classList.add('show');
    clearTimeout(bannerTimer);
    bannerTimer = setTimeout(() => el.banner.classList.remove('show'), ms);
  }
  function zoneBanner(id) {
    const z = world.zones[id];
    if (!z) return;
    banner(ZONE_KICKER[id] || 'NORTHGATE MALL', z.label);
  }
  function veil(spot) {
    el.veil.className = spot ? 'on ' + spot.type : '';
  }
  function flash(color = '#fff', alpha = 0.28) {
    el.flash.style.background = color;
    el.flash.style.setProperty('--fa', String(alpha));
    el.flash.classList.remove('go');
    void el.flash.offsetWidth;
    el.flash.classList.add('go');
  }
  function setBest(best, which) {
    if (which === 'title') { el.titleBest.textContent = best ? `Best getaway ${best}` : ''; el.titleBest.hidden = !best; }
    if (which === 'pause') el.pauseBest.textContent = best || '—';
  }
  function showResult({ won, time, drops, caughtBy, reason, best, cash = 0, items = 0, totalItems = 0 }) {
    setState('result');
    setPrompt(false, '', '');
    clearTimeout(toastTimer); el.toast.className = '';
    clearTimeout(bannerTimer); el.banner.classList.remove('show');
    // Reset the inner card only: the section keeps its overlay classes so it can open and close.
    if (el.resultCard) el.resultCard.className = 'modal-card result-card';
    const t = Math.floor(time);
    const timeStr = `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
    const moneyStr = '$' + Math.round(cash).toLocaleString('en-US');
    const bare = totalItems > 0 && items >= totalItems * 0.85;
    if (won) {
      el.resultKicker.textContent = 'HEIST REPORT · CLEAN GETAWAY';
      el.resultKicker.className = 'kicker calm';
      el.resultTitle.textContent = 'Clean getaway.';
      el.resultTitle.className = 'calm';
      el.resultCopy.innerHTML = `All three Star Drops are out the door — and <b>${moneyStr}</b> in mall goods rides along.${bare ? ' You left the shelves almost bare.' : ''}${best ? ' <b>New best time!</b>' : ''}`;
    } else {
      el.resultKicker.textContent = 'HEIST REPORT · BUSTED';
      el.resultKicker.className = 'kicker busted';
      el.resultTitle.textContent = 'Busted.';
      el.resultTitle.className = 'busted';
      el.resultCopy.textContent = reason || (caughtBy ? `${caughtBy} caught up with you. Next time use the dark, a locker or a thrown can.` : 'A guard caught up with you. Next time use the dark, a locker or a thrown can.');
    }
    const stats = `<span><b>${timeStr}</b>time</span><span><b>${drops}/3</b>star drops</span><span><b>${moneyStr}</b>haul</span><span><b>${items}/${totalItems}</b>items stolen</span>`;
    el.resultStats.innerHTML = won ? `${stats}${best ? '<span><b>NEW</b>best time</span>' : ''}` : stats;
    el.result.className = 'overlay modal-overlay open';
    setTimeout(() => { const b = $('btn-retry'); if (b) b.focus({ preventScroll: true }); }, 60);
  }

  const COL = { patrol: '#9aa7bd', suspicious: '#ffb347', investigate: '#ffb347', respond: '#ffb347', chase: '#ff5470', stunned: '#6fe6ff', search: '#8feaff' };

  function drawMinimap(player, guards, cams, drops, target) {
    const lvl = player.level;
    const m = maps[lvl] || maps[0];
    const X = m.X, Y = m.Y, c = ctx2d;
    c.clearRect(0, 0, 360, 360);
    c.drawImage(m.canvas, 0, 0);
    if (lastMapLevel !== lvl) { lastMapLevel = lvl; el.mapLabel.textContent = lvl === 1 ? 'SKY DECK · L1' : 'GROUND FLOOR'; }
    const now = performance.now() / 1000;
    // cameras on this floor
    for (const cam of cams) {
      if (cam.level !== lvl) continue;
      const cx = X(cam.x), cy = Y(cam.z);
      c.save(); c.translate(cx, cy); c.rotate(-cam.yaw + Math.PI);
      c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, cam.range * (360 / 64.4), Math.PI / 2 - cam.half - 0.0, Math.PI / 2 + cam.half);
      c.closePath(); c.fillStyle = !cam.online ? 'rgba(120,130,150,0.05)' : cam.alert ? 'rgba(255,84,112,0.24)' : 'rgba(111,230,255,0.11)'; c.fill();
      c.restore();
      c.beginPath(); c.arc(cx, cy, 4, 0, Math.PI * 2);
      c.fillStyle = !cam.online ? '#59647a' : cam.alert ? '#ff5470' : '#6fe6ff'; c.fill();
      c.strokeStyle = 'rgba(6,10,18,0.9)'; c.lineWidth = 1.5; c.stroke();
    }
    // steal spots still full of goods on this floor
    for (const s of world.lootSpots) {
      if (s.looted || s.level !== lvl) continue;
      c.fillStyle = 'rgba(242, 200, 121, 0.6)';
      c.fillRect(X(s.vx) - 1.6, Y(s.vz) - 1.6, 3.2, 3.2);
    }
    // drops
    for (const d of drops) {
      if (d.collected || d.level !== lvl) continue;
      const px = X(d.x), py = Y(d.z), isT = target && target.what === 'drop' && target.id === d.id;
      const s = isT ? 5.5 + Math.sin(now * 5) * 1.2 : 4.2;
      c.save(); c.translate(px, py); c.rotate(Math.PI / 4);
      c.fillStyle = isT ? '#ffe9b8' : '#f2c879'; c.fillRect(-s, -s, s * 2, s * 2);
      c.strokeStyle = 'rgba(20,14,6,0.85)'; c.lineWidth = 1.5; c.strokeRect(-s, -s, s * 2, s * 2);
      c.restore();
    }
    // van
    if (lvl === 0) {
      const vx = X(world.van.x), vy = Y(world.van.z - 0.5), isT = target && target.what === 'van';
      c.fillStyle = isT ? '#b8ffd9' : '#6ff2c1';
      c.fillRect(vx - 7, vy - 8, 14, 16);
      c.strokeStyle = 'rgba(6,14,10,0.9)'; c.lineWidth = 1.5; c.strokeRect(vx - 7, vy - 8, 14, 16);
      if (isT) { c.strokeStyle = `rgba(111,242,193,${0.5 + Math.sin(now * 4) * 0.3})`; c.lineWidth = 2; c.beginPath(); c.arc(vx, vy, 12 + Math.sin(now * 4) * 2, 0, Math.PI * 2); c.stroke(); }
    }
    // guards on this floor
    for (const g of guards) {
      if (g.level !== lvl) continue;
      const gx = X(g.x), gy = Y(g.z);
      if (g.state !== 'stunned') {
        c.save(); c.translate(gx, gy); c.rotate(-g.yaw + Math.PI);
        c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 6.2 * (360 / 64.4), Math.PI / 2 - 0.55, Math.PI / 2 + 0.55); c.closePath();
        c.fillStyle = g.state === 'chase' ? 'rgba(255,84,112,0.3)' : g.state === 'patrol' ? 'rgba(200,210,230,0.12)' : 'rgba(255,179,71,0.24)'; c.fill();
        c.restore();
      }
      c.beginPath(); c.arc(gx, gy, 4.6, 0, Math.PI * 2);
      c.fillStyle = COL[g.state] || COL.patrol; c.fill();
      c.strokeStyle = 'rgba(6,10,18,0.92)'; c.lineWidth = 1.6; c.stroke();
      if (g.state === 'chase') { c.beginPath(); c.arc(gx, gy, 8 + Math.sin(now * 10) * 2, 0, Math.PI * 2); c.strokeStyle = 'rgba(255,84,112,0.8)'; c.lineWidth = 1.6; c.stroke(); }
    }
    // player arrow
    const px = X(player.x), py = Y(player.z);
    c.save(); c.translate(px, py); c.rotate(-player.yaw);
    c.beginPath(); c.moveTo(0, -9); c.lineTo(6.4, 6.5); c.lineTo(0, 3.4); c.lineTo(-6.4, 6.5); c.closePath();
    c.fillStyle = '#fff6e2'; c.fill(); c.strokeStyle = '#1a1408'; c.lineWidth = 2; c.stroke();
    c.restore();
  }

  return {
    el, setState, openTitle, openPause, closePause, openOverlay, setObjective, setTimer, setAmmo, setCash, setWanted, setAlert, setPrompt, setRing,
    toast, banner, zoneBanner, veil, flash, setBest, showResult, drawMinimap, cache,
  };
}
