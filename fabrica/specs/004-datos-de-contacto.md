# 004 · Datos de contacto reales

Pedido de Emanuel (10 dic 2026): poner el WhatsApp real (2614179824) y solo datos reales de VineaData.

## Qué se hace
- WhatsApp: `5492614179824` en los links (`wa.me`) y `+54 9 261 4179824` visible en Contacto y en el pie.
- Mail e Instagram: no hay datos confirmados en el repo, el vault ni la memoria. Quedan vacíos y la web no los muestra hasta que se confirmen (antes mostraba `hola@vineadata.com`, sin dominio confirmado).
- Ciudad: `Mendoza, Argentina` (ya era real).

## Archivos
- `src/data/site.ts`, `src/components/Contacto.astro`, `src/pages/index.astro`
- `tests/contacto.test.mjs`, `package.json` (script `test`, sin dependencias nuevas), `.github/workflows/ci.yml` (corre `npm test`)
- este plan

## Criterios de aceptación
1. Todos los botones de WhatsApp van a `https://wa.me/5492614179824`.
2. El número `+54 9 261 4179824` se ve en la página.
3. Ningún dato de `contacto` es un placeholder (`XXX`, `TODO`).
4. Sin mail confirmado no aparece ningún `mailto:` ni el botón "Copiar mail".
5. `npm ci && npm run build && npm test` pasa.

## Pendiente (lo confirma Emanuel)
- Mail de contacto y si existe el dominio.
- Instagram de VineaData.
