const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const html = fs.readFileSync('index.html', 'utf8');
const readme = fs.readFileSync('README.md', 'utf8');
const sources = fs.readFileSync('SOURCES.md', 'utf8');
const historyDiagram = fs.readFileSync('assets/diagrams/ai-history.html', 'utf8');
const styles = fs.readFileSync('styles.css', 'utf8');

function positionOf(id) {
  return html.indexOf(`id="${id}"`);
}

test('la presentación conserva contenido semántico y accesible sin JavaScript', () => {
  assert.match(html, /<article class="slide"/);
  assert.equal((html.match(/<article class="[^"]*\bslide\b[^"]*"/g) || []).length, 32);
  assert.match(html, /<h1>/);
  assert.match(html, /<details>/);
  assert.match(html, /Objetivo: practicar listas en Python/);
  assert.match(html, /<aside class="source-access"/);
});

test('el encuadre visible describe una presentación y conserva rutas públicas', () => {
  assert.match(html, /<meta name="description" content="Presentación independiente/);
  assert.match(html, /<title>De token a agente \| Presentación de IA<\/title>/);
  assert.match(html, /PRESENTACIÓN INDEPENDIENTE/);
  assert.match(html, /aria-label="Secciones de la presentación"/);
  assert.match(html, /aria-label="Diapositivas de la presentación"/);
  assert.match(html, /id="course"/);
  assert.doesNotMatch(html, /<title>[\s\S]*Curso de IA/);
  assert.match(readme, /^Presentación web estática/m);
  assert.match(sources, /^Esta presentación está escrita/m);
});

test('la presentación no impone objetivos por módulo', () => {
  for (const id of ['m2-fundamentos', 'm3-llm', 'm4-agentes', 'm5-metodos', 'm6-ecosistema']) {
    const module = html.match(new RegExp(`<article class="slide" id="${id}">([\\s\\S]*?)<\\/article>`))?.[1];
    assert.ok(module, `${id} existe`);
    assert.doesNotMatch(module, /Objetivos:/i);
  }
  const history = html.match(/<article class="slide timeline-slide" id="m1-bienvenida">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(history, 'la cronología existe');
  assert.match(history, /assets\/diagrams\/ai-history\.html/);
  assert.doesNotMatch(history, /Objetivo ampliado/i);
});

test('la historia es una única línea del tiempo antes de fundamentos', () => {
  const order = ['m1-bienvenida', 'm2-fundamentos', 'm3-llm', 'm4-agentes', 'm5-metodos', 'm6-ecosistema'];
  for (let index = 1; index < order.length; index += 1) {
    assert.ok(positionOf(order[index - 1]) < positionOf(order[index]), `${order[index - 1]} precede a ${order[index]}`);
  }

  const history = html.match(/<article class="slide timeline-slide" id="m1-bienvenida">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(history, 'la historia permanece anclada en m1-bienvenida');
  assert.equal((html.match(/<article class="[^"]*\bslide\b[^"]*" id="m1-/g) || []).length, 1);
  assert.match(history, /<iframe src="assets\/diagrams\/ai-history\.html"/);
  for (const milestone of ['1943', 'McCulloch', 'Pitts', '1950', 'Turing', '1955', '1956', 'Dartmouth', '1958', 'Perceptrón', 'Reglas e inviernos', '1986', 'Retropropagación', '1997', 'Deep Blue', '2012', 'AlexNet', '2017', 'Transformer', '2018–2022', 'LLM', '2022', 'ReAct', 'agénticos']) {
    assert.match(historyDiagram, new RegExp(milestone, 'i'));
  }
  assert.doesNotMatch(html, /id="m1-(1943|1950|dartmouth|perceptron|simbolica|inviernos|backprop|deepblue|alexnet|transformers|react|agentica)"/);
});

test('enseña las siete fases ODD oficiales y separa SDD, ODD y RDD', () => {
  const phases = ['Autorizar', 'Explorar', 'Resolver incertidumbre', 'Clasificar', 'Registrar trabajo sustancial', 'Implementar y verificar', 'Cerrar'];
  for (const phase of phases) assert.match(html, new RegExp(phase));
  assert.match(html, /SDD significa Spec-Driven Development/);
  assert.match(html, /ODD significa Organic Driven Development/);
  assert.match(html, /RDD significa Receipt-Driven Development/);
  assert.doesNotMatch(html, /entender<\/span><span>definir/i);
});

test('todos los diagramas conceptuales integran artefactos Archify', () => {
  const artifacts = ['ai-history', 'ai-response', 'ai-relations', 'workflow-agent', 'mcp-controls', 'odd-phases', 'model-memory'];
  assert.equal((html.match(/<iframe src="assets\/diagrams\//g) || []).length, artifacts.length);
  assert.doesNotMatch(html, /<figure class="diagram/);
  for (const artifact of artifacts) {
    assert.match(html, new RegExp(`assets/diagrams/${artifact}\\.html`));
    assert.ok(fs.existsSync(`assets/diagrams/${artifact}.html`), `${artifact} existe`);
    assert.match(fs.readFileSync(`assets/diagrams/${artifact}.finalize-summary.json`, 'utf8'), /"ok": true/);
  }
});

test('el contenido cubre hitos, aprendizaje profundo y límites operativos', () => {
  for (const term of ['McCulloch', 'Turing', 'Dartmouth', '1958', '1986', 'Transformer', 'ReAct']) {
    assert.match(historyDiagram, new RegExp(term, 'i'));
  }
  for (const term of ['MCP', 'Engram', 'deep learning']) {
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

test('los fundamentos preceden a LLM, RAG y agentes sin objetivos por módulo', () => {
  const order = ['m2-fundamentos', 'm3-llm', 'm3-limites', 'm3-rag', 'm3-rag-limites', 'm4-agentes'];
  for (let index = 1; index < order.length; index += 1) {
    assert.ok(positionOf(order[index - 1]) < positionOf(order[index]), `${order[index - 1]} precede a ${order[index]}`);
  }
  const rag = html.match(/<article class="slide" id="m3-rag">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(rag, 'la explicación de RAG existe');
  assert.match(rag, /recupera fragmentos de fuentes/);
  assert.match(rag, /no cambia los pesos/);
  assert.doesNotMatch(rag, /Objetivos:/i);
  const ragLimits = html.match(/<article class="slide" id="m3-rag-limites">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(ragLimits, 'los límites de RAG existen');
  assert.match(ragLimits, /no garantiza que la respuesta sea correcta/);
  assert.match(ragLimits, /procedencia/);
});

test('los guiones 02 a 04 ofrecen un puente guiado en español de fundamentos a RAG y agentes', () => {
  const fundamentals = fs.readFileSync('assets/podcasts/scripts/02-fundamentos.md', 'utf8');
  const llm = fs.readFileSync('assets/podcasts/scripts/03-llm.md', 'utf8');
  const agents = fs.readFileSync('assets/podcasts/scripts/04-agentes.md', 'utf8');
  assert.match(fundamentals, /Paso a paso/);
  assert.match(fundamentals, /no necesitas programar/i);
  assert.match(llm, /RAG/);
  assert.match(llm, /recuperar fragmentos/);
  assert.match(llm, /no sustituye la verificación/);
  assert.match(agents, /RAG no es un agente/);
  assert.match(agents, /no toma decisiones por sí solo/);
});

test('la presentación enlaza la serie temática de podcasts y sus guiones', () => {
  assert.match(html, /assets\/podcasts\/index\.html/);
  assert.ok(fs.existsSync('assets/podcasts/index.html'), 'el índice de podcasts existe');
  const podcastIndex = fs.readFileSync('assets/podcasts/index.html', 'utf8');
  assert.match(podcastIndex, /De token a agente/);
  assert.match(podcastIndex, /formato-produccion-texto-primero\.md/);
  for (const script of ['01-historia', '02-fundamentos', '03-llm', '04-agentes', '05-metodos', '06-ecosistema']) {
    assert.match(podcastIndex, new RegExp(`scripts/${script}\\.md`));
  }
});

test('aplica una cuadrícula de señal para orientar la presentación ampliada', () => {
  assert.match(styles, /grid-template-columns: minmax\(11rem, 15rem\) minmax\(0, 1fr\)/);
  assert.match(styles, /\.js \.module-menu \{[^}]*grid-column: 1/s);
  assert.match(styles, /\.js \.slides \{[^}]*grid-column: 2/s);
  assert.match(styles, /@media \(max-width: 70rem\)/);
});

test('muestra vigencia por módulo, laboratorios y un caso geoespacial con límites', () => {
  assert.equal((html.match(/datetime="2026-12-02"/g) || []).length, 7);
  assert.match(html, /assets\/labs\/README\.md/);
  assert.ok(fs.existsSync('assets/labs/README.md'), 'el catálogo de laboratorios existe');
  assert.match(html, /caso geoespacial académico/i);
  assert.match(html, /no infiere conclusiones territoriales/i);
  assert.match(sources, /Copernicus Data Space Ecosystem/);
});
