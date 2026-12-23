# Diagramas lógicos del dominio

Diagramas Mermaid para revisión en GitHub. Las cardinalidades representan relaciones de dominio, no un esquema de persistencia. Los extremos sin cardinalidad siguen abiertos o se omiten para no fijar reglas que el taller no aprobó. La [descripción del modelo](DOMAIN_MODEL.md) distingue identidades, propiedad e inferencias.

## Modelo conceptual general

```mermaid
flowchart LR
    Learner["Learner titular"] --> Workspace["Workspace"]
    Workspace --> Course["Course"]
    Course --> Session["Session"]
    Session --> ProcessingAttempt["ProcessingAttempt"]
    Session --> LearningUnit["LearningUnit"]
    LearningUnit --> CandidateRevision["CandidateRevision"]
    ProcessingAttempt --> CandidateRevision
    CandidateRevision --> CurrentPublication["CurrentPublication"]
    SourceVersion["SourceVersion"] --> CandidateRevision
    LearningUnit --> PersonalNotebook["PersonalNotebook"]
    Session --> LearningActivity["LearningActivity"]
    LearningActivity --> LearningAttempt["LearningAttempt"]
    Learner --> LearningAttempt
    LearningAttempt --> LearningEvidence["LearningEvidence"]
    LearningEvidence --> LearningEvaluation["LearningEvaluation"]
    LearningEvaluation --> MasteryAssessment["MasteryAssessment"]
    Concept["Concept"] --> MasteryAssessment
    Course --> AcademicObligation["AcademicObligation"]
    AcademicObligation --> ComplianceStatus["ComplianceStatus"]
```

La relación de evaluación a dominio exige evidencia válida. El recorrido de publicación carece de transición hacia dominio o cumplimiento académico.

## Organización y fuentes

```mermaid
classDiagram
    Workspace "1" --> "0..*" Course : organiza
    Course "1" --> "0..*" Session : organiza
    Course --> AcademicContext : opcional
    Workspace "1" --> "0..*" Source : aísla
    Source "1" --> "0..*" SourceUse : reutiliza
    Source "1" --> "0..*" SourceVersion : conserva historial
    SourceVersion --> SourceAccess : disponibilidad
    SourceUse --> Course : uso en curso
    SourceUse --> Session : o uso en sesion
    SourceUse --> TopicContext : contexto tematico opcional
    Workspace "1" --> "0..*" Concept : delimita
    Concept "1" --> "0..*" ContextualConceptUse : situacion
```

Cada SourceUse designa un contexto Course **o** Session del mismo Workspace y conserva, cuando aplica, su contexto temático descriptivo. TopicContext representa ese dato, no otro nivel organizativo. El curso puede tener institución y período opcionales.

## Versionado, procesamiento y publicación

```mermaid
classDiagram
    Session "1" --> "0..*" LearningUnit : origen
    LearningUnit "1" --> "0..*" CandidateRevision : revisiones
    Session --> ProcessingAttempt : contexto
    ProcessingAttempt --> CandidateRevision : puede producir
    LearningUnit "1" --> "0..1" CurrentPublication : vigente
    CurrentPublication --> CandidateRevision : designa
    PublicationApproval --> CandidateRevision : aprueba version exacta
    Learner --> PublicationApproval : titular
    Actor --> PublicationApproval : estudiante actuando
    CandidateRevision --> Claim : contiene
    Claim --> SourceReference : respaldo
    SourceReference --> SourceVersion : version exacta
    SourceReference --> Locator : ubicacion
```

CurrentPublication designa una revisión apta aprobada por el estudiante. Completa y parcial pasan las mismas guardas obligatorias. Véase [ciclos](DOMAIN_LIFECYCLES.md).

```mermaid
stateDiagram-v2
    [*] --> Candidata
    Candidata --> Bloqueada: error obligatorio
    Candidata --> EnRevision: validacion apta
    Borrador --> Candidata: reanudar
    EnRevision --> Candidata: cambio material revalida
    EnRevision --> Borrador: posponer
    EnRevision --> Rechazada: decision del estudiante
    EnRevision --> Completa: aprobacion explicita sin omisiones
    EnRevision --> Parcial: aprobacion explicita con omisiones no bloqueantes
```

Este recorrido esquemático muestra resultados de la revisión. Solo Completa o Parcial cambian la publicación vigente tras aprobación de la versión apta. Reanudar conserva el borrador permitido; los cambios materiales invalidan la reutilización de validación y aprobación. Una revisión Bloqueada, Rechazada o dejada en Borrador conserva la publicación anterior.

## Cuaderno personal y anotaciones

