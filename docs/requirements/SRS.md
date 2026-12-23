# Software Requirements Specification — v0.3

**Estado:** línea base documental v0.3 aprobada tras la segunda revisión independiente de [LOS-005](https://github.com/gaberse/learning-os/pull/18). Incorpora el alcance aprobado C01–C06. Su vigencia en main comienza con la integración del PR. La [SRS v0.2](https://github.com/gaberse/learning-os/blob/37a45e32f37e4b896d710d69c97cd3c1e98c62fb/docs/requirements/SRS.md) queda como línea base histórica. Las pruebas de software, auditorías, mediciones, piloto y aceptación del MVP permanecen pendientes.

La [matriz de alcance aprobado](../domain/DOMAIN_TRACEABILITY.md#alcance-funcional-aprobado) registra requisito previo, ampliación, aceptación e impacto de C01–C06. Los FR, BR y KPI anteriores conservan su significado.

Especificación derivada de [LOS-004](https://github.com/gaberse/learning-os/issues/4). La línea base de producto es `949a0acd7d4fdcb77391f3cf888b7024fe1d3eb0`. Las fuentes canónicas son el [PRD v0.2](../PRD.md), las [decisiones de producto](../product/PRODUCT_DECISIONS.md), el [alcance del MVP](../product/MVP_SCOPE.md), las [métricas aprobadas](../product/SUCCESS_METRICS.md), la [metodología](../LEARNING.md) y la [guía de calidad](../QUALITY.md).

## Alcance y convenciones

La SRS cubre web de escritorio y web adaptable, los diez módulos del MVP y el primer recorrido vertical. El estudiante opera sobre sus propios espacios. El asistente externo recibe únicamente el contexto que el estudiante autoriza para ese uso. Las aplicaciones móviles, sincronización universal y demás exclusiones siguen el alcance del MVP.

Los PDR y las metas KPI son decisiones de producto aprobadas. Los identificadores FR-01 a FR-08 conservan su definición histórica. Los RQ y NFR son requisitos derivados con escenarios de verificación planificados. Los métodos de medición y umbrales aún sin aprobar son propuestas operativas. **Must** identifica un requisito de aceptación del MVP. WCAG 2.2 nivel AA es un objetivo obligatorio aprobado. Rendimiento requiere umbrales aprobados y verificación satisfactoria antes de aceptar el MVP. La conformidad y los resultados de desempeño siguen por verificar. Estas etiquetas expresan prioridad de aceptación, mientras que la secuencia y priorización de implementación se aprueban en [LOS-013](https://github.com/gaberse/learning-os/issues/13).

- [Requisitos funcionales](FUNCTIONAL_REQUIREMENTS.md)
- [Reglas de negocio](BUSINESS_RULES.md)
- [Requisitos no funcionales y escenarios de calidad](NON_FUNCTIONAL_REQUIREMENTS.md)
- [Casos de uso y criterios de aceptación](USE_CASES.md)
- [Especificación operativa de métricas](METRIC_SPECIFICATION.md)
- [Matriz de trazabilidad](TRACEABILITY_MATRIX.md)

## Criterios reales de LOS-004

| Criterio de GitHub | Evidencia documental | Estado de entrega |
| --- | --- | --- |
| Asignar identificadores de requisitos y prioridades estables. | [Catálogo funcional](FUNCTIONAL_REQUIREMENTS.md) y [catálogo no funcional](NON_FUNCTIONAL_REQUIREMENTS.md). | Especificado. Secuencia de implementación pendiente en LOS-013. |
| Definir escenarios de calidad medibles para acceso offline, integridad, accesibilidad, seguridad y portabilidad. | [Escenarios de calidad](NON_FUNCTIONAL_REQUIREMENTS.md#escenarios-de-calidad). | Especificado. WCAG 2.2 AA es un objetivo obligatorio del MVP aprobado. Quedan pendientes la definición del alcance, la ejecución de la auditoría y la demostración de conformidad. Los umbrales pendientes están registrados. |
| Mapear cada requisito del MVP a pruebas de aceptación. | [Casos y criterios](USE_CASES.md) y [matriz de trazabilidad](TRACEABILITY_MATRIX.md). | Mapeado a verificación planificada. La ejecución de pruebas de producto requiere implementación. |

La Definition of Done de la issue requiere evidencia enlazada en GitHub, documentación revisada con preguntas abiertas y criterios verificados antes del cierre. El registro en GitHub requiere autorización de publicación.

## Preguntas de revisión y decisiones pendientes

Cada puerta indica cuándo se necesita resolver el asunto. Las referencias son issues existentes o especificaciones identificadas por su ámbito.

| Decisión pendiente | Responsable | Seguimiento | Evidencia requerida | Puerta de resolución |
| --- | --- | --- | --- | --- |
| Campos obligatorios, faltantes no bloqueantes, razón de rechazo y distinción entre borrador, publicación parcial y completa. | Product Owner y Arquitectura | [LOS-005](https://github.com/gaberse/learning-os/issues/5) y [LOS-011](https://github.com/gaberse/learning-os/issues/11) | Ejemplos aprobados de cada variante y contrato con fixtures. | Aprobar contrato antes de implementar publicación. |
| Taxonomía de afirmaciones, revisión semántica, muestreo y acuerdo entre revisores. | Product Owner y responsable de metodología | LOS-011 y especificación de medición | Muestra anotada con referencias, dictámenes comparados y cobertura. | Aprobar protocolo antes de verificar KPI-002. |
| Evidencia suficiente por atributo académico, tratamiento de discrepancias, extensiones, zona y corte de omisiones. | Product Owner y responsable de metodología | LOS-005 y especificación de medición | Casos oficiales, docentes y manuales, con decisiones sobre contradicciones, plazos y entrega. | Aprobar reglas antes de aceptar el registro académico y medir KPI-009. |
| Orden, razones y presentación de prioridades del panel, y presentación de revisiones personales. | Product Owner y diseño | [LOS-012](https://github.com/gaberse/learning-os/issues/12) y LOS-005 | Prototipo revisado con obligaciones confirmadas o estimadas, necesidades de estudio y renovaciones de contenido. | Validar interacción antes de implementar y aceptar el panel. |
| Estados de aprendizaje, algoritmo de repaso, modalidades, rúbricas, umbrales de dominio, reevaluación y tratamiento histórico. | Product Owner y responsable de metodología | LOS-005 y especificación del Learning Engine | Ejemplos calibrados de práctica, transferencia y reevaluación con historial. | Aprobar reglas antes de computar dominio o programar repasos en el MVP. |
| Actividades calificables, elegibilidad, eventos, hito, tolerancia e intentos del repaso, novedad, comparabilidad y agregación. | Responsable de metodología y Product Owner | Especificación de medición y Learning Engine | Protocolo con cohortes, rúbricas y recuento manual de casos válidos y faltantes. | Aprobar antes de medir KPI-003 a KPI-005 en el piloto. |
| Inicio y zona de semana, evidencias tardías, pausas, objetivos comparables, cobertura y líneas base WDL y eficiencia. | Responsable de metodología y Product Owner | Especificación de medición y Learning Engine | Ejemplos de corte y sesiones cronometradas, distribución de línea base y reporte de faltantes. | Aprobar reglas antes de medir y establecer línea base antes de proponer metas numéricas. |
| Identidad, equivalencia, contratos, versiones y lotes, formatos abiertos, migración y manifiestos de restauración. | Arquitectura e Ingeniería | LOS-005 y LOS-011 | Contratos y fixtures para validación, reconciliación exacta, duplicados, pérdida y compatibilidad. | Aprobar contratos y casos antes de aceptar KPI-001, KPI-007 y KPI-008. |
| Autorizaciones independientes, revocación, almacenamiento, permisos, disponibilidad y límites de confianza. | Arquitectura e Ingeniería | [LOS-006](https://github.com/gaberse/learning-os/issues/6), [LOS-010](https://github.com/gaberse/learning-os/issues/10) y LOS-011 | Modelo de amenazas, escenarios de permisos, resultados por navegador y contrato para revalidar contexto. | Validar límites antes de habilitar transferencias y aceptar flujos offline. |
| Durabilidad y capacidad offline, recuperación y pérdida tolerable fuera de los casos definidos. | Arquitectura, Ingeniería y Product Owner | LOS-010 y catálogo de calidad | Pruebas de interrupción, restauración, presión de almacenamiento y recuperación por entorno. | Aprobar perfiles y límites antes de aceptar offline y recuperación. |
| Carga, concurrencia, volumen de datos, entornos, conjuntos y umbrales de rendimiento. | Ingeniería, Arquitectura y Product Owner | LOS-010, [LOS-013](https://github.com/gaberse/learning-os/issues/13) y QS-09 | Mediciones reproducibles de spikes con cargas representativas y ejecución de aceptación sobre parámetros aprobados. | Aprobar parámetros y superar QS-09 antes de aceptar el MVP. |
| Alcance de conformidad, tecnologías asistivas, pantallas y navegadores soportados. | Product Owner, Arquitectura y responsable de accesibilidad | LOS-012, LOS-010 y QS-07/QS-08 | Matriz aprobada, auditoría manual y automatizada y resultados por criterio aplicable. | Demostrar WCAG 2.2 AA en el alcance acordado antes de aceptar el MVP. |
| Suscripciones elegibles, acceso oficial y MCP, y opción móvil posterior. | Arquitectura | [LOS-008](https://github.com/gaberse/learning-os/issues/8), [LOS-009](https://github.com/gaberse/learning-os/issues/9), [LOS-007](https://github.com/gaberse/learning-os/issues/7) y ADR aplicables | Evidencia de flujo oficial y resultados de spikes. El recorrido manual sigue disponible. | Resolver antes de habilitar cada integración opcional o elegir framework móvil. |
| Secuencia de implementación y automatización de comprobaciones. | Product Owner y Arquitectura para secuencia; Ingeniería para CI | LOS-013 y [LOS-014](https://github.com/gaberse/learning-os/issues/15) | Plan aprobado y, para CI, evidencia de ejecución reproducible. | Aprobar secuencia antes de implementarla y verificar CI antes de exigirlo en PR. |
