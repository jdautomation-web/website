/**
 * Verifica formatFecha en demos/piel-clara/js/main.js (banner "Horario elegido").
 * Ejecutar: node demos/piel-clara/js/format-fecha.test.mjs
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const src = fs.readFileSync(path.join(__dirname, 'main.js'), 'utf8');

const match = src.match(/function formatFecha\(value\) \{[\s\S]*?\n  \}\n/);
assert.ok(match, 'No se encontró formatFecha en main.js');

const TZ = 'America/Bogota';
const formatFecha = new Function(
  'TZ',
  `"use strict";\n${match[0]}\nreturn formatFecha;`
)(TZ);

function assertIncludes(actual, parts, label) {
  for (const part of parts) {
    assert.ok(
      String(actual).toLowerCase().includes(part.toLowerCase()),
      `${label}: se esperaba incluir "${part}" en "${actual}"`
    );
  }
}

// Caso del bug: YYYY-MM-DD no debe retroceder un día en America/Bogota.
assertIncludes(formatFecha('2026-12-23'), ['miércoles', '23', 'diciembre'], '2026-12-23');
assertIncludes(formatFecha('2025-12-23'), ['martes', '23', 'diciembre'], '2025-12-23');
assertIncludes(formatFecha(' 2026-01-01 '), ['jueves', '1', 'enero'], '2026-01-01 con espacios');

// Sin hardcode: el día civil sale de la cadena elegida.
for (const [iso, day] of [
  ['2026-12-24', '24'],
  ['2026-12-25', '25'],
  ['2027-03-15', '15'],
]) {
  assertIncludes(formatFecha(iso), [day], `dinámico ${iso}`);
}

// Texto no parseable se deja igual.
assert.equal(formatFecha('mañana por la tarde'), 'mañana por la tarde');
assert.equal(formatFecha(''), '');
assert.equal(formatFecha(null), '');

// Datetimes con zona se formatean en America/Bogota (no como solo-fecha).
assertIncludes(
  formatFecha('2026-12-23T15:00:00-05:00'),
  ['miércoles', '23', 'diciembre'],
  'ISO con offset Bogotá'
);

// Medianoche UTC de un día civil YYYY-MM-DDT00:00:00Z sigue siendo el instante UTC;
// el banner usa fecha solo-día del embed, no este caso. Documentamos el comportamiento.
assertIncludes(
  formatFecha('2026-12-23T00:00:00.000Z'),
  ['martes', '22', 'diciembre'],
  'ISO medianoche UTC → día anterior en Bogotá (esperado para datetimes)'
);

console.log('format-fecha.test.mjs: ok');
