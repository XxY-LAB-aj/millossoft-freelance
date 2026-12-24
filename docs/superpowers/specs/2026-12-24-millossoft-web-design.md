# Web de Millossoft — diseño

**Intención.** Que un negocio pequeño o mediano que no conoce a Millossoft entienda qué hace, vea trabajo real, confíe y escriba por WhatsApp.

**Objetivos.** Presentar servicios (POS, ERP, CRM, web a medida), proyectos reales, equipo, forma de trabajar y contacto. Moderna, con animación y 3D.
**No objetivos.** Blog, panel de administración, precios, multidioma.
**Sería un fracaso si…** inventa clientes, cifras, testimonios o integrantes; si parece una plantilla; si va lenta en un móvil modesto.

## Enfoques
1. **Recorrido 3D por un negocio (elegido).** Un pequeño negocio en 3D; al bajar, la cámara visita caja, almacén, oficina y escaparate, y cada zona presenta un servicio. Más trabajo, pero el 3D explica la oferta.
2. Portada con objeto 3D decorativo. Más barato; no dice nada del servicio.
3. Solo imágenes generadas con animación. Ligero, pero no es 3D interactivo como se pidió.

## Página
1. **Portada + recorrido 3D**: POS → ERP → CRM → Web.
2. **Proyectos**: destacados en grande, página propia (problema, solución, rol real, enlace). BankFlow aparte, como demo (prueba técnica).
3. **Equipo**: foto, especialidad, enlaces. Datos en un solo archivo.
4. **Cómo trabajamos**: de la primera llamada al soporte.
5. **Contacto**: WhatsApp siempre visible y formulario corto.

## Restricciones
- Español. React + TypeScript (elección mía, como el portafolio existente); 3D con Three.js.
- Imagen fija en lugar del 3D sin WebGL, con ahorro de datos o movimiento reducido.
- Animación según las skills de Emil Kowalski; revisión visual con Impeccable.
- Nano Banana solo para ilustraciones; necesita clave de Google. La web funciona sin ellas.

## Abierto (del cliente)
Integrantes, WhatsApp y correo definitivos, permiso para mostrar cada proyecto, material del POS privado.

## Decisiones mías
El formulario abre WhatsApp con el mensaje escrito (sin servidor). Mientras no se confirmen integrantes, solo aparece quien ya es público en el portafolio existente.
