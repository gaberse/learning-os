# Matriz de trazabilidad

Cada fila enlaza una fuente de alcance a su requisito, reglas, caso y aceptación. Las fuentes son los [FR originales](../PRD.md), los [PDR aprobados](../product/PRODUCT_DECISIONS.md), los [KPI aprobados](../product/SUCCESS_METRICS.md), [ARCHITECTURE](../ARCHITECTURE.md), [QUALITY](../QUALITY.md) y [LEARNING](../LEARNING.md). Los identificadores se resuelven en los [requisitos funcionales](FUNCTIONAL_REQUIREMENTS.md), [no funcionales y escenarios de calidad](NON_FUNCTIONAL_REQUIREMENTS.md), [reglas](BUSINESS_RULES.md), [casos de uso](USE_CASES.md) y [verificaciones de métricas](METRIC_SPECIFICATION.md). Todas las verificaciones de producto están planificadas.

## Requisitos funcionales

| Fuente de alcance | Módulo | Requisito | Reglas | Casos | Aceptación | Verificación planificada |
| --- | --- | --- | --- | --- | --- | --- |
| FR-07, PDR-001, PDR-006, PDR-007 | M01 | RQ-M01-01 | BR-15, BR-16 | UC-01, UC-17 | AC-01-A, AC-17-A | E2E de espacios y prueba de aislamiento. |
| FR-07, PDR-008 | M01 | RQ-M01-02 | BR-04, BR-05, BR-13 | UC-01, UC-02 | AC-01-A, AC-01-B, AC-02-A, AC-02-B | E2E y muestras de curso manual, sílabo editable y fallos de entrada. |
| FR-03, FR-04, PDR-014, PDR-020 | M01 | RQ-M01-03 | BR-01, BR-07, BR-09 | UC-14 | AC-14-A | E2E con elementos de aprendizaje, revisión y obligaciones urgentes. |
| FR-01, FR-06, PDR-015, PDR-022 | M02 | RQ-M02-01 | BR-13, BR-18 | UC-03 | AC-03-A | Integración de copia gestionada y referencia autorizada. |
| FR-06, PDR-012, PDR-015 | M02 | RQ-M02-02 | BR-05, BR-18 | UC-03 | AC-03-B, QS-05 | Integración de permisos revocados, destino faltante y desconexión. |
| FR-01, PDR-015, KPI-002, KPI-008 | M02 | RQ-M02-03 | BR-05, BR-06 | UC-03, UC-09 | AC-03-A, AC-03-B, AC-09-A | Integración de localizadores y duplicados. |
| FR-05, PDR-004 | M03 | RQ-M03-01 | BR-12, BR-13 | UC-04, UC-05 | AC-04-A, AC-05-A | Contrato y E2E de paquete autorizado e importación manual. |
| FR-01, FR-05, PDR-009, KPI-001, KPI-002, PDR-016 | M03 | RQ-M03-02 | BR-02, BR-04, BR-05 | UC-05, UC-06 | AC-05-B, AC-06-A, AC-06-B, AC-06-C | Contrato, revisión semántica y E2E de aprobación y rechazo. |
| FR-05, PDR-009, KPI-008, QUALITY | M03 | RQ-M03-03 | BR-04, BR-06 | UC-05 | AC-05-A, QS-03 | Integración del historial, interrupción y reimportación idempotente. |
| FR-01, PDR-002, LEARNING | M04 | RQ-M04-01 | BR-04, BR-05 | UC-06, UC-07, UC-08 | AC-06-A, AC-07-A, AC-08-A | E2E de estructura, consulta, referencias e historial. |
| FR-01, PDR-002, PDR-012 | M04 | RQ-M04-02 | BR-03, BR-18 | UC-07 | AC-07-A, QS-05 | E2E sin red y comparación de copia y anotaciones tras reabrir. |
| FR-01, PDR-002, PDR-010 | M04 | RQ-M04-03 | BR-03, BR-04 | UC-08 | AC-08-A | Integración de revisiones con aviso y contenido personal intacto. |
| FR-02, PDR-013, KPI-010 | M05 | RQ-M05-01 | BR-06, BR-17 | UC-09, UC-10 | AC-09-A, AC-10-C | Integración de identidad persistente y deduplicación del concepto. |
| FR-02, FR-07, PDR-015 | M05 | RQ-M05-02 | BR-05, BR-16, BR-18 | UC-09, UC-17 | AC-09-A, AC-17-A | E2E de búsqueda, navegación y procedencia en espacio autorizado. |
| FR-03, PDR-013, KPI-004, KPI-005 | M06 | RQ-M06-01 | BR-01, BR-10 | UC-10 | AC-10-A | E2E de modalidades de práctica y comprobación de feedback. |
| FR-03, PDR-013, PDR-014, PDR-018 | M06 | RQ-M06-02 | BR-01, BR-04, BR-10 | UC-10, UC-14 | AC-10-A, AC-14-A, AC-10-D | Integración de registros por tipo de evaluación y E2E de estados separados. |
| FR-03, PDR-012, PDR-013 | M06 | RQ-M06-03 | BR-01, BR-10, BR-18 | UC-10 | AC-10-B, QS-05 | E2E de repaso, registro offline y persistencia local. |
| FR-03, PDR-013, KPI-001 a KPI-010, PDR-018 | M06 | RQ-M06-04 | BR-10, BR-11, BR-17 | UC-10, UC-13 | AC-10-C, AC-13-B, MV-01 a MV-10, AC-10-D | Pruebas de cálculo y evidencia. Cada módulo de origen aporta los datos de sus métricas. |
| FR-05, PDR-004, PDR-012, PDR-022 | M07 | RQ-M07-01 | BR-04, BR-13 | UC-11 | AC-11-A, AC-11-B | E2E de preparación por tipo de consulta y cambio de autorización. |
| FR-05, PDR-004, PDR-012, ADR-0002, PDR-022 | M07 | RQ-M07-02 | BR-04, BR-12, BR-13, BR-18 | UC-11 | AC-11-A, AC-11-B, QS-05 | E2E offline, observación de red y recorrido manual sin API. |
| FR-04, PDR-005 | M08 | RQ-M08-01 | BR-14 | UC-13 | AC-13-A | E2E con dos configuraciones académicas de ejemplo. |
| FR-04, PDR-011, PDR-017 | M08 | RQ-M08-02 | BR-04, BR-07, BR-09 | UC-12 | AC-12-A, AC-12-B | Integración de propuesta, confirmación y descarte. |
| FR-04, PDR-005, PDR-011, KPI-009, PDR-017 | M08 | RQ-M08-03 | BR-07, BR-08, BR-11, BR-14 | UC-13 | AC-13-A, AC-13-B, MV-09 | E2E de entrega y calificación y prueba de conteo de omisiones. |
| FR-06, PDR-012, PDR-015, PDR-022 | M09 | RQ-M09-01 | BR-03, BR-12, BR-18 | UC-07, UC-10, UC-11 | AC-07-A, AC-10-B, AC-11-A, QS-05, QS-02 | E2E de desconexión, cierre y reapertura. |
| FR-06, PDR-006, PDR-015, KPI-007, PDR-022 | M09 | RQ-M09-02 | BR-13, BR-16, BR-18 | UC-15 | AC-15-A, QS-06, MV-07, AC-15-C | Contrato e integración de respaldo abierto y restauración limpia. |
| FR-06, PDR-006, KPI-007, KPI-008, ARCHITECTURE | M09 | RQ-M09-03 | BR-06, BR-16, BR-18 | UC-15 | AC-15-B, QS-03, QS-12, MV-08, AC-15-C | Integración de versión, migración, interrupción y reintentos. |
| FR-07, PDR-007 | M10 | RQ-M10-01 | BR-15 | UC-16, UC-17 | AC-16-A, AC-17-A | E2E bilingüe y persistencia de preferencias. |
| PDR-007 | M10 | RQ-M10-02 | BR-15 | UC-16 | AC-16-A, QS-10 | Comprobación de locales y comparación de valores originales. |

