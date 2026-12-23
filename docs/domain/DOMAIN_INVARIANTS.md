# Invariantes y casos de consistencia

Los BR, PDR y KPI referenciados se conservan en la [SRS y línea base](../requirements/SRS.md). Los identificadores IC son ejemplos documentales nuevos. Describen un resultado esperado con datos sintéticos, sin afirmar ejecución de pruebas.

## Invariantes del modelo

| Regla | Condición que debe mantenerse | Origen |
| --- | --- | --- |
| Identidad y contexto | Todo Course tiene un espacio y toda Session tiene un curso. Institución y período no son obligatorios. Compartir Concept o Source dentro del espacio no cambia su identidad ni implica transferencia de dominio. | D01.1/2/3, D02.1, FR-02/07, BR-06/16 |
| Versión y respaldo semántico | Un hecho citado conserva versión exacta y localizador disponible. Contextos y procedencia se conservan según autorización. Un contenido inaccesible no se sustituye por una versión nueva ni se da por verificado automáticamente. | D02.2/3, BR-04/05/18, KPI-002 |
| Cambio de publicación | Solo la aprobación humana de una revisión apta cambia la vigente. Parcial y completa requieren validación. Faltantes y afirmaciones sin respaldo no alteran los denominadores definidos. | D03.1/2/3, BR-02/05, KPI-001/002 |
| Propiedad de ediciones | Nuevas revisiones preservan cuaderno y anotaciones. Incorporación explícita mantiene procedencia. Perder anclaje no obliga a perder la anotación si está permitido. | D04.1/2/3, BR-03/04 |
| Evidencia y dominio | Evaluación no reescribe original. Dominio y progreso se derivan de evidencia válida y no de procesamiento, actividad o calificación. La reevaluación conserva historia y semántica histórica de WDL. | D05.1/2/3/4, BR-01/10/11/17, KPI-003/004/005/006/010 |
| Académico | Obligación, preparación, entrega y calificación son distintos. Confirmar por atributo con procedencia. Un plazo estimado o falta de evidencia no acredita omisión. | D06.1/2/3, BR-07/08/09/14, KPI-009 |
| Aislamiento y finalidad | Workspace delimita acceso. Local, respaldo y transferencia son autorizaciones distintas, subordinadas a restricciones. Revocar bloquea el uso afectado y solo se conserva material permitido. | D07.1/2/3, BR-12/13/16/18, NFR-01/02/05 |
| Integridad y representación | Reimportación equivalente no duplica. Restaurar exige exactitud de registros, valores y relaciones, incluso con 100 % del conjunto esperado recuperado. Locale, idioma de origen y de aprendizaje permanecen separados. | BR-06/15, FR-06, NFR-04/06/10, KPI-007/008 |

## Casos verificables de revisión

