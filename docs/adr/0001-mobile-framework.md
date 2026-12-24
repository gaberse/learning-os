# ADR-0001 — Mobile framework

## Estado por ámbito

Cada ámbito tiene su propio estado. Avanzar en uno no aprueba los demás.

| Ámbito | Estado |
| --- | --- |
| Selección tecnológica | Seleccionada por la Product Owner: React Native Community CLI para el futuro cliente móvil. |
| Revisión documental de Arquitectura | Aprobada con condiciones. Cubre solo la dirección arquitectónica. |
| Validación experimental | Incompleta. G2 móvil: NOT VERIFIED. |
| Implementación móvil | No autorizada. |
| Liberación móvil | No autorizada. |

## Contexto y decisión

[PDR-003 y PDR-029](../product/PRODUCT_DECISIONS.md#estrategia-multiplataforma) priorizan el MVP web con React y TypeScript. Escritorio instalable y móvil son incrementos posteriores sin orden relativo definido. La tecnología de escritorio se evalúa por separado. Bajo AW-06, el núcleo TypeScript conserva su independencia de plataforma y se integra mediante puertos y adaptadores. El recorrido local conserva su autonomía sin backend obligatorio ni sincronización automática.

La Product Owner elige **React Native Community CLI** por el control directo de los proyectos iOS y Android, la extensibilidad en Swift y Kotlin y la capacidad de gestionar explícitamente las dependencias nativas y su ciclo de actualización. Expo Modules queda como opción selectiva si una necesidad concreta justifica su incorporación y pasa revisión de dependencias y regresión.

## Relación con la condición de la SRS v0.3

La [SRS v0.3](../requirements/SRS.md#preguntas-de-revisión-y-decisiones-pendientes) registra la opción móvil en una fila de su tabla de decisiones pendientes, cuya introducción indica: «Cada puerta indica cuándo se necesita resolver el asunto». El texto exacto de la fila es:

- **Decisión pendiente:** «Suscripciones elegibles, acceso oficial y MCP, y opción móvil posterior.»
- **Responsable:** «Arquitectura».
- **Evidencia requerida:** «Evidencia de flujo oficial y resultados de spikes. El recorrido manual sigue disponible.»
- **Puerta de resolución:** «Resolver antes de habilitar cada integración opcional o elegir framework móvil.»

| Lectura | Situación |
| --- | --- |
| Disponer de resultados del spike antes de elegir | Es lo que expresa el texto. Los informes v1 y v2 existían antes de la selección, con resultados parciales y límites declarados. |
| Completar toda la verificación experimental antes de elegir | El texto no lo exige. Esa verificación sigue incompleta y condiciona la implementación y la liberación. |

La Product Owner confirmó la primera lectura el 2026-12-24. El texto pide resultados y no menciona cobertura completa ni superación de todos los gates, por lo que la selección no requiere excepción ni enmienda. La Product Owner acepta de forma explícita la incertidumbre experimental de elegir Community CLI como dirección móvil. Esa aceptación no exime de ninguna verificación crítica del producto. La SRS v0.3 se conserva sin cambios.

El protocolo del spike es más estricto que la SRS: «una alternativa con gate pendiente no queda aprobada». Por eso la selección es una decisión de Producto sobre la dirección y no una aprobación experimental de la alternativa A.

## Alternativas y consecuencias

Las letras corresponden al protocolo ejecutado en [LOS-007](https://github.com/gaberse/learning-os/issues/7). El borrador histórico del ADR usaba A para Expo y B para Community CLI.

| Alternativa | Evidencia y consecuencias |
| --- | --- |
| A · React Native Community CLI | Proyectos nativos explícitos y puente propio Swift/Kotlin en el prototipo. Ingeniería asume el mantenimiento de configuración, selectores e integraciones nativas, toolchain, dependencias y actualizaciones. |
| B · Expo Development Builds y Prebuild/CNG | Compilación local verificable en ambos perfiles y extensión nativa ejecutada después de regenerar. El flujo depende de declarar módulos y configuración reproducibles y revisar las transformaciones de Prebuild y CocoaPods. |
| C · Community CLI con Expo Modules selectivos | Regresión acotada con DocumentPicker y FileSystem. En iOS requirió adaptar AppDelegate y SceneDelegate. Su uso futuro exige justificar el módulo, confirmar versiones y repetir los casos afectados en iOS y Android. |

## Evidencia de LOS-007

### Protocolo y términos

El protocolo del spike define los casos T1–T6 y los gates G1–G4. El informe v2 define los puntos de remediación R01–R07, posteriores a la revisión independiente de v1. Esta sección recoge los términos que usa el ADR.

| Término | Definición en la fuente | Resultado registrado |
| --- | --- | --- |
| T3 | Instalar el binario con bundle embebido, detener Metro, cortar la red efectiva y arrancar en frío. Leer un archivo local, consultar, editar y exportar. Demostrar la desconexión, reconectar y comprobar que no se transmitió material. | iOS: NOT VERIFIED. Android: PASS en v1 para arranque y recorrido local desconectados. La ausencia de transferencia al reconectar no se instrumentó en ambos sistemas. |
| R01 | Control de red en iOS para T3: sonda positiva, sonda negativa con el perfil aislado y sonda positiva al restaurar. | Pendiente. Solo se ejecutó la sonda positiva, con HTTP 200 en dos destinos. |
| R04 | Integridad y recuperación en Android: corte de escritura, reinicio, versión inválida, relación rota, workspace ajeno, duplicado, permiso denegado, fuente desaparecida y registro extra. | Parcial. B: PASS en todos los casos. A: PASS salvo registro extra, NOT VERIFIED. A mostró el rechazo, sin confirmar el estado persistente posterior. |
| R07 | Repeticiones y mediciones de recursos por plataforma. | Parcial. En Android, A y B verificaron 3 de 6 lecturas exactas: las tres del texto F1 y ninguna del binario F3 de 10 MiB. Faltan I/O comparable en Android, memoria estabilizada tras la carga y tiempos completos de selector y exportación. |
| G1 | Build local instalable y ejecución en desarrollo y Release autónomo en ambos sistemas. | PASS para A y B. |
| G2 móvil | Importación y persistencia íntegras, reapertura sin Metro ni red y exportación verificable. Es distinto del G2 de publicación de [flujos críticos](../architecture/CRITICAL_FLOWS.md#guardas-locales-compartidas). | NOT VERIFIED para A y B. |
| G3 | Núcleo TypeScript idéntico, sin dependencias de plataforma, y extensión nativa en Swift y Kotlin. | PASS para A y B. |
| G4 | Recuperación reproducible de instalación y configuración con datos sintéticos. | PASS para A y B. |

**Perfiles probados.** iPhone 18 Pro con iOS 27.2 en Simulator y AVD ARM64 con API 37, en un Mac arm64 y con datos sintéticos. No hubo dispositivos físicos, proveedores de nube, firma comercial ni migraciones de producto. Los resultados no se extrapolan a esos entornos.

**Fixture F3.** `fixtures/F3.bin`, 10.485.760 bytes (10 MiB), SHA-256 `aecf3c2ab8aca74852bca07b54136cecb3fdafdc35540068ed952c0b89538e0d`. Es idéntico en los paquetes v1 y v2 y en sus copias depuradas.

**Revisiones.** `0160b9a09bdf6846db9d05e9fbb477c325b7595f` es la baseline documental del repositorio durante el spike. No identifica el código de los prototipos, que se desarrollaron fuera del repositorio. Los paquetes no registran un commit propio. Sus revisiones v1 y v2 se identifican por los paquetes de [Procedencia](#procedencia). El manifiesto recoge los lockfiles y las diferencias de configuración.

### Resultados

Los informes v1 y v2 y sus archivos reproducibles registran las ejecuciones. v2 conserva la matriz original de 0–4 por categoría y actualiza la cobertura. Los intervalos publicados son **42,50–100 para A** y **50,00–100 para B**. C no recibió puntuación global. Los intervalos se solapan y los datos pendientes conservan su estado. La matriz no identifica un ganador experimental.

v1 registró menores medianas de compilación y menor PSS de arranque y tamaño de APK en A para las pilas probadas. v2 registró menor mediana de arranque con XCTest en iOS para B. Las diferencias de módulos, configuración y método por plataforma limitan la atribución. Los perfiles simulados y fixtures sintéticos no acreditan resultados en dispositivos físicos ni conformidad de producto.

La referencia de reproducción es **React Native 0.88.2**, React 19.3.0 y Node 22.24.0 aislado, con Community CLI 20.2.0 para A y Expo 58.1.5 para B. La versión de producción, el soporte del toolchain y los perfiles de destino se decidirán al preparar el incremento móvil.

### Procedencia

| Artefacto | Versión y contenido | SHA-256 |
| --- | --- | --- |
| `LOS-007-spike-discovery.txt` | Protocolo: casos T1–T6, rúbrica y gates | `7e727b218540d5ac22fb604634cb2ffc0acb2b5728c7bbcdc2d979f1c82b9598` |
| `LOS-007-spike-results.txt` | Informe v1 | `97846d6f77fed116e81662037ae52dcf3d2a5180178ea7a4e0edc2a3120a4c87` |
| `LOS-007-spike-results-v2.txt` | Informe v2: remediación R01–R07 y matriz vigente | `cf6cc5ab6b7df6503107720631ced3d634e0266d70c6f3eb8a6e0022326f3fa5` |
| `LOS-007-spike-evidence.tar.gz` | Evidencia reproducible v1 | `57c83bcddad19fbcb5ac4f3bec8bb4afe1130fb6d6ca66e69f896c035a125a07` |
| `LOS-007-spike-evidence-v2.tar.gz` | Evidencia reproducible v2 | `b348c11765d4fee6dacf391ec8b879f9c6724a3ba95e8950ccbecc60476dd9e7` |

La tabla identifica los originales, que la Product Owner conserva en privado y sin cambios. No se publican, porque sus logs contienen identificadores del equipo local.

Las copias depuradas están publicadas en dos ubicaciones:

- [Manifiesto](../evidence/los-007/MANIFEST.md), [protocolo](../evidence/los-007/protocol.txt), [informe v1](../evidence/los-007/results-v1.txt) e [informe v2](../evidence/los-007/results-v2.txt), en este repositorio.
- Paquetes v1 y v2 y detalle de redacciones por archivo, en la release [evidence-los-007](https://github.com/gaberse/learning-os/releases/tag/evidence-los-007). Su tag identifica la baseline documental, no una versión de producto ni el código de los prototipos.

El manifiesto relaciona cada copia con el hash de su original y documenta las redacciones.

## Riesgos y condiciones de adopción

La Product Owner acepta el costo de mantener proyectos nativos y la incertidumbre experimental para **seleccionar la dirección**. El trabajo diferido conserva carácter obligatorio. La decisión no acredita seguridad, privacidad, integridad, portabilidad u operación offline en producto. Aplican PDR-012/015/022/027, NFR-01 a NFR-06, AW-01/02/06/07 y BR-13/16/18.

| Puerta | Evidencia obligatoria y responsabilidad |
| --- | --- |
| Antes de implementar móvil | Ingeniería completa R01/T3 en iOS autorizado, con Release autónomo, Metro detenido y controles de conectividad positivo, negativo y de retorno. Completa R04 para A, verificando el estado exacto tras rechazar extras y los escenarios incompletos de integridad, autorización y recuperación. Completa R07 en perfiles comparables, incluidas las lecturas exactas de F3 en Android, y registra mediciones brutas, repeticiones faltantes y límites. Arquitectura revisa el resultado y reevalúa G2. La Product Owner autoriza el hito. Una comprobación crítica fallida o sin evidencia válida bloquea el inicio de la implementación. |
| Antes de definir integraciones y persistencia móvil | Ingeniería verifica disponibilidad y permisos de archivos externos, autorización por propósito, aislamiento de workspaces, respaldo y recuperación exacta. LOS-010 y LOS-011 conservan la selección de persistencia y los contratos. Cualquier módulo selectivo requiere justificación, revisión y regresión por plataforma antes de incorporarlo. |
| Antes de liberar móvil | Ingeniería y Arquitectura verifican versión de producción, perfiles físicos y versiones soportadas, permisos y acceso offline, interrupciones, migraciones y rollback con datos, rendimiento y accesibilidad. La entrega, firma y actualización requieren evidencia de integridad según TB-07 y TH-12. Arquitectura revisa la evidencia en los perfiles de liberación acordados y la Product Owner autoriza el hito. Una comprobación crítica fallida o sin evidencia válida bloquea la liberación. |

El seguimiento de estas puertas está en la issue de preparación móvil [#20](https://github.com/gaberse/learning-os/issues/20), enlazada desde LOS-007, LOS-013 y la fila AW-06 de la [trazabilidad](../architecture/ARCHITECTURE_TRACEABILITY.md). Su creación no autoriza implementar móvil. [LOS-013](https://github.com/gaberse/learning-os/issues/13) puede revisar el ADR y registrar la deuda móvil sin convertir ese seguimiento en prerrequisito de la baseline del MVP web. La evidencia y los riesgos propios de web, y las interfaces compartidas de LOS-010 y LOS-011, conservan sus puertas.

## Fuentes

- Protocolo e informes v1 y v2 de LOS-007, identificados en [Procedencia](#procedencia).
- [React Native Community CLI](https://reactnative.dev/docs/getting-started-without-a-framework) y [Expo Development Builds](https://docs.expo.dev/develop/development-builds/introduction/).
- [SRS v0.3](../requirements/SRS.md), [decisiones AW](../architecture/ARCHITECTURE_DECISIONS.md) y [límites de confianza](../architecture/TRUST_BOUNDARIES.md).
