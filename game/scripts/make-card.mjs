// Converts a captured gameplay frame into the hub card JPEG.
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH_ENV, LAUNCH_ARGS } from './harness.mjs';
const src = process.argv[2] || '../evidence/last-return/30-still.png';
const dst = process.argv[3] || '../.live/last-return/card.jpg';
const b64 = fs.readFileSync(src).toString('base64');
const browser = await chromium.launch({ headless: true, env: LAUNCH_ENV, args: LAUNCH_ARGS });
const page = await browser.newPage();
const dataUrl = await page.evaluate(async (src64) => {
  const img = new Image();
  img.src = 'data:image/png;base64,' + src64;
  await img.decode();
  const c = document.createElement('canvas');
  c.width = 1280;
  c.height = 720;
  const ctx = c.getContext('2d');
  ctx.drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', 0.86);
}, b64);
fs.writeFileSync(dst, Buffer.from(dataUrl.split(',')[1], 'base64'));
console.log('card written', dst, fs.statSync(dst).size, 'bytes');
await browser.close();
