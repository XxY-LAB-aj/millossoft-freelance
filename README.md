# Millossoft

Web del equipo, hecha con Astro y React. La maqueta 3D usa Three.js.

## Verla en tu computadora

Necesitas [Node.js](https://nodejs.org) 22 o superior.

```bash
npm install
```

```bash
npm run dev
```

Abre http://localhost:4321

## Qué editar

| Quieres cambiar | Archivo |
| --- | --- |
| WhatsApp, correo, ciudad | `src/data/site.ts` |
| Integrantes | `src/data/team.ts` (fotos en `src/assets`) |
| Proyectos | `src/data/projects.ts` |
| Servicios del recorrido 3D | `src/data/services.ts` |
| Pasos de trabajo | `src/data/process.ts` |

## Antes de publicar

- Pon el WhatsApp y el correo en `src/data/site.ts`. Sin WhatsApp, la web no se deja publicar.
- Confirma los compromisos de `process.ts` y la frase "Sin intermediarios" de `src/components/Team.astro`.
- Añade Netsy a `src/data/projects.ts` con su captura en `src/assets`, y borra su hueco de `src/components/Projects.astro`.
- Completa el equipo y pon `draft: false` en `src/data/site.ts`: quita los huecos y permite que Google la encuentre.

## Otros comandos

- `npm run build`: genera la web en `dist`, lista para subir a Vercel, Netlify o cualquier hosting.
- `npm test`: pruebas de la lógica.
- `npm run e2e` y `npm run stills`: comprobación en navegador e imágenes fijas de la maqueta. Necesitan Playwright y la web en marcha.
