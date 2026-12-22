# Software Requirements Specification

Especificación derivada de [LOS-004](https://github.com/gaberse/learning-os/issues/4). La línea base de producto es `949a0acd7d4fdcb77391f3cf888b7024fe1d3eb0`. Las fuentes canónicas son el [PRD v0.2](../PRD.md), las [decisiones de producto](../product/PRODUCT_DECISIONS.md), el [alcance del MVP](../product/MVP_SCOPE.md), las [métricas aprobadas](../product/SUCCESS_METRICS.md), la [metodología](../LEARNING.md) y la [guía de calidad](../QUALITY.md).

## Alcance y convenciones

La SRS cubre web de escritorio y web adaptable, los diez módulos del MVP y el primer recorrido vertical. El estudiante opera sobre sus propios espacios. El asistente externo recibe únicamente el contexto que el estudiante autoriza para ese uso. Las aplicaciones móviles, sincronización universal y demás exclusiones siguen el alcance del MVP.

Los PDR y las metas KPI son decisiones de producto aprobadas. Los identificadores FR-01 a FR-08 conservan su definición histórica. Los RQ y NFR son requisitos derivados con escenarios de verificación planificados. Los métodos de medición, umbrales por validar y WCAG 2.2 AA se identifican como propuestas de ingeniería o pedagogía. La asignación **Must** significa necesario para aceptar el MVP; **Propuesta** identifica un objetivo de ingeniería sujeto a revisión. Estas etiquetas expresan prioridad de aceptación, mientras que la secuencia y priorización de implementación se aprueban en [LOS-013](https://github.com/gaberse/learning-os/issues/13).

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
| Definir escenarios de calidad medibles para acceso offline, integridad, accesibilidad, seguridad y portabilidad. | [Escenarios de calidad](NON_FUNCTIONAL_REQUIREMENTS.md#escenarios-de-calidad). | Especificado. Conformidad de accesibilidad propuesta y umbrales pendientes registrados. |
| Mapear cada requisito del MVP a pruebas de aceptación. | [Casos y criterios](USE_CASES.md) y [matriz de trazabilidad](TRACEABILITY_MATRIX.md). | Mapeado a verificación planificada. La ejecución de pruebas de producto requiere implementación. |

La Definition of Done de la issue requiere evidencia enlazada en GitHub, documentación revisada con preguntas abiertas y criterios verificados antes del cierre. El registro en GitHub requiere autorización de publicación.

## Preguntas de revisión

| Tema | Responsable propuesto y actividad |
| --- | --- |
| Publicación, propuestas y urgencia | Product Owner con Arquitectura: revisar ejemplos de contenido incompleto, distinguir faltantes de errores y acordar evidencia para confirmar atributos y qué obligaciones son urgentes. LOS-005 modelará los estados. |
| Aprendizaje y medición | Product Owner y responsable de metodología: confirmar elegibilidad, evidencia de dominio, semana, rúbricas y formas de evaluación mediante casos calibrados y líneas base. |
| Formatos e identidad | Arquitectura: establecer contratos y versiones soportadas en [LOS-011](https://github.com/gaberse/learning-os/issues/11), y definir identidad/equivalencia y relaciones en [LOS-005](https://github.com/gaberse/learning-os/issues/5). |
| Disponibilidad y límites de confianza | Arquitectura e Ingeniería: comprobar navegadores, almacenamiento, permisos y persistencia en [LOS-010](https://github.com/gaberse/learning-os/issues/10); revisar amenazas y segregación en [LOS-006](https://github.com/gaberse/learning-os/issues/6). |
| Accesibilidad y perfiles de calidad | Product Owner y Arquitectura: revisar la meta de conformidad y los perfiles de prueba indicados en el [catálogo de calidad](NON_FUNCTIONAL_REQUIREMENTS.md#umbrales-y-perfiles-pendientes). |
| Integraciones | Arquitectura: verificar acceso oficial a suscripciones y MCP en [LOS-008](https://github.com/gaberse/learning-os/issues/8) y [LOS-009](https://github.com/gaberse/learning-os/issues/9). La vía manual es el camino base según [ADR-0002](../adr/0002-ai-access.md). La opción móvil sigue en [ADR-0001](../adr/0001-mobile-framework.md). |
