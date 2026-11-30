// Renders the Devpost gallery (3:2, 2880×1920) to docs/submission/gallery/:
//   the video cards re-laid at 3:2, plus fresh screenshots of the hosted console as the demo guest.
//   cd web && node scripts/render-gallery.mjs
// Automated browsers don't write ledger rows (navigator.webdriver), so this leaves no trace in the demo org.
import { mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from '@playwright/test';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const out = join(root, 'docs', 'submission', 'gallery');
mkdirSync(out, { recursive: true });
const CONSOLE = 'https://fieldnote-c28dc.web.app';

const browser = await chromium.launch({ channel: 'chrome' });

// ---------- cards, 1920×1280 ----------
const CARDS = { '01-title': '01-title', '03-idea': '02-idea', '04-routing': '08-routing', '05-tiers': '09-tiers', '06-code': '10-code', '07-results': '11-results', '08-firebase': '12-firebase' };
{
  const page = await browser.newPage({ viewport: { width: 1920, height: 1280 }, deviceScaleFactor: 1.5 });
  await page.goto(pathToFileURL(join(root, 'docs', 'submission', 'video', 'cards.html')).href);
  await page.addStyleTag({ content: 'section.card { height: 1280px !important; justify-content: center; }' });
  await page.evaluate(() => document.fonts.ready);
  for (const [src, name] of Object.entries(CARDS)) {
    await page.locator(`section[data-out="${src}"]`).screenshot({ path: join(out, `${name}.png`) });
    console.log(`${name}.png`);
  }
  await page.close();
}

// ---------- console, 1440×960 ----------
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 960 }, deviceScaleFactor: 2, colorScheme: 'dark' });
  await context.addInitScript(() => localStorage.setItem('fn-theme', 'dark'));
  const page = await context.newPage();
  await page.goto(`${CONSOLE}/signin`);
  await page.getByRole('button', { name: /Try the demo/ }).click();
  await page.waitForURL((u) => !u.pathname.startsWith('/signin'));

  const settle = async () => {
    // Firestore keeps a listen channel open, so the network never goes fully idle.
    await page.waitForLoadState('networkidle', { timeout: 4000 }).catch(() => {});
    await page.waitForFunction(() => !document.querySelector('.skeleton, [aria-busy="true"], .spinner'), null, { timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(800);
  };
  const shot = async (path, name, prepare) => {
    await page.goto(`${CONSOLE}${path}`);
    await settle();
    if (prepare) await prepare();
    await page.mouse.move(0, 0);
    await page.screenshot({ path: join(out, `${name}.png`) });
    console.log(`${name}.png`);
  };

  await shot('/jobs/job-1001', '04-console-job');
  await shot('/jobs/job-1001', '05-console-job-report', async () => {
    await page.locator('#report-title').evaluate((el) => el.closest('section, .card')?.scrollIntoView({ block: 'start' }));
    await page.evaluate(() => window.scrollBy(0, -24));
    await page.waitForTimeout(300);
  });
  await shot('/', '06-console-dashboard');
  await shot('/ledger', '07-console-ledger');
  await shot('/packs', '13-console-pack-review', async () => {
    await page.getByRole('button', { name: 'Review' }).nth(1).click();
    await settle();
    // The EE0 row (the code in the video), opened at the top of its tree.
    const row = page.locator('tr', { has: page.locator('td', { hasText: /^EE0$/ }) }).first();
    await row.getByRole('button', { name: 'Show steps' }).click();
    await page.waitForTimeout(400);
    await row.evaluate((el) => el.scrollIntoView({ block: 'start' }));
    await page.evaluate(() => window.scrollBy(0, -24));
    await page.waitForTimeout(300);
  });
  await context.close();
}

await browser.close();
