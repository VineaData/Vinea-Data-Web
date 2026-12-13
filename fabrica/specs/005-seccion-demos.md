# 005 · Sección Demos (vidriera)

Pedido de Emanuel (12 dic 2026), issue #9. Diseño elegido: A, vidriera ([lienzo](https://claude.ai/artifact/85vnH3nnmfbZPvDoKSaoFE#artboard-Web-Demos-A)).

## Qué se hace
- Sección `#demos` entre Servicios y Proceso, con link en el menú y en el pie.
- Izquierda: las 8 demos agrupadas por servicio. Derecha: la elegida en un marco de navegador, con una captura que se recorre sola.
- Debajo: la pregunta típica del cliente, qué resuelve y los botones `Abrir la demo` (si tiene link) y `Quiero algo así` (WhatsApp).
- Sin link: "Próximamente".
- Celular: la lista es una fila de botones que se desliza; la demo queda abajo.
- Capturas `.webp` en `public/demos/`, sacadas de los diseños aprobados.

## Archivos
- `src/data/site.ts`, `src/components/Demos.astro`, `src/pages/index.astro`, `src/components/Header.astro`
- `public/demos/*.webp`, `tests/demos.test.mjs`, este plan, `fabrica/registro.csv`

## Criterios de aceptación
1. 8 demos, 2 por servicio, con nombre, pregunta y qué resuelve.
2. Textos de las demos solo en `site.ts`.
3. La lista usa `<button>` con `aria-pressed`; elegir una cambia la grande.
4. Sin `url`: "Próximamente" y sin "Abrir la demo". Con `url`: abre en otra pestaña.
5. Sin JavaScript se ve la primera demo.
6. El recorrido de la captura se apaga con `prefers-reduced-motion`.
7. A 390 px no hay scroll horizontal.
8. `npm ci && npm run build && npm test` pasa.
