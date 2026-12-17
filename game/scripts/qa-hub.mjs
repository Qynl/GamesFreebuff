// Hub + navigation + mobile hub QA against the staged .live tree.
import { chromium } from 'playwright';
import { LAUNCH_ENV, LAUNCH_ARGS, shot, reportLogs } from './harness.mjs';

const HUB = process.env.LR_HUB || 'http://127.0.0.1:4174/';
const browser = await chromium.launch({ headless: true, env: LAUNCH_ENV, args: LAUNCH_ARGS });
let failures = 0;
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ' · ' + detail : ''}`);
  if (!ok) failures++;
};
const logs = [];

// Desktop hub.
const dctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const dpage = await dctx.newPage();
dpage.on('pageerror', (e) => logs.push(`[desktop pageerror] ${e.message}`));
dpage.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') logs.push(`[desktop ${m.type()}] ${m.text()}`); });
await dpage.goto(HUB, { waitUntil: 'domcontentloaded', timeout: 60000 });
await dpage.waitForTimeout(1500);
check('hub has six cards', (await dpage.locator('a.game').count()) === 6);
check('hub heading updated', (await dpage.locator('#hub-title').innerText()).toLowerCase().includes('six worlds'));
check('hub stats updated', (await dpage.locator('.stats').innerText()).includes('06'));
const imgs = await dpage.evaluate(() => [...document.querySelectorAll('img')].map((i) => ({ src: i.getAttribute('src'), ok: i.complete && i.naturalWidth > 0 })));
check('hub images loaded', imgs.every((i) => i.ok), imgs.map((i) => `${i.src}:${i.ok}`).join(', '));
const overflowD = await dpage.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
check('hub desktop no horizontal overflow', overflowD <= 1, `${overflowD}px`);
const cardLink = dpage.locator('a.game[href="./last-return/"]');
check('LAST RETURN card present', await cardLink.isVisible());
check('HADAL card preserved', await dpage.locator('a.game[href="./hadal/"]').isVisible());
check('THE BACKROOMS card preserved', await dpage.locator('a.game[href="./backrooms/"]').isVisible());
check('LAST RETURN is fifth card', await dpage.locator('a.game').nth(4).getAttribute('href') === './last-return/');
await shot(dpage, '60-hub-desktop');

// Click through to the game. The production boot has no QA hooks, so wait for the
// real title screen through the DOM exactly as a player would see it.
await cardLink.click();
await dpage.waitForURL('**/last-return/', { timeout: 30000 });
await dpage.waitForFunction(
  () => {
    const title = document.querySelector('#title');
    const start = document.querySelector('#btn-start');
    const site = document.querySelector('#title-site')?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
    return (
      !!title &&
      !title.classList.contains('hidden') &&
      !!start &&
      start.offsetParent !== null &&
      site.length > 0 &&
      !site.includes('GENERATING')
    );
  },
  null,
  { timeout: 90000 },
);
await dpage.waitForTimeout(1500);
check('card navigates to /last-return/', dpage.url().includes('/last-return/'), dpage.url());
check(
  'game boots from live path (title DOM visible)',
  await dpage.evaluate(() => {
    const title = document.querySelector('#title');
    const start = document.querySelector('#btn-start');
    return (
      !!title &&
      !title.classList.contains('hidden') &&
      !!start &&
      start.offsetParent !== null &&
      document.querySelector('#app')?.getAttribute('data-state') !== 'boot'
    );
  }),
);
check('QA hooks absent without qa=1', await dpage.evaluate(() => typeof window.__LR === 'undefined'));
const qaChunkRequests = await dpage.evaluate(() =>
  performance
    .getEntriesByType('resource')
    .map((e) => e.name)
    .filter((n) => /\/assets\/qa-[^/]+\.js$/.test(n)),
);
check('QA chunk not requested without qa=1', qaChunkRequests.length === 0, qaChunkRequests.join(', ') || 'none');
const liveTitle = await dpage.evaluate(() => document.querySelector('#title-site')?.textContent?.replace(/\s+/g, ' ').trim());
check('live title site populated', !!liveTitle && !liveTitle.includes('GENERATING'), liveTitle);
await shot(dpage, '61-live-title');
await dctx.close();

// Mobile hub.
const mctx = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 1,
  hasTouch: true,
  isMobile: true,
  userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Mobile Safari/537.36',
});
const mpage = await mctx.newPage();
mpage.on('pageerror', (e) => logs.push(`[mobile pageerror] ${e.message}`));
mpage.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') logs.push(`[mobile ${m.type()}] ${m.text()}`); });
await mpage.goto(HUB, { waitUntil: 'domcontentloaded', timeout: 60000 });
await mpage.waitForTimeout(1200);
const overflowM = await mpage.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
check('hub mobile no horizontal overflow', overflowM <= 1, `${overflowM}px`);
check('mobile hub has six cards', (await mpage.locator('a.game').count()) === 6);
await shot(mpage, '62-hub-mobile');
await mctx.close();

reportLogs(logs);
console.log('FAILURES', failures);
await browser.close();
process.exit(failures ? 1 : 0);
