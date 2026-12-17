# vineadata-web — reglas del repo

Web institucional de VineaData. Este archivo lo leen Claude Code (vía `CLAUDE.md`) y Codex antes de trabajar. Es la única fuente de reglas del repo: no dupliques nada de esto en otro archivo.

## Qué es VineaData
Consultora de software de Mendoza, dos socios: Nico (procesos, UI, clientes, UAT) y Ema (arquitectura, desarrollo).
Vende 4 líneas: landings de alta conversión, webs con suscripciones, paneles de operaciones, automatizaciones.
Tono: rioplatense, con voseo, directo, sin jerga técnica para el cliente. Hablar del dolor que se resuelve, no de la herramienta.

## Stack
- Astro 5, sin framework de UI. Componentes `.astro` en `src/components/`.
- Three.js solo en `Hero.astro`, importado de forma dinámica. No importarlo en ningún otro lado.
- Sin Tailwind: CSS con tokens en `src/styles/global.css` y estilos con scope dentro de cada componente.
- Contenido editable SOLO en `src/data/site.ts`. Ningún texto de contacto o caso hardcodeado en componentes.

## Marca (no inventar colores ni fuentes)
- Tokens en `:root` de `global.css`: `--tinta`, `--tinta-2`, `--tinta-3`, `--linea`, `--texto`, `--texto-2`, `--uva`, `--uva-marca`, `--brasa`, `--gris-punto`.
- Brasa (naranja) se usa en UN solo punto por elemento: el punto del logo, la ceja, la bolita final. Nunca como color de texto ni de botón.
- Botones: solo `.btn .btn-1` (primario) y `.btn .btn-2` (secundario). No crear variantes nuevas.
- Tipografías: Space Grotesk (todo) e IBM Plex Mono (etiquetas, datos). Nada más.
- Sin emojis, sin gradientes decorativos, sin sombras salvo el botón de WhatsApp.

## Reglas de calidad
- `npm run build` tiene que pasar sin errores.
- Todo funciona a 390px de ancho, sin scroll horizontal.
- Respetar `prefers-reduced-motion`: toda animación nueva se apaga ahí.
- Accesibilidad: links reales (`<a href>`), botones reales (`<button>`), `aria-label` en íconos sin texto, contraste 4.5:1.
- Las animaciones de aparición (`.rv`) nunca dejan contenido invisible en reposo.
- **Primero el test, después el código.** El primer commit de cada pedido trae solo la prueba o el chequeo nuevo que demuestra el pedido, y se corre para verlo fallar; recién después va el código que lo hace pasar.

## Verificación
Comando que tiene que pasar antes de abrir un PR (es el mismo que corre el CI):

```
npm ci && npm run build
```

## Rutas de aprobación
- **Siempre PR + revisión humana de Ema:** cambios en `Hero.astro` (escena 3D), `astro.config.mjs`, `package.json`, dependencias nuevas, cualquier script de terceros.
- **PR + revisión humana de Nico:** textos visibles al público, cambios de diseño en secciones.
- **PR con revisión del agente:** datos en `site.ts`, imágenes en `public/`, SEO, accesibilidad.
- Nunca se pushea directo a `main`.
- Aprueba y mergea quien hizo el pedido, después de ver el CI y la revisión de Codex.

## Dónde está cada cosa
- Pedidos: issues de GitHub (los viejos siguen en `fabrica/issues/`)
- Planes aprobados: `fabrica/specs/`
- Registro de medición: `fabrica/registro.csv`
- Contexto de la empresa (fuera de este repo): vault `vineadata-vault`, archivo `00_SYSTEM_CONTEXT.md`

## Memoria de la empresa (vault)

El vault `vineadata-vault` guarda lo que aprendimos en todos los proyectos.
Regla completa en `02_AREAS/03_Tecnologia_y_Desarrollo_Ema/Regla_Cierre_de_Tarea.md`.

- **Antes de construir algo:** mirar `03_RESOURCES/06_Codigo_Reutilizable/00_Indice_Codigo_Reutilizable.md`.
- **Antes de tocar un stack** (Supabase, Vercel, Mercado Pago, Notion, Astro…): leer las
  lecciones de ese stack en `03_RESOURCES/05_Errores_y_Lecciones/00_Indice_Errores.md`.
- **Al terminar una tarea:** correr la skill `registrar-aprendizajes`. Registra el
  cambio, el error si hubo, y la pieza reutilizable si salió una. Va en el mismo PR
  del vault o en uno aparte; nunca se saltea.

## Review guidelines
Para la revisión automática de PRs (Codex). Marcá como problema:
- Cualquier violación de las secciones "Marca" y "Reglas de calidad".
- Texto de contacto o de casos escrito fuera de `src/data/site.ts`.
- Three.js importado fuera de `Hero.astro`, o importado de forma estática.
- Animaciones sin su versión `prefers-reduced-motion`.
- Código nuevo sin un commit anterior que traiga su prueba.
- Archivos tocados que no figuran en el plan del pedido (`fabrica/specs/`).
No comentes estilo ni gustos: solo errores y reglas rotas.
