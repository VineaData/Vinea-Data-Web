import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { demos } from '../src/data/site.ts';

const html = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');

test('hay ocho demos, agrupadas de a dos por servicio', () => {
  assert.equal(demos.length, 8);
  const counts = demos.reduce((groups, demo) => groups.set(demo.servicio, (groups.get(demo.servicio) ?? 0) + 1), new Map());
  assert.deepEqual([...counts.values()], [2, 2, 2, 2]);
  assert.deepEqual([...counts.keys()], ['Landings', 'Suscripciones', 'Paneles', 'Automatizaciones']);
});

test('la página muestra la sección, los textos y los ocho selectores accesibles', () => {
  assert.match(html, /id="demos"/);
  assert.equal((html.match(/aria-pressed=/g) ?? []).length, 8);
  for (const demo of demos) {
    assert.ok(html.includes(demo.nombre));
    assert.ok(html.includes(demo.pregunta));
    assert.ok(html.includes(demo.resuelve));
  }
});

test('el enlace confirmado de loteo abre una pestaña nueva', () => {
  assert.ok(html.includes('https://demos-landings-mu.vercel.app'));
  assert.match(html, /target="_blank"[^>]*rel="noopener noreferrer"/);
});

test('las demos sin publicar muestran Próximamente y ocultan Abrir la demo', () => {
  assert.match(html, /Próximamente/);
  const source = readFileSync(new URL('../src/components/Demos.astro', import.meta.url), 'utf8');
  assert.match(source, /open\.hidden = true/);
  assert.match(source, /soon\.hidden = false/);
});

test('el menú y el pie enlazan a Demos', () => {
  assert.match(html, /href="#demos"[^>]*>Demos</);
});

test('la primera demo y los textos se renderizan sin depender de JavaScript', () => {
  assert.ok(html.includes(demos[0].nombre));
  assert.ok(html.includes(demos.at(-1).resuelve));
});

test('el recorrido de capturas respeta movimiento reducido y es responsive', () => {
  const source = readFileSync(new URL('../src/components/Demos.astro', import.meta.url), 'utf8');
  assert.match(source, /prefers-reduced-motion:\s*reduce/);
  assert.match(source, /@media\s*\(max-width:\s*600px/);
  for (const demo of demos) {
    assert.ok(existsSync(new URL(`../public${demo.captura}`, import.meta.url)), `${demo.captura} existe`);
  }
});
