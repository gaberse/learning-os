# Reglas de negocio

Las reglas derivan del [registro de decisiones](../product/PRODUCT_DECISIONS.md), el [PRD](../PRD.md), la [metodología](../LEARNING.md), [calidad](../QUALITY.md), el [ADR-0002](../adr/0002-ai-access.md) y las [métricas aprobadas](../product/SUCCESS_METRICS.md).

| ID | Regla | Fuente |
| --- | --- | --- |
| BR-01 | Procesar, publicar o consultar contenido no equivale a demostrar aprendizaje. Actividad completada, evidencia de aprendizaje y calificación se registran por separado. | FR-03, PDR-013, PDR-014, LEARNING |
| BR-02 | Solo la aprobación explícita del estudiante, después de la revisión, puede publicar una revisión generada apta. La validación técnica por sí sola no publica. | PDR-009 |
| BR-03 | Recibir, publicar o reprocesar una revisión no altera la copia personal ni sus anotaciones; la nueva revisión se avisa por separado. | FR-01, PDR-002, PDR-010 |
| BR-04 | Cada revisión generada, propuesta asistida y aporte de tutoría conserva su procedencia. Se distinguen material oficial, declaraciones del docente, inferencias y contenido generado donde correspondan. | FR-01, PDR-004, PDR-008, LEARNING |
| BR-05 | Una referencia ausente o insuficiente no puede presentarse como verificada. Una revisión inválida o incompleta se identifica como tal y puede conservarse como borrador, sin publicarse como verificada. La existencia de un localizador no demuestra sustento semántico. | PDR-009, KPI-002, QUALITY |
| BR-06 | Repetir una importación equivalente no duplica registros ni efectos. La identidad de un concepto se mantiene en una revisión meramente descriptiva. | FR-02, QUALITY, KPI-008 |
| BR-07 | Un plazo estimado o faltante permanece distinto de un plazo confirmado, incluso si se confirma la existencia de la tarea. | PDR-011, KPI-009 |
| BR-08 | Preparar un trabajo no confirma su entrega. Una entrega requiere evidencia de confirmación. Falta de evidencia de entrega no prueba omisión. | FR-04, PDR-011, KPI-009 |
| BR-09 | La extracción por IA produce una propuesta. Solo el estudiante puede confirmar esa obligación. Los atributos sin verificar preservan su incertidumbre. | PDR-011 |
| BR-10 | El dominio requiere evidencia válida con procedencia de evaluación. Leer, procesar, dedicar tiempo o autodeclarar dominio sin sustento no acredita aprendizaje. | FR-03, PDR-013, KPI-010 |
| BR-11 | Ausencia de dato y cero observado tienen significados distintos. Un cociente con denominador cero se registra como no calculable. | KPI-001 a KPI-010, SUCCESS_METRICS |
| BR-12 | El MVP ofrece un flujo manual de IA sin API de pago obligatoria. La reconexión no autoriza envíos preparados y una suscripción de consumo no implica ejecución en segundo plano. | FR-05, PDR-004, PDR-012, ADR-0002 |
| BR-13 | El paquete destinado a un asistente contiene únicamente contexto autorizado para esa finalidad. Cambios de autorización deben reflejarse antes de entregar un paquete al proveedor. | PDR-004, PDR-012, QUALITY |
| BR-14 | Los criterios de evaluación y aprobación son configurables. El piloto usa configuración propia de la institución. | FR-04, PDR-005 |
| BR-15 | Cambiar el idioma de interfaz no modifica el idioma de una fuente ni la preferencia de aprendizaje ni reescribe el contenido original. | PDR-007 |
| BR-16 | Los datos y operaciones se limitan al usuario y espacio autorizados. Elegir un espacio, conocer un identificador o poseer una referencia no concede acceso adicional. | FR-07, PDR-001, PDR-006, QUALITY |
| BR-17 | WDL cuenta cada concepto distinto como máximo una vez por persona y semana definida, con evidencia válida de dominio. | PDR-013, KPI-010 |
| BR-18 | El acceso offline requiere disponibilidad local efectiva. Una referencia externa registrada no garantiza disponibilidad, permiso ni inclusión del original en un respaldo. | FR-06, PDR-012, PDR-015 |
