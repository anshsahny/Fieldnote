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

// Picture-in-picture versions of the overlays: just the label, opaque, square corners, no shadow.
// iMovie on iPad places a photo overlay as a rectangle and may not keep PNG transparency.
const pip = join(out, 'pip');
mkdirSync(pip, { recursive: true });
await page.addStyleTag({
  content: '.lt, .corner { border-radius: 0 !important; box-shadow: none !important; background: #0c1311 !important; }',
});
for (const section of await page.locator('section.overlay[data-out]').all()) {
  const name = await section.getAttribute('data-out');
  await section.locator('.lt, .corner').first().screenshot({ path: join(pip, `${name}.png`) });
  console.log(`pip/${name}.png`);
}
await browser.close();
