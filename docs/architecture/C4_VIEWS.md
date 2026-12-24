# Vistas C4 de Learning OS

Las vistas describen la arquitectura lógica aprobada en el taller. Usan Mermaid como notación para mantenerlas en el repositorio. Un contenedor C4 representa una aplicación en ejecución o un almacén relevante en esa vista. Un paquete, adaptador o módulo embebido permanece dentro de su contenedor. El despliegue físico y Docker quedan fuera de estas vistas. [Referencia C4](https://c4model.com/abstractions/container)

## C1 — Contexto del sistema

```mermaid
flowchart LR
    student["Estudiante / Actor autorizado"]
    origin["Docente o institución"]
    files["Archivos y servicios de almacenamiento externos"]
    assistant["Asistente de IA externo"]
    learningOs["Learning OS"]
    origin -->|"Origina materiales o hechos académicos"| student
    student -->|"Organiza, estudia, revisa y aprueba"| learningOs
    student -->|"Entrega paquete permitido y recoge resultado"| assistant
    files <-->|"Originales seleccionados y respaldos autorizados"| learningOs
    learningOs -.->|"Interacción oficial opcional por validar"| assistant
```

El estudiante media el intercambio manual. Learning OS prepara y revisa paquetes, pero el acto de transferir ocurre por decisión del usuario. Learner es la identidad a la que se atribuye el aprendizaje y Actor identifica quién realiza la operación. El docente y la institución son orígenes de información y procedencia, sin acceso automático al workspace. Los servicios de identidad, LMS y sincronización institucional no son dependencias aprobadas. [TB-01, TB-03, TB-04 y TB-06](TRUST_BOUNDARIES.md#límites-de-confianza)

## C2 — Base del MVP local-first

```mermaid
flowchart LR
    student["Estudiante"]
    assistant["Asistente externo"]
    files["Originales y destino de respaldo externos"]
    subgraph clientBoundary["Learning OS MVP · entorno local del usuario"]
        web["Aplicación web · React y TypeScript"]
        store[("Almacén local · responsabilidad lógica")]
        web <-->|"TB-02 · datos operativos autorizados"| store
    end
    staticHost["Distribución estática · opcional"]
    subgraph future["Fuera del MVP"]
        futureMobile["Cliente móvil · React Native Community CLI"]
        futureDesktop["Cliente de escritorio instalable · framework pendiente"]
    end
    student <-->|"TB-01 · opera y revisa en su workspace"| web
    student <-->|"TB-04 · intercambio manual explícito"| assistant
    web <-->|"TB-03 · originales y respaldos permitidos"| files
    staticHost -.->|"TB-07 · entrega y actualización de artefactos"| web
    student -.->|"Uso futuro · sin dependencia del MVP"| futureMobile
    student -.->|"Uso futuro · sin dependencia del MVP"| futureDesktop
```

| Elemento | Ejecución y responsabilidad |
| --- | --- |
| Aplicación web | En el navegador del dispositivo. Aloja presentación, aplicación, dominio y adaptadores del cliente. El recorrido manual opera sin backend de producto obligatorio. |
| Almacén local | Queda dentro del entorno del cliente en esta vista. Se dibuja como contenedor lógico de datos para mostrar TB-02, sin comprometer un servicio separado ni un formato físico. Conserva datos operativos autorizados y distingue referencias externas. |
| Distribución estática | Puede entregar la aplicación y sus actualizaciones al cliente a través de TB-07. Se muestra fuera de la frontera local. Distribuir código ejecutable genera confianza sobre lo que corre en el cliente, aunque el servicio de distribución no custodie cuadernos. Hosting y mecanismo de entrega o actualización quedan pendientes. |
| Clientes instalables futuros | Móvil y escritorio quedan fuera del MVP, sin orden relativo, según [PDR-029](../product/PRODUCT_DECISIONS.md#estrategia-multiplataforma). Cada cliente alojaría el núcleo TypeScript embebido y sus adaptadores. Compartir código no comparte datos. La selección móvil y sus puertas están en [ADR-0001](../adr/0001-mobile-framework.md). Escritorio mantiene una evaluación separada. |
| Entorno externo | Archivos originales, destino de respaldo y asistente permanecen externos. Una copia gestionada o un respaldo no transfiere el control del workspace al proveedor. |

El estudiante revisa el paquete preparado en el cliente y lleva el resultado al importador local. Las flechas C1 y C2 muestran interacciones en ejecución o transferencias; las discontinuas marcan relaciones opcionales, condicionales o futuras. La flecha con el almacén muestra una interacción local. C3 separa las dependencias de código. El núcleo embebido, el importador y los selectores de archivos se muestran en C3. Las fronteras de confianza también pueden existir entre responsabilidades del mismo proceso.

## C2 — Variante remota condicional

```mermaid
flowchart LR
    student["Estudiante"]
    web["Cliente local · autorización y frontera de intercambio"]
    assistant["Asistente externo · integración oficial por verificar"]
    subgraph optionalRemote["Responsabilidades remotas condicionales"]
        gateway["Gateway · identidad y alcance"]
        staging[("Staging remoto · custodia temporal si se aprueba")]
        sync["Sincronización opcional · evaluación independiente"]
        gateway -.->|"Solo si requiere custodia aprobada"| staging
    end
    student -->|"Inicia y autoriza"| web
    web -.->|"Contexto permitido · conexión y elegibilidad"| gateway
    gateway <-.->|"TB-06 · interacción oficial acotada"| assistant
    gateway -.->|"Resultado no confiable para importar"| web
    web <-.->|"Sync separado si se aprueba"| sync
```

El área remota muestra responsabilidades opcionales, no una topología aprobada. Gateway comprueba identidad, elegibilidad y alcance de una operación. Staging implica una decisión de custodia temporal, retención y eliminación. Sync reconcilia datos entre destinos autorizados y no participa por defecto en MCP, staging o en el recorrido base. LOS-008/009 probaron vías locales, sin validar esta área remota ni los costos ([ADR-0002](../adr/0002-ai-access.md)); LOS-010 describió conflictos de sincronización sin validarla ([ADR-0003](../adr/0003-local-first-storage.md)) y LOS-011 define contratos y skills.

Un servicio remoto no puede leer por sí mismo el almacén local desconectado. Cliente, gateway y proveedor deben contar con conexión y autorización para su tramo. La vuelta de la red no inicia solicitudes automáticamente. Ni MCP ni el gateway publican resultados. La ruta manual sigue disponible. [Flujo condicional](CRITICAL_FLOWS.md#variante-mcp-condicional)

## C3 — Componentes críticos embebidos

La caja delimita el contenedor Aplicación web del C2. Dentro de la caja, las flechas son dependencias lógicas de código, desde el componente dependiente al que utiliza o al puerto que implementa. Las interacciones en ejecución se describen en C2 y en las secuencias.

```mermaid
flowchart TD
    subgraph webContainer["Contenedor C4 · Aplicación web de Learning OS"]
        ui["Interacción e internacionalización"]
        useCases["Orquestación de casos de uso"]
        policy["Dominio y política común"]
        exchange["Frontera de intercambio"]
        importer["Importación y validación"]
        publishing["Revisión y publicación"]
        projections["Proyecciones de aprendizaje y dashboard"]
        ports["Puertos de aplicación"]
        persistence["Adaptador de persistencia"]
        files["Adaptador de archivos y respaldo"]
        ui --> useCases
        useCases --> policy
        useCases --> exchange
        useCases --> importer
        useCases --> publishing
        useCases --> projections
        useCases --> ports
        exchange --> policy
        importer --> policy
        publishing --> policy
        projections --> policy
        persistence -->|"Implementa"| ports
        files -->|"Implementa"| ports
    end
```

| Componente | Módulos y responsabilidad |
| --- | --- |
| Interacción e internacionalización | M01–M10. Presentación web adaptable, selección de workspace e interacción accesible. M10 separa idioma de interfaz, de fuente y de aprendizaje. UI delega operaciones y conserva el significado de estados. |
| Orquestación | M01–M09. Coordina casos de uso, contexto de Actor y workspace, revalidación, reintentos y persistencia a través de puertos. |
| Dominio y política | M01–M09. Workspace, Learner y Actor; permisos por propósito, procedencia, identidad de LearningUnit, guardas de CurrentPublication, evidencia y obligaciones académicas. Reglas ajenas a detalles de plataforma y proveedor. |
| Intercambio e importación | M02, M03, M05, M07 y M09. Paquetes versionados de alcance mínimo, resultados como datos no confiables, validación estructural y de referencias. Comprueba autorización antes de incorporar y devuelve candidata o diagnóstico. No cambia CurrentPublication. Concepts compartidos preservan identidad y contexto sin fusión automática. |
| Revisión y publicación | M03/M04. Separa dictamen semántico y aprobación de versión exacta. Vuelve a evaluar autorización antes de cambiar la vigente. Respeta anotaciones y copia personal. |
| Adaptadores locales y externos | M02/M09. Persistencia, archivos, referencias y respaldo bajo puertos. El adaptador ejecuta la operación autorizada y devuelve disponibilidad o error, sin decidir permisos. |
| Proyecciones | M01, M05, M06 y M08. Navegación, evidencia válida, dominio contextual, WDL y dashboard con razones. La actividad, nota académica y dominio permanecen distintos. El cálculo o materialización futuro respeta el aislamiento y nunca sustituye el historial autorizado. |

Las agrupaciones no definen servicios, bounded contexts ni agregados definitivos. C4 Code, endpoints, firmas, tablas, mecanismos de sesión y algoritmos quedan diferidos. [Modelo de dominio](../domain/DOMAIN_MODEL.md) · [Decisiones pendientes](ARCHITECTURE_TRACEABILITY.md#decisiones-pendientes)
