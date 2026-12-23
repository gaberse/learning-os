# Reglas de negocio

Las reglas derivan del [registro de decisiones](../product/PRODUCT_DECISIONS.md), el [PRD](../PRD.md), la [metodología](../LEARNING.md), [calidad](../QUALITY.md), el [ADR-0002](../adr/0002-ai-access.md) y las [métricas aprobadas](../product/SUCCESS_METRICS.md).

| ID | Regla | Fuente |
| --- | --- | --- |
| BR-01 | Procesar, publicar o consultar contenido no equivale a demostrar aprendizaje. Actividad completada, evidencia de aprendizaje y calificación se registran por separado. | FR-03, PDR-013, PDR-014, LEARNING |
| BR-02 | La revisión y aprobación explícita del estudiante son necesarias tanto para publicar una unidad completa como una parcial. Errores obligatorios de contrato o integridad bloquean ambas y preservan la publicación anterior. | PDR-009, PDR-016 |
| BR-03 | Recibir, publicar o reprocesar una revisión no altera la copia personal ni sus anotaciones; la nueva revisión se avisa por separado. | FR-01, PDR-002, PDR-010 |
| BR-04 | Cada revisión generada, propuesta asistida y aporte de tutoría conserva su procedencia. Se distinguen material oficial, declaraciones del docente, inferencias y contenido generado donde correspondan. | FR-01, PDR-004, PDR-008, LEARNING |
| BR-05 | La publicación parcial expone faltantes no bloqueantes e incertidumbre. Una referencia ausente, insuficiente o sin sustento semántico y las afirmaciones que dependen de ella permanecen sin verificar. Todo lo publicado integra los universos de KPI-001 y KPI-002 conforme a sus definiciones. | PDR-009, PDR-016, KPI-001, KPI-002, QUALITY |
| BR-06 | Una importación equivalente no duplica registros ni efectos. Se conserva identidad ante una revisión descriptiva. Una restauración exitosa exige igualdad de datos y relaciones esperados, sin extras, duplicados ni faltantes. | FR-02, FR-06, QUALITY, KPI-007, KPI-008 |
| BR-07 | Una fecha estimada, faltante o en conflicto permanece diferenciada de un plazo confirmado. Confirmar una tarea o un atributo no confirma los demás. | PDR-011, PDR-017, KPI-009 |
| BR-08 | Trabajo preparado, entrega confirmada, no entrega verificada y entrega indeterminada son estados distintos. Solo se cuenta una omisión con no entrega verificada y plazo confirmado vencido. Se conservan los conflictos. | FR-04, PDR-017, KPI-009 |
| BR-09 | La IA propone y el estudiante confirma. Conservar procedencia diferenciada de la evidencia oficial, la declaración explícita del docente y la confirmación manual del estudiante por atributo. Mostrar discrepancias e incertidumbre. | PDR-011, PDR-017 |
| BR-10 | El dominio requiere evidencia válida. Si nueva evidencia indica comprensión o retención insuficiente, se reevalúa el dominio, se conserva el historial y se recomienda repaso o práctica. La actividad sola o el tiempo de uso no acreditan dominio. | FR-03, PDR-013, PDR-018, KPI-010 |
| BR-11 | Ausencia de dato y cero observado tienen significados distintos. Un cociente con denominador cero se registra como no calculable. | KPI-001 a KPI-010, SUCCESS_METRICS |
| BR-12 | El MVP ofrece un flujo manual de IA sin API de pago obligatoria. La reconexión no autoriza envíos preparados y una suscripción de consumo no implica ejecución en segundo plano. | FR-05, PDR-004, PDR-012, ADR-0002 |
| BR-13 | Almacenar localmente, incluir en respaldos y transferir a IA requieren autorizaciones independientes. Al revocar, bloquear nuevas operaciones para ese propósito: dejar de ofrecer la copia para uso local, excluirla de futuros respaldos o retirar el contexto de los paquetes de transferencia, según el permiso afectado. Mantener los permisos independientes y señalar referencias inaccesibles. Revalidar antes de transferir. La aplicación no puede recuperar del proveedor copias ya transferidas por el solo hecho de revocar el permiso. | PDR-004, PDR-012, PDR-022, QUALITY |
| BR-14 | Los criterios de evaluación y aprobación son configurables. El piloto usa configuración propia de la institución. | FR-04, PDR-005 |
| BR-15 | Cambiar el idioma de interfaz no modifica el idioma de una fuente ni la preferencia de aprendizaje ni reescribe el contenido original. | PDR-007 |
| BR-16 | Los datos y operaciones se limitan al usuario y espacio autorizados. Elegir un espacio, conocer un identificador o poseer una referencia no concede acceso adicional. | FR-07, PDR-001, PDR-006, QUALITY |
| BR-17 | WDL cuenta un concepto distinto como máximo una vez por persona y semana con evidencia válida. Una reevaluación posterior conserva la semántica histórica de las métricas y la evidencia previa. | PDR-013, PDR-018, KPI-010 |
| BR-18 | El acceso offline requiere disponibilidad local efectiva. Una referencia externa registrada no garantiza disponibilidad, permiso ni inclusión del original en un respaldo. | FR-06, PDR-012, PDR-015 |
