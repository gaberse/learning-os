# Product Requirements Document — v0.2

## Objetivo

Transformar fuentes educativas en conocimiento personal consultable, practicable y portable. Consulta la [visión, usuarios y recorrido](product/PRODUCT_VISION.md), las [decisiones de producto aprobadas](product/PRODUCT_DECISIONS.md), el [alcance y secuencia del MVP](product/MVP_SCOPE.md) y las [métricas aprobadas del producto y del piloto](product/SUCCESS_METRICS.md).

## Requisitos de Foundation v0.1

Se conserva el texto e identificador de la línea base. El registro de cambios indica cómo las decisiones de v0.2 precisan su aplicación. La [especificación de LOS-004](requirements/SRS.md) deriva requisitos, prioridades y pruebas de aceptación de esta línea base y de las decisiones posteriores.

- FR-01: cuaderno por sesión, con apuntes estructurados, fuentes, explicaciones y anotaciones personales.
- FR-02: biblioteca de conceptos relacionados, búsqueda y navegación.
- FR-03: recuperación activa, ejercicios, repasos y evidencia de dominio, independientes del estado de procesamiento.
- FR-04: gestión académica configurable, con evaluaciones, tareas, notas y rúbricas.
- FR-05: importación de resultados de asistentes externos sin API de pago obligatoria.
- FR-06: exportación abierta de apuntes y progreso, con respaldo de fuentes autorizado.
- FR-07: espacios personales aislados, institución y periodo opcionales.
- FR-08: experiencia web React y aplicación móvil React Native como dirección propuesta.

## Registro de cambios de alcance de v0.2

[LOS-002](https://github.com/gaberse/learning-os/issues/2) incorpora las decisiones aprobadas PDR-001 a PDR-007. Los módulos M01–M10 son referencias de alcance de producto. La [matriz de trazabilidad](requirements/TRACEABILITY_MATRIX.md) enlaza los requisitos derivados con la línea base y con PDR-008 a PDR-022.

| Referencia existente | Aplicación en v0.2 | Trazabilidad |
| --- | --- | --- |
| FR-01 | El cuaderno conserva las revisiones generadas y una copia personal editable. | PDR-002, M04 |
| FR-02 | Se conserva la biblioteca de conceptos y su navegación desde el cuaderno. | M05 |
| FR-03 | Se conserva la evidencia de aprendizaje independiente del procesamiento y se aplica al primer recorrido vertical. | M06 |
| FR-04 | La gestión académica es obligatoria en el MVP. Se precisan las reglas configurables y la distinción entre fechas y estados de entrega. | PDR-005, M08 |
| FR-05 | Se conserva el flujo manual. La tutoría contextual amplía el alcance de IA durante el estudio. | PDR-004, M03, M07, ADR-0002 |
| FR-06 | Se conserva la exportación abierta. Se explicita la restauración como parte del alcance de portabilidad. | PDR-006, M09 |
| FR-07 | Se explicita el soporte de espacios académicos y autodirigidos desde el primer uso y el aislamiento entre espacios. | PDR-001, PDR-006, M01 |
| FR-08 | La dirección tecnológica histórica sigue propuesta. Se precisa el orden de entrega: web de escritorio y web adaptable en el MVP, aplicaciones móviles en incrementos posteriores. | PDR-003, ADR-0001 |
| Alcance adicional | Interfaz en español e inglés desde el MVP. El idioma de la interfaz, el de la fuente y el de aprendizaje son independientes. | PDR-007, M10 |

## Alcance aprobado posterior a v0.2

[PDR-023 a PDR-028](product/PRODUCT_DECISIONS.md#decisiones-de-alcance-aprobadas-en-los-005) registran el alcance C01–C06. Su incorporación queda registrada en la [SRS v0.3 aprobada](requirements/SRS.md). Las definiciones FR-01 a FR-08 y los KPI canónicos conservan su significado.

[PDR-029](product/PRODUCT_DECISIONS.md#estrategia-multiplataforma) registra el roadmap web, escritorio y móvil. Conserva la prioridad web de PDR-003 y deja los clientes instalables para después del MVP. [ADR-0001](adr/0001-mobile-framework.md) recoge la decisión móvil posterior referenciada por FR-08 y el trabajo de validación diferido.
