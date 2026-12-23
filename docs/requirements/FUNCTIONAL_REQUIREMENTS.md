# Requisitos funcionales del MVP

Los identificadores RQ son derivados y permanecen estables. La prioridad **Must** corresponde al mínimo aprobado del MVP. La [trazabilidad](TRACEABILITY_MATRIX.md) identifica el origen y la prueba planificada de cada requisito.

| ID | Prioridad | Requisito verificable |
| --- | --- | --- |
| RQ-M01-01 | Must | Crear y seleccionar espacios académicos y autodirigidos con institución y periodo opcionales. Guardar las preferencias del estudiante y limitar las lecturas, escrituras y búsquedas a espacios autorizados. |
| RQ-M01-02 | Must | Crear cursos manualmente o a partir de un sílabo o programa autorizado. Mostrar una propuesta editable con fuente, hechos explícitos, inferencias y faltantes por campo. Crear el curso al confirmar los datos. |
| RQ-M01-03 | Must | Combinar necesidades de aprendizaje, repasos y urgencia académica en el panel inicial. Explicar la razón de cada prioridad y distinguir fechas confirmadas, ventanas estimadas, revisiones pendientes, tareas propuestas, actividad completada, progreso y calificaciones. |
| RQ-M02-01 | Must | Registrar fuentes autorizadas como copia gestionada o referencia a un original externo. Conservar modo, metadatos, procedencia y relación con curso, tema o sesión. |
| RQ-M02-02 | Must | Exponer disponibilidad local real, indisponibilidad temporal, permiso denegado y referencia faltante. Permitir recuperar el acceso o corregir la referencia sin perder su relación con el estudio. |
| RQ-M02-03 | Must | Detectar registros equivalentes al importar fuentes. Conservar localizadores como página, sección o marca de tiempo y señalar referencias sin destino o sustento. |
| RQ-M03-01 | Must | Preparar paquetes de contexto para procesamiento con fuentes, localizadores y contexto autorizado y permitir importar manualmente una unidad estructurada. |
| RQ-M03-02 | Must | Distinguir errores bloqueantes de contrato o integridad, omisiones no bloqueantes y afirmaciones o referencias sin verificar. Exigir revisión y aprobación explícita de la revisión para publicación completa o parcial. Mostrar faltantes e incertidumbre en la publicación parcial, mantener borradores o rechazos identificados y preservar la publicación previa si falla la actualización. |
| RQ-M03-03 | Must | Conservar historial de procesamiento, resultado y procedencia por intento o revisión. Reintentar o reimportar un paquete equivalente sin duplicar contenido publicado ni crear efectos parciales. |
| RQ-M04-01 | Must | Consultar unidades estructuradas por sesión según la [metodología](../LEARNING.md), con fuentes e historial de revisiones generadas identificables. |
| RQ-M04-02 | Must | Consultar datos locales y editar la copia personal y las anotaciones independientes de la revisión generada, también sin red. Conservar los cambios guardados al reabrir. |
| RQ-M04-03 | Must | Avisar al estudiante cuando llega una revisión generada. Preservar intactas su copia y sus anotaciones al recibirla o publicarla. |
| RQ-M05-01 | Must | Mantener identidades estables para los conceptos y sus relaciones a través de revisiones que cambien su nombre o descripción. |
| RQ-M05-02 | Must | Buscar conceptos del espacio autorizado y navegar a conceptos relacionados, sesiones, notas y localizadores de fuentes, mostrando estado de procedencia y disponibilidad. |
| RQ-M06-01 | Must | Ofrecer recuperación activa, tarjetas, ejercicios, autoexplicación y problemas nuevos de transferencia. Dar feedback y permitir registrar respuestas y evidencias. |
| RQ-M06-02 | Must | Preservar evidencia de aprendizaje, historial y procedencia de autoevaluación, puntuación determinista y evaluación asistida por IA. Separar actividad, evaluación, dominio demostrado, retención, procesamiento y notas. Revaluar el dominio ante evidencia posterior insuficiente y recomendar repaso o práctica, preservando la historia. |
| RQ-M06-03 | Must | Programar y presentar repasos con base en evidencia de aprendizaje y conservar el registro al trabajar offline con datos locales. El algoritmo queda pendiente. |
| RQ-M06-04 | Must | Conservar los datos y sus estados necesarios para calcular KPI y WDL conforme a la especificación operativa y las reglas de privacidad. Distinguir valores observados, faltantes y no calculables. |
| RQ-M07-01 | Must | Preparar contexto de cursos, sesiones, notas, conceptos y referencias para tutoría. Comprobar autorización para transferencia independiente de almacenamiento local o respaldo, y revalidarla antes de entregar el paquete al asistente. |
| RQ-M07-02 | Must | Guardar solicitudes offline para ejecución posterior autorizada y permitir el recorrido manual sin API de pago. Excluir contexto revocado o inaccesible y señalar el límite sobre datos ya transferidos. Distinguir material oficial, afirmaciones docentes y explicación generada. |
| RQ-M08-01 | Must | Configurar nombres de evaluaciones, pesos, escalas, reglas de aprobación, tareas, fechas, rúbricas y notas por curso o espacio. Vincular evaluaciones con sesiones, conceptos y fuentes. |
| RQ-M08-02 | Must | Mantener tareas de IA como propuestas hasta decisión del estudiante. Registrar por atributo evidencia oficial, declaración docente y confirmación manual con procedencia distinta. Conservar conflictos e incertidumbre. Confirmar un atributo de forma independiente. |
| RQ-M08-03 | Must | Registrar por separado plazo confirmado, ventana estimada y fecha faltante o en conflicto, además de trabajo preparado, entrega confirmada, no entrega verificada, estado de entrega indeterminado y calificación. Conservar evidencia y procedencia para cada afirmación. |
| RQ-M09-01 | Must | Persistir únicamente datos autorizados para almacenamiento local. Permitir consulta, edición personal, práctica, progreso y preparación de solicitudes con datos accesibles sin red. Indicar permisos denegados o revocados, referencias indisponibles y límites de disponibilidad. |
| RQ-M09-02 | Must | Exportar e importar respaldos abiertos con datos y relaciones autorizados para respaldo. Preservar referencias externas permitidas e indicar las inaccesibles al restaurar. |
| RQ-M09-03 | Must | Validar versión, alcance e integridad. Migrar explícitamente las versiones soportadas y permitir reintentos idempotentes. Comparar datos, registros y relaciones esperados antes de declarar éxito, detectar extras, duplicados, faltantes y datos incorrectos, y preservar el estado válido ante fallo. |
| RQ-M10-01 | Must | Ofrecer interfaz en español e inglés con idioma de interfaz, idioma de fuente e idioma preferido de aprendizaje independientes. |
| RQ-M10-02 | Must | Presentar fechas, números y mensajes de acuerdo con el locale activo conservando los datos subyacentes y el contenido original de las fuentes. |

