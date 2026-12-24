# Alcance y secuencia del MVP

El MVP incluye los diez módulos con alcance mínimo e implementación incremental. La prioridad es web de escritorio y web adaptable con experiencia local-first. Las aprobaciones y asuntos pendientes se registran en las [decisiones de producto](PRODUCT_DECISIONS.md). La [SRS](../requirements/SRS.md) detalla los requisitos derivados y escenarios de aceptación.

| ID | Módulo | Alcance funcional mínimo |
| --- | --- | --- |
| M01 | Workspace & Onboarding | Crear y seleccionar espacios académicos o autodirigidos, con institución y periodo opcionales y datos aislados por espacio. |
| M02 | Source Management | Registrar e importar fuentes locales autorizadas, agruparlas por curso o tema y sesión, y conservar localizadores verificables. |
| M03 | Processing Center | Preparar un paquete de fuentes, importar una unidad estructurada de un asistente externo, validar esquema y referencias, revisar faltantes y publicar una revisión. Registrar el estado de procesamiento por separado. |
| M04 | Digital Notebook | Consultar apuntes estructurados por sesión y sus fuentes, conservar versiones generadas y editar una copia personal con anotaciones que sobreviven al reprocesamiento. Consultar contenido disponible localmente sin conexión. |
| M05 | Knowledge Library | Buscar conceptos y navegar entre conceptos, apuntes y referencias de origen. |
| M06 | Learning Engine | Practicar recuperación activa y ejercicios, autoexplicarse, recibir feedback, registrar evidencia de dominio y volver a repasar en función del progreso. |
| M07 | Contextual AI Tutor | Preparar contexto de estudio autorizado, formular una consulta y revisar la respuesta de un asistente externo en el flujo manual descrito abajo. |
| M08 | Academic Management | Configurar evaluaciones y tareas, seguir fechas, entregas y calificaciones, y vincularlas con el estudio. |
| M09 | Data & Portability | Exportar apuntes y progreso en formatos abiertos, incluir fuentes autorizadas en el respaldo y restaurar los datos conservando sus relaciones. |
| M10 | Internationalization | Usar la interfaz en español o inglés. Conservar por separado la configuración de idioma de interfaz, el idioma registrado de cada fuente y la preferencia de aprendizaje. La biblioteca de internacionalización queda por decidir. |

## Alcance aprobado tras el taller de dominio

C01–C06 incorporan equivalencia asistida básica, incorporación selectiva y reanclaje manual, evaluaciones revisables y reprogramación de repasos, gestión académica diferenciada, integridad de versiones y privacidad de derivados, y varias unidades por sesión en una jerarquía única. Los límites por decisión están en [PDR-023 a PDR-028](PRODUCT_DECISIONS.md#decisiones-de-alcance-aprobadas-en-los-005). Su detalle figura en la [SRS v0.3 aprobada](../requirements/SRS.md). La aceptación del MVP sigue pendiente.

## Tutoría contextual

El estudiante selecciona y autoriza el contexto pertinente de cursos, sesiones, bloques del cuaderno, conceptos y referencias a fuentes. Puede pedir explicaciones alternativas, ejemplos profesionales, preguntas socráticas, ejercicios y feedback. La salida distingue el material oficial, las afirmaciones del profesor y las explicaciones pedagógicas generadas. Se aplica la [metodología de tutoría y procedencia](../LEARNING.md#tutoría-contextual).

El flujo manual del MVP permite preparar el contexto autorizado y la pregunta, llevarlos al asistente externo elegido por el estudiante y traer la respuesta de vuelta para revisarla en su sesión de estudio. BYOAI Subscription es un principio obligatorio. El recorrido manual funciona sin una API de pago. La conexión directa se condiciona a mecanismos oficiales y elegibilidad comprobada. MCP y acceso directo son opcionales y quedan sujetos a las condiciones del [ADR-0002](../adr/0002-ai-access.md).

## Gestión académica

Configurar nombres de evaluaciones, pesos, escalas de calificación, reglas de aprobación, tareas, plazos, rúbricas y notas por espacio o curso. Vincular las evaluaciones a sesiones, conceptos y fuentes relevantes. Las reglas de ISIL se representan mediante configuración del piloto.

El grado de certeza de una fecha distingue plazos confirmados, ventanas estimadas y fechas pendientes. El progreso del trabajo distingue una tarea lista para entregar, una entrega efectivamente realizada y una evaluación ya calificada. Fecha, entrega y calificación pueden evolucionar de forma independiente.

## Secuencia de entrega

1. **Primer incremento vertical.** Partir de un paquete con fuentes autorizadas. Obtener una unidad de aprendizaje mediante el recorrido manual, validar esquema y referencias, revisarla y aprobarla explícitamente antes de publicarla en el cuaderno. Consultarla, realizar una práctica y comprobar que su evidencia persiste al reabrir la sesión. El estado de la unidad y la evidencia de aprendizaje se comprueban por separado.
2. **Completar el MVP.** Ampliar el recorrido hasta el mínimo de M01–M10, incluida tutoría manual, gestión académica, portabilidad e interfaz bilingüe. Esta secuencia orienta el alcance. La priorización detallada y la línea base de implementación siguen su proceso de aprobación en [LOS-013](https://github.com/gaberse/learning-os/issues/13).
3. **Incrementos posteriores.** Escritorio instalable y móvil, sin orden relativo definido. [PDR-029](PRODUCT_DECISIONS.md#estrategia-multiplataforma) registra el roadmap. [ADR-0001](../adr/0001-mobile-framework.md) recoge la selección móvil y sus puertas. Escritorio conserva un spike independiente. La iniciativa [Learning OS Cloud](PRODUCT_DECISIONS.md#iniciativa-futura-learning-os-cloud) se explora después del núcleo del MVP y no cambia su alcance.

## Exclusiones del MVP inicial

- Lanzamiento de clientes instalables de escritorio y móvil.
- Sincronización automática universal en la nube.
- LMS institucional, colaboración en tiempo real y red social.
- Marketplace de skills y modelo fundacional propio.
- Chatbot de propósito general y agentes autónomos.
- Producción automatizada de entregables de evaluación que prescinda del aprendizaje o la revisión del estudiante.
