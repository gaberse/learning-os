# Requisitos funcionales del MVP

Los identificadores RQ son derivados y permanecen estables. La prioridad **Must** corresponde al mínimo aprobado del MVP. La [trazabilidad](TRACEABILITY_MATRIX.md) identifica el origen y la prueba planificada de cada requisito.

| ID | Prioridad | Requisito verificable |
| --- | --- | --- |
| RQ-M01-01 | Must | Crear y seleccionar espacios académicos y autodirigidos con institución y periodo opcionales. Guardar las preferencias del estudiante y limitar las lecturas, escrituras y búsquedas a espacios autorizados. |
| RQ-M01-02 | Must | Crear cursos manualmente o a partir de un sílabo o programa autorizado. Mostrar una propuesta editable con fuente, hechos explícitos, inferencias y faltantes por campo. Crear el curso al confirmar los datos. |
| RQ-M01-03 | Must | Ofrecer un panel inicial que priorice actividades de aprendizaje, repasos y obligaciones urgentes, y muestre aprobaciones pendientes, tareas propuestas y revisiones nuevas. Distinguir progreso, actividad completada y calificaciones. |
| RQ-M02-01 | Must | Registrar fuentes autorizadas como copia gestionada o referencia a un original externo. Conservar modo, metadatos, procedencia y relación con curso, tema o sesión. |
| RQ-M02-02 | Must | Exponer disponibilidad local real, indisponibilidad temporal, permiso denegado y referencia faltante. Permitir recuperar el acceso o corregir la referencia sin perder su relación con el estudio. |
| RQ-M02-03 | Must | Detectar registros equivalentes al importar fuentes. Conservar localizadores como página, sección o marca de tiempo y señalar referencias sin destino o sustento. |
| RQ-M03-01 | Must | Preparar paquetes de contexto para procesamiento con fuentes, localizadores y contexto autorizado y permitir importar manualmente una unidad estructurada. |
| RQ-M03-02 | Must | Validar esquema, completitud y referencias. Mostrar errores y faltantes, permitir borradores identificados y exigir revisión y aprobación explícita del estudiante para publicar una unidad o revisión. Admitir devolución a borrador o rechazo antes de publicar. |
| RQ-M03-03 | Must | Conservar historial de procesamiento, resultado y procedencia por intento o revisión. Reintentar o reimportar un paquete equivalente sin duplicar contenido publicado ni crear efectos parciales. |
| RQ-M04-01 | Must | Consultar unidades estructuradas por sesión según la [metodología](../LEARNING.md), con fuentes e historial de revisiones generadas identificables. |
| RQ-M04-02 | Must | Consultar datos locales y editar la copia personal y las anotaciones independientes de la revisión generada, también sin red. Conservar los cambios guardados al reabrir. |
| RQ-M04-03 | Must | Avisar al estudiante cuando llega una revisión generada. Preservar intactas su copia y sus anotaciones al recibirla o publicarla. |
| RQ-M05-01 | Must | Mantener identidades estables para los conceptos y sus relaciones a través de revisiones que cambien su nombre o descripción. |
| RQ-M05-02 | Must | Buscar conceptos del espacio autorizado y navegar a conceptos relacionados, sesiones, notas y localizadores de fuentes, mostrando estado de procedencia y disponibilidad. |
| RQ-M06-01 | Must | Ofrecer recuperación activa, tarjetas, ejercicios, autoexplicación y problemas nuevos de transferencia. Dar feedback y permitir registrar respuestas y evidencias. |
| RQ-M06-02 | Must | Conservar la procedencia de las evidencias y evaluaciones y distinguir autoevaluación, puntuación determinista y evaluación asistida por IA. Mostrar progreso de aprendizaje separado de procesamiento, uso y notas académicas. |
| RQ-M06-03 | Must | Programar y presentar repasos con base en evidencia de aprendizaje y conservar el registro al trabajar offline con datos locales. El algoritmo queda pendiente. |
| RQ-M06-04 | Must | Conservar los datos y sus estados necesarios para calcular KPI y WDL conforme a la especificación operativa y las reglas de privacidad. Distinguir valores observados, faltantes y no calculables. |
| RQ-M07-01 | Must | Preparar contexto autorizado de cursos, sesiones, notas, conceptos y referencias para pedir explicaciones, ejemplos, pistas, preguntas socráticas, práctica o feedback. |
| RQ-M07-02 | Must | Guardar solicitudes preparadas offline para ejecución posterior autorizada. Permitir el recorrido manual con un asistente elegido por el estudiante sin exigir una API de pago. Conservar la distinción entre material oficial, afirmaciones del docente y explicación pedagógica generada. |
| RQ-M08-01 | Must | Configurar nombres de evaluaciones, pesos, escalas, reglas de aprobación, tareas, fechas, rúbricas y notas por curso o espacio. Vincular evaluaciones con sesiones, conceptos y fuentes. |
| RQ-M08-02 | Must | Mantener tareas detectadas por IA como propuestas con fuente y grado de certeza por atributo. Permitir revisarlas y confirmar o descartar la tarea sin confirmar atributos desconocidos. |
| RQ-M08-03 | Must | Registrar por separado fecha confirmada, ventana estimada o fecha faltante; trabajo listo; entrega confirmada con evidencia; y calificación. Registrar evidencia suficiente o estado indeterminado para los informes de omisiones. |
| RQ-M09-01 | Must | Persistir localmente los datos guardados y permitir consulta, edición personal, práctica, registro de progreso y preparación de solicitudes con datos realmente disponibles sin red. Mostrar las limitaciones de disponibilidad. |
| RQ-M09-02 | Must | Exportar e importar un respaldo abierto del espacio con datos y relaciones, y con copias de fuentes solo si están autorizadas. Conservar las referencias externas e indicar las que siguen inaccesibles después de restaurar. |
| RQ-M09-03 | Must | Validar versión, integridad y alcance antes de aplicar una importación o restauración. Admitir migraciones explícitas para versiones soportadas y reintentos idempotentes sin corromper el estado previo. |
| RQ-M10-01 | Must | Ofrecer interfaz en español e inglés con idioma de interfaz, idioma de fuente e idioma preferido de aprendizaje independientes. |
| RQ-M10-02 | Must | Presentar fechas, números y mensajes de acuerdo con el locale activo conservando los datos subyacentes y el contenido original de las fuentes. |
