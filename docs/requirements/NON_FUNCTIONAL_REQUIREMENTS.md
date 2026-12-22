# Requisitos no funcionales y escenarios de calidad

Los requisitos desarrollan [QUALITY.md](../QUALITY.md). Se planifican pruebas sobre un entorno declarado, una revisión identificada y datos sintéticos repetibles. Los resultados indicados son condiciones de aceptación para los escenarios concretos; la ejecución y la evidencia de producto siguen pendientes.

| ID | Atributo | Prioridad | Requisito |
| --- | --- | --- | --- |
| NFR-01 | Seguridad | Must | Aplicar autorización por usuario y espacio a lecturas, búsquedas, escrituras, importaciones y exportaciones. Validar entradas en los límites y representar materiales importados como contenido no confiable. |
| NFR-02 | Privacidad | Must | Limitar la transferencia al contexto autorizado para su finalidad. Mantener datos privados y credenciales fuera de exportaciones no autorizadas y de registros de diagnóstico. |
| NFR-03 | Fiabilidad | Must | Mantener el último estado válido ante cancelaciones o interrupciones durante importación, publicación o restauración. Informar el fallo y permitir un reintento seguro. |
| NFR-04 | Integridad | Must | Preservar registros, identidades, procedencia, versiones, anotaciones y relaciones al reimportar, actualizar o restaurar. Cumplir KPI-001, KPI-002, KPI-007 y KPI-008 en sus escenarios definidos. |
| NFR-05 | Capacidad offline | Must | Completar los flujos locales de PDR-012 con datos disponibles durante una desconexión y al reabrir en los entornos soportados. Distinguir lo inaccesible y conservar solicitudes sin transmisión automática. |
| NFR-06 | Portabilidad | Must | Intercambiar respaldos mediante formatos abiertos y contratos versionados que permitan recuperar datos autorizados sin depender del proveedor original. |
| NFR-07 | Accesibilidad | Propuesta | Evaluar conformidad WCAG 2.2 AA de los flujos web del MVP. La meta es una propuesta de ingeniería pendiente de adopción y auditoría. [WCAG 2.2 del W3C](https://www.w3.org/TR/WCAG22/) |
| NFR-08 | Adaptación a pantalla | Must | Mantener operables los flujos prioritarios en web de escritorio y web adaptable en los perfiles de pantalla aprobados. |
| NFR-09 | Rendimiento | Must | Medir tiempo y volumen observado en operaciones clave bajo una carga reproducible. La aceptación cuantitativa requiere acordar cargas, entornos y límites. |
| NFR-10 | Localización | Must | Mantener consistencia de mensajes y presentación entre español e inglés, preservar valores originales y usar el locale activo para presentación. |
| NFR-11 | Mantenibilidad y trazabilidad | Must | Mantener requisitos, contratos versionados, casos y evidencia de revisión enlazables. Rastrear revisiones, referencias y resultados de aprendizaje a su origen. |
| NFR-12 | Interoperabilidad | Must | Validar versiones y comportamiento de importación o exportación con intercambio manual equivalente de fuentes y unidades, independiente del proveedor. Identificar versiones incompatibles sin mutación parcial. |

## Escenarios de calidad

| Escenario | Condición y estímulo | Respuesta medible y evidencia planificada |
| --- | --- | --- |
| QS-01 | En dos espacios sintéticos con permisos distintos, solicitar operaciones ordinarias autorizadas y no autorizadas de lectura, búsqueda, escritura y exportación. Abrir además un material importado de prueba que contiene texto marcado como instrucción. | Cero registros ajenos devueltos o modificados y estados de denegación observables. El material permanece tratado como datos; no produce acciones fuera del flujo. Comparar respuestas y estado antes/después. |
| QS-02 | En una solicitud con datos autorizados, privados y revocados, revisar el paquete entregable, la exportación y los diagnósticos del caso. | Solo se incluyen los elementos autorizados en el paquete o exportación. Cero valores sensibles de la muestra en el diagnóstico. Comparar el conjunto de datos observado y la lista de autorización. |
| QS-03 | Interrumpir importación, publicación o restauración durante su ejecución y repetir la operación. | Cada intento deja el último estado válido o un resultado completo comprobable, sin estado intermedio visible. El reintento final produce un único resultado esperado. Comparar instantáneas y eventos de error. |
| QS-04 | Usar una unidad válida, otra inválida, una con referencia existente pero sin sustento, y una revisión que conserva una copia personal existente. Repetir la importación equivalente y ejecutar el respaldo definido. | KPIs técnicos aplicables alcanzan sus metas aprobadas en los casos definidos. Se bloquean falsas verificaciones y se conservan anotaciones y relaciones exactas. Guardar informes de validación, revisión semántica y diferencias del fixture. |
| QS-05 | Desconectar antes de consultar, editar, practicar y preparar una solicitud; reabrir offline y luego reconectar. Incluir una fuente sin copia local y otra con permiso denegado. | Se completan los flujos con datos locales y se conservan los cambios guardados y el borrador. Las fuentes no disponibles indican su estado y se observan cero envíos por reconexión. Capturar el registro antes y después y observar la red durante la prueba. |
| QS-06 | Exportar un espacio sintético y restaurarlo en un entorno limpio sin acceso al proveedor original. | 100 % de los registros y relaciones esperados se recuperan, con la procedencia y restricciones de la exportación. La ausencia del original externo se indica si corresponde. Comparar conjuntos y relaciones, incluida la lista de exclusiones. |
| QS-07 | Completar navegación, aprobación, práctica y restauración con teclado y lector de pantalla, y revisar contraste, foco, etiquetas y mensajes. | Como meta propuesta, registrar por criterio aplicable los hallazgos y exigir cero incumplimientos A/AA en el alcance auditado para afirmar conformidad. Registrar pruebas manuales, herramientas, cobertura y limitaciones. |
| QS-08 | Repetir las tareas principales de escritorio y web adaptable en la matriz de pantallas y navegadores que se apruebe. | Todos los controles necesarios quedan alcanzables, los mensajes son legibles y ninguna tarea muestre bloqueo por el diseño. Registrar resultado por perfil y flujo. |
| QS-09 | Medir apertura de cuaderno, búsqueda y validación/importación con muestras, perfiles y carga acordados. | Registrar tiempos observados, tamaño de los casos y entorno. La verificación contra objetivos solo se aplica cuando estén definidos y aprobados. |
| QS-10 | Repetir un flujo bilingüe con fechas, números, fuente y preferencia en idiomas distintos. | Se muestran las cadenas esperadas en cada locale y su presentación correspondiente. Datos persistidos y fuente original coinciden exactamente antes y después. |
| QS-11 | Seleccionar una revisión publicada, una referencia, una evaluación y un cambio de contrato en el alcance probado. | Cada registro de la muestra permite localizar su procedencia y revisión. Cada requisito y cambio de contrato de la muestra enlaza a su verificación y versión. Auditar la cadena de referencias y revisar el diff asociado. |
| QS-12 | Importar paquetes equivalentes producidos con dos recorridos compatibles, una versión anterior soportada y una no soportada. | Los paquetes válidos producen registros y relaciones equivalentes, la migración soportada es comprobable y la versión incompatible se informa sin modificar los datos existentes. |

## Umbrales y perfiles pendientes

| Variable pendiente | Responsable propuesto | Actividad previa a la aprobación |
| --- | --- | --- |
| Latencia objetivo, carga, concurrencia y volumen de archivos/datos. | Ingeniería con Arquitectura y Product Owner. | Medir QS-09 con muestras representativas y dispositivos del piloto; validar límites de tamaño y almacenamiento en LOS-010. |
| Capacidad y durabilidad offline, matriz de navegadores, permisos y almacenamiento evictable. | Arquitectura e Ingeniería. | Ejecutar QS-05 y QS-06 en el spike LOS-010 incluyendo cierre, permisos revocados y escenarios de pérdida de disponibilidad. |
| Ventana de recuperación y pérdida tolerable en fallos fuera de los escenarios de integridad definidos. | Arquitectura y Product Owner. | Probar interrupciones y restauración, estimar el impacto y acordar objetivos con los resultados de LOS-010 y QS-03. |
| Alcance de conformidad, tecnologías asistivas y tamaños de pantalla soportados. | Product Owner y Arquitectura con revisión de accesibilidad. | Acordar perfiles, probar QS-07 y QS-08 e identificar barreras antes de aprobar una declaración de conformidad. |
| Riesgos, autorización y controles en integraciones opcionales. | Arquitectura. | Modelar límites de confianza en LOS-006 y contrastar el flujo autorizado en LOS-008 y LOS-009. |
