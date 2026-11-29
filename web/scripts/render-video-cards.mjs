// Renders the demo-video graphics in docs/submission/video/cards.html to PNGs (3840×2160).
//   cd web && node scripts/render-video-cards.mjs
// Cards are full-frame; overlays keep a transparent background for the video editor.
import { mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from '@playwright/test';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const dir = join(root, 'docs', 'submission', 'video');
const out = join(dir, 'png');
mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 2 });
await page.goto(pathToFileURL(join(dir, 'cards.html')).href);
await page.evaluate(() => document.fonts.ready);

for (const section of await page.locator('section[data-out]').all()) {
  const name = await section.getAttribute('data-out');
  const overlay = (await section.getAttribute('class'))?.includes('overlay');
  await section.screenshot({ path: join(out, `${name}.png`), omitBackground: overlay });
  console.log(`${name}.png`);
}
await browser.close();
