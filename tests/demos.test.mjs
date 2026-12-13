// Sección Demos (pedido 005, issue 9). Correr después de `npm run build`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { demos, servicios } from '../src/data/site.ts';

const html = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');
const componente = readFileSync(new URL('../src/components/Demos.astro', import.meta.url), 'utf8');
const seccion = html.slice(html.indexOf('id="demos"'), html.indexOf('</section>', html.indexOf('id="demos"')));
const escapar = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const enHtml = (texto, donde = seccion) => donde.includes(texto) || donde.includes(escapar(texto));

test('hay 8 demos, 2 por cada uno de los 4 servicios', () => {
  assert.equal(demos.length, 8);
  const nombresServicio = ['Landings', 'Suscripciones', 'Paneles', 'Automatizaciones'];
  assert.equal(servicios.length, nombresServicio.length);
  for (const s of nombresServicio) {
    assert.equal(demos.filter((d) => d.servicio === s).length, 2, s);
  }
});

test('cada demo tiene nombre, rubro, pregunta, qué resuelve y captura que existe', () => {
  for (const d of demos) {
    for (const campo of ['nombre', 'rubro', 'pregunta', 'resuelve', 'captura', 'alt']) {
      assert.ok(String(d[campo] ?? '').trim(), `${d.nombre}: falta ${campo}`);
    }
    assert.match(d.captura, /^\/demos\/.+\.webp$/);
    assert.ok(existsSync(new URL(`../public${d.captura}`, import.meta.url)), `no existe public${d.captura}`);
    assert.doesNotMatch(JSON.stringify(d), /TODO|XXX|lorem/i, d.nombre);
  }
});

test('la página muestra todas las demos con sus textos', () => {
  assert.ok(seccion.length > 0, 'no está la sección #demos');
  for (const d of demos) {
    assert.ok(enHtml(d.nombre), `falta el nombre ${d.nombre}`);
    assert.ok(enHtml(d.pregunta), `falta la pregunta de ${d.nombre}`);
    assert.ok(enHtml(d.resuelve), `falta qué resuelve ${d.nombre}`);
  }
});

test('los textos de las demos no están escritos a mano en el componente', () => {
  for (const d of demos) {
    for (const t of [d.nombre, d.pregunta, d.resuelve]) {
      assert.ok(!componente.includes(t), `"${t}" está en Demos.astro`);
    }
  }
});

test('la lista usa botones reales con aria-pressed, uno por demo', () => {
  const botones = (seccion.match(/<button[^>]*>/g) ?? []).filter((b) => b.includes('data-elegir'));
  assert.equal(botones.length, demos.length);
  assert.ok(botones.every((b) => /aria-pressed="(true|false)"/.test(b)));
  assert.equal(botones.filter((b) => b.includes('aria-pressed="true"')).length, 1);
});

test('sin JavaScript se ve la primera demo y las otras quedan ocultas', () => {
  const paneles = seccion.match(/<article[^>]*data-demo[^>]*>/g) ?? [];
  assert.equal(paneles.length, demos.length);
  assert.ok(!paneles[0].includes('hidden'), 'la primera tiene que verse');
  assert.ok(paneles.slice(1).every((p) => /\shidden/.test(p)), 'las otras arrancan ocultas');
});

