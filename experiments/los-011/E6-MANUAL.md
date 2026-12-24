# E6 · Ejecución manual con ChatGPT y Claude

Usar los tres textos del kit (`complete.txt`, `partial.txt`, `insufficient.txt`). Cada texto contiene la misma skill, rúbrica, solicitud, contexto lógico y schema que recibirá cada asistente. Copiar el archivo completo como **primer y único mensaje** de la conversación. La respuesta esperada es un bloque `json`. El ensayo mide lo que realmente devuelva cada asistente, incluidos bloqueos, respuestas inválidas o rechazos.

## Preparación de cada sesión

1. Usar las suscripciones existentes y una conversación nueva por ejecución. En ChatGPT, elegir Temporary Chat **sin personalización** si la superficie ofrece esa opción. En Claude, elegir Incognito fuera de Projects. Registrar el modo que efectivamente se pudo verificar. [OpenAI](https://help.openai.com/en/articles/8914046-temporary-chat-in-chatgpt) · [Anthropic](https://support.claude.com/en/articles/12260368-use-incognito-chats).
2. Verificar que la conversación no pertenezca a un proyecto, GPT o entorno personalizado. Comprobar que no se incorporan memoria, historial, instrucciones personales ni archivos. Si ChatGPT no muestra una opción sin personalización, verificar si aplica instrucciones personalizadas o memoria y registrar la limitación si no se puede comprobar. Si no se puede confirmar el aislamiento, registrar qué quedó sin verificar en el TSV. Mantener el ensayo limitado a datos sintéticos.
3. Evitar herramientas y conectores. Revisar que no haya apps/conectores, búsqueda, Research, archivos, skills personalizadas o accesos que puedan agregar contexto. Si una herramienta se activa o la configuración no es observable, anotarlo en `tools_or_connectors` y `isolation_note`. No ampliar permisos ni activar tarjetas que pidan acceso. Mantener el uso manual sin APIs, SIWC, MCP ni compras.
4. Pegar el caso según el orden de `run-log.tsv`. Abrir otra conversación para el siguiente intento, incluyendo repeticiones. Capturar primero la respuesta original. Registrar un reintento en una fila nueva y un archivo independiente para conservar el resultado original.

## Convención de archivos y registro

- Asistente en minúsculas: `chatgpt` o `claude`. Caso: `complete`, `partial` o `insufficient`. Repeticiones iniciales `r01`, `r02`, `r03`.
- Patrón `responses/<assistant>/<case>/<assistant>--<case>--rNN.txt`. Ejemplo `responses/chatgpt/complete/chatgpt--complete--r01.txt`. Si hay reintento, agregar `--retry01` antes de `.txt` y enlazarlo a la fila original. Cada intento tiene un archivo propio.
- Usar la acción de copiar **la respuesta completa** de la interfaz de manera consistente si está disponible, incluidos cercos, prefacios y Markdown. Registrar en `capture_method` si se usó copia de mensaje completo, copia de bloque o el único mecanismo disponible. Guardar inmediatamente como texto plano UTF-8. Evitar editores que reformateen y conservar errores tal como se recibieron. Si la interfaz de copia no conserva la representación visible, anotar esa divergencia y guardar esa captura como original **recibido**. El importador medirá esa interfaz. No comparar una edición manual con el original.
- En `run-log.tsv` anotar fecha con zona, superficie y modelo **visible**. Si el modelo no se muestra, usar `NOT OBSERVED`. Indicar estado `received`, `refusal`, `truncated`, `error` o `NOT VERIFIED`, y limitaciones de aislamiento o permisos. Usar `NOT VERIFIED` para intentos sin evidencia, sin contar esos vacíos como fallos del proveedor.
- Guardar respuestas sintéticas en una sola copia de trabajo del kit, conservarlas localmente y excluir nombres de cuentas, rutas privadas, capturas de perfil y otros datos personales. Sanitizar por separado cualquier evidencia antes de incorporarla al PR. No subir el registro ni las capturas originales a GitHub sin revisión.

## Replay local

Desde la raíz del repo y con el lockfile instalado, ejecutar `node experiments/los-011/manual-replay.mjs <case> <response-file>`. Este paso verifica transporte, esquema, correlación y alcance. El dictamen semántico se hace con la misma [rúbrica](../../skills/lecture-processing/RUBRIC.md) y los [oráculos anotados](fixtures/oracles.json) antes de comparar asistentes. Reagendar intentos sin ejecución con su estado separado. No atribuir a un asistente lo que el entorno no permite observar.
