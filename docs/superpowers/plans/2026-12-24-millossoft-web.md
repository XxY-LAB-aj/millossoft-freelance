# Web de Millossoft — Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Web de Millossoft con recorrido 3D, proyectos, equipo, proceso y contacto por WhatsApp.
**Architecture:** Páginas estáticas en Astro; React solo en la maqueta 3D y el formulario. La lógica (recorrido, enlaces, capacidad del dispositivo) son funciones puras probadas; la escena 3D se carga aparte y solo si el dispositivo puede; los contenidos viven en `src/data`.
**Tech Stack:** Astro, React 19, TypeScript, three + @react-three/fiber, Vitest, Archivo variable.
**Spec:** docs/superpowers/specs/2026-12-24-millossoft-web-design.md

## Global Constraints
- Español. Sin clientes, cifras, testimonios ni integrantes inventados.
- Idea visual: "un día en tu negocio"; el fondo sigue la hora: amanecer #BDE3DD, 8:00 #F9D35B, 11:00 #7CC4DE, 16:00 #F2845C, 23:00 #12263F. Tinta #10203A.
- Movimiento: solo transform/opacity/clip-path, curvas `cubic-bezier(.23,1,.32,1)` y `(.77,0,.175,1)`, pulsación `scale(.97)`, hover solo con puntero fino, sin movimiento con `prefers-reduced-motion`.
- Impeccable: contraste ≥4.5:1, sin antetítulos, sin rejilla de tarjetas iguales, sin texto degradado.

## Review Focus
1. Móvil sin WebGL, con ahorro de datos o movimiento reducido → imagen fija, texto completo.
2. Escribir tildes, `&` o saltos de línea en el formulario → el mensaje de WhatsApp llega intacto.
3. Enviar el formulario vacío → explica qué falta y no abre WhatsApp.
4. Entrar en `/proyectos/no-existe` → página de "no encontrado" con salida.
5. Pantalla de 360 px → nada se desborda.

### Task 1: Base, datos y lógica
**Files:** `package.json`, `astro.config.mjs`, `src/data/{site,projects,team,services}.ts`, `src/lib/{whatsapp,tour,capability}.ts`, tests junto a cada uno.
**Produces:** `whatsappUrl(phone, message?)`, `contactMessage({name,need,details})`, `validateContact(f): Partial<Record<'name'|'details',string>>`, `tourState(progress): {index, azimuth, polar, distance, background, night}`, `canRender3D(env): boolean`, `findProject(slug)`.
- [ ] Pruebas: codificación intacta (2), validación (3), estado en cada parada y límites fuera de 0–1, capacidad (1), slugs únicos y enlaces https
- [ ] Ver que fallan, implementar, ver que pasan, commit

### Task 2: Escena 3D y recorrido
**Files:** `src/tour/{Tour.astro,TourCanvas,kit,Till,Warehouse,Office,Storefront}.tsx`
**Consumes:** `tourState`, `canRender3D`. **Produces:** `<Tour/>`
- [ ] Maqueta de cuatro estancias, cámara ligada al desplazamiento, luz por hora, pausa fuera de pantalla
- [ ] Imágenes fijas renderizadas desde la propia escena para el modo sin 3D
- [ ] Capturas de las cinco paradas en escritorio y móvil, commit

### Task 3: Secciones y páginas
**Files:** `src/components/*`, `src/layouts/Base.astro`, `src/pages/{index,404}.astro`, `src/pages/proyectos/[slug].astro`, `src/styles.css`
- [ ] Proyectos, equipo, proceso (como un ticket), contacto, pie, página de proyecto, 404 (4)
- [ ] Commit

### Task 4: Verificación
**Files:** `e2e/site.mjs`
- [ ] Comprobar en navegador 1–5, teclado, consola sin errores, contraste, peso
- [ ] Revisión visual, README, commit, vista previa privada
