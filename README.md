# De token a agente

Curso web estático e independiente en español sobre fundamentos de IA, LLM, sistemas agénticos y prácticas de desarrollo. No está publicado todavía y no implica afiliación con los proyectos o referencias citados.

## Abrir localmente

Abra `index.html` directamente en un navegador, o sirva el directorio:

```sh
python3 -m http.server 8080
```

Después visite `http://localhost:8080`.

## Uso y accesibilidad

- Abra **Índice de módulos** para saltar a una sección o use los botones Anterior/Siguiente.
- Los enlaces `#id-de-diapositiva` permiten abrir una diapositiva directamente.
- Use flechas izquierda/derecha e Inicio/Fin fuera de controles interactivos, en modo diapositivas.
- **Leer todo** cambia a un documento continuo; todas las diapositivas vuelven a ser accesibles y el contenido también funciona sin JavaScript.
- La vista con JavaScript usa una diapositiva por viewport, con controles en flujo normal (sin superponer contenido), foco visible, movimiento reducido e interior desplazable en pantallas pequeñas.

## Verificación

No se requieren dependencias ni instalación:

```sh
node --test tests/*.test.js
node --check app.js
node --check navigation.js
```

Las pruebas cubren el contrato de navegación y la estructura/contenido educativo.

Para ejecutar la regresión en un navegador Chromium ya instalado, sin instalar paquetes:

```sh
CHROME_BIN="/ruta/al/ejecutable/chromium" node tests/browser.cjs
```

Comprueba navegación, foco, enlaces internos, lectura accesible, fases ODD y ausencia de solapamiento a 320, 390, 768 y 1440 px. Abre un perfil aislado en `.verification/` (ignorado por Git). Las capturas y perfiles de comprobación no se publican. La revisión visual sigue siendo recomendable antes de publicar.

## Material y atribución

El curso es una explicación original. La referencia pública al capítulo del libro figura como lectura complementaria en `SOURCES.md`; no se reproduce su texto ni ilustraciones. ODD y RDD se atribuyen a la documentación de Gentle AI, no a ese capítulo.

## Preparación para publicación

Antes de publicar, defina el propietario y URL del repositorio, revise las fuentes, confirme la licencia y valide el comportamiento en navegador. No invente una URL de despliegue ni comandos de herramientas que no estén documentados.