## Incrementos candidatos v0.3

| Fuente de alcance | Módulo | Requisito | Reglas existentes | Casos | Aceptación | Verificación planificada |
| --- | --- | --- | --- | --- | --- | --- |
| PDR-023, FR-02 | M05 | RQ-M05-03 | BR-04, BR-06, BR-12 | UC-09 | AC-09-B | Reutilización manual y revisión de sugerencias en un paquete sin API de pago. |
| PDR-024, FR-01 | M04 | RQ-M04-04 | BR-03, BR-04 | UC-08 | AC-08-B | Comparar copia, originación del fragmento y estado de anclaje. |
| PDR-025, FR-03 | M06 | RQ-M06-05 | BR-01, BR-10, BR-17 | UC-10 | AC-10-E | Comparar original, evaluaciones, historial de repaso y dominio. |
| PDR-026, FR-04 | M08 | RQ-M08-04 | BR-07, BR-08, BR-09, BR-14 | UC-13 | AC-13-C | Verificar evaluación, obligación independiente, preparación y corte de KPI. |
| PDR-027, FR-06 | M09 | RQ-M09-04 | BR-04, BR-13, BR-16, BR-18 | UC-11 | AC-11-C, QS-02 | Trazar versión, derivados y decisión por propósito antes de transferir y tras revocar. |
| PDR-028, FR-01, FR-07 | M03 | RQ-M03-04 | BR-01, BR-06, BR-16 | UC-05 | AC-05-C | Navegar y comparar contexto, evidencias y conteo sin duplicar sesiones. |