## Incorporaciones de la candidata v0.3

Los requisitos de abajo complementan los de v0.2 preservando sus identificadores. La aprobación del alcance figura en PDR-023 a PDR-028. La aceptación detallada de esta candidata queda pendiente.

| ID | Prioridad | Requisito verificable |
| --- | --- | --- |
| RQ-M05-03 | Must | Reutilizar conceptos manualmente y revisar sugerencias de equivalencia del procesamiento, con sinónimos y traducciones básicos. Confirmar o rechazar con historial, contexto y procedencia, sin fusión automática. Admitir entrada por el flujo manual sin API de pago. C01, PDR-023. |
| RQ-M04-04 | Must | Consultar revisiones anteriores y nuevas autorizadas, incorporar fragmentos explícitamente con procedencia y preservar notas y ediciones. Señalar anclajes inválidos y permitir reanclarlos manualmente. C02, PDR-024. |
| RQ-M06-05 | Must | Mantener múltiples evaluaciones y correcciones trazables sobre el trabajo original, reevaluar el dominio con evidencia válida y recomendar repaso adaptativo. Permitir reprogramación manual con historial. Cambiar la fecha no altera dominio por sí solo. C03, PDR-025. |
| RQ-M08-04 | Must | Gestionar evaluaciones configurables, obligaciones calificadas o no, vinculadas o independientes, y tareas de preparación separadas. Preservar fechas, procedencia y estados de cumplimiento mediante evidencia. Conservar el universo de KPI-009. C04, PDR-026. |
| RQ-M09-04 | Must | Mantener identidad e historial de fuentes, referencias a versión exacta y dependencias de derivados. Comprobar por separado almacenamiento, respaldo y transferencia, revalidar antes de enviar, bloquear si el permiso es indeterminado y revocar por propósito. Retener solo lo autorizado. La referencia externa no asegura acceso. C05, PDR-027. |
| RQ-M03-04 | Must | Crear unidades manualmente o por vía asistida en una Session de un Course de su Workspace. Admitir cero, una o varias por sesión, institución y período opcionales, fuentes vinculadas por curso o sesión con tema preservado y conceptos reutilizables. Navegar y consultar progreso por unidad y sesión, sin duplicar sesiones, evidencias ni denominadores. C06, PDR-028. |
