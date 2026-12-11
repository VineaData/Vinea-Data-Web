// Datos de contacto reales (pedido 004). Correr después de `npm run build`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { contacto, whatsappUrl } from '../src/data/site.ts';

const html = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');

test('el WhatsApp es el número real, en formato internacional', () => {
  assert.equal(contacto.whatsapp, '5492614179824');
  assert.ok(whatsappUrl.startsWith('https://wa.me/5492614179824?text='));
});

test('ningún dato de contacto queda como placeholder', () => {
  for (const [clave, valor] of Object.entries(contacto)) {
    assert.doesNotMatch(String(valor), /XXX|TODO/i, `contacto.${clave}`);
  }
});

test('la página publicada lleva al WhatsApp real y muestra el número', () => {
  assert.ok(html.includes('https://wa.me/5492614179824'));
  assert.ok(!html.includes('549XXXXXXXXXX'));
  assert.ok(html.includes(contacto.whatsappVisible));
  assert.equal(contacto.whatsappVisible, '+54 9 261 4179824');
});

test('sin mail confirmado no se muestra ningún mail', () => {
  if (contacto.email) return;
  assert.ok(!html.includes('mailto:'));
  assert.ok(!html.includes('Copiar mail'));
});

test('el mail real se muestra y se puede copiar', () => {
  assert.equal(contacto.email, 'vineadata@gmail.com');
  assert.ok(html.includes(`mailto:${contacto.email}`));
  assert.ok(html.includes('Copiar mail'));
});
