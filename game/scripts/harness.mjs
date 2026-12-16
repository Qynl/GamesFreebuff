import { chromium } from 'playwright';
import fs from 'node:fs';

export const OUT = process.env.LR_OUT || '../evidence/last-return';
fs.mkdirSync(OUT, { recursive: true });

export const BASE_URL = process.env.LR_URL || 'http://127.0.0.1:4173/';
export const LAUNCH_ENV = {
  ...process.env,
  LD_LIBRARY_PATH: '/tmp/lr-sysroot/usr/lib/x86_64-linux-gnu:/tmp/lr-sysroot/lib/x86_64-linux-gnu',
  FONTCONFIG_FILE: '/tmp/lr-fonts.conf',
};
export const LAUNCH_ARGS = [
  '--no-sandbox',
  '--use-angle=swiftshader',
  '--enable-unsafe-swiftshader',
  '--ignore-gpu-blocklist',
  '--autoplay-policy=no-user-gesture-required',
];

export async function openGame(opts = {}) {
  const {
    params = 'adaptive=0&mute=1&seed=BLACKWATER-01&quality=medium',
    width = 1280,
    height = 720,
    dpr = 1,
    touch = false,
    mobile = false,
  } = opts;
  const browser = await chromium.launch({ headless: true, env: LAUNCH_ENV, args: LAUNCH_ARGS });
  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: dpr,
    hasTouch: touch,
    isMobile: mobile,
    userAgent: mobile
      ? 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Mobile Safari/537.36'
      : undefined,
  });
  const page = await ctx.newPage();
  const logs = [];
  page.on('console', (m) => {
    if (m.type() === 'error' || m.type() === 'warning') logs.push(`[${m.type()}] ${m.text()}`);
  });
  page.on('pageerror', (e) => logs.push(`[pageerror] ${e.message}`));
  const url = `${BASE_URL}?${params}`;
  const t0 = Date.now();
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForFunction(() => window.__LR && window.__LR.ready, null, { timeout: 90000 });
  const readyMs = Date.now() - t0;
  return { browser, ctx, page, logs, url, readyMs };
}

export async function snap(page) {
  return page.evaluate(() => window.__LR?.snapshot?.() ?? null);
}

export async function shot(page, name, timeout = 120000) {
  const t = Date.now();
  await page.screenshot({ path: `${OUT}/${name}.png`, timeout });
  return Date.now() - t;
}

export function reportLogs(logs, label = 'LOGS') {
  console.log(label, 'count=' + logs.length);
  for (const l of logs.slice(0, 20)) console.log('  ', l);
}
