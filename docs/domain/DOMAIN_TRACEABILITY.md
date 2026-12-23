# Trazabilidad y decisiones pendientes

Fuentes canónicas: [FR](../PRD.md), [PDR](../product/PRODUCT_DECISIONS.md), [RQ](../requirements/FUNCTIONAL_REQUIREMENTS.md), [NFR y QS](../requirements/NON_FUNCTIONAL_REQUIREMENTS.md), [BR](../requirements/BUSINESS_RULES.md), [AC](../requirements/USE_CASES.md), [KPI](../product/SUCCESS_METRICS.md) y [MV](../requirements/METRIC_SPECIFICATION.md). Este documento vincula el [registro aprobado del taller](DOMAIN_DECISIONS.md), el [modelo](DOMAIN_MODEL.md) y los [casos de consistencia](DOMAIN_INVARIANTS.md#casos-verificables-de-revisión). Las referencias a AC y QS identifican pruebas planificadas en la SRS, no ejecutadas.

## Decisiones del taller

| Decisión | Ubicación en el modelo | Requisitos y decisiones de origen | Reglas y evidencia documental |
| --- | --- | --- | --- |
| D01.1 | Workspace, Course, Session, AcademicContext | FR-07, PDR-001, RQ-M01-01/02 | BR-16, AC-01-A, AC-17-A, IC-01 |
| D01.2 | Concept, ContextualConceptUse | FR-02/03, PDR-013, RQ-M05-01/02 | BR-06/10/16/17, AC-09-A, KPI-005/010, IC-09 |
| D01.3 | ConceptRelationProposal | FR-02, RQ-M05-01/02, NFR-11 | BR-04/06, AC-09-A, IC-10, alcance C01 |
| D02.1 | Source, SourceUse | FR-01/06, PDR-015, RQ-M02-01/03 | BR-04/06/18, AC-03-A/B, IC-01 |
| D02.2 | SourceVersion, SourceAccess | FR-01/06, PDR-015/022, RQ-M02-02/03, NFR-04/11 | BR-04/05/18, AC-03-B, AC-09-A, IC-02/03 |
| D02.3 | SourceReference, Locator, Claim | FR-01, PDR-016, RQ-M03-02, NFR-11 | BR-04/05, AC-05-B, AC-06-C, KPI-002, IC-02/06 |
| D03.1 | LearningUnit, CandidateRevision | FR-01/05, PDR-009/016, RQ-M03-02/03, NFR-12 | BR-02/04/06/12, AC-05-A, AC-06-B, IC-04/05 |
| D03.2 | Session, LearningUnit, ContextualConceptUse | FR-01/02, RQ-M04-01, RQ-M05-02 | BR-01/16, AC-07-A, AC-09-A, IC-04/09 |
| D03.3 | ProcessingAttempt, PublicationApproval, CurrentPublication | FR-05, PDR-009/016, RQ-M03-02/03, NFR-03/04 | BR-02/05/06, AC-05-B, AC-06-A/B/C, QS-03, KPI-001/002/008, IC-04/05/06 |
| D04.1 | PersonalNotebook, NoteBlock | FR-01, PDR-002/010/012, RQ-M04-02/03 | BR-03, AC-07-A, AC-08-A, IC-07 |
| D04.2 | Annotation, AnnotationAnchor | FR-01, PDR-002/010, RQ-M04-02/03 | BR-03/04, AC-07-A, AC-08-A, IC-08, alcance C02 |
| D04.3 | PersonalNotebook, NoteBlock | FR-01, PDR-002/010, RQ-M04-02/03, NFR-11 | BR-03/04, AC-08-A, IC-07/18, alcance C02 |
| D05.1 | LearningObjective, MasteryAssessment | FR-03, PDR-013/018, RQ-M06-01/02 | BR-01/10, AC-10-A/D, KPI-003/005/010, IC-09/12 |
| D05.2 | LearningEvidence, MasteryAssessment | FR-03, PDR-013/018, RQ-M06-02/04, NFR-11 | BR-10/11/17, AC-10-C/D, KPI-004/010, IC-11/12 |
| D05.3 | LearningEvidence, LearningEvaluation | FR-03, PDR-013/018, RQ-M06-02, NFR-11 | BR-04/10/17, AC-10-A/D, KPI-004/005/010, IC-11 |
| D05.4 | ReviewNeed | FR-03, PDR-013/018, RQ-M06-03, NFR-05 | BR-01/10, AC-10-B/D, KPI-004, IC-12/13, alcance C03 |
| D06.1 | AcademicAssessment, AcademicObligation, PreparationTask | FR-04, PDR-005/017, RQ-M08-01/03 | BR-01/08/14, AC-13-A/B, IC-15/16, alcance C04 |
| D06.2 | AcademicAttributeRecord, AcademicProposal | FR-04, PDR-011/017, RQ-M08-02/03 | BR-04/07/09, AC-12-A/B, KPI-009, IC-14 |
| D06.3 | ComplianceEvidence, ComplianceStatus, Grade | FR-04, PDR-017, RQ-M08-03 | BR-08/09/11/14, AC-13-A/B, KPI-009, IC-14/16 |
| D07.1 | Workspace, BackupManifest | FR-06/07, PDR-001/006, RQ-M01-01, NFR-01/06 | BR-06/16, AC-17-A, QS-01, KPI-007/008, IC-19/20 |
| D07.2 | WorkspacePolicy, ContentRestriction, PurposeAuthorization, ContextPackage | FR-05/06/07, PDR-004/006/022, RQ-M07-01, RQ-M09-02, NFR-02 | BR-12/13/16, AC-11-A/B, QS-02, IC-17/18 |
| D07.3 | PurposeAuthorization, SourceAccess, ContextPackage | FR-05/06, PDR-012/015/022, RQ-M07-02, RQ-M09-01, NFR-02/05 | BR-12/13/18, AC-11-B, QS-02/05, IC-03/17/18 |

Las referencias abreviadas, como BR-02/05 o IC-02/03, comparten el prefijo de la primera referencia.

## Cobertura transversal de la SRS

| Alcance y referencias | Aplicación o límite del modelo |
| --- | --- |
| FR-01, PDR-002/009/010/016 | Cuaderno editable separado de revisión y publicación. D03.1/3 y D04.1/2/3. |
| FR-02, PDR-001/006/015 | Concepts reutilizables dentro del espacio y navegación a fuentes. D01.1/2/3 y D02.1/2/3. |
| FR-03, PDR-013/018 | Evidencia, juicio, dominio y repaso separados. D05.1/2/3/4. |
| FR-04, PDR-005/011/017 | Evaluación académica, obligación, preparación y evidencia por atributo. D06.1/2/3. |
| FR-05, PDR-004/012/022 | Paquete revisable, vía manual y autorización por propósito, sin envío automático. D03.1/3 y D07.2/3. ADR-0002. |
| FR-06, PDR-006/015/022 | Backups preservan identidades, relaciones y alcance autorizado. D02.1/2 y D07.1/2/3. IC-20, NFR-06/12. |
| FR-07, PDR-001/006 | Aislamiento y jerarquía con institución/período opcionales. D01.1 y D07.1. |
| FR-08, PDR-003/019/021 | Web como prioridad de alcance. NFR-07/08/09 mantienen accesibilidad, adaptación y desempeño como condiciones de producto, fuera del modelo lógico. ADR-0001 y LOS-007. |
| PDR-007, BR-15 | Localización separada de identidad, idioma de fuente y preferencia de aprendizaje. RQ-M10-01/02, NFR-10, AC-16-A. El dominio no transforma la fuente original al cambiar la interfaz. |
| PDR-008, BR-04 | CourseProposal registra procedencia explícita, inferida o faltante. RQ-M01-02, AC-02-A/B. |
| PDR-014/020 | Prioridades explicables a partir de estados separados, sin fijar puntuación ni orden. RQ-M01-03, AC-14-A, LOS-012. |
| KPI-001/002 | Publicación apta y dictamen semántico separados. Incluir publicaciones parciales y afirmaciones elegibles sin redefinir denominadores. BR-02/05, NFR-04, MV-01/02. |
| KPI-003/004/005 | Distinguir elegibilidad, actividad efectiva, tiempo y ayuda, intento nuevo y evaluación trazable. RQ-M06-01/04, BR-01/10/11, MV-03/04/05. |
| KPI-006/010 | Líneas base, no umbrales nuevos. Tiempo activo no demuestra dominio. WDL deduplica por persona, semana y concepto con evidencia válida, sin alterar historia ante reevaluación. BR-11/17, MV-06/10. |
| KPI-007/008 | Exactitud de restauración adicional al cociente, y cero duplicados/pérdidas en escenarios definidos. RQ-M09-02/03, NFR-03/04/06, BR-06, AC-15-C, MV-07/08. |
| KPI-009 | Incumplimiento verificado, plazo confirmado y obligatoriedad, excluyendo incertidumbre. RQ-M08-03, BR-07/08/09/11, AC-13-B, MV-09. |

## Posibles cambios de requisitos

Las decisiones D son vinculantes como semántica de dominio de este taller. Estos puntos requieren que Producto apruebe su alcance funcional y su verificación antes de incorporar una obligación de implementación. La SRS v0.2 permanece intacta.

| Punto | Contraste con línea base y revisión necesaria |
| --- | --- |
| C01 Equivalencia asistida y uso compartido explícito | RQ-M05-01/02 ya piden identidad estable y navegación. D01.2/3 concreta reutilización por contexto y añade propuesta, confirmación/rechazo, sinonimia y traducción. Aprobar si esos recorridos y filtros forman parte del MVP y cómo se verifican. |
| C02 Anclaje e incorporación selectiva | RQ-M04-02/03 cubren conservación y aviso. D04.2/3 añade detectar anclaje roto, vincular de nuevo y copiar fragmentos explícitamente con procedencia. Aprobar casos adicionales y la interacción. La reconciliación automática avanzada sigue fuera del MVP. |
| C03 Ajuste de repaso y evaluación múltiple | RQ-M06-02/03 cubren evaluación con procedencia y programación. D05.3/4 concreta multiplicidad, correcciones y reajuste personal con historia. Revisar alcance del flujo y criterios de validez, sin fijar un algoritmo. |
| C04 Obligaciones independientes | RQ-M08-01/03 agrupan evaluaciones, tareas y notas. D06.1/3 requiere distinguir obligaciones sin evaluación o nota. Aprobar flujos adicionales y comprobar KPI-009 sin ampliar su universo de evaluaciones obligatorias ni inferir una omisión por evidencia faltante. |
| C05 Historial y restricciones de derivados | RQ-M02-01/03, RQ-M09-01/02 y NFR-02 preservan procedencia y propósito. D02.2 y D07.2/3 explicitan historial por versión y dependencias de derivados. Revisar exigencias de trazabilidad, qué material se retiene y casos de revocación. D07.1 no compromete transferencia entre espacios para el MVP. |
| C06 Cardinalidades y jerarquía | RQ-M02-01 admite contexto por curso, tema o sesión. D01.1 fija el padre organizativo de Session. El modelo conserva tema como contexto de uso; verificar esta interpretación antes de especificar importaciones y no eliminar el etiquetado de fuentes. D03.2 permite varias unidades de origen por sesión sin redefinir «sesión procesada» para KPI-003. |

## Decisiones pendientes

El [registro de la SRS](../requirements/SRS.md#preguntas-de-revisión-y-decisiones-pendientes) conserva todas sus puertas. Esta vista señala las que afectan el dominio; los responsables indicados son roles y los seguimientos se refieren a issues existentes o especificaciones futuras sin número asignado.

| Pendiente | Responsable y seguimiento | Condición de resolución |
| --- | --- | --- |
| Campos obligatorios, contrato, causas de bloqueo, versión y completitud. | Producto y Arquitectura, LOS-011. | Aprobar fixtures de válida, parcial, bloqueada y repetida antes de implementar publicación. |
| Taxonomía y verificación semántica por afirmación. | Producto y Metodología, LOS-011 y especificación de medición. | Validar muestras anotadas, localizadores, verificación y cobertura antes de medir KPI-002. |
| Identidad técnica, equivalencia de archivos y paquetes, idempotencia, referencias, restauración y anclaje técnico. | Arquitectura e Ingeniería, LOS-010/011. Diseño para anclaje en LOS-012. | Validar identidad y cardinalidad con reimportación, versiones y recuperación exacta. Aprobar ejemplos de reanclaje antes de implementar. |
| Algoritmos de dominio/repaso, rúbricas, calibración, umbrales y resolución de evaluaciones contradictorias. | Producto y Metodología, especificaciones de Learning Engine y medición. | Acordar evidencia válida por modalidad, reglas de reevaluación, historial y ajustes del estudiante mediante ejemplos calibrados. |
| Precedencia y vigencia de evidencia académica, extensiones y cierre. | Producto y Metodología con Arquitectura, especificación académica y de medición. | Aprobar ejemplos con contradicción, confirmación por atributo e incumplimiento indeterminado antes de implementar el indicador. |
| Semántica temporal y operacional de métricas. | Producto y Metodología, especificaciones de medición y Learning Engine. | Aprobar ventanas, inicio/zona de semana, elegibilidad, cortes, ayuda, registros tardíos, cobertura y denominadores antes de medir; obtener líneas base de WDL y eficiencia. |
| Propagación de restricciones, eliminación, retención y threat model. | Arquitectura, Ingeniería y Producto, LOS-006/010/011. | Validar propósito, dependencias y qué contenido o trazabilidad se conserva en ejemplos de revocación antes de habilitar transferencias. |
| Persistencia, disponibilidad offline, sincronización y recuperación. | Arquitectura e Ingeniería, LOS-010. | Medir por entorno, permisos y casos de interrupción/restauración; fijar contratos y objetivos antes de aceptar. |
| Integración externa de IA, elegibilidad, autorización y MCP. | Arquitectura, LOS-008/009 y ADR-0002. | Verificar mecanismos permitidos por proveedor antes de adoptar una vía opcional. Preservar la vía manual. |
| Orden e interacción del panel y cuaderno, alcance de accesibilidad y aprobación de desempeño. | Producto, Diseño, Arquitectura e Ingeniería, LOS-012/010/013. | Validar prototipos, matriz de accesibilidad y medidas representativas antes de aceptar el MVP. |
| Secuencia de implementación y automatización. | Producto y Arquitectura, LOS-013. Ingeniería, LOS-014. | Aprobar secuencia y ejecutar checks reproducibles antes de exigirlos. LOS-014 está fuera de Sprint 0 según el milestone verificado. |

## Aceptación documental de LOS-005

| Criterio de la issue | Evidencia a revisar |
| --- | --- |
| Document entities, invariants, relationships and lifecycle states. | [Modelo](DOMAIN_MODEL.md), [invariantes y casos](DOMAIN_INVARIANTS.md), [ciclos](DOMAIN_LIFECYCLES.md) y [diagramas](DOMAIN_DIAGRAMS.md). |
| Separate session processing from mastery evidence. | [Modelo](DOMAIN_MODEL.md#cuaderno-y-aprendizaje), [ciclos](DOMAIN_LIFECYCLES.md) e IC-05/11/12/13. |
| Model source references, revisions, optional institution and workspace isolation. | [Modelo](DOMAIN_MODEL.md), [diagramas](DOMAIN_DIAGRAMS.md) e IC-01/02/03/17/19. |

La Definition of Done se confirma en revisión. La evidencia enlazada, la revisión y preguntas abiertas, y la verificación previa al cierre son condiciones de la issue. El PR y LOS-005 permanecen abiertos.
