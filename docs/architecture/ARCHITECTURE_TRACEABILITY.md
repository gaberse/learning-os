# Trazabilidad arquitectónica de LOS-006

El [registro AW](ARCHITECTURE_DECISIONS.md) es la fuente de estas decisiones. [Producto](../product/PRODUCT_DECISIONS.md), [SRS v0.3](../requirements/SRS.md), [dominio](../domain/DOMAIN_TRACEABILITY.md) y [métricas](../product/SUCCESS_METRICS.md) conservan sus definiciones. Los escenarios citados son evidencia planificada de producto. Los criterios GitHub se verifican aquí por documentación.

## Decisiones, fronteras y evidencia

| Decisión | Requisito, decisión o regla vigente | Componente o límite | Verificación por ejecutar | Pendiente |
| --- | --- | --- | --- | --- |
| AW-01 | PDR-012/015, RQ-M09-01, NFR-05, BR-12/18 | C2 cliente local y almacén; TB-02/03/04 | QS-05, AC-07-A, AC-10-B, AC-11-A. Reabrir offline y reconectar sin transferir. | Durabilidad, recuperación y permisos reales en LOS-010. |
| AW-02 | FR-07, PDR-022/027, D07.1/2, NFR-01/02, BR-13/16 | Política común, puertos y TB-01/02/03/04/06 | QS-01/02, AC-17-A, IC-21/22/27. Aislamiento, Actor, alcance y propósito. | Representación de identidad y controles físicos en LOS-010/013; condiciones de autenticación de integraciones opcionales en ADR-0002. |
| AW-03 | PDR-009/010/016, D03.1/3, RQ-M03-02/03, BR-02/03/05, NFR-03/04 | Importador, revisión/publicación, TB-05 | AC-05-A/B, AC-06-B/C, AC-08-A, QS-02/03/04. G1 y G2 ante denegación, revocación, incertidumbre o fallo, y cuaderno independiente. | Materialidad, contrato, transacciones y recuperación en LOS-010/011. |
| AW-04 | PDR-015/027, D02.2/3, D07.3, RQ-M02-03/RQ-M09-04, BR-04/13/18 | SourceVersion, ProvenanceLink y TB-02/03/04/05 | QS-02/11, AC-09-A, AC-11-C, IC-02/26. Versión exacta, referencia inaccesible y revocación. | Retención, propagación, eliminación y verificación semántica en LOS-010/011. |
| AW-05 | FR-05, PDR-004/023, RQ-M03-01/RQ-M07-01/02, BR-12/13, NFR-12, ADR-0002 | Intercambio/importación y TB-04/05/06 | AC-04-A, AC-05-A/B, AC-09-B, AC-11-A/B/C y QS-12. Vía manual y retorno condicionado. | Estrategia aprobada en [ADR-0002](../adr/0002-ai-access.md) con [evidencia experimental](../evidence/los-008-009/INFORME.md). Costos sin verificar y TH-13 abierto. Contratos y skills en LOS-011. |
| AW-06 | FR-08, PDR-003/029, NFR-08/11/12 y estándares de ingeniería | Cliente y núcleo TypeScript embebido, puertos, adaptadores C3 | QS-08/11/12. Revisar dirección de dependencias y capacidad de usar fixtures sin proveedores. | Selección móvil de LOS-007 en [ADR-0001](../adr/0001-mobile-framework.md). Validación móvil y puertas de implementación y liberación en [#20](https://github.com/gaberse/learning-os/issues/20). LOS-010/011 conservan persistencia y contratos compartidos. LOS-013: tooling, empaquetado, distribución y separación web/móvil. |
| AW-07 | FR-06, PDR-006/015/027, RQ-M09-02/03/04, NFR-03/04/06, BR-06/13/18 | Adaptadores de persistencia y respaldo, TB-02/03/05 | AC-15-A/B/C, QS-03/06, MV-07/08. Exactitud y recuperación sin extras. | LOS-010/011: proveedor, motor, sync, compatibilidad, migración y formatos. |
| AW-08 | FR-03/04, PDR-018/025/026/028, D05.2/3/4, RQ-M06-02/04/05, BR-01/10/11/17, KPI-010 | Historia, LearningAttempt, LearningEvidence, LearningEvaluation y proyecciones, TB-01/02 | AC-10-A/B/C/D/E, AC-13-C, IC-21/23/24/30, MV-10. Autoría, deduplicación, juicio e historia. | Semántica operativa, algoritmos, ventanas y precedencia. Learning Engine, metodología, LOS-012/013. |
| AW-09 | PDR-007/019/021, NFR-07/08/09/10/11, QUALITY | Interacción, dominio y puertos de prueba, todos los límites, incluida distribución TB-07 | QS-01/02/05/06/07/08/09/10/11. TH-12 guía la evidencia futura de artefactos y actualizaciones. Verificación documental independiente y pruebas proporcionales por vertical slice. | Auditoría y perfiles en LOS-012/013, automatización LOS-014. |

## Decisiones pendientes

| Seguimiento | Evidencia necesaria antes de decidir |
| --- | --- |
| [LOS-007](https://github.com/gaberse/learning-os/issues/7) | Verificar los criterios del alcance revisado. La [evidencia depurada](../evidence/los-007/MANIFEST.md) está publicada. Las verificaciones R01, R04 y R07 pasan a [#20](https://github.com/gaberse/learning-os/issues/20). [ADR-0001](../adr/0001-mobile-framework.md) separa los estados de selección, revisión, validación, implementación y liberación. G2 móvil permanece NOT VERIFIED. |
| [LOS-008](https://github.com/gaberse/learning-os/issues/8) | [Resultados](../evidence/los-008-009/INFORME.md) disponibles: intercambio manual y Sign in with ChatGPT viables en el alcance experimental. Antes de habilitar la integración opcional faltan costos verificados y las condiciones de [ADR-0002](../adr/0002-ai-access.md#condiciones-de-las-integraciones-opcionales). |
| [LOS-009](https://github.com/gaberse/learning-os/issues/9) | [Resultados](../evidence/los-008-009/INFORME.md) disponibles: intercambio manual y MCP local viables en el alcance experimental. Siguen pendientes costos, respuesta de Anthropic sobre Claude Code y [TH-13](TRUST_BOUNDARIES.md#matriz-de-amenazas). |
| [LOS-010](https://github.com/gaberse/learning-os/issues/10) | Medir durabilidad y recuperación web/móvil, disponibilidad de archivos, revocación, respaldo exacto, límites de dispositivo y conflictos si existe sync. Probar estado tras interrupción. Para TH-13, evaluar qué procesos pueden leer el almacén y los respaldos, el aislamiento entre workspaces y la protección en reposo. |
| [LOS-011](https://github.com/gaberse/learning-os/issues/11) | Contratos y skills neutrales, localizadores, dependencia exacta de fuente, fixtures válidos, parciales e inválidos, materialidad, procedencia semántica y repetición de importación. Definir formatos de recepción, conservación del original, registro de normalizaciones y rechazo de ambigüedad. Para TH-13, definir el contenido mínimo y la transferencia autorizada. |
| [LOS-012](https://github.com/gaberse/learning-os/issues/12) | Validar experiencia de cuaderno, reanclaje, estudio, idiomas, estados offline y accesibilidad con muestras representativas. |
| [LOS-013](https://github.com/gaberse/learning-os/issues/13) | Consolidar spikes, evaluar TH-13 y los demás riesgos compartidos que afecten al MVP web antes de aprobar la arquitectura definitiva, decidir ADR y perfiles de carga, revisar riesgos y aprobar vertical slice y estrategia web. Aprobar también los presupuestos o umbrales y los criterios de aceptación de rendimiento web (NFR-09, QS-09), que la validación móvil no sustituye. Registrar las decisiones y validaciones exclusivas de móvil y escritorio como trabajo diferido. Reservar aquí infraestructura, tooling y mecanismos de identidad que no se cubran en spikes. Arquitectura e Ingeniería acuerdan evidencia de integridad de artefactos, dependencias y releases antes de distribuir. Hosting, firma, actualización y herramientas quedan abiertos. |
| [LOS-014](https://github.com/gaberse/learning-os/issues/15) | Diseñar y demostrar automatización de documentos, enlaces y secretos. Issue de seguimiento fuera del milestone Sprint 0. Puede automatizar controles de distribución acordados con LOS-013, sin elegir herramientas en LOS-006. |

El [registro pendiente de dominio](../domain/DOMAIN_TRACEABILITY.md#decisiones-pendientes) conserva responsables y puertas para precedencia, dominio, retención, métricas y otras decisiones de dominio. Las vistas no establecen cifrado, bases de datos, APIs, protocolos, proveedores, umbrales, ni mecanismos concretos de autorización.

## Evolución de plataforma posterior a LOS-006

[PDR-029](../product/PRODUCT_DECISIONS.md#estrategia-multiplataforma) y [ADR-0001](../adr/0001-mobile-framework.md) complementan AW-06. La selección del framework móvil responde a la opción móvil pendiente en la SRS v0.3, con la [relación con su condición](../adr/0001-mobile-framework.md#relación-con-la-condición-de-la-srs-v03) documentada en el ADR y confirmada por la Product Owner. La validación de G2 móvil sigue pendiente y se mantiene separada de G2 del flujo de publicación de LOS-006. LOS-013 debe conservar las pruebas de aceptación web y resolver las interfaces compartidas y riesgos que afecten al MVP. La validación exclusiva de móvil ([#20](https://github.com/gaberse/learning-os/issues/20)) o de escritorio ([#21](https://github.com/gaberse/learning-os/issues/21)) condiciona su incremento. R07 mide el rendimiento móvil y no cubre los perfiles de carga ni los umbrales web pendientes en LOS-013.

El cierre de LOS-007 distingue dos pasos. La preparación para el cierre se verifica con evidencia de los criterios revisados y la revisión independiente registrada. La autorización de cierre es una decisión posterior de la Product Owner y no forma parte de esos criterios.

Las secciones siguientes son el registro histórico de la revisión de LOS-006, integrada en `0160b9a`. Describen el estado en esa revisión, anterior a PDR-029 y a la selección móvil. En particular, MINOR-02 indica que LOS-006 no seleccionó framework móvil. Las vistas C4 enlazadas pueden mostrar cambios posteriores.

## Reconciliación documental

La vista histórica web/móvil y gateway se sustituye por las vistas base y condicional sin convertir móvil, backend o staging en dependencias del MVP. El núcleo se sitúa dentro del cliente. Los límites de autorización, disponibilidad y procedencia son lógicos y no eligen tecnología. QUALITY describe verificación técnica y semántica por separado, parcial con faltantes y restauración exacta aun con recuperación de 100 %. La SRS v0.3, el dominio, los FR, RQ, NFR, BR, UC, AC, QS, MV, KPI, PDR y los ADR conservan sus definiciones. No se identificó un cambio de alcance que deba resolverse unilateralmente; los riesgos y decisiones diferidas mantienen revisión y evidencia pendiente.

## Criterios reales de LOS-006

| Criterio de la issue | Evidencia documental |
| --- | --- |
| Add C4 context/container diagrams and critical processing sequence. | [Vistas C1/C2 y C3](C4_VIEWS.md) y [secuencia crítica](CRITICAL_FLOWS.md#procesamiento-manual-y-publicación). |
| Show manual import and optional MCP flows, including offline limitations. | [Procesamiento manual](CRITICAL_FLOWS.md#procesamiento-manual-y-publicación), [variante MCP](CRITICAL_FLOWS.md#variante-mcp-condicional) y recorrido offline. |
| Record trust boundaries, threats, mitigations and open decisions. | [TB-01 a TB-07 y matriz de amenazas](TRUST_BOUNDARIES.md), [decisiones AW](ARCHITECTURE_DECISIONS.md) y [pendientes](#decisiones-pendientes). |

La Definition of Done exige evidencia enlazada, documentación revisada con preguntas abiertas registradas y verificación de criterios antes del cierre. La segunda revisión independiente de Arquitectura y Producto aprobó la evidencia documental de los tres criterios. El cierre y su evidencia se registran en la issue.

## Matriz de remediación de revisión independiente

| Hallazgo | Resolución y evidencia documental | Verificación planificada o asunto pendiente |
| --- | --- | --- |
| MAJOR-01 | [G1 y G2 en el recorrido manual](CRITICAL_FLOWS.md#guardas-locales-compartidas) y [TB-05 / TH-07](TRUST_BOUNDARIES.md). Actor, workspace, recurso, propósito y dependencias se comprueban al importar y justo antes de publicar, incluso con aprobación de la revisión exacta. Denegación, revocación e incertidumbre bloquean. Solo se conserva lo autorizado. | QS-02/03 y AC-06-B/C sustentan las variantes planificadas. Persistencia, transacciones y mecanismos de autorización quedan fuera de esta revisión. |
| MAJOR-02 | [C2 base](C4_VIEWS.md#c2--base-del-mvp-local-first), [TB-07 y TH-12](TRUST_BOUNDARIES.md) separan la procedencia del código distribuido del acceso al almacén y de la integración remota. | Revisar integridad de artefactos, dependencias, releases y actualizaciones con fixtures sintéticos. Propiedad de Arquitectura e Ingeniería en LOS-013, con automatización en LOS-014 según lo acordado. |
| MINOR-01 | [Secuencia MCP condicional](CRITICAL_FLOWS.md#variante-mcp-condicional) muestra al estudiante autorizado iniciar la aprobación, aplica G1 y G2 y conserva el fallback explícito ante fallo o revocación. | La conectividad, dirección y topología del protocolo siguen pendientes de LOS-008/009. |
| MINOR-02 | [C2 base](C4_VIEWS.md#c2--base-del-mvp-local-first) aísla el móvil futuro. [C3](C4_VIEWS.md#c3--componentes-críticos-embebidos) delimita el contenedor web y distingue dependencias lógicas de interacciones en ejecución. | Verificación documental de consistencia y renderizado. Sin cambios en las decisiones AW ni selección de framework móvil. |