test('con link: botón "Abrir la demo" en otra pestaña; sin link: "Próximamente"', () => {
  const abrir = seccion.match(/<a[^>]*>\s*Abrir la demo/g) ?? [];
  const conLink = demos.filter((d) => d.url);
  assert.equal(abrir.length, conLink.length);
  for (const d of conLink) {
    assert.match(d.url, /^https:\/\//);
    assert.ok(seccion.includes(`href="${d.url}"`), d.nombre);
  }
  for (const a of abrir) assert.match(a, /target="_blank"/);
  const proximamente = (seccion.match(/Próximamente/g) ?? []).length;
  assert.ok(proximamente >= demos.length - conLink.length);
});

test('la demo del loteo está publicada', () => {
  const loteo = demos.find((d) => d.nombre === 'Altos del Pedemonte');
  assert.equal(loteo.url, 'https://demos-landings-mu.vercel.app');
});

test('el menú y el pie llevan a #demos', () => {
  assert.ok((html.match(/href="#demos"/g) ?? []).length >= 2);
});

test('el recorrido de la captura se apaga con prefers-reduced-motion', () => {
  assert.match(componente, /prefers-reduced-motion/);
});

test('las automatizaciones usan las marcas de sus diseños aprobados', () => {
  const turnos = demos.find((d) => d.captura === '/demos/turnos.webp');
  assert.equal(turnos.nombre, 'Don Bruno');
  assert.equal(turnos.rubro, 'Barbería');
  assert.match(turnos.alt, /Don Bruno/);
  const stock = demos.find((d) => d.captura === '/demos/stock.webp');
  assert.equal(stock.rubro, 'Distribuidora');
  assert.match(stock.alt, /Distribuidora Andina/);
});

// Las dos caras (pedido de Emanuel, 13 dic): lo que ve el cliente y lo que ve el dueño.
const conOtra = demos.filter((d) => d.otra);

test('suscripciones y paneles muestran su otra cara aprobada', () => {
  const otra = (captura) => demos.find((d) => d.captura === captura)?.otra;
  assert.equal(otra('/demos/gimnasio.webp')?.captura, '/demos/gimnasio-dueno.webp');
  assert.equal(otra('/demos/coworking.webp')?.captura, '/demos/coworking-dueno.webp');
  assert.equal(otra('/demos/distribuidora.webp')?.captura, '/demos/distribuidora-chofer.webp');
  assert.equal(otra('/demos/minero.webp')?.captura, '/demos/minero-guardia.webp');
  for (const d of conOtra) {
    for (const campo of ['etiquetaCliente', 'etiqueta', 'captura', 'alt']) {
      assert.ok(String(d.otra[campo] ?? '').trim(), `${d.nombre}: falta otra.${campo}`);
    }
    assert.ok(existsSync(new URL(`../public${d.otra.captura}`, import.meta.url)), `no existe public${d.otra.captura}`);
  }
});

test('cada demo con otra cara tiene dos botones con aria-pressed y arranca en la del cliente', () => {
  assert.equal(conOtra.length, 4, 'gimnasio, coworking, distribuidora y minero');
  const caras = (seccion.match(/<button[^>]*data-cara[^>]*>/g) ?? []);
  assert.equal(caras.length, conOtra.length * 2);
  assert.equal(caras.filter((b) => b.includes('aria-pressed="true"')).length, conOtra.length);
  assert.equal(caras.filter((b) => /data-cara="0"/.test(b) && b.includes('aria-pressed="true"')).length, conOtra.length);
  for (const d of conOtra) {
    assert.ok(enHtml(d.otra.etiqueta), `falta la pestaña ${d.otra.etiqueta}`);
    assert.ok(enHtml(d.otra.alt), `falta el alt de ${d.otra.captura}`);
    assert.ok(!componente.includes(d.otra.etiqueta), `"${d.otra.etiqueta}" está en Demos.astro`);
  }
  const vistas = seccion.match(/<div[^>]*data-vista="1"[^>]*>/g) ?? [];
  assert.equal(vistas.length, conOtra.length);
  assert.ok(vistas.every((v) => /\shidden/.test(v)), 'la otra cara arranca oculta');
});

test('las dos automatizaciones están publicadas', () => {
  const url = (captura) => demos.find((d) => d.captura === captura)?.url;
  assert.equal(url('/demos/stock.webp'), 'https://demo-aviso-stock-vinea-data.vercel.app');
  assert.equal(url('/demos/turnos.webp'), 'https://demo-recordatorio-turnos-vinea-data.vercel.app');
});

test('Pulso Gym está publicado', () => {
  assert.equal(demos.find((d) => d.nombre === 'Pulso Gym').url, 'https://demo-pulso-gym-vinea-data.vercel.app');
});

test('Distribuidora Andina y Nodo están publicados', () => {
  const url = (n) => demos.find((d) => d.nombre === n).url;
  assert.equal(url('Distribuidora Andina'), 'https://demo-distribuidora-andina-vinea-data.vercel.app');
  assert.equal(url('Nodo'), 'https://demo-coworking-nodo-vinea-data.vercel.app');
});

test('Piedra Alta está publicado', () => {
  assert.equal(demos.find((d) => d.nombre === 'Piedra Alta').url, 'https://demo-piedra-alta-vinea-data.vercel.app');
});

test('cada demo con otra cara trae el link para abrirla en vivo, colgado de la misma demo', () => {
  const conOtra = demos.filter((d) => d.otra);
  assert.equal(conOtra.length, 4);
  for (const d of conOtra) {
    assert.ok(d.otra.url.startsWith(d.url), `${d.nombre}: el link de la otra cara tiene que ser de la misma demo`);
    assert.notEqual(d.otra.url, d.url, `${d.nombre}: la otra cara tiene que abrir otra pantalla`);
    assert.ok(d.otra.abrir.trim(), `${d.nombre}: falta el texto del botón de la otra cara`);
    assert.ok(enHtml(d.otra.abrir), `falta el botón "${d.otra.abrir}" en la página`);
    const link = (seccion.match(/<a[^>]*>/g) ?? []).find((a) => a.includes(`href="${d.otra.url}"`));
    assert.ok(link, `falta el link a ${d.otra.url}`);
    assert.ok(link.includes('data-vista="1"') && link.includes('hidden'), `${d.nombre}: el link de la otra cara empieza oculto y sale con su pestaña`);
    assert.ok((seccion.match(/<a[^>]*>/g) ?? []).some((a) => a.includes(`href="${d.url}"`) && a.includes('data-vista="0"')), `${d.nombre}: el link de la cara principal es de la vista 0`);
  }
});
