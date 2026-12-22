# Métricas de producto y del piloto

El último ciclo académico de ISIL será el piloto inicial. La línea base de Foundation propone evaluar tres sesiones reales con el mismo esquema, referencias verificables, reimportación idempotente, consulta offline del contenido disponible localmente y evidencia de aprendizaje independiente del procesamiento. Los materiales y datos del piloto se mantienen fuera del repositorio público.

La Product Owner aprobó los indicadores y las metas de la tabla, incluida **Weekly Demonstrated Learning (WDL)** como métrica principal del producto (North Star Metric). Los métodos de cálculo son propuestas operativas. El piloto aportará la evidencia para evaluar las metas.

| ID | Indicador | Meta aprobada | Cálculo propuesto |
| --- | --- | --- | --- |
| KPI-001 | Validación de esquema | 100 % de las unidades publicadas | Unidades publicadas que pasan la validación de esquema ÷ total de unidades publicadas. |
| KPI-002 | Procedencia académica | 100 % con referencia verificada, incluida la verificación semántica | Afirmaciones con referencias verificadas que las respaldan ÷ afirmaciones que requieren procedencia. Comprobar que la referencia existe y que la fuente respalda la afirmación. |
| KPI-003 | Activación de estudio | 80 % | Sesiones procesadas elegibles con actividades de estudio completadas que califican para la activación ÷ sesiones procesadas elegibles. |
| KPI-004 | Recuperación diferida | 80 % de exactitud a los siete días | Respuestas correctas sin ayuda ÷ preguntas evaluadas durante el repaso de siete días. |
| KPI-005 | Transferencia de conocimiento | 70 % | Puntaje obtenido ÷ puntaje máximo de la rúbrica al resolver problemas nuevos. |
| KPI-006 | Eficiencia de estudio | Establecer una línea base | Tiempo de estudio activo requerido para demostrar un objetivo de aprendizaje definido. |
| KPI-007 | Integridad de ida y vuelta del respaldo | 100 % en escenarios de prueba definidos | Registros y relaciones recuperados correctamente ÷ registros y relaciones esperados. |
| KPI-008 | Duplicación o pérdida de datos | 0 registros en escenarios de prueba definidos | Conteo de registros duplicados o perdidos detectados en las pruebas definidas. |
| KPI-009 | Omisiones académicas | 0 evaluaciones obligatorias omitidas durante el piloto | Conteo de evaluaciones obligatorias con plazo confirmado vencido y sin entrega confirmada. |
| KPI-010 | Weekly Demonstrated Learning (WDL) | Establecer una línea base | Conteo de conceptos distintos con evidencia válida de dominio de la persona durante la semana definida. |

## Weekly Demonstrated Learning

Contar cada concepto como máximo una vez por persona y semana, aunque haya varias evidencias válidas sobre el mismo concepto. Excluir del conteo importaciones de documentos, procesamiento de IA, generación de apuntes, tiempo de lectura y visualizaciones de tarjetas. Complementar WDL con recuperación diferida (KPI-004) y transferencia a problemas nuevos (KPI-005).

## Interpretación y límites

- KPI-001, KPI-002, KPI-007 y KPI-008 son metas obligatorias de aceptación técnica en escenarios de prueba definidos.
- KPI-003, KPI-004 y KPI-005 son objetivos pedagógicos aprobados para el piloto. Los resultados dependen de la evidencia que aporte el estudio.
- KPI-009 es un objetivo de resultado para el estudiante. Una evaluación con datos incompletos se registra como indeterminada. La aplicación ayuda a dar seguimiento a las entregas.
- KPI-006 y KPI-010 requieren una línea base antes de fijar una meta numérica.
- Registrar datos faltantes por separado. Usar cero solo cuando haya datos suficientes para observar un resultado de cero. Si el denominador es cero, registrar el porcentaje como no calculable.

Quedan por definir los eventos, las reglas de elegibilidad, los límites de la semana, las ventanas de repaso, las rúbricas, los umbrales de dominio y los escenarios de prueba. El tamaño y la cobertura de la muestra, los datos faltantes y la comparabilidad de las tareas condicionarán la interpretación. El detalle corresponde a [LOS-004](https://github.com/gaberse/learning-os/issues/4) y a futuras especificaciones del Learning Engine conforme a la [metodología](../LEARNING.md).
