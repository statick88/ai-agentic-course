const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const html = fs.readFileSync('index.html', 'utf8');
const sources = fs.readFileSync('SOURCES.md', 'utf8');

function positionOf(id) {
  return html.indexOf(`id="${id}"`);
}

test('el curso conserva contenido semántico y accesible sin JavaScript', () => {
  assert.match(html, /<article class="slide"/);
  assert.ok((html.match(/<article class="slide"/g) || []).length >= 28);
  assert.match(html, /<h1>/);
  assert.match(html, /<details>/);
  assert.match(html, /Objetivos:/);
  assert.match(html, /cuestionario Python/);
  assert.match(html, /<aside class="source-access"/);
});

test('la ruta pedagógica comienza por la historia y conserva el orden de módulos', () => {
  const order = ['m1-bienvenida', 'm1-1943', 'm2-fundamentos', 'm3-llm', 'm4-agentes', 'm5-metodos', 'm6-ecosistema'];
  for (let index = 1; index < order.length; index += 1) {
    assert.ok(positionOf(order[index - 1]) < positionOf(order[index]), `${order[index - 1]} precede a ${order[index]}`);
  }
  assert.match(html, /MÓDULO 01 · HISTORIA Y RECORRIDO/);
});

test('enseña las siete fases ODD oficiales y separa SDD, ODD y RDD', () => {
  const phases = ['Autorizar', 'Explorar', 'Resolver incertidumbre', 'Clasificar', 'Registrar trabajo sustancial', 'Implementar y verificar', 'Cerrar'];
  for (const phase of phases) assert.match(html, new RegExp(`>${phase}<`));
  assert.match(html, /SDD significa Spec-Driven Development/);
  assert.match(html, /ODD significa Organic Driven Development/);
  assert.match(html, /RDD significa Receipt-Driven Development/);
  assert.doesNotMatch(html, /entender<\/span><span>definir/i);
});

test('el contenido cubre hitos, aprendizaje profundo y límites operativos', () => {
  for (const term of ['McCulloch', 'Turing', 'Dartmouth', '1958', '1986', 'transformers', 'ReAct', 'MCP', 'Engram', 'deep learning']) {
    assert.match(html, new RegExp(term, 'i'));
  }
  assert.match(html, /no concede permisos/i);
  assert.match(html, /no sustituye pruebas ni autoriza entrega/i);
  assert.match(html, /El capítulo no se atribuye ODD ni RDD/i);
});

test('las fuentes separan historia, convenciones y la referencia de lectura del libro', () => {
  assert.match(sources, /Hechos históricos/);
  assert.match(sources, /Convenciones del ecosistema/);
  assert.match(sources, /lectura pública/i);
  assert.match(sources, /pendiente/i);
});
