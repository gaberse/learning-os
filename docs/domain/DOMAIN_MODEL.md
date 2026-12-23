# Modelo de dominio de Learning OS

**Estado:** documentación validada en la segunda revisión independiente de [LOS-005](https://github.com/gaberse/learning-os/issues/5). Parte de la [SRS v0.2 aprobada](https://github.com/gaberse/learning-os/blob/37a45e32f37e4b896d710d69c97cd3c1e98c62fb/docs/requirements/SRS.md), commit `37a45e32f37e4b896d710d69c97cd3c1e98c62fb`, y de las [decisiones del taller](DOMAIN_DECISIONS.md). La [SRS v0.3 aprobada](../requirements/SRS.md) incorpora C01–C06. Las inferencias y propuestas de arquitectura mantienen su clasificación.

- **Aprobado** significa decisión D o exigencia de la SRS citada. Las responsabilidades, tipos e identidades lógicas abajo son **inferencias de modelado** salvo cuando se identifique una relación aprobada.
- **Propuesta de arquitectura** identifica una posible frontera de consistencia. **Pendiente** identifica una definición que requiere aprobación, con responsable y condición en la [trazabilidad](DOMAIN_TRACEABILITY.md#decisiones-pendientes).
- E = Entity con continuidad de identidad. VO = Value Object por valor/contexto. V = vista o resultado derivado. R = relación con contexto propio, cuya materialización queda pendiente. Cardinalidades indican vínculos lógicos, no tablas, claves, contenedores ni servicios.

## Organización y conocimiento

| Concepto | Responsabilidad, tipo e identidad | Vínculos y propiedad | Fuente |
| --- | --- | --- | --- |
| Learner | E propuesta. Identidad lógica estable de la persona a quien se atribuyen trabajo, dominio, progreso y WDL. | En el modelo personal se propone 1 propietario Learner por Workspace y 0..* Workspace por Learner. La atribución no habilita operaciones sobre otro espacio. | D05.1/2, D07.1, RQ-M01-01, KPI-010 |
| Actor | Rol operativo con referencia lógica al responsable de la acción. Puede corresponder al Learner, a un evaluador o a un proceso documentado, según el caso. | Cada acción atribuida identifica 1 Actor. Relacionar con Learner solo cuando representa a esa persona. Un actor de registro o automatización no adquiere propiedad ni actúa como aprobador humano. | D05.3, D07.1/2, NFR-01/02, BR-02/16 |
| Workspace | E. Espacio de conocimiento e identidad del límite de autorización. | Contiene 0..* Course y conocimiento propio. Autorizar operación por Actor, alcance del espacio y restricciones, independientemente del Learner al que se atribuyan resultados. | D01.1, D07.1, FR-07, BR-16 |
| Course | E. Organización estable de estudio, incluso autodirigido. | Pertenece a 1 Workspace y agrupa 0..* Session. Institución y período son opcionales. | D01.1, PDR-001, RQ-M01-01/02 |
| Session | E. Unidad organizativa de captura y estudio. | Pertenece a 1 Course. Es origen de 0..* LearningUnit. Los temas ayudan a organizar, sin sustituir esa jerarquía. | D01.1, D03.2, AC-01-A, RQ-M02-01 |
| AcademicContext | VO propuesto. Institución y período opcionales, distinguibles del alumno y su espacio. | El curso puede carecer de ambos. Alcance de valores por curso o heredados del espacio pendiente. | D01.1, FR-07, PDR-001 |
| CourseProposal | E candidata. Borrador editable con procedencia por campo explícito, inferido o faltante. | En Workspace, precede a la creación confirmada de Course. Conserva origen del sílabo autorizado. | PDR-008, RQ-M01-02, AC-02-A/B |
| Concept | E. Significado estable a través de correcciones descriptivas. | De 1 Workspace. Se puede usar por 0..* cursos/sesiones mediante ContextualConceptUse, sin compartirlo entre espacios. | D01.2, FR-02, RQ-M05-01, BR-06 |
| ContextualConceptUse | R. Uso situado del concepto con fuentes, evidencias y objetivos pertinentes. | 1 Concept y 1 contexto Course/Session del mismo espacio por uso. Compartir solo la identidad conceptual no mueve evidencia entre contextos. | D01.2, D05.1, RQ-M05-02 |
| ConceptRelationProposal | E candidata. Propuesta tipada de equivalencia, sinonimia, traducción u otra relación, con procedencia y decisión. | Vincula conceptos del mismo Workspace. Los dos extremos y su tipo dan contexto. Una equivalencia rechazada sigue en el historial permitido. | D01.3, BR-04/06, AC-09-A |

## Fuentes, procesamiento y publicación

| Concepto | Responsabilidad, tipo e identidad | Vínculos y propiedad | Fuente |
| --- | --- | --- | --- |
| Source | E. Identidad lógica de una fuente, separada de copia o URL. | 1 Workspace, puede tener múltiples SourceUse y conserva identidades de sus versiones registradas. | D02.1/2, PDR-015, RQ-M02-01 |
| SourceUse | R. Relación de uso con procedencia y contexto. | 1 Source y 1 Course o Session del mismo espacio por uso. Puede identificar la versión usada cuando se conoce y conservar tema como contexto del vínculo. El tema no es padre organizativo de Course o Session. | D02.1/2, RQ-M02-01, AC-03-A |
| SourceVersion | E. Identifica el contenido de una revisión específica de Source. | 1 Source por versión. Retener identidad y trazabilidad cuando estén permitidas no garantiza conservar el material. | D02.2, NFR-04/11, RQ-M02-03 |
| SourceAccess | VO propuesto. Describe la copia gestionada o referencia externa y disponibilidad para un propósito. | Se asocia a SourceVersion. Puede haber varias vías de acceso y ninguna disponible. Registrar permiso y disponibilidad de forma distinguible. | D02.1/2, PDR-015/022, BR-18 |
| SourceReference | VO propuesto. Cita dirigida a una SourceVersion exacta con Locator cuando es conocido. | Se usa en Claim, revisión o evidencia. Una referencia no verificada o inaccesible puede mantenerse con estado explícito si está permitido. | D02.2/3, FR-01, BR-04/05 |
| Locator | VO. Página, sección, marca de tiempo u otra posición interpretable en una versión. | Su interpretación depende del contenido exacto. Reparar una referencia no redirige silenciosamente citas históricas. | D02.2/3, RQ-M02-03, AC-09-A |
| Claim | E candidata. Afirmación identificable dentro de una revisión para verificar su respaldo. | 0..* SourceReference. Cero referencias o soporte insuficiente puede aparecer en publicación parcial marcado como no verificado. Taxonomía y reutilización entre revisiones pendientes. | D02.3, PDR-016, BR-05, KPI-002 |
| ProcessingAttempt | E. Registra un intento y su procedencia, entradas autorizadas, proveedor, método y resultado. | Contexto de sesión y objetivo de unidad si se conoce. Puede fallar sin producir revisión. Un resultado puede aportar una candidata. | D03.1/3, RQ-M03-01/03, AC-05-A/B |
| LearningUnit | E. Identidad de la unidad, independiente del proveedor. | 1 Session de origen, 0..* CandidateRevision, 0..1 CurrentPublication. Otros vínculos con sesiones pasan por conceptos compartidos. | D03.1/2/3, RQ-M03-02 |
| CandidateRevision | E. Revisión identificable de la unidad con fuente, método, resultado de validación y procedencia. | 1 LearningUnit. Puede originarse manualmente o desde un intento asistido. Conserva SourceReference y dependencias de las versiones utilizadas. Una revisión modificada de forma material requiere validación y aprobación propias; el candidato aprobado queda identificado de forma inequívoca. | D02.2, D03.1/3, PDR-009/016, BR-02/04/05 |
| PublicationApproval | E candidata. Registra revisión aprobada por el estudiante, modalidad completa/parcial y contexto del acto. | 1 CandidateRevision exacta, 1 Learner titular y 1 Actor que corresponde a ese Learner actuando como estudiante autorizado. La aprobación se limita a la versión validada y no se reutiliza ante cambios materiales. | D03.3, BR-02, AC-06-A/B/C |
| CurrentPublication | V/R. Designación vigente de una revisión apta y aprobada. | Por LearningUnit, como máximo una revisión vigente. El historial autorizado de publicaciones previas se preserva. | D03.1/3, NFR-03, BR-02 |

## Cuaderno y aprendizaje

| Concepto | Responsabilidad, tipo e identidad | Vínculos y propiedad | Fuente |
| --- | --- | --- | --- |
| PersonalNotebook | E. Copia personal estable y editable por unidad en su contexto de estudiante. | 1 LearningUnit y 1 Learner propietario del contexto autorizado. Se propone 0..1 cuaderno por par Learner y LearningUnit. Conserva referencia a su revisión de origen y procedencia de incorporaciones. | D04.1, PDR-002/010, RQ-M04-02/03 |
| NoteBlock | E local propuesta. Fragmento identificable dentro de su revisión o cuaderno, con procedencia conservada al incorporar. | Mantener identidades locales y vínculo de derivación captable desde la copia; una incorporación apunta al fragmento y revisión de origen. Un bloque personal conserva autoría del estudiante y actor de edición. Su dependencia de fuentes, si existe, se anota por fragmento. | D04.1/3, FR-01, BR-03/04 |
| Annotation | E. Identidad, autor, contenido y contexto propios. | 1 Learner titular, 1 Actor autor y un vínculo contextual a unidad, concepto o fragmento por AnnotationAnchor. Puede mantenerse sin anclaje resoluble si se autoriza y reanclarse manualmente preservando identidad. | D04.2, RQ-M04-02/03, AC-07-A, AC-08-A |
| AnnotationAnchor | VO. Designación de un objetivo de anotación en contexto. | Puede quedar inválido sin que se pierda Annotation. Puede requerir nueva vinculación explícita. | D04.2, BR-03 |
| LearningObjective | E candidata. Resultado de aprendizaje perseguido en un contexto. | Puede relacionarse con uno o varios conceptos y actividades. Identidad y versionado del objetivo quedan pendientes. | D05.1/2, FR-03, RQ-M06-01/02 |
| LearningActivity | E candidata. Práctica de recuperación, tarjeta, ejercicio, autoexplicación o transferencia. | Puede tener 0..* LearningAttempt. Define la práctica propuesta y permite repetirla sin duplicar su identidad. | D05.1/2, PDR-013, RQ-M06-01 |
| LearningAttempt | E propuesta. Ejecución situada de una actividad, con identidad, modalidad, asistencia, fecha y datos temporales disponibles de inicio, cierre o pausa. | 1 LearningActivity, 1 Learner, 1 contexto autorizado por intento y 1 Actor de registro por operación atribuida. Admite 0..* LearningEvidence y estado incompleto sin evidencia válida. Ventanas y reglas de cómputo siguen pendientes. | D05.1/2, RQ-M06-01/04/05, KPI-003/004/005/006/010 |
| LearningEvidence | E. Trabajo o respuesta original, con identidad, fecha, contexto, actividad, concepto y objetivo según correspondan y resultado observable propio. | 1 LearningAttempt y Learner atribuido por el intento. Puede tener 0..* evaluaciones. Actor de registro y autor del trabajo se distinguen. Vincula versiones exactas de fuentes usadas cuando corresponda y esté permitido. | D02.2, D05.2/3, BR-10, AC-10-A |
| LearningEvaluation | E. Juicio determinista, asistido por IA o humano, incluida autoevaluación, con criterio, evaluador, resultado y correcciones. | 1 LearningEvidence y, a través de ella, 1 Learner evaluado. Se conserva Actor evaluador cuando corresponde y la procedencia del método automático o asistido. La autoevaluación corresponde al Learner. Una corrección conserva la historia autorizada sin modificar el original ni asumir prioridad del último juicio. | D05.3, PDR-013/018, RQ-M06-02 |
| MasteryAssessment | V. Estimación de dominio actual contextual a partir de evidencia válida. | 1 Learner en contexto de concepto/objetivo. No equivale a Grade. Progreso por LearningUnit y Session es derivado de evidencias sin duplicarlas. WDL atribuye por Learner, semana y concepto distinto, con la definición canónica. | D05.1/2, BR-01/10/17, KPI-010 |
| ReviewNeed | E. Necesidad programable, con motivo, contexto, fecha prevista y estado. | 1 Learner, contexto de aprendizaje y motivo. Mantiene historial de reajustes por evidencia y actor de reprogramación. Cambiar fecha no modifica dominio por sí solo. | D05.4, RQ-M06-03, AC-10-B/D |

## Gestión académica, autorización y portabilidad

| Concepto | Responsabilidad, tipo e identidad | Vínculos y propiedad | Fuente |
| --- | --- | --- | --- |
| AcademicAssessment | E. Evaluación académica sujeta a reglas, pesos, escalas y rúbricas configurables. | Curso/espacio autorizado. Vínculos con sesiones, conceptos o fuentes; asociaciones con obligaciones opcionales. | D06.1/2, FR-04, BR-14 |
| AcademicObligation | E. Compromiso o deber académico con atributos, estado y procedencia. | Puede existir sin AcademicAssessment ni Grade. Se vincula a 0..* PreparationTask cuando aplique. Cardinalidad de asociaciones con evaluaciones pendiente. | D06.1/2, PDR-011/017, RQ-M08-02/03 |
| PreparationTask | E. Trabajo personal para preparar una entrega o actividad. | Puede vincularse a una obligación manteniendo identidad y avance propios. Marcarla lista no acredita entrega. | D06.1/3, BR-08, AC-13-A |
| AcademicAttributeRecord | E candidata. Afirmación por atributo con valor, fecha, procedencia, vigencia y evidencia. | Para obligación o evaluación. Conserva registros en conflicto e historial de correcciones. | D06.2, PDR-017, BR-07/09, AC-12-B |
| AcademicProposal | E candidata. Detección por IA con atributos propuestos que espera revisión. | Confirmación del estudiante puede originar una obligación. Cada atributo se confirma por separado. | D06.2, PDR-011, RQ-M08-02, AC-12-A/B |
| ComplianceEvidence | E. Declaración, comprobante o corrección sobre entrega, con identidad, fecha y procedencia. | Relaciona 1 obligación en esta propuesta. Puede coexistir con evidencia contradictoria. | D06.3, BR-08/09, AC-13-A/B |
| ComplianceStatus | V. Estado de cumplimiento derivado de registros válidos. | Obligación y corte de revisión. No deducir de PreparationTask ni de Grade. | D06.3, PDR-017, KPI-009 |
| Grade | E. Resultado académico con identidad, fecha, procedencia e historial. | Pertenece al contexto evaluado. Relación exacta con evaluaciones e intentos pendiente. No sustituye evidencia de entrega ni de dominio. | D06.3, FR-04, RQ-M08-01/03 |
| WorkspacePolicy / ContentRestriction | Reglas de alcance general o específico. Su clasificación E/VO depende de versionado y consentimiento pendientes. | WorkspacePolicy rige su espacio. ContentRestriction refiere contenido o derivación en ese espacio y puede restringir un permiso general. | D07.1/2/3, PDR-022, BR-13/16 |
| PurposeAuthorization | VO de decisión contextual propuesta. Determina permiso aplicable a actor, contenido, propósito y momento. | Por operación vincula 1 Actor con Workspace, Learner titular del contexto y contenido/propósito aplicable. LocalStorage, Backup y AITransfer son permisos independientes. No se autoriza si no hay decisión determinable. Retención limita contenido e historia. | D07.2/3, NFR-02, QS-02 |
| ContextPackage | E candidata. Material seleccionado para procesamiento o tutoría con procedencia y autorización revalidable. | Ligado a su contexto. Puede prepararse localmente y revisarse después. La reconexión no autoriza entrega automática. | D07.2/3, PDR-004/012/022, BR-12/13 |
| BackupManifest | VO propuesto. Describe identidades, relaciones y valores esperados de un respaldo permitido. | Referencia a un Workspace y propósito Backup. Permite comparar resultado de restauración completo, sin extras. | D07.1/2, FR-06, BR-06/13/18, AC-15-C |

## Procedencia y dependencias de derivados

**Inferencia lógica.** Una ProvenanceLink conecta un resultado con un origen identificable y su revisión exacta cuando corresponda. Por vínculo hay un origen y un derivado o contexto de afirmación. Una salida puede tener varios orígenes. Se conserva la procedencia permitida, incluido tipo de vínculo y autoría cuando sea relevante.

| Tipo propuesto | Ejemplo y significado |
| --- | --- |
| Reference | Claim apunta mediante SourceReference a SourceVersion y Locator. La cita no copia el original ni certifica respaldo. |
| ManagedCopy | El acceso gestionado corresponde a una versión exacta. La copia física no cambia identidad de Source y exige permiso para el propósito. |
| Transformation | CandidateRevision o NoteBlock generado deriva de versiones utilizadas por el intento y conserva su procedencia. Claim distingue qué referencias aportan sustento a su afirmación. |
| Incorporation | El NoteBlock personal identifica el fragmento y CandidateRevision exactos incorporados, la operación explícita y su Actor. La edición ulterior no sustituye el vínculo histórico permitido. |
| PersonalAuthorship | NoteBlock o Annotation de autoría propia identifica Actor autor y Learner titular. Puede coexistir con referencias o incorporaciones en el mismo PersonalNotebook, con atribuciones diferenciadas. |

Ante una restricción o revocación, localizar candidatos afectados por la versión exacta y los vínculos alcanzables autorizados, incluidos los fragmentos dentro del cuaderno. Evaluar finalidad y retención por contenido en su contexto. Un vínculo identifica una dependencia para reevaluar, sin propagar automáticamente restricciones a todo derivado. La disponibilidad se consulta por separado. Bloquear la operación si el permiso no puede determinarse. Conservar únicamente contenido y metadatos autorizados, aun cuando una relación ya no pueda mostrarse. La supresión, propagación y las decisiones técnicas quedan para LOS-006, LOS-010 y LOS-011.

## Límites de consistencia propuestos

- **Publicación por LearningUnit.** Aprobación de una revisión específica y cambio de publicación vigente forman una decisión consistente. La versión anterior permanece visible si falla. Es candidato a agregado lógico, sin imponer dónde vive ProcessingAttempt ni cómo se persiste.
- **Edición por PersonalNotebook.** Consistencia de copia y procedencia al incorporar explícitamente. La llegada de una revisión generada no participa en esa edición. Las anotaciones se identifican por separado, incluso si su anclaje requiere reparación.
- **Fuente e historial.** SourceVersion mantiene identidad bajo Source y las citas históricas apuntan a la versión usada. Reutilizar la fuente por curso no duplica el contenido ni hace copropietario al curso. Equivalencia, atomicidad de importación y recuperación quedan para contratos y persistencia.
- **Trabajo y evaluación.** LearningEvidence conserva el original aunque una evaluación sea corregida. La proyección de dominio se puede recalcular respetando la historia. En gestión académica, propuestas, obligación, calificación y evidencias mantienen fronteras lógicas distintas. La precedencia requiere aprobación.
- **Workspace** es frontera de aislamiento aprobada. El tamaño del workspace no justifica un agregado único. La política debe comprobarse al operar con un elemento y sus restricciones, incluidas dependencias derivadas.

Learner y Actor son distinciones lógicas para propiedad y atribución. No requieren cuentas remotas, colaboración ni selección de autenticación. Estas agrupaciones señalan invariantes de consistencia. La aprobación de agregados y límites técnicos queda para Arquitectura. Los siete temas del taller no implican siete bounded contexts.

Consulta el [lenguaje ubicuo](UBIQUITOUS_LANGUAGE.md), las [reglas y casos](DOMAIN_INVARIANTS.md), los [ciclos](DOMAIN_LIFECYCLES.md), los [diagramas](DOMAIN_DIAGRAMS.md) y la [trazabilidad y pendientes](DOMAIN_TRACEABILITY.md).
