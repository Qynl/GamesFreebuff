// Before/after visual evidence: normal view, Still at mid range, Still at close range, jumpscare.
// Usage: node scripts/shots-realism.mjs before|after
import fs from 'node:fs';
import { openGame, shot, snap, reportLogs, OUT } from './harness.mjs';

// The software renderer can hand back a cleared canvas if a screenshot lands mid-frame.
// Retry when the PNG is suspiciously small (a normal high-quality frame is over 1 MB).
// Cleared canvases can keep the HUD and a right-edge sliver, so a broken dark frame still reached
// about 950 kB; solid frames measured here are 1.3-1.8 MB, so the default bar is 1.1 MB.
// A frozen simulation stops repainting after the screenshot has consumed the WebGL buffer, so retries
// for frozen frames pass onRetry to run a few live frames and freeze again before the next attempt.
async function solidShot(page, name, minBytes = 1100000, onRetry = null) {
  for (let i = 0; i < 4; i++) {
    const ms = await shot(page, name);
    const size = fs.statSync(`${OUT}/${name}.png`).size;
    if (size > minBytes) return `${ms} ms, ${Math.round(size / 1024)} KiB (try ${i + 1})`;
    console.log(`retry ${name}: only ${size} bytes (need > ${minBytes})`);
    if (onRetry) await onRetry();
    else {
      await page.waitForTimeout(200);
      await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
    }
  }
  return 'used last attempt';
}

const prefix = process.argv[2] || 'before';
const { browser, page, logs } = await openGame({
  params: 'adaptive=0&mute=1&seed=BLACKWATER-01&quality=high',
  width: 1280,
  height: 720,
});
await page.waitForTimeout(2400);
await page.click('#btn-start');
await page.waitForFunction(() => window.__LR.snapshot().phase === 'playing', null, { timeout: 60000 });
await page.waitForTimeout(900);

// Normal view from intake toward the corridor entry.
await page.evaluate(() => {
  window.__LR.teleportTo('spawn');
  window.__LR.setTorch(true);
});
await page.waitForTimeout(1500);
console.log('corridor ms', await solidShot(page, `${prefix}-corridor`));

// The Still at mid range in the intake room.
await page.evaluate(() => {
  window.__LR.debug.completeBreaker();
  window.__LR.debug.completeBeacon(0);
  window.__LR.debug.completeBeacon(1);
  window.__LR.debug.setStillActive(true, 2);
  window.__LR.debug.placeStillAhead(4.9, 'stalk', 2);
});
await page.waitForTimeout(800);
await page.evaluate(() => {
  const st = window.__LR.snapshot().still;
  window.__LR.lookAt(st.x, 1.55, st.z);
});
await page.waitForTimeout(1100);
await page.evaluate(() => {
  const st = window.__LR.snapshot().still;
  window.__LR.lookAt(st.x, 1.6, st.z);
});
const refreeze = async () => {
  await page.evaluate(() => window.__LR.debug.freezeSim?.(false));
  await page.waitForTimeout(100);
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  await page.evaluate(() => {
    window.__LR.debug.clearDread?.();
    window.__LR.debug.freezeSim?.(true);
  });
  await page.waitForTimeout(250);
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
};
// Let two real frames run so the new pose and camera are drawn, then freeze simulation so the
// slow software renderer cannot let the Still walk into the lens mid-screenshot.
await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
await page.evaluate(() => window.__LR.debug.freezeSim?.(true));
await page.waitForTimeout(250);
// Two more rendered frames while frozen: guarantees the canvas holds the frozen pose, not a cleared buffer.
await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
console.log('still mid', JSON.stringify((await snap(page)).still));
console.log('still-mid ms', await solidShot(page, `${prefix}-still-mid`, 1000000, refreeze));
await page.evaluate(() => window.__LR.debug.freezeSim?.(false));

// Close range: the creature is right in front of the lens.
await page.evaluate(() => {
  // Chase state drives the full stride so the frozen frame shows the fused body bending, not a rest pose.
  window.__LR.debug.placeStillAhead(2.9, 'chase', 3);
  const st = window.__LR.snapshot().still;
  window.__LR.lookAt(st.x, 1.9, st.z);
});
await page.waitForTimeout(700);
await page.evaluate(() => {
  const st = window.__LR.snapshot().still;
  window.__LR.lookAt(st.x, 1.92, st.z);
});
await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
// Evidence frame: clear the chase glitch slices and grain so the body itself is judged, then freeze.
await page.evaluate(() => {
  window.__LR.debug.clearDread?.();
  window.__LR.debug.freezeSim?.(true);
});
await page.waitForTimeout(250);
await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
console.log('still close', JSON.stringify((await snap(page)).still));
console.log('still-close ms', await solidShot(page, `${prefix}-still-close`, 1000000, refreeze));
await page.evaluate(() => window.__LR.debug.freezeSim?.(false));

// Jumpscare frame.
await page.evaluate(() => {
  // Remove the world Still so the frame shows only the in-engine jumpscare rig.
  window.__LR.debug.setStillActive(false);
  window.__LR.triggerScare('jumpscare');
});
if (prefix === 'before') {
  // Hold the old DOM overlay open long enough for the software renderer to finish a frame.
  await page.evaluate(() => {
    window.__holdScare = window.setInterval(() => {
      const js = document.querySelector('#jumpscare');
      if (!js) return;
      js.classList.remove('hidden');
      js.classList.add('active');
      js.style.animation = 'none';
      const img = document.querySelector('#js-img');
      if (img) {
        img.style.animation = 'none';
        img.style.opacity = '1';
        img.style.transform = 'scale(1.08)';
      }
    }, 16);
  });
  await page.waitForTimeout(400);
  console.log('jumpscare ms', await solidShot(page, `${prefix}-jumpscare`));
  await page.evaluate(() => clearInterval(window.__holdScare));
} else {
  // Hold the in-engine scare at mid-lunge so the slow software renderer draws the real frame.
  await page.evaluate(() => {
    window.__LR.debug.holdScare(0.42);
  });
  await page.waitForTimeout(500);
  console.log('jumpscare state', JSON.stringify(await page.evaluate(() => window.__LR.snapshot().jumpscare)));
  console.log('jumpscare ms', await solidShot(page, `${prefix}-jumpscare`, 1000000));
  await page.evaluate(() => window.__LR.debug.holdScare(null));
  await page.waitForTimeout(250);
}
const jsState = await page.evaluate(() => ({
  cls: document.querySelector('#jumpscare')?.className ?? '',
  hasImg: !!document.querySelector('#js-img'),
}));
console.log('jumpscare dom', JSON.stringify(jsState));
reportLogs(logs);
await browser.close();
