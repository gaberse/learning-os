# Software Architecture — v0.1
## Contexto
Estudiante utiliza clientes web/móvil. Asistentes externos procesan material autorizado. Proveedores de archivos son intercambiables. El sistema no depende de una institución.
## Contenedores propuestos
```mermaid
flowchart TD
 U[Estudiante] --> W[React Web]
 U --> M[React Native]
 W --> C[Core TypeScript]
 M --> C
 C --> L[Persistencia local]
 C --> F[Adaptadores de archivos]
 A[Asistente externo] --> G[Gateway MCP autenticado]
 G --> S[Servicio opcional de staging y sync]
 S <--> C
 A --> P[Paquete JSON manual]
 P --> C
```
El MCP remoto no puede leer directamente una base local desconectada: requiere puente autorizado, staging o sincronización. El modo manual no requiere servidor.
## Límites de módulos
Domain (reglas puras), application (casos de uso), contracts (esquemas versionados), learning (repaso y evidencia), persistence, storage, ai-adapters, import-export, UI web/mobile. Dependencias hacia dominio, nunca al revés. Modular monolith antes de microservicios.
## Datos
Workspace, Course, Session, Source, SourceReference, NotebookRevision, NoteBlock, Concept, Flashcard, Exercise, ReviewEvent, MasteryEvidence, Assessment, Task, Grade, ProcessingRun. Identificadores estables, revisión, fecha, idioma, procedencia. Usuario e institución separados; institución opcional.
## Pipeline
Ingestar -> normalizar -> resolver contexto -> analizar -> generar unidad -> validar esquema y referencias -> revisar -> publicar revisión atómica. Reintentos idempotentes, no sobrescribir anotaciones personales.
## Contratos
JSON Schema versionado como intercambio; validación en frontera, migraciones explícitas. Fuente referenciada por ID y localizador (página, sección o timestamp). Una cita existente no garantiza que respalde la afirmación: revisión semántica y muestreo humano.
## Pendientes
ADR de cliente móvil, persistencia web/móvil, estrategia de sincronización, modelo de amenazas, autenticación MCP, compatibilidad de skills, formato de exportación, editor enriquecido. No se han ejecutado spikes.
