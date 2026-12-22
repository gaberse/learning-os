# Decisiones de producto

La Product Owner aprobó PDR-001 a PDR-007 para [LOS-002](https://github.com/gaberse/learning-os/issues/2). Estas decisiones acotan la experiencia y el orden de entrega del producto. Las decisiones técnicas se mantienen en sus ADR o spikes.

| ID | Decisión aprobada | Aspectos pendientes |
| --- | --- | --- |
| PDR-001 | Admitir espacios académicos y autodirigidos desde el primer uso, con institución y periodo académicos opcionales. | Detalle de campos y flujos. |
| PDR-002 | Conservar revisiones de los apuntes generados por IA y ofrecer una copia personal editable. Reprocesar conserva las ediciones y anotaciones personales sin sobrescribirlas silenciosamente. | Interacción y almacenamiento de revisiones. |
| PDR-003 | Priorizar web de escritorio y web adaptable en el MVP. Las aplicaciones móviles React Native quedan para incrementos posteriores. | Expo, Community CLI y módulos selectivos siguen en evaluación. [ADR-0001](../adr/0001-mobile-framework.md) |
| PDR-004 | Incluir tutoría contextual durante el estudio además del procesamiento de materiales. Mantener BYOAI Subscription y un flujo manual sin API de pago obligatoria. | Elegibilidad, MCP y modalidades oficiales de acceso directo. [ADR-0002](../adr/0002-ai-access.md) |
| PDR-005 | Incluir gestión académica configurable en el MVP. | Reglas específicas de aceptación y configuraciones del piloto. |
| PDR-006 | Diseñar una aplicación personal con posibilidad de distribución a otras personas, espacios independientes, aislamiento y portabilidad. | Licencia, modelo comercial y mecanismo de distribución. |
| PDR-007 | Ofrecer interfaz en español e inglés desde el MVP y distinguir el idioma de interfaz, el de la fuente y el preferido para aprender. | Estrategia de localización y herramientas. |

Las definiciones funcionales mínimas están en el [alcance del MVP](MVP_SCOPE.md).

## Decisiones aprobadas en LOS-004

La Product Owner aprobó PDR-008 a PDR-015 en [LOS-004](https://github.com/gaberse/learning-os/issues/4). Su aplicación se detalla en la [SRS](../requirements/SRS.md).

| ID | Decisión aprobada | Aspectos pendientes |
| --- | --- | --- |
| PDR-008 | Crear cursos manualmente o a partir de un sílabo o programa. La vía asistida produce una propuesta editable que conserva la procedencia y distingue datos explícitos, inferencias y faltantes. | Contrato de la propuesta asistida. |
| PDR-009 | Exigir revisión y aprobación explícita del estudiante antes de publicar unidades o revisiones generadas. Conservar los borradores debidamente identificados. La validación técnica sola no publica y el contenido inválido o incompleto no se presenta como verificado. | Política de completitud y revisión semántica. |
| PDR-010 | Avisar sobre nuevas revisiones generadas y conservar intactas la copia personal y sus anotaciones. La reconciliación automática avanzada queda fuera del mínimo del MVP. | Forma de presentar y comparar revisiones. |
| PDR-011 | Mantener las tareas detectadas por IA como propuestas hasta confirmación del estudiante. Conservar fuentes y distinguir plazos confirmados, ventanas estimadas y datos faltantes. Confirmar la tarea no confirma atributos desconocidos. | Contrato de extracción y evidencia aceptable para cada atributo. |
| PDR-012 | Consultar y editar el cuaderno personal, practicar, registrar progreso y preparar solicitudes de IA sin red con datos locales. Conservar las solicitudes para ejecución autorizada posterior, sin envío automático ni procesamiento en segundo plano mediante suscripciones de consumo. | Disponibilidad y durabilidad por entorno. |
| PDR-013 | Admitir recuperación activa, ejercicios, autoexplicación y transferencia práctica como evidencia. Registrar su procedencia y distinguir autoevaluación, puntuación determinista y evaluación con apoyo de IA. Lectura, procesamiento, tiempo de uso y autodeclaraciones sin evidencia no acreditan dominio. | Rúbricas, umbrales de dominio y reglas de repaso. |
| PDR-014 | Ofrecer un panel de inicio con prioridades de aprendizaje, repasos pendientes, obligaciones urgentes, aprobaciones, tareas propuestas y nuevas revisiones. Distinguir progreso de aprendizaje, actividad completada y calificaciones. | Orden y criterios de urgencia. |
| PDR-015 | Gestionar copias y referencias a originales externos, con estados de disponibilidad, permisos y referencia faltante. El acceso offline depende de disponibilidad local real. | Permisos de navegador, durabilidad y acceso externo en [LOS-010](https://github.com/gaberse/learning-os/issues/10). |

## Aprobación de las métricas

La Product Owner aprobó explícitamente KPI-001 a KPI-010 para LOS-002. Aprobó Weekly Demonstrated Learning (WDL) como métrica principal del producto y dispuso establecer líneas base para WDL y eficiencia de estudio antes de fijar metas numéricas. Los métodos de cálculo siguen sujetos a especificación. Consulta el [registro canónico de métricas](SUCCESS_METRICS.md).
