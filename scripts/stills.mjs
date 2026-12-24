// Genera las imágenes fijas del recorrido a partir de la maqueta 3D.
// Uso: `npm run dev` en otra terminal y luego `node scripts/stills.mjs [url]`.
import { createRequire } from 'node:module';
import sharp from 'sharp';

const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.argv[2] ?? 'http://localhost:4321';
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 1200, height: 1200 } });
for (const stop of [0, 1, 2, 3, 4]) {
  await page.goto(`${url}/?parada=${stop}`);
  await page.waitForSelector('[data-live]', { timeout: 60000 });
  await page.addStyleTag({ content: `body,.tour,.stage{background:none!important} header,.steps,.chat,.still,astro-dev-toolbar{display:none!important} .view{inset:0!important;height:100%!important} .live{transition:none!important}` });
  await page.waitForTimeout(2500);
  const png = await page.locator('.stage').screenshot({ omitBackground: true });
  await sharp(png).webp({ quality: 86, alphaQuality: 90 }).toFile(`src/assets/stops/${stop}.webp`);
  console.log('parada', stop);
}
await browser.close();
