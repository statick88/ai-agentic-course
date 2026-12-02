# Episodio 04 — Modelo, herramientas y límites

**Bloque:** Agentes · **Duración objetivo:** 8 min · **Origen:** diapositivas `m4-agentes` a `m4-orquestador`.

## Guion

**0:00 — Apertura**

[MÚSICA: pulso electrónico sobrio, entrada de 4 s y cama baja]

LOCUCIÓN: Llamar “agente” a cualquier chatbot oculta decisiones de diseño. En esta serie, un agente es una combinación de modelo, estado, herramientas y una política de ejecución. Lo importante no es solo qué puede hacer: también qué límites aplica y qué evidencia deja.

LOCUCIÓN: Antes de seguir, una distinción clave: RAG no es un agente. RAG recupera información para una respuesta; un agente puede elegir próximos pasos y usar herramientas dentro de límites. Ninguno toma decisiones por sí solo: una persona y el sistema definen permisos, revisión y consecuencias.

**0:30 — Workflow y agente**

LOCUCIÓN: Un workflow fija pasos: validar, generar y revisar. Un agente puede decidir el siguiente paso dentro de límites definidos: observar, decidir, actuar y comprobar. Si las reglas de un cuestionario son estables, un workflow suele ser suficiente. Añadir autonomía sin necesidad aumenta la superficie de fallo.

LOCUCIÓN: Imagina el puente completo: el LLM redacta; RAG puede traer un fragmento del reglamento; el workflow ordena pasos conocidos; y un agente, si hace falta, decide cuál herramienta consultar después. Separar estas piezas permite revisar cada una sin atribuirle poderes que no tiene.

**1:45 — El harness encuadra**

LOCUCIÓN: En la presentación, “hardness” se interpreta como *harness*. Un harness encuadra al modelo con contexto, herramientas y guardas. No es una capacidad mágica y no concede permisos por sí mismo. Los permisos deben definirse y aplicarse en el sistema que invoca las herramientas.

LOCUCIÓN: Por ejemplo, un harness puede limitar una tarea a leer documentación, exigir confirmación antes de modificar algo y registrar el resultado de una prueba. El modelo propone; el sistema y las personas autorizan y comprueban.

**3:05 — Skills y MCP**

LOCUCIÓN: Una skill aporta instrucciones y procedimientos reutilizables para una tarea delimitada. Una skill de revisión puede pedir ejecutar un ejemplo, explicar los errores y citar fuentes. No reemplaza juicio ni autorización humana.

LOCUCIÓN: MCP, o Model Context Protocol, estandariza cómo un cliente descubre y usa capacidades externas. Piensa en un cliente, un servidor MCP y una herramienta con controles. El protocolo no vuelve segura una herramienta por sí mismo: identidad, autorización, validación y alcance siguen siendo responsabilidades del sistema.

**4:45 — Orquestar no es diluir responsabilidad**

LOCUCIÓN: Un orquestador coordina tareas, estado y evidencia entre componentes. En un ejemplo educativo: generar un borrador, ejecutar ejemplos, pedir revisión y presentar evidencia. Cada transición necesita datos claros y cada herramienta necesita un alcance limitado.

[PAUSA: 1 s]

LOCUCIÓN: [ÉNFASIS] Más componentes no equivalen automáticamente a más capacidad. También significan más integración, más permisos que revisar y más formas de fallar.

**5:55 — Lista de comprobación**

LOCUCIÓN: Antes de llamar agente a un sistema, pregunta: ¿qué estado conserva?, ¿qué herramientas puede usar?, ¿quién concede cada permiso?, ¿cómo se valida una acción?, ¿qué ocurre ante un fallo?, ¿qué evidencia puede revisar una persona? Si no hay respuesta, todavía hay diseño por completar.

**6:50 — Fuentes y salida**

LOCUCIÓN: [FUENTES EN VOZ] Para ReAct, consulta el artículo de Yao y colaboradores. Para MCP, consulta la documentación oficial del protocolo. Este guion adapta las diapositivas de agentes de la presentación y conserva su advertencia: un protocolo no concede permisos.

[MÚSICA: salida de 3 s]

## Fuentes y atribución

- Presentación: `index.html`, `m3-rag`, `m3-rag-limites`, `m4-agentes`, `m4-workflows`, `m4-harness`, `m4-skills`, `m4-mcp` y `m4-orquestador`.
- Yao et al. (2022), *ReAct: Synergizing Reasoning and Acting in Language Models*. https://arxiv.org/abs/2210.03629
- Model Context Protocol. https://modelcontextprotocol.io
- Base editorial: `SOURCES.md`, “Hechos históricos y técnicos”.