## Requisitos no funcionales

| Fuente de alcance | Módulo | Requisito | Reglas | Casos | Aceptación | Verificación planificada |
| --- | --- | --- | --- | --- | --- | --- |
| FR-07, PDR-006, QUALITY, PDR-022 | M01, M03, M09 | NFR-01 | BR-13, BR-16 | UC-05, UC-15, UC-17 | QS-01 | Pruebas de permisos y tratamiento de contenido no confiable. |
| PDR-004, PDR-006, QUALITY, PDR-022 | M02, M03, M07, M09 | NFR-02 | BR-13, BR-16 | UC-04, UC-11, UC-15 | QS-02 | Comparación de autorización con paquetes, diagnósticos y respaldos. |
| FR-06, PDR-009, PDR-012, QUALITY | M03, M04, M09 | NFR-03 | BR-02, BR-03, BR-06 | UC-05, UC-06, UC-15 | QS-03 | Integración con interrupción y reintento. |
| FR-01, FR-06, PDR-010, KPI-001, KPI-002, KPI-007, KPI-008, PDR-016 | M03, M04, M09 | NFR-04 | BR-03, BR-04, BR-05, BR-06 | UC-05, UC-06, UC-08, UC-15 | QS-04, MV-01, MV-02, MV-07, MV-08, AC-15-C | Contrato, revisión semántica, comparación de registros y relaciones. |
| PDR-012, PDR-015 | M02, M04, M06, M07, M09 | NFR-05 | BR-12, BR-13, BR-18 | UC-03, UC-07, UC-10, UC-11 | QS-05 | E2E offline con observación de red y estados de disponibilidad. |
| FR-06, PDR-006, PDR-015, KPI-007, PDR-022 | M09 | NFR-06 | BR-06, BR-13, BR-18 | UC-15 | QS-06, MV-07, AC-15-C | Contrato y restauración en entorno independiente. |
| FR-08, PDR-003, QUALITY, PDR-019 | M03, M04, M06, M09 | NFR-07 | BR-02, BR-11 | UC-06, UC-07, UC-10, UC-15 | QS-07 | Auditoría manual y automatizada como condición de aceptación WCAG 2.2 AA. |
| FR-08, PDR-003, PDR-019 | M01, M04, M06 | NFR-08 | BR-01, BR-18 | UC-07, UC-10, UC-14 | QS-08 | E2E de adaptabilidad por perfil soportado. |
| PDR-003, QUALITY, PDR-021 | M03, M04, M05 | NFR-09 | BR-05, BR-11 | UC-05, UC-07, UC-09 | QS-09 | Medición representativa y verificación obligatoria contra umbrales aprobados. |
| PDR-007 | M10 | NFR-10 | BR-15 | UC-16 | QS-10 | Prueba bilingüe de formato, mensajes e inmutabilidad del dato. |
| FR-01, PDR-009, PDR-013, ARCHITECTURE | M03, M04, M06 | NFR-11 | BR-04, BR-05, BR-10 | UC-06, UC-09, UC-10 | QS-11 | Auditoría de revisión, evidencia, referencias y trazabilidad documental. |
| FR-05, FR-06, ADR-0002, ARCHITECTURE | M03, M07, M09 | NFR-12 | BR-06, BR-12, BR-13 | UC-05, UC-11, UC-15 | QS-12 | Pruebas de contrato, migración y rechazo sin mutación. |

