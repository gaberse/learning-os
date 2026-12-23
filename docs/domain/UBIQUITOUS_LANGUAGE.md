# Lenguaje ubicuo

Usar estos nombres canónicos en inglés con el significado español indicado. Los alias sirven para reconocer el lenguaje previo. El [modelo lógico](DOMAIN_MODEL.md) contiene clasificación, propiedad y cardinalidades propuestas. Los [ciclos](DOMAIN_LIFECYCLES.md) explican los términos de estado.

| Término canónico | Significado y uso |
| --- | --- |
| Learner, Actor | Persona titular de trabajo y resultados, y rol operativo que realiza o registra una acción. La identidad de una persona puede coincidir con la del actor humano correspondiente. Atribución y autorización son verificaciones distintas. |
| Workspace, Course, Session | Espacio, curso y sesión de contenido en la jerarquía D01.1. Una sesión de estudio o un intento de procesamiento carece de la identidad de Session por sí mismo. |
| AcademicContext, CourseProposal | Datos opcionales de institución/período y propuesta de curso editable. La propuesta no equivale a un curso confirmado. |
| Concept, ContextualConceptUse, ConceptRelationProposal | Significado estable, uso situado y propuesta de relación. Un sinónimo o traducción es evidencia posible, no identidad automática. |
| Source, SourceVersion, SourceUse | Fuente lógica, versión exacta y uso situado. Una versión puede dejar de estar disponible sin que eso cambie la fuente citada. |
| SourceAccess, SourceReference, Locator | Vía de acceso al contenido, referencia a una versión y ubicación citada en ella. Ninguno certifica por sí mismo respaldo semántico. |
| ProvenanceLink | Vínculo tipado de cita, copia, transformación, incorporación o autoría propia. Señala dependencias para reevaluar permisos por finalidad, sin transmitir restricciones automáticamente. |
| Claim | Afirmación de una revisión, verificable si requiere y posee sustento suficiente. Diferenciar material oficial, declaración docente y contenido generado. |
| ProcessingAttempt | Intento situado de procesamiento. Se usa para precisar el nombre histórico ProcessingRun. |
| LearningUnit, CandidateRevision | Unidad estable de origen y revisión candidata de esa unidad. El proveedor y los intentos aportan procedencia, no identidad de unidad. El nombre histórico NotebookRevision se desambigua entre revisión generada y cuaderno editable. |
| PublicationApproval, CurrentPublication | Aprobación humana específica y designación de la revisión publicada vigente, respectivamente. Publicación parcial conserva faltantes e incertidumbres. |
| PersonalNotebook, NoteBlock | Cuaderno editable y fragmento identificable. Incorporar un fragmento preserva procedencia y es una acción distinta de publicar una revisión. |
| Annotation, AnnotationAnchor | Anotación con identidad propia y su vínculo a un fragmento, concepto o unidad. «Requiere vinculación» describe el anclaje, no la desaparición del contenido. |
| LearningObjective, LearningActivity | Resultado perseguido y práctica. Flashcard y Exercise son tipos de actividad para este vocabulario, sin fijar todavía su estructura. |
| LearningAttempt | Ejecución situada, repetible y atribuida a un Learner. Puede quedar incompleta y no producir evidencia válida. La asistencia, modalidad y datos temporales no convierten práctica en dominio. |
| LearningEvidence, LearningEvaluation | Trabajo original aportado y juicio que lo valora. Precisar si «evidencia de dominio» se refiere al trabajo, a su evaluación válida o al resultado derivado. MasteryEvidence es el nombre histórico de esa zona. |
| MasteryAssessment, ReviewNeed | Estimación actual de dominio y necesidad de repaso. Usar ReviewNeed para la necesidad programable y aclarar si el nombre histórico ReviewEvent se refiere a necesidad, intento o resultado. Terminar un repaso no demuestra dominio automáticamente. |
| AcademicAssessment, AcademicObligation, PreparationTask | Evaluación, obligación y trabajo personal de preparación. Los alias históricos Assessment y Task requieren calificar el significado. Una obligación sin examen ni calificación sigue siendo una obligación. |
| AcademicProposal, AcademicAttributeRecord | Detección pendiente de confirmación y evidencia por atributo. La procedencia de un valor vigente y la de un valor en conflicto se conservan. |
| ComplianceEvidence, ComplianceStatus, Grade | Comprobante/declaración/corrección verificable, estado derivado de cumplimiento y calificación. «Listo», «entregado», «no entrega verificada» e «indeterminado» tienen significados distintos. |
| WorkspacePolicy, ContentRestriction, PurposeAuthorization | Política general, restricción específica y decisión efectiva por finalidad. Autorización y disponibilidad se expresan por separado. |
| ContextPackage, BackupManifest | Selección preparada para procesamiento/tutoría y conjunto esperado para verificar un respaldo autorizado. El paquete listo no equivale a transferido. |
| Weekly Demonstrated Learning (WDL) | KPI-010. Conceptos distintos con evidencia válida de dominio por estudiante y semana. Distinguir resultado observado, corte y cobertura; una actividad sola no suma WDL. |

Las equivalencias del vocabulario son propuestas de nomenclatura del modelo. Autorización, relaciones y estados siguen sujetos a las [decisiones aprobadas](DOMAIN_DECISIONS.md) y a sus [preguntas abiertas](DOMAIN_TRACEABILITY.md#decisiones-pendientes).
