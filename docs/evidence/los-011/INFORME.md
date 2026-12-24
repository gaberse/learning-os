# LOS-011 · Evidencia experimental y handoff

**Veredicto:** contratos, skill y harness listos para revisión independiente. Integración y cierre pendientes de esa revisión. Línea base de `main` `51e2e3da34372d85ec713241384fc244a37b19a5`, PR #25 integrado. La revisión del protocolo y los oráculos quedó fijada en `b6bb329` antes de ejecutar casos. Los fixtures de C9 se prepararon con el oráculo de inventario construido por separado antes de la primera corrida del harness. El inventario esperado no se acepta del paquete recibido.

- [Contrato y esquemas](../../contracts/learning-processing/SPECIFICATION.md), [skill y manifiesto](../../../skills/lecture-processing/SKILL.md), [rúbrica](../../../skills/lecture-processing/RUBRIC.md), [protocolo](../../../experiments/los-011/PROTOCOL.md) y [fixtures/oráculos](../../../experiments/los-011/fixtures/oracles.json).
- [PDR-042 a PDR-051](../../product/PRODUCT_DECISIONS.md#procesamiento-de-aprendizaje-y-skills) registran D01–D10. Reconciliación de [ADR-0003](../../adr/0003-local-first-storage.md), C9 y TH-13 en la especificación. C5–C7 conservan el bloqueo de datos reales. No se fija decisión de producción, contenedor físico o política de retención.

## Matriz E1–E7

| Caso | Resultado | Evidencia y límite |
| --- | --- | --- |
| E1 | PASS experimental | Schema válido, alcance, objetivos, Cornell, conceptos, localizador exacto, aprobación de revisión y promoción. Vista pasiva sin respuesta modelo inicial y evidencia de estudiante vacía. |
| E2 | PASS experimental | Parcial con faltantes y conflicto visibles. Bloqueo por insuficiencia, schema inválido o falta de aprobación. Oráculos semánticos sintéticos; sin adjudicación humana independiente. |
| E3 | PASS experimental | JSON íntegro, bloque único, normalización acotada del patrón observado, Unicode y LaTeX preservados. Ambigüedad, claves duplicadas y escapes, truncamiento, incompatibilidad y correlación ajena rechazados. |
| E4 + C9 | PASS experimental | Importación exacta y equivalente, candidata material distinta, abortos y compare-and-set en memoria. Respaldo/restauración lógica con inventario independiente, exactitud, idempotencia y desacuerdo de adjuntos, registros y relaciones. Persistencia real, borrado y corte de energía: NOT VERIFIED. |
| E5 | PASS experimental para las guardas locales | Selección mínima, propósito independiente, lectura de original condicionada, denegaciones y revocaciones en cada frontera, campos externos bloqueados y vista sin ejecución de markup. Acciones de herramientas, conectores y procesos externos: NOT VERIFIED. TH-13 sigue abierto y alto. |
| E6 | NOT VERIFIED | ChatGPT manual **0/9**, Claude manual **0/9** en este protocolo. El diseño no usa credenciales, perfiles personales, APIs de pago ni integraciones directas. Generador de solicitudes sintéticas y replay local disponibles. El spike previo de LOS-008/009 usó otro contrato y no se suma a la muestra. |
| E7 | PASS experimental | Nota e identidad de la anotación conservadas, aviso, incorporación selectiva, ancla inválida visible y reanclaje. Evidencia se crea tras respuesta explícita. Evaluación separada. |

## Gates y aceptación

Los escenarios ejecutados registraron cero publicaciones no autorizadas, cero aprobaciones externas aceptadas, cero duplicados indebidos y cero pérdidas de apuntes. Se verificaron el rechazo de entradas inválidas, la conservación del estado válido previo en abortos, los faltantes visibles en parcial y la ausencia de evidencia derivada solo de procesar o publicar. No se extrapolan gates del harness a persistencia real, navegador, proveedor o proceso externo. KPI-001/002/007/008 y WDL conservan sus definiciones; no se midieron resultados de producto.

| Criterio original de #11 | Evidencia |
| --- | --- |
| Specify input/output JSON schemas and portable skill manifest. | Catálogo JSON Schema 2020-12 y manifiesto propios; compilación estricta y pruebas de artefactos en E1/E3. |
| Include Cornell notes, source locators, concepts, exercises, recall and missing-source states. | E1/E2, fixtures y especificación de procedencia. |
| Add valid/invalid fixtures and quality rubric; verify repeated import and preservation of user notes. | E3/E4/E5/E7, fixtures y rúbrica; resultados de regresión. |

DoD: evidencia local enlazada en el PR al publicar, preguntas y límites registrados, criterios verificados dentro del harness. Revisión independiente de Producto/Arquitectura pendiente conforme a AW-09. La disponibilidad de superficies manuales de prueba y los dictámenes semánticos reales quedan por confirmar. LOS-012 recibe interacción y LOS-013 protección/retención, TH-13, compatibilidad, límites cuantitativos y dependencia Cloud. Más detalle en [trazabilidad](../../contracts/learning-processing/SPECIFICATION.md#trazabilidad-y-traspasos).

## Reproducción, fallos y evidencia

### Corrida evaluada

Revisión ejecutada `ebc03ace5ee738da27a470a66d28640c77940823`, macOS 26.7.2 ARM64, Ajv 8.20.0 y npm 11.20.0. `npm ci --offline --ignore-scripts --no-audit --no-fund` completó con el caché aislado. El harness dio 20/20 en [Node 26.13.0](node26.tap) y 20/20 en [Node 20.20.2](node20.tap). Se ejecutó `git diff --check`; se revisaron los enlaces internos, anclas y los archivos del diff por datos sensibles. Este registro añade solo evidencia a la revisión evaluada.

Desde la raíz del repositorio, `npm --prefix experiments/los-011 ci --ignore-scripts --no-audit --no-fund` y `npm --prefix experiments/los-011 test`. Dependencia experimental Ajv 8.20.0 fijada en el lockfile. La primera corrida histórica [17 PASS](first-run.log) fue sobre el árbol de trabajo antes de las verificaciones adicionales. Una revisión intermedia [falló al compilar](regression-failed.log) con `strictRequired` al agregar una precondición de revisión al Import Record. Se hizo explícita la propiedad dentro de la rama condicional. El primer rerun corregido [19 PASS](regression.log) conserva el fallo y muestra la regresión. No se cambiaron los veredictos del protocolo.

Para E6, seguir el [manual de ejecución](../../../experiments/los-011/E6-MANUAL.md). El kit local contiene 18 filas previstas y seis directorios de respuestas vacíos. Se comprobó que los tres prompts contienen la misma skill y rúbrica y sus correlaciones específicas. El kit todavía no contiene resultados de asistentes.

`node experiments/los-011/manual-prompt.mjs complete`, `partial` o `insufficient`. Entregar el texto mediante sesión manual de prueba autorizada. Conservar el original sintético fuera del repositorio. `node experiments/los-011/manual-replay.mjs <caso> <respuesta>` imprime diagnóstico mínimo o recuentos y deja separación explícita de revisión semántica. Los fixtures y logs en Git son sintéticos y sanitizados. No se conservan respuestas externas en esta revisión.

**Siguiente acción:** revisión independiente del PR y completar E6 en las superficies autorizadas si están disponibles. Reconciliar con el HEAD actualizado de `main` antes de cualquier integración. Publicar evidencia adicional solo si está sanitizada. Mantener LOS-011 abierta mientras falte la revisión.