## Cobertura de métricas

| KPI | Módulo y requisito de origen | Reglas | Casos | Aceptación y verificación |
| --- | --- | --- | --- | --- |
| KPI-001 | M03 / RQ-M03-02 | BR-02, BR-11 | UC-05, UC-06 | AC-05-B, AC-06-A, MV-01, QS-04, AC-06-C |
| KPI-002 | M02 / RQ-M02-03; M03 / RQ-M03-02 | BR-04, BR-05, BR-11 | UC-03, UC-05, UC-06 | AC-03-A, AC-05-B, MV-02, QS-04, AC-06-C |
| KPI-003 | M06 / RQ-M06-01, RQ-M06-04 | BR-01, BR-11 | UC-10 | AC-10-A, AC-10-C, MV-03 |
| KPI-004 | M06 / RQ-M06-01, RQ-M06-03, RQ-M06-04 | BR-10, BR-11 | UC-10 | AC-10-A, AC-10-B, MV-04 |
| KPI-005 | M06 / RQ-M06-01, RQ-M06-04 | BR-10, BR-11 | UC-10 | AC-10-A, MV-05 |
| KPI-006 | M06 / RQ-M06-02, RQ-M06-04 | BR-10, BR-11 | UC-10 | AC-10-A, AC-10-C, MV-06 |
| KPI-007 | M09 / RQ-M09-02, RQ-M09-03 | BR-11, BR-18 | UC-15 | AC-15-A, QS-06, MV-07, AC-15-C |
| KPI-008 | M03 / RQ-M03-03; M09 / RQ-M09-03 | BR-06, BR-11 | UC-05, UC-15 | AC-05-A, AC-15-B, MV-08, AC-15-C |
| KPI-009 | M08 / RQ-M08-03 | BR-07, BR-08, BR-11 | UC-13 | AC-13-B, MV-09 |
| KPI-010 | M05 / RQ-M05-01; M06 / RQ-M06-02, RQ-M06-04 | BR-01, BR-10, BR-11, BR-17 | UC-09, UC-10 | AC-09-A, AC-10-C, MV-10, AC-10-D |

## Brechas y dependencias

| Punto | Resolución para esta especificación | Seguimiento |
| --- | --- | --- |
| FR-08 menciona web y móvil. | Mantener FR-08 verbatim y aplicar la prioridad web aprobada en PDR-003. El alcance de móvil sigue posterior. | ADR-0001 y LOS-007. |
| La evidencia visible de una referencia y la validación técnica no bastan para publicar como verificado. | Separar omisiones no bloqueantes, revisión semántica, aptitud técnica y aprobación humana. La publicación parcial y sus afirmaciones conservan los denominadores canónicos. | PDR-009, LOS-005 y LOS-011. |
| Offline y referencia externa tienen disponibilidades distintas. | Probar el mínimo con datos locales y declarar estados de permiso, acceso y faltantes. | PDR-012, PDR-015 y LOS-010. |
| Una obligación vencida sin entrega registrada puede estar sin verificar. | KPI-009 cuenta omisión verificada y reporta incertidumbre por separado. | Validar la evidencia y la ventana con Product Owner y metodología. |
| La identidad de conceptos y paquetes y los contratos de versiones siguen abiertos. | Probar los invariantes con fixtures acordados. Mantener modelo y formatos finales fuera de esta SRS. | LOS-005, LOS-010, LOS-011. |
| Acceso directo a suscripciones, MCP y límites de confianza. | El recorrido base es manual y autorizado. Los mecanismos opcionales requieren evidencia independiente. | ADR-0002, LOS-006, LOS-008 y LOS-009. |
| WDL y eficiencia carecen de línea base. | Especificar condiciones de medición y pruebas sintéticas. Las metas pedagógicas y académicas se evalúan en el piloto. | Product Owner, metodología y posteriores especificaciones del Learning Engine. |
| Secuencia de implementación y automatización. | Mantener prioridades de aceptación del MVP, verificación planificada y comprobaciones documentales locales. | LOS-013 y LOS-014. |
