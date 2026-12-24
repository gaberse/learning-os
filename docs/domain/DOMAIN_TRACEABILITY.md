# Trazabilidad y decisiones pendientes

Fuentes canónicas: [FR](../PRD.md), [PDR](../product/PRODUCT_DECISIONS.md), [RQ](../requirements/FUNCTIONAL_REQUIREMENTS.md), [NFR y QS](../requirements/NON_FUNCTIONAL_REQUIREMENTS.md), [BR](../requirements/BUSINESS_RULES.md), [AC](../requirements/USE_CASES.md), [KPI](../product/SUCCESS_METRICS.md) y [MV](../requirements/METRIC_SPECIFICATION.md). Este documento vincula el [registro aprobado del taller](DOMAIN_DECISIONS.md), el [modelo](DOMAIN_MODEL.md) y los [casos de consistencia](DOMAIN_INVARIANTS.md#casos-verificables-de-revisión). Las referencias a AC y QS identifican pruebas planificadas en la SRS, no ejecutadas.

## Decisiones del taller

| Decisión | Ubicación en el modelo | Requisitos y decisiones de origen | Reglas y evidencia documental |
| --- | --- | --- | --- |
| D01.1 | Workspace, Course, Session, AcademicContext | FR-07, PDR-001, RQ-M01-01/02 | BR-16, AC-01-A, AC-17-A, IC-01 |
| D01.2 | Concept, ContextualConceptUse | FR-02/03, PDR-013, RQ-M05-01/02 | BR-06/10/16/17, AC-09-A, KPI-005/010, IC-09 |
| D01.3 | ConceptRelationProposal | FR-02, RQ-M05-01/02, NFR-11 | BR-04/06, AC-09-A, IC-10, alcance aprobado C01 |
| D02.1 | Source, SourceUse | FR-01/06, PDR-015, RQ-M02-01/03 | BR-04/06/18, AC-03-A/B, IC-01 |
| D02.2 | SourceVersion, SourceAccess | FR-01/06, PDR-015/022, RQ-M02-02/03, NFR-04/11 | BR-04/05/18, AC-03-B, AC-09-A, IC-02/03 |
| D02.3 | SourceReference, Locator, Claim | FR-01, PDR-016, RQ-M03-02, NFR-11 | BR-04/05, AC-05-B, AC-06-C, KPI-002, IC-02/06 |
| D03.1 | LearningUnit, CandidateRevision | FR-01/05, PDR-009/016, RQ-M03-02/03, NFR-12 | BR-02/04/06/12, AC-05-A, AC-06-B, IC-04/05 |
| D03.2 | Session, LearningUnit, ContextualConceptUse | FR-01/02, RQ-M04-01, RQ-M05-02 | BR-01/16, AC-07-A, AC-09-A, IC-04/09 |
| D03.3 | ProcessingAttempt, PublicationApproval, CurrentPublication | FR-05, PDR-009/016, RQ-M03-02/03, NFR-03/04 | BR-02/05/06, AC-05-B, AC-06-A/B/C, QS-03, KPI-001/002/008, IC-04/05/06 |
| D04.1 | PersonalNotebook, NoteBlock | FR-01, PDR-002/010/012, RQ-M04-02/03 | BR-03, AC-07-A, AC-08-A, IC-07 |
| D04.2 | Annotation, AnnotationAnchor | FR-01, PDR-002/010, RQ-M04-02/03 | BR-03/04, AC-07-A, AC-08-A, IC-08, alcance aprobado C02 |
| D04.3 | PersonalNotebook, NoteBlock | FR-01, PDR-002/010, RQ-M04-02/03, NFR-11 | BR-03/04, AC-08-A, IC-07/18, alcance aprobado C02 |
| D05.1 | LearningObjective, MasteryAssessment | FR-03, PDR-013/018, RQ-M06-01/02 | BR-01/10, AC-10-A/D, KPI-003/005/010, IC-09/12 |
| D05.2 | LearningEvidence, MasteryAssessment | FR-03, PDR-013/018, RQ-M06-02/04, NFR-11 | BR-10/11/17, AC-10-C/D, KPI-004/010, IC-11/12 |
| D05.3 | LearningEvidence, LearningEvaluation | FR-03, PDR-013/018, RQ-M06-02, NFR-11 | BR-04/10/17, AC-10-A/D, KPI-004/005/010, IC-11 |
| D05.4 | ReviewNeed | FR-03, PDR-013/018, RQ-M06-03, NFR-05 | BR-01/10, AC-10-B/D, KPI-004, IC-12/13, alcance aprobado C03 |
| D06.1 | AcademicAssessment, AcademicObligation, PreparationTask | FR-04, PDR-005/017, RQ-M08-01/03 | BR-01/08/14, AC-13-A/B, IC-15/16, alcance aprobado C04 |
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

## Alcance funcional aprobado

Producto aprobó la opción B para C01–C06. Las filas siguientes documentan la diferencia de alcance respecto a la línea base y su integración documental en la SRS v0.3. Los requisitos previos, FR, BR y KPI conservan su texto.

| Cambio aprobado | Requisito previo | Incorporación en v0.3 y aceptación planificada | Impacto y dependencia |
| --- | --- | --- | --- |
| C01 / PDR-023 | RQ-M05-01/02 | RQ-M05-03, AC-09-B: reutilización manual, equivalencia asistida, sinónimos y traducciones básicos, con decisión humana e historial. | Flujo manual sin API de pago, sin fusión automática ni grafo avanzado. Contrato de sugerencias en LOS-011. |
| C02 / PDR-024 | RQ-M04-02/03 | RQ-M04-04, AC-08-B: historial, incorporación explícita y reanclaje manual con procedencia. | Sin reconciliación automática ni reubicación por IA. Interacción LOS-012 y mecanismo de anclaje pendiente. |
| C03 / PDR-025 | RQ-M06-02/03 | RQ-M06-05, AC-10-E: varios juicios por evidencia, corrección, reevaluación y reprogramación manual. | Cambiar fecha no cambia dominio. Sin arbitraje automático ni múltiple proveedor obligatorio. Learning Engine define algoritmos, rúbricas y contradicciones. |
| C04 / PDR-026 | RQ-M08-01/02/03 | RQ-M08-04, AC-13-C: evaluación configurable, obligación independiente o vinculada, preparación y cumplimiento separados. | No ampliar KPI-009. Sin colaboración, dependencias avanzadas ni LMS. Precedencia académica pendiente. |
| C05 / PDR-027 | RQ-M02-01/03, RQ-M09-01/02, NFR-02 | RQ-M09-04, AC-11-C: historial exacto, dependencias de derivados, propósito, revalidación, revocación y fallo seguro. | Seguridad, propagación y eliminación en LOS-006/010/011. Sin gobierno empresarial, automatización compleja ni garantía de acceso externo. |
| C06 / PDR-028 | RQ-M01-01/02, RQ-M02-01, RQ-M03-01, RQ-M04-01, RQ-M06-04 | RQ-M03-04, AC-05-C: cero o varias unidades, creación manual o asistida, tema preservado, navegación por unidad/sesión y progreso sin duplicación. | Una sola jerarquía y un padre. LOS-011/012 y Learning Engine deben precisar operación de sesión procesada, navegación y agregación. Denominadores intactos. |

## Trazabilidad inversa de requisitos

Cada fila clasifica la cobertura del dominio. Directa significa representación lógica. Indirecta significa derivación o soporte. Transversal indica una restricción del dominio. Fuera del modelo identifica una responsabilidad de experiencia, infraestructura o verificación de calidad, sin obligar a crear entidades. Los AC/QS son planificados.

| Requisito | Clasificación | Ubicación, justificación y aceptación |
| --- | --- | --- |
| RQ-M01-01 | Directa | Workspace, Learner, AcademicContext y preferencias. AC-17-A. |
| RQ-M01-02 | Directa | Course y CourseProposal. AC-01-A/B, AC-02-A/B. |
| RQ-M01-03 | Indirecta | ComplianceStatus, ReviewNeed y PublicationApproval sustentan prioridades; experiencia en LOS-012. AC-14-A. |
| RQ-M02-01 | Directa | Source, SourceUse y contexto temático. AC-03-A, IC-31. |
| RQ-M02-02 | Directa | SourceAccess distingue permiso y disponibilidad. AC-03-B. |
| RQ-M02-03 | Directa | SourceVersion, SourceReference, Locator y criterio de equivalencia pendiente. AC-03-B, AC-09-A. |
| RQ-M03-01 | Directa | ContextPackage, ProcessingAttempt. AC-04-A, AC-05-A. |
| RQ-M03-02 | Directa | CandidateRevision, PublicationApproval, CurrentPublication. AC-05-B, AC-06-A/B/C. |
| RQ-M03-03 | Directa | ProcessingAttempt, historial y guardas de idempotencia. AC-05-A, QS-03. |
| RQ-M03-04 | Directa | Jerarquía de origen, LearningUnit y progreso contextual. AC-05-C. |
| RQ-M04-01 | Directa | Session, LearningUnit y CandidateRevision. AC-07-A, AC-08-A. |
| RQ-M04-02 | Directa | PersonalNotebook y Annotation conservan edición e identidad. AC-07-A. |
| RQ-M04-03 | Directa | Historial de CandidateRevision y aviso independiente de la copia. AC-08-A. |
| RQ-M04-04 | Directa | ProvenanceLink y AnnotationAnchor. AC-08-B. |
| RQ-M05-01 | Directa | Concept y ContextualConceptUse, estables ante renombre. AC-09-A. |
| RQ-M05-02 | Indirecta | Vínculos de concepto y versión soportan búsqueda y navegación en LOS-012. AC-09-A, AC-17-A. |
| RQ-M05-03 | Directa | ConceptRelationProposal, decisión y reutilización. AC-09-B. |
| RQ-M06-01 | Directa | LearningActivity, LearningAttempt y LearningEvidence. AC-10-A. |
| RQ-M06-02 | Directa | LearningEvaluation y MasteryAssessment contextual. AC-10-A/D. |
| RQ-M06-03 | Directa | ReviewNeed e historial contextual. AC-10-B, QS-05. |
| RQ-M06-04 | Indirecta | Atribución por Learner y contexto y cobertura de métricas; cálculos en especificación de medición. AC-10-C/D, MV-03 a MV-10. |
| RQ-M06-05 | Directa | Evaluaciones múltiples, correcciones y reajustes de ReviewNeed. AC-10-E. |
| RQ-M07-01 | Directa | ContextPackage y propósito de transferencia. AC-11-A/B. |
| RQ-M07-02 | Directa | ContextPackage preparado, revalidación y procedencia. AC-11-A/B, QS-05. |
| RQ-M08-01 | Directa | AcademicAssessment, Grade y reglas configurables. AC-13-A. |
| RQ-M08-02 | Directa | AcademicProposal y evidencia por atributo. AC-12-A/B. |
| RQ-M08-03 | Directa | AcademicAttributeRecord, ComplianceEvidence y ComplianceStatus. AC-13-A/B. |
| RQ-M08-04 | Directa | Identidades separadas de evaluación, obligación y preparación. AC-13-C. |
| RQ-M09-01 | Transversal | Disponibilidad efectiva y autorización local. Durabilidad y persistencia en LOS-010. QS-05. |
| RQ-M09-02 | Directa | BackupManifest y autorización por propósito. AC-15-A, QS-06. |
| RQ-M09-03 | Transversal | Identidad, equivalencia y exactitud de restauración. Contratos y migración en LOS-010/011. AC-15-B/C, QS-12. |
| RQ-M09-04 | Directa | SourceVersion, ProvenanceLink y PurposeAuthorization. AC-11-C, QS-02. |
| RQ-M10-01 | Transversal | Independencia de idiomas; flujos de interfaz corresponden a LOS-012. BR-15, AC-16-A. |
| RQ-M10-02 | Fuera del modelo | Formato locale de interfaz, sin reescritura de fuentes; validación de cliente. BR-15, QS-10. |
| NFR-01 | Transversal | Workspace, Actor y chequeo de autorización; controles en LOS-006. QS-01. |
| NFR-02 | Transversal | PurposeAuthorization, retención y bloqueo ante permiso indeterminado. QS-02. |
| NFR-03 | Transversal | Preservar publicación o estado válido ante fallo. Recuperación técnica en LOS-010. QS-03. |
| NFR-04 | Transversal | Identidades, versiones, historial y restore íntegro. QS-04. |
| NFR-05 | Transversal | SourceAccess y paquetes preparados sin autoenvío. Disponibilidad en LOS-010. QS-05. |
| NFR-06 | Transversal | BackupManifest y contratos futuros en LOS-010/011. QS-06. |
| NFR-07 | Fuera del modelo | Conformidad WCAG en experiencia y auditoría, LOS-012 y aceptación MVP. QS-07. |
| NFR-08 | Fuera del modelo | Adaptación por perfil de pantalla y navegador, LOS-012. QS-08. |
| NFR-09 | Fuera del modelo | Parámetros y pruebas de desempeño tras medición, LOS-010/013. QS-09. |
| NFR-10 | Transversal | Mantener idioma de origen y preferencia independiente de presentación; cliente y LOS-012. QS-10. |
| NFR-11 | Transversal | Identidades y vínculos trazables con versión y procedencia. Contratos en LOS-011. QS-11. |
| NFR-12 | Transversal | Independencia de proveedor y compatibilidad semántica. Contratos en LOS-011 y persistencia en LOS-010. QS-12. |

## Matriz de remediación

| Hallazgo | Resolución documental | Evidencia exacta | Pendiente |
| --- | --- | --- | --- |
| MAJ-001 | Identidad lógica Learner y rol Actor, atribución, propiedad y autorización separadas. | [Organización y conocimiento](DOMAIN_MODEL.md#organización-y-conocimiento), Learner/Actor y relaciones con Notebook, Annotation, LearningAttempt/Evidence/Evaluation, MasteryAssessment, ReviewNeed, PublicationApproval y PurposeAuthorization. IC-21/22. | Cardinalidades propuestas y autenticación fuera del modelo. |
| MAJ-002 | Procedencia tipada y búsqueda lógica de dependencias por versión y fragmento. Revalidación por finalidad y conservación limitada. | [Procedencia y dependencias de derivados](DOMAIN_MODEL.md#procedencia-y-dependencias-de-derivados). IC-26/27, RQ-M09-04 y AC-11-C. | Propagación, evaluación de permisos y eliminación para LOS-006/010/011. |
| MAJ-003 | LearningAttempt situado, repetible e incompleto separado del trabajo original, juicio y dominio. | [Cuaderno y aprendizaje](DOMAIN_MODEL.md#cuaderno-y-aprendizaje), [diagrama de aprendizaje](DOMAIN_DIAGRAMS.md#conceptos-objetivos-evidencias-y-repaso), IC-23/24. | Temporalidad y reglas operativas de medición. KPI intactos. |
| MAJ-004 | Reanudación, revalidación y aprobación específica; preparación, verificación y nota independientes; correcciones de evaluación con historial. | [Ciclos](DOMAIN_LIFECYCLES.md), [diagrama de publicación](DOMAIN_DIAGRAMS.md#versionado-procesamiento-y-publicación), IC-24/25/29. | Materialidad técnica, precedencia académica y evaluación contradictoria. |
| MIN-001 | Relación explícita LearningUnit → CandidateRevision y diagramas actualizados. | [Modelo conceptual general](DOMAIN_DIAGRAMS.md#modelo-conceptual-general), diagramas de publicación, aprobación, cuaderno, aprendizaje, cumplimiento y autorización. | Revisión visual y semántica independiente. |
| MIN-002 | Tema descriptivo pertenece a SourceUse y viaja con el vínculo de uso. | [Fuentes, procesamiento y publicación](DOMAIN_MODEL.md#fuentes-procesamiento-y-publicación), [organización y fuentes](DOMAIN_DIAGRAMS.md#organización-y-fuentes), IC-31 y AC-05-C. | Identidad técnica de tema si fuese necesaria, sin nuevo padre organizativo. |
| MIN-003 | Clasificación exhaustiva de requisitos directos, indirectos, transversales y externos al modelo lógico. | [Trazabilidad inversa](#trazabilidad-inversa-de-requisitos), 34 RQ y 12 NFR. | Implementación y pruebas ejecutables posteriores. |

## Decisiones pendientes

El [registro de la SRS](../requirements/SRS.md#preguntas-de-revisión-y-decisiones-pendientes) conserva todas sus puertas. Esta vista señala las que afectan el dominio; los responsables indicados son roles y los seguimientos se refieren a issues existentes o especificaciones futuras sin número asignado.

| Pendiente | Responsable y seguimiento | Condición de resolución |
| --- | --- | --- |
| Campos obligatorios, contrato, causas de bloqueo, versión y completitud. | Producto y Arquitectura, LOS-011. | Aprobar fixtures de válida, parcial, bloqueada y repetida antes de implementar publicación. |
| Taxonomía y verificación semántica por afirmación. | Producto y Metodología, LOS-011 y especificación de medición. | Validar muestras anotadas, localizadores, verificación y cobertura antes de medir KPI-002. |
| Alcance definitivo de identidades Learner y Actor y vínculo de atribución. | Arquitectura y Producto, LOS-006. | Confirmar casos de propiedad, autorización y atribución sin incorporar cuentas remotas ni colaboración. |
| Identidad técnica, equivalencia de archivos y paquetes, idempotencia, referencias, restauración y anclaje técnico. | Arquitectura e Ingeniería, LOS-010/011. Diseño para anclaje en LOS-012. | Validar identidad y cardinalidad con reimportación, versiones y recuperación exacta. Aprobar ejemplos de reanclaje antes de implementar. |
| Algoritmos de dominio/repaso, rúbricas, calibración, umbrales y resolución de evaluaciones contradictorias. | Producto y Metodología, especificaciones de Learning Engine y medición. | Acordar evidencia válida por modalidad, reglas de reevaluación, historial y ajustes del estudiante mediante ejemplos calibrados. |
| Precedencia y vigencia de evidencia académica, extensiones y cierre. | Producto y Metodología con Arquitectura, especificación académica y de medición. | Aprobar ejemplos con contradicción, confirmación por atributo e incumplimiento indeterminado antes de implementar el indicador. |
| Semántica temporal y operacional de métricas. | Producto y Metodología, especificaciones de medición y Learning Engine. | Aprobar ventanas, inicio/zona de semana, elegibilidad, cortes, ayuda, registros tardíos, cobertura y denominadores antes de medir; obtener líneas base de WDL y eficiencia. |
| Propagación de restricciones, eliminación, retención y threat model. | Arquitectura, Ingeniería y Producto, LOS-006/010/011. | Validar propósito, dependencias y qué contenido o trazabilidad se conserva en ejemplos de revocación antes de habilitar transferencias. |
| Persistencia, disponibilidad offline, sincronización y recuperación. | Arquitectura e Ingeniería, LOS-010 y [ADR-0003](../adr/0003-local-first-storage.md). | Medir por entorno, permisos y casos de interrupción/restauración; fijar contratos y objetivos antes de aceptar. |
| Integración externa de IA, elegibilidad, autorización y MCP. | Arquitectura, LOS-008/009 y ADR-0002. | Estrategia aprobada en [ADR-0002](../adr/0002-ai-access.md). Cumplir sus condiciones antes de adoptar una vía opcional. Preservar la vía manual. |
| Orden e interacción del panel y cuaderno, alcance de accesibilidad y aprobación de desempeño. | Producto, Diseño, Arquitectura e Ingeniería, LOS-012/010/013. | Validar prototipos, matriz de accesibilidad y medidas representativas antes de aceptar el MVP. |
| Secuencia de implementación y automatización. | Producto y Arquitectura, LOS-013. Ingeniería, LOS-014. | Aprobar secuencia y ejecutar checks reproducibles antes de exigirlos. LOS-014 está fuera de Sprint 0 según el milestone verificado. |

## Aceptación documental de LOS-005

| Criterio de la issue | Evidencia a revisar |
| --- | --- |
| Document entities, invariants, relationships and lifecycle states. | [Modelo](DOMAIN_MODEL.md), [invariantes y casos](DOMAIN_INVARIANTS.md), [ciclos](DOMAIN_LIFECYCLES.md) y [diagramas](DOMAIN_DIAGRAMS.md). |
| Separate session processing from mastery evidence. | [Modelo](DOMAIN_MODEL.md#cuaderno-y-aprendizaje), [ciclos](DOMAIN_LIFECYCLES.md) e IC-05/11/12/13. |
| Model source references, revisions, optional institution and workspace isolation. | [Modelo](DOMAIN_MODEL.md), [diagramas](DOMAIN_DIAGRAMS.md) e IC-01/02/03/17/19. |

La Definition of Done se confirma en revisión. La evidencia enlazada, la revisión y preguntas abiertas, y la verificación previa al cierre son condiciones de la issue. El PR y LOS-005 permanecen abiertos.