| Caso | Elementos y condición | Resultado esperado | Trazabilidad |
| --- | --- | --- | --- |
| IC-01 Fuente reutilizada | Source, SourceUse, dos cursos y sesiones del mismo Workspace. | Una identidad lógica con vínculos de uso y contexto diferenciados. | D01.1, D02.1, BR-06/16, AC-03-A |
| IC-02 Versión nueva | SourceVersion original citada y versión posterior. | Evidencia y citas históricas conservan versión exacta. La original puede estar inaccesible. | D02.2/3, BR-04/05/18, AC-09-A |
| IC-03 Referencia caída | SourceAccess externa queda inaccesible durante preparación offline. | Informar estado, excluir bytes no disponibles y no asumir copia ni respaldo. | D02.2, D07.3, BR-13/18, AC-03-B, AC-11-B |
| IC-04 Dos proveedores | ProcessingAttempt por proveedor para la misma LearningUnit. | Mantener una unidad y las candidatas según resultado y equivalencia, con procedencia por intento. Comparar identidad lógica y comprobar que vigente no cambia sin aprobación. | D03.1/2/3, BR-02/04/06, AC-05-A |
| IC-05 Actualización inválida | CurrentPublication válida y tentativa bloqueada por contrato. | Conservar publicación previa y estado de fallo. No atribuir aprendizaje al intento. | D03.3, BR-01/02, AC-06-B |
| IC-06 Parcial aprobada | CandidateRevision válida con omisión no bloqueante y Claim sin sustento. | Aprobación explícita permite publicar parcial con faltantes visibles. Cuenta en KPI-001 y las afirmaciones que requieren respaldo permanecen en KPI-002. | D02.3, D03.3, BR-02/05, AC-06-C, KPI-001/002 |
| IC-07 Revisión y notas | PersonalNotebook editado, Annotation y revisión nueva aprobada. | Llegada y publicación no sobrescriben. Incorporar un fragmento posterior requiere acción y referencia a su revisión. | D04.1/3, BR-03, AC-08-A |
| IC-08 Anclaje roto | AnnotationAnchor apunta a fragmento que ya no se puede resolver. | Mantener identidad y contenido permitido, señalar que requiere vinculación y no enlazar por parecido. | D04.2, BR-03, AC-07-A |
| IC-09 Nombre igual | Concepts homónimos con significados distintos en un Workspace. | Dos identidades. Compartir nombre o curso no demuestra equivalencia ni transferencia. | D01.2, D05.1, BR-06/10, AC-09-A |
| IC-10 Equivalencia rechazada | ConceptRelationProposal entre dos Concepts del mismo espacio. | Seguir separados, preservar origen y rechazo permitido. No inferir equivalencia futura automática. | D01.3, BR-04/06, RQ-M05-01/02 |
| IC-11 Juicio de IA incorrecto | LearningEvidence original y LearningEvaluation asistida con error señalado. | Conservar respuesta y juicio original en el historial permitido. Una corrección se vincula por separado; no aceptar evaluación automáticamente. | D05.2/3, BR-10, AC-10-A/D |
| IC-12 Reevaluar | MasteryAssessment contextual y nueva evidencia válida de retención insuficiente. | Puede cambiar dominio actual y recomendar repaso. Preservar evidencia previa y significado histórico de WDL. | D05.1/2/4, BR-10/17, AC-10-D, KPI-010 |
| IC-13 Repaso sin dominio | ReviewNeed atendida tras un intento sin demostración válida. | Registrar actividad completada e historial; dominio permanece sin demostrar en ese contexto. | D05.4, BR-01/10, AC-10-B/D, KPI-004 |
| IC-14 Fecha en conflicto | AcademicAttributeRecord oficial y docente discrepan. | Exponer conflicto, mantener procedencia y comprobar que lo más reciente no gana por defecto. La confirmación manual de otro campo no resuelve la fecha. | D06.2, BR-07/09, AC-12-B |
| IC-15 Obligación sin nota | AcademicObligation sin AcademicAssessment ni Grade. | Mantener obligación y posible PreparationTask. No crear evaluación ni calificación ficticia. | D06.1, BR-08/14, RQ-M08-01/03 |
| IC-16 Envío indeterminado | Plazo confirmado vencido, PreparationTask lista y ComplianceEvidence insuficiente. | Entrega indeterminada, sin contar omisión verificada. Preparación y nota mantienen sus ejes. | D06.3, BR-08/11, AC-13-B, KPI-009 |
| IC-17 Revocación específica | PurposeAuthorization de AITransfer revocada, LocalStorage vigente. | Excluir de próximo paquete y revalidar. Conservar lo autorizado para local, sin recuperar lo ya transmitido a terceros. | D07.2/3, BR-13, AC-11-B, QS-02 |
| IC-18 Derivado restringido | Una ContentRestriction cambia la retención aplicable a un fragmento incorporado en PersonalNotebook. | Señalar dependencia, bloquear uso afectado y conservar únicamente anotaciones, contenido o trazabilidad aún permitidos. El mecanismo de eliminación queda pendiente. | D04.3, D07.2/3, BR-13, NFR-02 |
| IC-19 Cruce de espacios | Actor intenta acceder a Course, Source o LearningEvidence ajenos con un ID conocido. | Denegar lectura, búsqueda, exportación y escritura no autorizadas. Ningún vínculo comparte contenido automáticamente. | D07.1, BR-16, AC-17-A, QS-01 |
| IC-20 Historia y respaldo | BackupManifest con todos los registros esperados recuperados y un registro extra. | Rechazar la aceptación de la restauración aunque KPI-007 sea 100 %. Mantener conteos canónicos, procedencia y diagnóstico. | D07.1/2, BR-06/13, AC-15-C, KPI-007/008 |