```mermaid
classDiagram
    LearningUnit "1" --> "0..1" PersonalNotebook : por estudiante
    Learner --> PersonalNotebook : titular
    Learner --> Annotation : titular
    Actor --> Annotation : autoria
    PersonalNotebook --> CandidateRevision : origen
    PersonalNotebook --> NoteBlock : edicion propia
    NoteBlock --> ProvenanceLink : procedencia incorporada
    ProvenanceLink --> CandidateRevision : origen exacto
    Annotation --> AnnotationAnchor : anclaje
    AnnotationAnchor --> NoteBlock : posible destino
    AnnotationAnchor --> Concept : posible destino
    AnnotationAnchor --> LearningUnit : posible destino
```

El anclaje apunta a un tipo de destino entre los mostrados. Puede quedar sin resolver sin eliminar la anotación. La cardinalidad del cuaderno se interpreta en el contexto del estudiante de la unidad.

## Conceptos, objetivos, evidencias y repaso

```mermaid
classDiagram
    Concept --> ContextualConceptUse : contexto
    ContextualConceptUse --> LearningObjective : objetivo
    LearningActivity --> LearningObjective : practica
    LearningActivity "1" --> "0..*" LearningAttempt : ejecuciones
    Learner "1" --> "0..*" LearningAttempt : atribucion
    LearningAttempt "1" --> "0..*" LearningEvidence : trabajo situado
    Actor --> LearningEvaluation : evaluador o registro atribuido
    Learner --> MasteryAssessment : sujeto
    Learner --> ReviewNeed : titular
    LearningEvidence "1" --> "0..*" LearningEvaluation : juicios
    LearningEvidence --> Concept : cuando aplica
    LearningEvidence --> LearningObjective : cuando aplica
    LearningEvaluation --> MasteryAssessment : si aporta evidencia valida
    MasteryAssessment --> ReviewNeed : puede recomendar
```

LearningEvidence puede relacionarse con objetivo y concepto según corresponda. ReviewNeed mantiene identidad e historial aunque se reajuste o el repaso termine sin dominio.

## Gestión académica y cumplimiento

```mermaid
classDiagram
    Course --> AcademicAssessment : contexto
    AcademicObligation --> AcademicAssessment : asociacion opcional
    AcademicObligation --> PreparationTask : preparacion opcional
    AcademicProposal --> AcademicObligation : tras confirmacion
    AcademicAttributeRecord --> AcademicObligation : atributo
    AcademicAttributeRecord --> AcademicAssessment : o atributo de evaluacion
    ComplianceEvidence --> AcademicObligation : entrega
    ComplianceEvidence --> ComplianceStatus : solo registros validos
    PreparationTask --> PreparationState : avance propio
    ComplianceEvidence --> SubmissionVerification : revision independiente
    Grade --> AcademicAssessment : resultado en su contexto
```

Una obligación puede carecer de evaluación y calificación. La flecha a ComplianceStatus excluye inferir entrega o incumplimiento únicamente de preparación, fecha o Grade.

## Aislamiento, autorización y procedencia

```mermaid
flowchart TD
    Workspace["Límite Workspace"] --> WorkspacePolicy["WorkspacePolicy"]
    Workspace --> SourceVersion["SourceVersion y contenido derivado"]
    SourceVersion --> ContentRestriction["ContentRestriction"]
    Learner["Learner titular"] --> PurposeAuthorization
    Actor["Actor de la operacion"] --> PurposeAuthorization
    WorkspacePolicy --> PurposeAuthorization["PurposeAuthorization por actor, contenido y finalidad"]
    ContentRestriction --> PurposeAuthorization
    PurposeAuthorization --> Blocked["Bloquear si es indeterminada o denegada"]
    PurposeAuthorization --> Local["Almacenamiento local permitido"]
    PurposeAuthorization --> Backup["Respaldo autorizado"]
    PurposeAuthorization --> Transfer["Revalidar antes de transferir"]
    SourceVersion --> Availability["Disponibilidad efectiva"]
    Availability --> Transfer
    Transfer --> ContextPackage["ContextPackage autorizado"]
    SourceVersion --> SourceReference["SourceReference con versión y localizador"]
    SourceReference --> Claim["Claim con respaldo evaluable"]
    SourceVersion --> ProvenanceLink["ProvenanceLink tipado"]
    ProvenanceLink --> Derivado["CandidateRevision o fragmento dependiente"]
    Derivado --> PurposeAuthorization
```

Almacenamiento, respaldo y transferencia representan evaluaciones independientes. Una dependencia identifica qué revisar por propósito y retención, sin propagar restricciones automáticamente. Revocación afecta su operación y dependencias, sin deducir permisos alternos ni recuperar copias de terceros. El acceso entre espacios no es un recorrido implícito.
