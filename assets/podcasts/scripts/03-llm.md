# Episodio 03 — Tokens, contexto y verificación

**Bloque:** LLM · **Duración objetivo:** 7 min · **Origen:** diapositivas `m3-llm` a `m3-limites`.

## Guion

**0:00 — Apertura**

[MÚSICA: pulso electrónico sobrio, entrada de 4 s y cama baja]

LOCUCIÓN: Un modelo grande de lenguaje predice continuaciones de tokens dentro de un contexto finito. Esta frase no explica todos sus detalles técnicos, pero sí ofrece una base útil para entender sus capacidades y sus límites.

**0:25 — Tokens y continuación**

LOCUCIÓN: Un token es una unidad que el modelo procesa; no siempre coincide con una palabra completa. Una solicitud se fragmenta, se representa y ayuda a estimar la siguiente unidad. Por eso la longitud, el idioma y la redacción de una petición cambian el resultado.

LOCUCIÓN: El modelo no busca automáticamente una garantía externa de verdad al producir cada token. Genera una continuación condicionada por lo que recibió y por sus parámetros.

**1:40 — Entrenamiento e inferencia**

LOCUCIÓN: Durante el entrenamiento se ajustan parámetros con datos. Durante la inferencia, esos parámetros se usan para responder. Cuando pides un ejercicio sobre listas en Python, normalmente estás usando inferencia; no estás actualizando de inmediato los pesos del modelo.

[PAUSA: 1 s]

LOCUCIÓN: Esta distinción importa porque evita atribuir aprendizaje personal inmediato a una respuesta que solo utiliza el contexto disponible y el modelo ya entrenado.

**2:45 — El contexto es un límite**

LOCUCIÓN: El contexto reúne la información que una respuesta puede considerar en una interacción. Un pedido concreto podría indicar: nivel principiante, tema listas, y salida esperada: pregunta, solución y explicación breve. Esa estructura reduce ambigüedad. Pero un contexto largo tampoco garantiza que cada detalle se siga perfectamente.

LOCUCIÓN: Por eso conviene separar la instrucción, los datos de referencia, los ejemplos y los criterios de aceptación. Cuanto más claro sea el encargo, más fácil será revisar la salida.

**4:05 — Fluidez no es verdad**

LOCUCIÓN: Una alucinación es una salida plausible que no está respaldada de forma fiable. Puede aparecer como un dato falso, una cita inexistente, código que no ejecuta o un cálculo erróneo. La fluidez lingüística no es evidencia independiente.

LOCUCIÓN: [ÉNFASIS] Frente a una afirmación importante, cambia “suena convincente” por una acción: consulta la fuente, ejecuta la prueba, repite el cálculo o pide una revisión independiente. Y no delegues decisiones de alto impacto sin controles humanos.

**5:30 — Puente hacia RAG**

LOCUCIÓN: Cuando la pregunta depende de documentos concretos —un reglamento, una guía docente o artículos seleccionados— podemos usar RAG, sigla de generación aumentada por recuperación. En palabras sencillas: el sistema intenta recuperar fragmentos de fuentes y los entrega al LLM como contexto antes de redactar.

LOCUCIÓN: Recuperar fragmentos no entrena de nuevo al modelo ni cambia sus pesos. RAG no sustituye la verificación: hay que mirar el enlace, la fecha, el fragmento y si realmente responde la pregunta. RAG puede ayudar a localizar evidencia; no convierte una respuesta en verdadera por sí solo.

**6:05 — Mini protocolo**

LOCUCIÓN: Antes de usar una respuesta, pregunta: ¿qué parte es un borrador?, ¿qué parte se puede ejecutar o contrastar?, ¿qué fuente respalda el hecho?, ¿qué persona decide la consecuencia? Ese protocolo sirve tanto para un ejemplo de Python como para una investigación más amplia.

**6:45 — Fuentes y salida**

LOCUCIÓN: [FUENTES EN VOZ] Este episodio adapta los bloques LLM y RAG de la presentación. El contexto histórico de los Transformers se atribuye a *Attention Is All You Need*, de Vaswani y colaboradores; RAG se documenta en el trabajo de Lewis y colaboradores. Consulta los enlaces en las notas para profundizar. El siguiente episodio separa RAG de los agentes y explica sus límites.

[MÚSICA: salida de 3 s]

## Fuentes y atribución

- Presentación: `index.html`, `m3-llm`, `m3-tokens`, `m3-entrenamiento`, `m3-contexto`, `m3-limites`, `m3-rag` y `m3-rag-limites`.
- Vaswani et al. (2017), *Attention Is All You Need*. https://arxiv.org/abs/1706.03762
- Lewis et al. (2020), *Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks*. https://arxiv.org/abs/2005.11401
- Base editorial: `SOURCES.md`, “Hechos históricos y técnicos”.
