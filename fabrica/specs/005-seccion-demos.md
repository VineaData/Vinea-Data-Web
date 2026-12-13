# 005 · Sección Demos

Pedido de Emanuel (12 dic 2026): agregar una vidriera con las ocho demos, agrupadas
por los cuatro servicios de VineaData. Diseño elegido: vidriera A.

## Qué se hace

- Agregar una sección `Demos` entre Servicios y Proceso, con enlaces desde el menú y el pie.
- Mostrar a la izquierda dos demos por servicio y, a la derecha, la seleccionada en un marco de navegador.
- Incluir nombre, rubro, pregunta, problema que resuelve, captura y URL en `src/data/site.ts`.
- Recorrer la captura de arriba abajo; respetar `prefers-reduced-motion`.
- La demo publicada de Loteo abre `https://demos-landings-mu.vercel.app` en otra pestaña. Las otras siete muestran “Próximamente”.
- En celular, permitir deslizar la fila de demos y mostrar la vista destacada debajo, sin scroll horizontal de página.
- Mantener contenido legible sin JavaScript y sin iframes ni scripts de terceros.

## Criterios de aceptación

1. Se ven ocho demos, dos por servicio, con nombre, pregunta y explicación.
2. Los textos de cada demo viven en `src/data/site.ts`.
3. Los selectores son botones con `aria-pressed` y cambian la vista destacada.
4. La demo publicada abre otra pestaña; las demás indican “Próximamente”.
5. Sin JavaScript se ve la primera demo y los textos de todas.
6. La animación se apaga con movimiento reducido.
7. A 390 px no hay scroll horizontal.
8. `npm ci && npm run build && npm test` pasa.

## Datos confirmados

- Link de Loteo confirmado por Emanuel: `https://demos-landings-mu.vercel.app`.
- Las otras siete demos quedan sin URL hasta publicarse.
