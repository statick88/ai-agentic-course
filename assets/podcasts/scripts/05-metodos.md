# Episodio 05 — De la especificación a la evidencia

**Bloque:** Métodos · **Duración objetivo:** 7 min · **Origen:** diapositivas `m5-metodos` a `m5-rdd`.

## Guion

**0:00 — Apertura**

[MÚSICA: pulso electrónico sobrio, entrada de 4 s y cama baja]

LOCUCIÓN: SDD, ODD y RDD no son sinónimos ni una receta universal. Son formas de tratar una intención para que sea más clara, verificable y revisable. Veamos qué pregunta responde cada una.

**0:25 — SDD: especificar antes de implementar**

LOCUCIÓN: SDD significa *Spec-Driven Development*. Su punto de partida es una especificación y criterios de aceptación verificables. En vez de decir “haz un quiz”, podemos escribir: “quiz de listas para principiantes; tres preguntas; soluciones ejecutables; explicación de cada error frecuente”.

LOCUCIÓN: Esto no garantiza una buena implementación. Sí reduce ambigüedad y da una base para comprobar el resultado. Si nadie puede reconocer el criterio de aceptación, tampoco puede demostrar con claridad que se cumplió.

**1:55 — ODD: ajustar esfuerzo a incertidumbre**

LOCUCIÓN: ODD significa *Organic Driven Development*. Según la documentación de uso de Gentle AI, adapta el esfuerzo al riesgo y a la incertidumbre. La presentación recoge siete fases: autorizar, explorar, resolver incertidumbre, clasificar, registrar trabajo sustancial, implementar y verificar, y cerrar.

LOCUCIÓN: No son pasos inventados para este audio ni sustituyen las decisiones humanas. Su valor está en hacer visible dónde falta autorización, qué se sabe y qué evidencia todavía hay que producir.

**3:35 — RDD: revisar un candidato congelado**

LOCUCIÓN: RDD significa *Receipt-Driven Development*. Exige evidencia independiente sobre un candidato congelado. Una revisión externa evalúa lo que se propone entregar sin cambiarlo durante esa revisión. Así, una persona puede separar implementación y evaluación.

LOCUCIÓN: Pero cuidado: una revisión RDD no reemplaza las pruebas y no autoriza por sí sola la publicación, el despliegue ni la entrega. Es evidencia para una decisión posterior, no la decisión misma.

**4:55 — Aplicación mínima**

LOCUCIÓN: Para un quiz de Python, el recorrido puede ser pequeño: escribe la aceptación, identifica si hay incertidumbre sobre el nivel de la audiencia, implementa el borrador, ejecuta las soluciones y conserva el resultado. Si corresponde revisión independiente, congela el candidato y presenta sus recibos de prueba. Después, una persona autorizada decide qué hacer.

LOCUCIÓN: [ÉNFASIS] El método no crea evidencia; obliga a buscarla y a conservarla.

**5:55 — Fuentes y salida**

LOCUCIÓN: [FUENTES EN VOZ] ODD y RDD se atribuyen a la documentación de uso de Gentle AI. El capítulo público *De Token a Agente* es una lectura complementaria sobre modelo, contexto, harness, conocimiento, patrones y proceso; no se le atribuyen ODD ni RDD.

[MÚSICA: salida de 3 s]

## Fuentes y atribución

- Presentación: `index.html`, `m5-metodos`, `m5-sdd`, `m5-odd` y `m5-rdd`.
- Gentle AI, documentación de uso y convenciones ODD/RDD. https://github.com/Gentleman-Programming/gentle-ai (consulte `docs/usage.md`).
- *The Amazing Gentleman Programming Book*, cap. 20, “De Token a Agente”. https://the-amazing-gentleman-programming-book.vercel.app/es/book/Chapter20_From-Token-to-Agent
- Base editorial: `SOURCES.md`, “Convenciones del ecosistema” y “Lectura pública complementaria”.
