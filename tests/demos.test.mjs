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
  const botones = seccion.match(/<button[^>]*aria-pressed="(true|false)"/g) ?? [];
  assert.equal(botones.length, demos.length);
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
