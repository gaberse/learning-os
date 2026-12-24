# Decisiones de producto

La Product Owner aprobó PDR-001 a PDR-007 para [LOS-002](https://github.com/gaberse/learning-os/issues/2). Estas decisiones acotan la experiencia y el orden de entrega del producto. Las decisiones técnicas se mantienen en sus ADR o spikes.

| ID | Decisión aprobada | Aspectos pendientes |
| --- | --- | --- |
| PDR-001 | Admitir espacios académicos y autodirigidos desde el primer uso, con institución y periodo académicos opcionales. | Detalle de campos y flujos. |
| PDR-002 | Conservar revisiones de los apuntes generados por IA y ofrecer una copia personal editable. Reprocesar conserva las ediciones y anotaciones personales sin sobrescribirlas silenciosamente. | Interacción y almacenamiento de revisiones. |
| PDR-003 | Priorizar web de escritorio y web adaptable en el MVP. Las aplicaciones móviles React Native quedan para incrementos posteriores. | La selección móvil posterior y sus condiciones se registran en [ADR-0001](../adr/0001-mobile-framework.md). |
| PDR-004 | Incluir tutoría contextual durante el estudio además del procesamiento de materiales. Mantener BYOAI Subscription y un flujo manual sin API de pago obligatoria. | Condiciones de las integraciones opcionales. [ADR-0002](../adr/0002-ai-access.md) |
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

## Decisiones aprobadas en Product Workshop 02

La Product Owner aprobó PDR-016 a PDR-022 para la remediación de LOS-004. La [SRS](../requirements/SRS.md) registra su aplicación y las decisiones delegadas.

| ID | Decisión aprobada | Aspectos pendientes |
| --- | --- | --- |
| PDR-016 | Permitir publicaciones completas y parciales con revisión y aprobación explícita del estudiante. Una unidad parcial declara faltantes e incertidumbre. Los errores de validación o integridad bloquean la publicación. Las afirmaciones y referencias sin sustento permanecen sin verificar. Aplican el contrato obligatorio y los denominadores de KPI-001 y KPI-002. | Campos obligatorios, clasificación de faltantes y revisión semántica. |
| PDR-017 | Aceptar evidencia oficial, declaraciones explícitas del docente y confirmación manual del estudiante con procedencia diferenciada. Confirmar un atributo de forma independiente y conservar conflictos e incertidumbre. Distinguir fechas confirmadas, estimadas, faltantes o en conflicto, trabajo preparado, entrega confirmada, no entrega verificada y entrega indeterminada. La evidencia faltante no acredita omisión. | Evidencia por atributo, conciliación de conflictos y corte del piloto. |
| PDR-018 | Reevaluar el dominio cuando nueva evidencia indique retención o comprensión insuficiente, preservar evidencia e historial y recomendar repaso o práctica. Distinguir actividad, evaluación, dominio y retención. Mantener la definición de WDL y la semántica histórica. | Estados, algoritmos, rúbricas y umbrales. |
| PDR-019 | Adoptar WCAG 2.2 nivel AA como objetivo obligatorio de accesibilidad del MVP. La conformidad requiere evaluación manual y automatizada en el alcance acordado. | Acordar alcance y ejecutar auditoría. |
| PDR-020 | Combinar urgencia académica y necesidad de aprendizaje en el panel, explicar cada prioridad y distinguir fechas confirmadas, ventanas estimadas, revisiones pendientes, necesidades de estudio y tareas propuestas. | Orden e interacción en LOS-012 y especificaciones de dominio. |
| PDR-021 | Exigir aprobación de cargas, entornos, datos y umbrales medidos tras spikes representativos y verificación satisfactoria para aceptar el MVP. | Medir, proponer y aprobar umbrales y perfiles. |
| PDR-022 | Separar autorización para almacenamiento local, respaldo y transferencia a IA. Revalidar antes de transferir, gestionar revocación e indisponibilidad y dejar claro el límite de la revocación sobre datos ya transferidos al proveedor. | Controles, almacenamiento y contratos en LOS-006, LOS-010 y LOS-011. |

## Decisiones de alcance aprobadas en LOS-005

La Product Owner aprobó la opción B para C01–C06. La [trazabilidad de alcance](../domain/DOMAIN_TRACEABILITY.md#alcance-funcional-aprobado) enlaza cada decisión con su requisito anterior, el incremento y su aceptación candidata.

| ID | Origen | Alcance aprobado | Exclusiones y pendientes |
| --- | --- | --- | --- |
| PDR-023 | C01 | Reutilización manual de conceptos, sugerencias de equivalencia durante procesamiento, confirmación o rechazo, sinónimos y traducciones básicos. Conservar fuentes, contextos e historial y mantener el flujo manual sin API de pago. | Sin fusiones automáticas, motor semántico avanzado, grafo avanzado ni servicios adicionales de IA obligatorios. |
| PDR-024 | C02 | Consultar revisiones previas y nuevas, incorporar fragmentos explícitamente con procedencia, preservar ediciones y anotaciones e identificar y reanclar manualmente las inválidas. | Sin reconciliación avanzada, resolución automática de conflictos ni reubicación por IA. Anclaje técnico pendiente. |
| PDR-025 | C03 | Múltiples evaluaciones por evidencia, correcciones trazables, reevaluación con evidencia válida, recomendaciones adaptativas y reprogramación manual. Cambiar fecha no cambia el dominio. | Sin arbitraje automático entre modelos, optimización predictiva avanzada ni múltiples proveedores obligatorios. Algoritmos, rúbricas, umbrales y discrepancias pendientes. |
| PDR-026 | C04 | Evaluaciones y ponderaciones configurables, obligaciones calificadas o no y vinculadas o independientes, tareas personales, fechas y estados diferenciados, cumplimiento con evidencia. | Sin gestión de equipos, dependencias avanzadas ni LMS automático. KPI-009 conserva su universo. |
| PDR-027 | C05 | Identidad e historial de fuentes, versión exacta, permisos independientes de almacenamiento, respaldo y transferencia, dependencias de derivados, revalidación previa, revocación por propósito y conservación solo autorizada. Bloquear operaciones con autorización indeterminada. | Disponibilidad, autorización y retención se evalúan por separado. Sin garantía de versiones externas ni recuperación retroactiva, gobernanza empresarial, clasificación avanzada o automatización compleja de retención. Mecanismos de seguridad y eliminación pendientes. |
| PDR-028 | C06 | Workspace → Course → Session con institución y período opcionales. Cero, una o varias unidades por sesión, creación manual o asistida, fuentes con contexto temático por curso o sesión y conceptos reutilizables en el workspace. Navegar y consultar progreso por unidad y sesión. | Sin jerarquías arbitrarias, múltiples padres ni carpetas ilimitadas. No duplicar sesiones, evidencia ni denominadores. Operación de sesión procesada, agregación y navegación pendientes. |

## Estrategia multiplataforma

| ID | Decisión aprobada | Aspectos pendientes |
| --- | --- | --- |
| PDR-029 | Web, escritorio instalable y móvil. MVP web primero con React y TypeScript. Escritorio y móvil son incrementos posteriores sin orden relativo. Núcleo TypeScript independiente de plataforma y reutilización de la interfaz web en escritorio cuando sea viable. Mantener local-first, Modular Monolith, Clean Architecture y Ports & Adapters. El recorrido base opera sin backend obligatorio ni sincronización automática. | La Product Owner seleccionó Community CLI para móvil en [ADR-0001](../adr/0001-mobile-framework.md), con revisión de Arquitectura aprobada con condiciones y validación experimental incompleta. La implementación y la liberación móvil no están autorizadas y se siguen en [#20](https://github.com/gaberse/learning-os/issues/20). El framework de escritorio se evaluará por separado en [#21](https://github.com/gaberse/learning-os/issues/21). |

## Acceso a IA y público inicial

La Product Owner aprobó PDR-030 a PDR-035 el 24 de diciembre de 2026 para [LOS-008](https://github.com/gaberse/learning-os/issues/8) y [LOS-009](https://github.com/gaberse/learning-os/issues/9). Precisan PDR-004 sin sustituirla. Tras las pruebas aprobó también la estrategia de [ADR-0002](../adr/0002-ai-access.md), con revisión de Arquitectura aprobada con ajustes menores. Los resultados y límites están en el [informe](../evidence/los-008-009/INFORME.md).

| ID | Decisión aprobada | Aspectos pendientes |
| --- | --- | --- |
| PDR-030 | El intercambio manual con ChatGPT y Claude es la única vía de acceso a IA obligatoria del MVP. Las integraciones automáticas son opcionales y dependen de su viabilidad técnica, seguridad, elegibilidad y autorización del proveedor. El recorrido base no exige API de pago ni backend. El intercambio manual no representa necesariamente la experiencia definitiva: se quieren ofrecer integraciones directas con ChatGPT y Claude que aprovechen suscripciones existentes cuando esté permitido. | Contratos y skills en [LOS-011](https://github.com/gaberse/learning-os/issues/11). Sign in with ChatGPT y MCP local quedan opcionales condicionados, sin compromiso de implementación. |
| PDR-031 | Ejecutar pruebas de concepto de intercambio manual, Sign in with ChatGPT y MCP local mediante Claude Desktop, con datos sintéticos. La integración mediante Claude Code CLI con la suscripción del usuario espera una aclaración oficial de Anthropic. | Pruebas ejecutadas salvo Claude Code CLI, que sigue pendiente. Costos sin verificar. |
| PDR-032 | Investigar licencia, modelo comercial y distribución antes de decidir. El carácter público del repositorio no equivale a una licencia open source. | Investigación documental entregada. Decisión de la Product Owner pendiente. |
| PDR-033 | Decidir después de las pruebas si se incorpora un puente local opcional o se espera al escritorio. Se mantiene web primero, sin puente local obligatorio. | Pruebas disponibles y decisión pendiente. No inicia [#21](https://github.com/gaberse/learning-os/issues/21). |
| PDR-034 | Preparar una consulta oficial a Anthropic sobre el uso de Claude Code con las suscripciones de los usuarios. La Product Owner la revisa y la envía. | Anthropic respondió con condiciones generales: binario oficial sin modificar, autenticación del propio usuario y sin gestionar ni intermediar credenciales de suscripción. No confirmó el uso no interactivo de Learning OS, la redistribución del binario ni el efecto futuro de `--bare`. La Product Owner solicitó una aclaración específica. Estado: AWAITING ANTHROPIC CLARIFICATION. No hay autorización formal específica para `claude -p`. |
| PDR-035 | El público inicial del MVP son estudiantes adultos de 18 años o más. No se diseñan todavía recorridos para menores. | Condiciones para otros públicos. |

## Persistencia y protección de datos

La Product Owner aprobó PDR-036 a PDR-041 el 24 de diciembre de 2026 para [LOS-010](https://github.com/gaberse/learning-os/issues/10), con veredicto de Arquitectura aprobado con condiciones de adopción. Las condiciones, responsables y momentos están en [ADR-0003](../adr/0003-local-first-storage.md#condiciones-de-adopción).

| ID | Decisión aprobada | Aspectos pendientes |
| --- | --- | --- |
| PDR-036 | IndexedDB con Dexie es la dirección tecnológica condicionada para la persistencia web del MVP. No determina los adaptadores de almacenamiento nativos. | Condiciones del ADR, navegadores reales, integridad, recuperación, protección de datos y presupuestos de rendimiento. |
| PDR-037 | Soportar copias gestionadas y referencias externas. Una referencia no garantiza disponibilidad, autorización, respaldo ni recuperación del original. Precisa PDR-015. | Tamaño máximo y política de vídeo. 250 MB es solo una hipótesis experimental. |
| PDR-038 | iCloud Drive y Google Drive pueden usarse como destinos opcionales de respaldos manuales. El núcleo local no exige cuenta cloud. No se adopta una base activa dentro de carpetas sincronizadas. | Integración directa sin validar. Frecuencia del aviso de respaldo en UX. |
| PDR-039 | Chrome, Safari y Firefox son los navegadores objetivo del MVP web. WebKit de Playwright no equivale a Safari real. | Versiones mínimas, perfiles de dispositivos y compatibilidad con Edge. |
| PDR-040 | Contar con un modelo de amenazas y mecanismos verificables de protección de datos locales y respaldos **antes de usar información académica real**. No basta con el cifrado del sistema operativo ni con el aislamiento lógico de la aplicación. Debe considerar dispositivo bloqueado y desbloqueado, otros procesos, perfil y sesión del navegador, claves y su recuperación, respaldos, revocación, retención y eliminación, y asistentes externos. | Política final de protección, cifrado, desbloqueo y recuperación en [LOS-013](https://github.com/gaberse/learning-os/issues/13). La frase de paso y el código de recuperación son viables en el experimento, no una política aprobada. TH-13 sigue abierto. |
| PDR-041 | Diferir la validación del almacenamiento nativo móvil a [#24](https://github.com/gaberse/learning-os/issues/24), fuera de Sprint 0 y coordinada con [#20](https://github.com/gaberse/learning-os/issues/20). El criterio original de LOS-010 sobre web y móvil permanece PARTIAL. | Los riesgos compartidos que afecten al MVP web no pueden diferirse solo como riesgos móviles. |

## Iniciativa futura: Learning OS Cloud

La Product Owner expresó el 24 de diciembre de 2026 la intención de explorar servicios cloud opcionales de pago. Es una dirección conceptual, **local-first con servicios SaaS**, posterior al núcleo del MVP. No amplía el alcance aprobado del MVP ni resuelve PDR-032.

| Tema | Estado |
| --- | --- |
| Backend propio, identidad y cuentas | Por investigar |
| Respaldos automáticos, sincronización multidispositivo y almacenamiento remoto | Por investigar |
| Suscripciones y entitlements | Por investigar |
| Seguridad y aislamiento cloud | Por investigar |
| Economía unitaria y sostenibilidad comercial | Por investigar |

- El núcleo local conserva su autonomía. La sincronización y los servicios premium podrán depender de un backend.
- AWS Cognito, S3, DynamoDB, Lambda y API Gateway o AppSync son candidatos de investigación, no tecnologías aprobadas.
- Los puertos y adaptadores, la identidad estable, el versionado, los permisos y la separación de responsabilidades deben permitir añadir adaptadores remotos.
- [LOS-013](https://github.com/gaberse/learning-os/issues/13) sitúa la iniciativa en el roadmap posterior al MVP. Su inicio requiere una decisión y un ADR propios.

## Aprobación de las métricas

La Product Owner aprobó explícitamente KPI-001 a KPI-010 para LOS-002. Aprobó Weekly Demonstrated Learning (WDL) como métrica principal del producto y dispuso establecer líneas base para WDL y eficiencia de estudio antes de fijar metas numéricas. Los métodos de cálculo siguen sujetos a especificación. Consulta el [registro canónico de métricas](SUCCESS_METRICS.md).

## Procesamiento de aprendizaje y skills

Producto y Arquitectura aprobaron D01–D10 para [LOS-011](https://github.com/gaberse/learning-os/issues/11). Los IDs de taller se limitan a LOS-011. Los PDR son los identificadores de producto permanentes. El [contrato experimental](../contracts/learning-processing/SPECIFICATION.md) registra su aplicación y verificación.

| ID | Taller | Decisión aprobada |
| --- | --- | --- |
| PDR-042 | D01 | Separar contexto autorizado, solicitud y candidata versionados. Mantener expediente de importación y reporte locales. Intento, recibo, candidata, revisión, aprobación, publicación, cuaderno y evidencia tienen responsabilidades independientes. |
| PDR-043 | D02 | Evaluar JSON Schema 2020-12 como perfil canónico local, con catálogo, versiones, compatibilidad, migración, límites y diagnósticos. Las proyecciones de proveedor se subordinan al contrato. |
| PDR-044 | D03 | Skill portable declarativa, manifiesto de Learning OS, instrucciones, referencias, idiomas, recursos, fixtures y rúbrica. Sin ejecución remota de scripts en el perfil inicial. Las guardas siguen en la aplicación. |
| PDR-045 | D04 | Toda unidad publicable incluye alcance, objetivos, Cornell, conceptos, síntesis, recuperación, procedencia, cobertura, faltantes e incertidumbres. La insuficiente es borrador. Los ejercicios y sus respuestas modelo son material de estudio. |
| PDR-046 | D05 | Publicación completa o parcial requiere contrato válido, mínimo suficiente, permisos, dependencias y aprobación exacta de modalidad y revisión. Faltantes y conflictos visibles. Excluir contenido restringido exige nueva revisión. Preservar KPI-001 y KPI-002. |
| PDR-047 | D06 | Separar procedencia de sustento. Identificar afirmaciones que requieren revisión semántica y conservar versiones, localizadores, contradicciones y límites de extracción. |
| PDR-048 | D07 | Conservar original y transformaciones autorizados. Aceptar JSON íntegro o un bloque inequívoco y evaluar el envoltorio observado. Rechazar ambigüedad, alteración silenciosa y correlación ajena. Retención definitiva sujeta a ADR-0003 y LOS-013. |
| PDR-049 | D08 | Un importador local compartido, con validaciones separadas, identidades locales, reimportación idempotente y revalidación ante cambios materiales. Preservar la vigente y el trabajo personal autorizado ante fallo. |
| PDR-050 | D09 | Protocolo E1–E7 con materiales sintéticos y comparación manual de ChatGPT y Claude. Integraciones, cuentas personales, datos reales y cargos quedan fuera del experimento. |
| PDR-051 | D10 | Contratos independientes de motores, plataformas, asistentes e infraestructura. Preservar identidad, historial, permisos y posibilidad futura de sincronización. Learning OS Cloud permanece posterior al MVP Core, pendiente en LOS-013. |
