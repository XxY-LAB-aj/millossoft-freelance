// Comprueba la web compilada en un navegador real.
// Uso: `npm run build && npm run preview` y, en otra terminal, `npm run e2e [url]`.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.argv[2] ?? 'http://localhost:4321';
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });

async function open(path, options = {}) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, ...options });
  const page = await context.newPage();
  const problems = [];
  const requests = [];
  page.on('pageerror', (e) => problems.push(e.message));
  page.on('console', (m) => m.type() === 'error' && problems.push(m.text()));
  page.on('request', (r) => requests.push(r.url()));
  await page.goto(url + path);
  return { page, problems, requests, close: () => context.close() };
}

const checks = {
  async 'la maqueta 3D arranca y sigue la hora al bajar'() {
    const { page, problems, close } = await open('/');
    await page.waitForSelector('[data-live]', { timeout: 40000 });
    await page.evaluate(() => scrollTo({ top: document.querySelector('.tour').offsetHeight - innerHeight, behavior: 'instant' }));
    await page.waitForFunction(() => document.querySelector('.tour').dataset.stop === '4');
    assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('.tour')).backgroundColor), 'rgb(18, 38, 63)');
    assert.deepEqual(problems, []);
    await close();
  },
  async 'con movimiento reducido hay imagen fija y no se descarga el 3D'() {
    const { page, requests, close } = await open('/', { reducedMotion: 'reduce' });
    await page.waitForLoadState('networkidle');
    assert.equal(await page.locator('canvas').count(), 0);
    assert.ok(await page.locator('.still').first().evaluate((i) => i.naturalWidth > 0));
    assert.ok(!requests.some((r) => /TourScene/.test(r)), 'se descargó Three.js');
    for (const t of ['Punto de venta', 'ERP e inventario', 'CRM', 'Webs y tiendas a medida']) assert.ok(await page.locator('.step', { hasText: t }).count());
    await close();
  },
  async 'el formulario vacío avisa y el lleno lleva el mensaje intacto'() {
    const { page, close } = await open('/', { reducedMotion: 'reduce' });
    await page.locator('#contacto').scrollIntoViewIfNeeded();
    await page.waitForFunction(() => !document.querySelector('astro-island[ssr] .form'));
    if (await page.locator('.missing').count()) {
      assert.equal(await page.locator('a[href*="wa.me"], a[href="mailto:"]').count(), 0, 'hay enlaces de contacto vacíos');
      console.log('  (sin WhatsApp en site.ts: el envío del formulario no se comprueba)');
      return close();
    }
    const send = page.getByRole('link', { name: 'Seguir en WhatsApp' });
    await send.click();
    assert.equal(await page.locator('.error').count(), 2);
    assert.ok(page.url().startsWith(url), 'salió de la página');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'c-name');
    await page.fill('#c-name', 'Íñigo & Ñ');
    await page.locator('.chips label', { hasText: 'CRM' }).click();
    await page.fill('#c-details', '100% a medida #1\n¿Precio?');
    assert.equal(await page.locator('.error').count(), 0);
    const text = new URL(await send.getAttribute('href')).searchParams.get('text');
    assert.equal(text, 'Hola, soy Íñigo & Ñ. Me interesa: CRM.\n\n100% a medida #1\n¿Precio?');
    await close();
  },
  async 'una página que no existe ofrece salida'() {
    const { page, close } = await open('/proyectos/no-existe');
    assert.match(await page.locator('h1').innerText(), /no hay nada/);
    await page.getByRole('link', { name: 'Volver al inicio' }).click();
    await page.waitForSelector('[data-tour]');
    await close();
  },
  async 'todos los enlaces internos llevan a algún sitio'() {
    const { page, close } = await open('/', { reducedMotion: 'reduce' });
    const seen = new Set();
    for (const path of ['/', '/proyectos/voypati', '/proyectos/maxihabana', '/proyectos/salon-ryal', '/proyectos/netsy-ai']) {
      await page.goto(url + path);
      for (const h of await page.$$eval('a[href^="/"], a[href^="#"]', (as) => as.map((a) => a.href))) seen.add(h);
    }
    for (const h of seen) {
      const res = await page.goto(h);
      assert.ok(!res || res.ok() || res.status() === 304, `${h} no carga`);
      const id = new URL(h).hash.slice(1);
      if (id) assert.equal(await page.locator(`[id="${id}"]`).count(), 1, `${h} sin destino`);
    }
    await close();
  },
};
for (const width of [360, 768, 1024, 1920]) {
  checks[`a ${width}px nada se desborda ni se tapa`] = async () => {
    const { page, close } = await open('/', { viewport: { width, height: width === 360 ? 640 : 900 }, reducedMotion: 'reduce' });
    for (const path of ['/', '/proyectos/voypati', '/proyectos/salon-ryal']) {
      await page.goto(url + path);
      const wide = await page.evaluate(() => [...document.querySelectorAll('main *, header *, footer *')].filter((e) => !e.closest('.stage, .sr, svg') && getComputedStyle(e).position !== 'absolute' && e.getBoundingClientRect().right > innerWidth + 1).map((e) => e.className || e.tagName));
      assert.deepEqual(wide, [], path);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path);
    }
    await page.goto(url);
    const tall = await page.$$eval('.step', (s) => s.map((e) => e.offsetHeight - innerHeight));
    assert.ok(tall.every((d) => d <= 1), `paradas más altas que la pantalla: ${tall}`);
    await close();
  };
}

let failed = 0;
await Promise.all(
  Object.entries(checks).map(async ([name, run]) => {
    try {
      await run();
      console.log('✓', name);
    } catch (e) {
      failed++;
      console.log('✗', name, '\n ', e.message.slice(0, 500));
    }
  }),
);
await browser.close();
process.exit(failed ? 1 : 0);
