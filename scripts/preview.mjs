// Convierte `dist` en una copia con rutas relativas (dist-preview), para abrirla desde cualquier carpeta.
import { cp, readdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, join, relative } from 'node:path';

const out = 'dist-preview';
await rm(out, { recursive: true, force: true });
await cp('dist', out, { recursive: true });
// Algunos alojamientos reservan los nombres que empiezan por guion bajo.
await rename(join(out, '_astro'), join(out, 'assets'));
await rm(join(out, '404.html'), { force: true });
const about =
  'Web de Millossoft, un equipo que hace puntos de venta, ERP, CRM y webs a medida. Al bajar, una maqueta 3D de un negocio gira por la caja, el almacén, la oficina y la tienda. Incluye proyectos, equipo, forma de trabajar y contacto. Es un borrador.';

for (const file of (await readdir(out, { recursive: true })).filter((f) => /\.(html|css|js)$/.test(f))) {
  const path = join(out, file);
  let text = await readFile(path, 'utf8');
  if (file.endsWith('.css')) text = text.replaceAll('/_astro/', './');
  if (file.endsWith('.js')) text = text.replaceAll('{return`/`+e}', '{return new URL(`../`+e,import.meta.url).href}');
  if (file.endsWith('.html')) {
    const up = relative(dirname(file), '.') ? relative(dirname(file), '.') + '/' : './';
    text = text
      .replace(/href="\/proyectos\/([\w-]+)"/g, `href="${up}proyectos/$1/index.html"`)
      .replace(/href="\/(#[\w-]*)?"/g, (_, hash = '') => (file === 'index.html' && hash ? `href="${hash}"` : `href="${up}index.html${hash}"`))
      .replaceAll('/_astro/', `${up}_astro/`)
      .replaceAll('"/favicon.svg"', `"${up}favicon.svg"`)
      .replace('</title>', `</title><meta name="claude:search" content="${about}">`);
  }
  await writeFile(path, text.replaceAll('_astro/', 'assets/'));
}
