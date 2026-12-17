import { chromium } from 'playwright';
import fs from 'node:fs';

export const OUT = process.env.LR_OUT || '../evidence/last-return';
fs.mkdirSync(OUT, { recursive: true });

export const BASE_URL = process.env.LR_URL || 'http://127.0.0.1:4173/';
// This VM's headless Chromium needs a sysroot and fontconfig. Other machines can omit them
// or point LR_LD_LIBRARY_PATH / LR_FONTCONFIG_FILE at their own copies.
const defaultSysroot = '/tmp/lr-sysroot';
const ldPath =
  process.env.LR_LD_LIBRARY_PATH ||
  (fs.existsSync(defaultSysroot) ? `${defaultSysroot}/usr/lib/x86_64-linux-gnu:${defaultSysroot}/lib/x86_64-linux-gnu` : '');
const fontConf = process.env.LR_FONTCONFIG_FILE || (fs.existsSync('/tmp/lr-fonts.conf') ? '/tmp/lr-fonts.conf' : '');
export const LAUNCH_ENV = {
  ...process.env,
  ...(ldPath ? { LD_LIBRARY_PATH: ldPath } : {}),
  ...(fontConf ? { FONTCONFIG_FILE: fontConf } : {}),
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
  // QA hooks (window.__LR) only exist with ?qa=1; every QA script opts in here.
  // LR_FAST=1 adds &fast=1: tiny render target + no shadow pass for logic tests on software WebGL.
  let query = /(?:^|&)qa=1(?:&|$)/.test(params) ? params : `${params}&qa=1`;
  if (process.env.LR_FAST === '1' && !/(?:^|&)fast=/.test(query)) query += '&fast=1';
  const url = `${BASE_URL}?${query}`;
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
