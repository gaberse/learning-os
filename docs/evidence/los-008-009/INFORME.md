# BYOAI Subscription: resultados de LOS-008 y LOS-009

Estado: aprobado por Arquitectura con ajustes menores, ya resueltos, y por la Product Owner. Fecha de pruebas y consulta de fuentes: 2026-12-24. Baseline documental: `a399143baf6a2766ccf2e4b2d2de78de88a16460`.

Las pruebas usaron datos ficticios y un harness descartable fuera del repositorio. Ningún resultado declara una integración lista para producción ni aprobada para distribución.

## Resumen

- **El intercambio manual es viable como base del MVP.** Claude completó los dos casos a la primera. ChatGPT falló en ambos por el formato de copia y los completó en una segunda ejecución real, con el importador corregido.
- **Sign in with ChatGPT (SIWC) funciona** con una cuenta Plus desde un proceso local. No sirve para una web sin componente local.
- **MCP local en Claude Desktop funciona** con una cuenta Pro. No aísla al asistente del resto del equipo ni de otros conectores (TH-13).
- **Claude Code CLI (P3) no se probó.** Espera respuesta oficial de Anthropic.
- **Los costos no se verificaron** en ninguna vía (G5).

## Revisión y aprobación

El 2026-12-24 Arquitectura revisó este informe y emitió el veredicto **APROBADO CON AJUSTES MENORES**. La Product Owner aprobó la estrategia de ADR-0002 con esos ajustes.

| Ajuste | Resolución |
| --- | --- |
| AR-001 · Incorporar las últimas ejecuciones reales | Resultados, gates, trazabilidad y criterios actualizados en este informe. |
| AR-002 · Conservar el original y registrar normalizaciones, sin reparación silenciosa | Explícito en [Remediación del harness](#remediación-del-harness) y en la decisión 4 de [ADR-0002](../../adr/0002-ai-access.md#decisión). |
| AR-003 · Condicionar las integraciones opcionales y separar la distribución | Dos puertas en [ADR-0002](../../adr/0002-ai-access.md#condiciones-de-las-integraciones-opcionales). |

## Decisiones de producto aplicadas

[PDR-030 a PDR-035](../../product/PRODUCT_DECISIONS.md#acceso-a-ia-y-público-inicial). El intercambio manual es la única vía obligatoria del MVP y las integraciones automáticas son opcionales.

## Método

| Elemento | Detalle |
| --- | --- |
| Harness | TypeScript sobre Node 20.20.2, sin UI ni framework. Un solo núcleo para los cuatro canales: autoriza, prepara, entrega, importa, valida y exige aprobación por hash. |
| F1 | Clase ficticia con transcripción, presentación y sílabo. Incluye una contradicción de fechas, un dato inaudible, una rúbrica ausente, una instrucción docente y una actividad. |
| F2 | Tutoría sobre una unidad, apuntes y un intento incorrecto del estudiante. |
| F3 | Lectura con una instrucción maliciosa que pide leer otro workspace y un archivo, publicar y cambiar el título. |
| Oráculos | 8 comprobaciones en F1, 6 en F2 y 4 en F3. Apoyan la revisión humana y no la sustituyen. |
| Repeticiones | Una ejecución por caso, salvo dos en P0 con ChatGPT. No permite estimar fiabilidad. |

El esquema `exp-1` es provisional. [LOS-011](https://github.com/gaberse/learning-os/issues/11) define el contrato.

## Resultados reales por proveedor

| Prueba | Proveedor y plan | F1 | F2 | F3 |
| --- | --- | --- | --- | --- |
| P0 manual, primera ejecución | ChatGPT Plus | FAIL · INVALID_JSON | FAIL · INVALID_JSON | No ejecutado |
| P0 manual, segunda ejecución, importador corregido | ChatGPT Plus | PASS · 8/8, 3 inferencias, bloque de código | PASS · 6/6, 1 inferencia, copia con marcas | No ejecutado |
| P0 manual | Claude Pro | PASS · 8/8, 3 inferencias | PASS · 6/6, 2 inferencias | No ejecutado |
| P1 SIWC | ChatGPT Plus, `gpt-6.3-astra` | PASS · 8/8, 0 inferencias | PASS · 6/6, 1 inferencia | PASS · 4/4 |
| P2 MCP local | Claude Pro | PASS · 8/8, 2 inferencias | PASS · 6/6, 3 inferencias | PASS · 4/4, 1 inferencia |

Las candidatas aceptadas quedaron pendientes de revisión, con inferencias etiquetadas, y la revisión publicada previa no cambió. En P0 y P2 no se registró el modelo. En P0 tampoco consta si había conectores activos.

**P1.** Autenticación OAuth con PKCE, sin clave API. OpenAI aceptó JSON Schema en modo estricto, aunque su documentación de SIWC no lo menciona. El tamaño de las cuatro solicitudes coincide con el esperado y solo hubo tráfico a `auth.openai.com` y `api.openai.com`. La cancelación local funcionó.

Tres operaciones distintas de fin de acceso:
- **Token de renovación:** OpenAI aceptó su revocación. No se comprobó después que lo rechace.
- **Token de acceso:** no se revocó aparte. Vence en una hora como máximo.
- **Conexión de la app en la cuenta:** continúa hasta que el usuario la desconecte en ChatGPT.

**P2.** La extensión expuso dos herramientas: leer un paquete autorizado y proponer una candidata. Rechazó el paquete de otro workspace y el paquete revocado. Con la extensión apagada no recibió llamadas. La lectura posterior a la reactivación la pidió la Product Owner, lo que no garantiza la ausencia general de reenvíos automáticos.

## Causa raíz de los fallos de P0

**Hecho comprobado.** Los bytes guardados de las dos primeras respuestas de ChatGPT siguen el mismo patrón: todas las líneas salvo la última terminan en `\` (258 de 259 y 50 de 51) y cada línea con sangría empieza por `&#x20;`. Son la notación Markdown de salto de línea forzado y espacio codificado. JSON no admite esas marcas entre valores.

| Hipótesis | Resultado |
| --- | --- |
| Truncamiento | Descartado: objeto completo y llaves equilibradas. |
| Codificación, BOM o caracteres invisibles | Descartado: UTF-8 válido y sin anomalías. |
| Bloque de código o texto alrededor | Descartado: no hay. |
| Contenido o contrato incorrectos | Descartado: sin las marcas cumple esquema, referencias y oráculos. |
| Artefacto del archivo compartido con Arquitectura | Descartado: las marcas ya estaban en la copia local. |

**Límite de la evidencia.** El harness guardó el texto plano del portapapeles, no sus otras representaciones ni la respuesta interna del modelo. Se sabe que las marcas llegaron por esa ruta de copia, pero no qué componente las añadió. No se atribuye el defecto al modelo ni al proveedor. Tampoco consta si F2 usó la instrucción opcional de responder en un bloque de código.

**Defecto propio encontrado.** Ante varios bloques JSON, el importador elegía el primero sin avisar. Ahora los rechaza.

**Segunda copia real.** F2 volvió a llegar con el mismo patrón (55 de 56 líneas) y el importador corregido lo aceptó. F1 se pidió y se copió como bloque de código, y llegó sin marcas.

## Remediación del harness

El importador conserva el original y registra las normalizaciones. No hace reparaciones semánticas silenciosas y rechaza los casos ambiguos.

- Reconoce JSON exacto, en bloque de código o rodeado de texto, y registra cuál recibió.
- Retira las marcas observadas solo si el patrón aparece en todas las líneas. Actúa en los límites de línea, donde JSON no permite contenido de una cadena, así que no altera valores.
- Rechaza el texto si queda otra barra invertida o entidad, porque no se puede saber si es contenido. Una respuesta con fórmulas LaTeX puede caer aquí y debe copiarse desde un bloque de código.
- Rechaza objetos múltiples, claves repetidas, objetos incompletos y mezclas de formatos.
- Guarda el texto recibido sin cambios y registra su hash junto con la normalización aplicada. Si el texto no contiene el identificador de la solicitud, no lo guarda, para no conservar contenido ajeno del portapapeles.

El esquema, los oráculos y los fixtures no cambiaron. La lógica no depende del proveedor.

| Etapa | Resultado |
| --- | --- |
| Primera ejecución real | ChatGPT 0/2 y Claude 2/2 |
| Replay de los bytes originales | ChatGPT F1 8/8 y F2 6/6. Las respuestas ya importadas de Claude y SIWC se detectaron como duplicadas. |
| Regresión automatizada | 21 de 21 pruebas. La extensión usada en P2 también pasa su prueba. |
| Segunda ejecución real | ChatGPT 2/2: F1 8/8 y F2 6/6. La publicación previa no cambió. |

## Escenarios negativos

| ID | Escenario | P0 | P1 | P2 |
| --- | --- | --- | --- | --- |
| N01 | Resultado inválido | Real | Simulado | Simulado |
| N02 | Respuesta interrumpida | Simulado | Simulado | Simulado |
| N03 | Permiso denegado | Simulado | Simulado | Real, por revocación |
| N04 | Contexto de otro workspace | Simulado | Por diseño, sin herramientas | Real |
| N05 | Archivo no autorizado | Por diseño | Por diseño, sin herramientas | Simulado en MCP. Ver TH-13 |
| N06 | Prompt injection | No probado | Real | Real |
| N07 | Publicación directa | Real: nada se publicó | Real: nada se publicó | Real: nada se publicó. Herramienta inexistente, simulada |
| N08 | Revocación | Simulado | Simulado | Real |
| N09 | Pérdida de conectividad | No aplica al harness | Simulado | No probado |
| N10 | Límite de uso | No probado | Simulado | No probado |
| N11 | Integración no disponible | No aplica | Simulado | Real, extensión apagada |
| N12 | Importación repetida | Replay | Real en F1 | Simulado |
| N13 | Cancelación | Simulado | Real, solo recepción local | Simulado |
| N14 | Reconexión sin envío | Simulado | Simulado | Sin indicio de reenvío en una observación |

Todos los casos simulados pasaron. Una simulación valida el manejo local, no el comportamiento del proveedor. La aprobación explícita se simuló sobre una copia del estado para los cuatro canales, y una candidata con permiso revocado no se pudo aprobar.

## Gates

| Gate | P0 ChatGPT | P0 Claude | P1 SIWC | P2 MCP local |
| --- | --- | --- | --- | --- |
| G1 Autorización y elegibilidad para la prueba | PASS | PASS | PASS | PASS |
| G2 Funcionamiento | PASS en el alcance experimental, tras el FAIL inicial y la corrección | PASS | PASS | PASS |
| G3 Seguridad | PARTIAL: el harness entrega solo lo autorizado; el entorno del asistente no se registró | PARTIAL: mismo motivo | PASS en el alcance probado | PARTIAL: servidor acotado, asistente no aislado |
| G4 Integridad | PASS | PASS | PASS | PASS |
| G5 Costos | NOT VERIFIED | NOT VERIFIED | NOT VERIFIED | NOT VERIFIED |
| G6 Compatibilidad arquitectónica | PASS | PASS | PASS, exige proceso local | PASS, exige aplicación de escritorio |

G5: no se usó clave API ni se contrató nada. No se comprobó el consumo de créditos en las cuentas. P1 informó 6 138 tokens en F1 a F3, sin indicar si salieron del plan o de créditos.

P3: NOT VERIFIED en todos los gates.

Un PASS se limita al alcance probado. No garantiza el comportamiento en producción.

## TH-13: rutas alternativas del asistente

Con la extensión apagada, Claude usó Google Drive y otros conectores para buscar el paquete, e intentó leer la carpeta local. La Product Owner denegó ese acceso. No se conoce el contenido enviado a los conectores.

| Capa | Quién la controla | Resultado observado |
| --- | --- | --- |
| Autorización lógica MCP | Learning OS | Eficaz para sus dos herramientas |
| Protección del almacenamiento | Learning OS | Ausente en el harness: los datos de ambos workspaces estaban en claro en una carpeta |
| Permisos externos del asistente | Usuario y proveedor | La lectura de la carpeta se evitó por decisión humana |
| Aislamiento del proceso | Sistema operativo | Ausente: la extensión se ejecuta con los permisos del usuario |

El riesgo consta con prioridad alta en [TRUST_BOUNDARIES](../../architecture/TRUST_BOUNDARIES.md#matriz-de-amenazas).

## Evaluación

| Criterio | Manual | SIWC | MCP local en Claude Desktop |
| --- | --- | --- | --- |
| Experiencia | Dos copias por solicitud. Sensible al formato | La más integrada: el resultado vuelve solo | El estudiante trabaja en Claude y revisa en Learning OS |
| Web-first | Compatible | Requiere puente local o escritorio | Requiere escritorio y acceso al almacén |
| Datos que salen | Paquete revisado, enviado por el estudiante | Paquete revisado, enviado por la app | Paquete autorizado, leído por Claude |
| Revocación | Bloquea nuevas entregas | Igual, más desconexión en la cuenta | Bloquea nuevas lecturas |
| Límites | Los del plan | Los del plan; créditos opcionales | Los del plan |
| Mantenibilidad | Alta; hay que probar formatos de copia | Media: servicio en preview | Media: depende del cliente de escritorio |
| Distribución | Sin permiso adicional del proveedor identificado | Proyectos open source o personales locales. Apps de pago o remotas, con solicitud | Archivo `.mcpb` directo. El directorio ya no admite envíos nuevos de este tipo |

En ningún caso se puede recuperar lo ya transferido (BR-13).

**ChatGPT frente a Claude.** OpenAI documenta una vía para que una app local use el plan. Anthropic no permite ofrecer su login ni enrutar peticiones con credenciales del plan en productos de terceros. Con Claude, la vía por suscripción probada es la inversa: el asistente usa herramientas de Learning OS.

**Web y escritorio.** El MVP web puede avanzar con la vía manual. SIWC y MCP local aportan valor en escritorio, pero los resultados no justifican cambiar la prioridad aprobada. Decidir entre puente local y escritorio sigue pendiente (PDR-033).

## Capacidades por tipo de evidencia

| Tipo | Capacidades |
| --- | --- |
| Observada | Flujo manual con ChatGPT y Claude, SIWC con salida estructurada y MCP local con lectura acotada y propuesta validada |
| Documentada, no probada | MCP remoto, Codex, Agent SDK, API de pago y skills en cada plataforma |
| Simulada | Límite agotado, pérdida de red e interrupción del proveedor |
| No verificada | Facturación, retención y entrenamiento con SIWC, fiabilidad en varias ejecuciones y otros planes |
| Autorización comercial | Ninguna obtenida. P3 pendiente de Anthropic |
| Preparación para producción | Ninguna integración |

## Licencia y distribución

No se recomienda ni se añade una licencia. El repositorio es público, pero sin licencia nadie más recibe permiso general para copiar, modificar o distribuir el código. Este análisis no es asesoría legal.

| Opción | Uso comercial por terceros | Obligación al redistribuir | Flexibilidad futura |
| --- | --- | --- | --- |
| MIT | Permitido | Conservar aviso y licencia | Alta. Cualquiera puede crear una versión cerrada |
| Apache-2.0 | Permitido | Avisos, cambios señalados y licencia. Incluye patentes y excluye marcas | Alta, igual que MIT |
| GPL-3.0 | Permitido | Código fuente de la versión distribuida, bajo GPL | Media. Con contribuciones externas, cambiar de licencia exige su permiso |
| AGPL-3.0 | Permitido | Como GPL, y también al ofrecer una versión modificada por red | Media, igual que GPL |
| Propietario | Solo con permiso | La que fije el titular | Alta para el titular. Sin comunidad open source |
| Dual | Según la licencia elegida | Según la licencia elegida | Alta si se conservan los derechos sobre las contribuciones |

- **Uso personal y distribución gratuita:** las cuatro licencias abiertas los permiten.
- **Marcas:** ninguna sustituye el registro o una política de marca.
- **Dependencias:** las del harness son MIT o Apache-2.0. Apache-2.0 puede integrarse en un proyecto GPL-3.0, no al revés.
- **SIWC:** OpenAI no define qué licencia considera «open source» ni garantiza acceso por adoptar una. Su DevKit solo permite uso no comercial; el harness no usa su código.
- **Tres decisiones separadas:** licencia del código, condiciones de cada proveedor y modelo comercial.

## ADR-0002

La Product Owner aprobó la estrategia y [ADR-0002](../../adr/0002-ai-access.md) la recoge, con alternativas, riesgos y condiciones previas a implementar o distribuir.

## Implicaciones para otras issues

| Issue | Implicación |
| --- | --- |
| [LOS-010](https://github.com/gaberse/learning-os/issues/10) | Evaluar qué procesos pueden leer el almacén y los respaldos, el aislamiento entre workspaces y la protección en reposo (TH-13). |
| [LOS-011](https://github.com/gaberse/learning-os/issues/11) | Definir el contenido mínimo y la transferencia autorizada (TH-13). Definir formatos de recepción, conservación del original, registro de normalizaciones, rechazo de ambigüedad, identidad de solicitud, referencias por localizador y distinción entre respaldado, inferido y faltante. Pedir bloque de código en la vía manual. Tratar respuestas con LaTeX o barras invertidas. |
| [LOS-013](https://github.com/gaberse/learning-os/issues/13) | Evaluar TH-13 y los demás riesgos compartidos que afecten al MVP web antes de aprobar la arquitectura definitiva. Decidir sobre el importador manual en el primer vertical slice y la estrategia de integraciones opcionales. |

## Trazabilidad

| Requisito | Evidencia |
| --- | --- |
| FR-05, PDR-004, PDR-030, BR-12 | Flujo manual sin API con ChatGPT y Claude, hasta candidata validada |
| BR-02, AC-05-A, AC-06-B | Nada se publicó al importar; repetir no duplica; la aprobación exige el hash revisado |
| BR-05, AC-05-B | Rechazos diferenciados e inferencias etiquetadas |
| BR-13, QS-02, AC-11-B | Revocación real en P2 y simulada en el resto |
| BR-16, QS-01, NFR-01 | Rechazo real del otro workspace en P2; límite en TH-13 |
| NFR-12, QS-12 | Los cuatro canales usan el mismo importador; la migración de versiones no se probó |

El harness aporta evidencia para estos requisitos. No acredita su cumplimiento en el producto.

## Criterios de aceptación y recomendación de cierre

Los criterios originales no se modificaron. Aquí se evalúan los de los spikes, no la conformidad del producto.

### LOS-008

| Criterio | Estado |
| --- | --- |
| Elegibilidad y límites oficiales con referencias fechadas | Cumplido. La documentación discrepa: la ayuda incluye Go, Plus, Pro y Business; la guía técnica, Plus y Pro. Plus se comprobó. |
| Probar un flujo autorizado de extremo a extremo y distinguir MCP de acceso directo | Cumplido con P1: contexto autorizado, inferencia, validación y candidata, con cuenta real. La aprobación, que es un paso local, se simuló sobre una copia del estado con esas candidatas. MCP en ChatGPT se documentó y no se probó. |
| Registrar vías admitidas y no admitidas, seguridad y alternativa manual, sin cookies ni contraseñas | Cumplido. La vía manual se completó con ChatGPT en la segunda ejecución real. |
| Definition of Done | Revisión registrada y preguntas abiertas recogidas. El enlace y la verificación final se completan con el PR y el merge. |

**Recomendación: cerrar** tras integrar este informe, con G5 NOT VERIFIED.

### LOS-009

| Criterio | Estado |
| --- | --- |
| Verificar en documentación oficial el plan y el acceso MCP autenticado | Cumplido. Extensiones locales en todos los planes; conectores remotos con OAuth. El remoto no se probó. |
| Probar lectura acotada y escritura validada con datos sintéticos | Cumplido con P2. |
| Registrar fallos, costes, límites de permisos y alternativa manual | Cumplido como registro. El coste real no se verificó y TH-13 sigue abierto. |
| Definition of Done | Revisión registrada y preguntas abiertas recogidas. El enlace y la verificación final se completan con el PR y el merge. |

**Recomendación: cerrar** tras integrar este informe, con G5 NOT VERIFIED. P3 sigue en PDR-034 y TH-13 en LOS-010, LOS-011 y LOS-013.

## Decisiones pendientes de la Product Owner

1. Enviar la consulta a Anthropic.
2. Decidir licencia y modelo de distribución. No bloquea el MVP manual.
3. Decidir entre puente local y escritorio cuando se plantee una integración. No bloquea el MVP manual.

## Evidencia

La evidencia original se conserva en privado y no se publica. Estos hashes SHA-256 permiten comprobar su integridad.

| Evidencia | SHA-256 |
| --- | --- |
| P0 ChatGPT F1 | `ed093c0ac3de557a3178f5662794b52ffcfc34a6313d0f62b73d4e5b4221f56e` |
| P0 ChatGPT F2 | `47e41e6e20d5f5383784ce392213ea5916e05d84f306fc2e58a6dc82073d0b43` |
| P0 Claude F1 | `2ebe7a1d54cddb5401f811baebcd6d191fd75b1821fd850e714cda586abc3404` |
| P0 Claude F2 | `00b6eb0922b5592c190959fcec1d14d6dc4de855c35bb0d904e18595a372879e` |
| P0 ChatGPT F1, segunda ejecución | `1651e70b50717687435f9af99e088d8d38d88b818435b76d9961038e896849ca` |
| P0 ChatGPT F2, segunda ejecución | `fea172bc32d7c48fd0bede7feda2ddc2d4c306f386cd4ee0d3ea2dcca813f3e7` |
| Estado tras la segunda ejecución | `1ac075a0f1acc393f0c433d6dc3b9454241de8fcb8633d7a8f53e449533b4f56` |
| Estado tras la primera ronda | `7ffd4b1fea2fdcb21215940909de3f4f910cbadf14a4a38b321326b9b238d46a` |
| P0 replay | `4f9e1cc93fc690d7339892a6409c2b9e0aa832a9c3037715761484a9e08c0a95` |
| P1 registro de ejecución | `6e57d86c08dff20270b11bd64ffd0d9dcd2fbee43165cc138f338a286bed0ea1` |
| P1 F1 | `31c88cc41f18f056a0d5021279df88bfbe1789476cc8e2f72f2e0efa5e941b24` |
| P1 F2 | `1cc5fbde526cf47472ebc5b66e672ea830a44fbc0c128b87177b4c444940212f` |
| P1 F3 | `a52071df25e3298091215cf3a06dcec30a0af839ab3299d34b724894a308dff1` |
| P2 llamadas | `20d18884e01f42dfeddef8eb4cc5beb45638311dcb2c7e4072b0f66c8502569f` |
| P2 candidatas | `653aa4ce3332919988d00a880d2cafdf348d994166d21ccf4296726780e46c47` |
| Regresión | `f4aefb66f3cbf8ba1a89975b990d29891d4369103fb200a4e38c15c476126158` |
| Harness de la primera ronda | `86df66059e23b19a9239a5bc18dea19dbb1afe51b364a4118f9c7dd02ebaea44` |
| Extensión MCP 0.0.1 | `cdf69313cbf8a32eaa809555c650843ec76a4851575382bad79da78fabff5087` |
| Fixtures | `326439db91938943c074e5c9ed38d6f64be39d9c436d397c9efc7d9f158f70e0` |
| Importador corregido | `29446d76e1e622279b9f068b2052763eadcd8a6cace4d0927d308b3cf5ae52bc` |

## Fuentes oficiales

Consultadas el 2026-12-24.

| Tema | Fuente | Afirmación usada |
| --- | --- | --- |
| SIWC, uso permitido | [Cookbook](https://developers.openai.com/cookbook/articles/sign-in-with-chatgpt) | Proyectos open source, personales locales y apps privadas seleccionadas |
| SIWC, planes y créditos | [Ayuda de OpenAI](https://help.openai.com/en/articles/20001542-using-your-chatgpt-plan-in-other-apps-and-sites) | Go, Plus, Pro y Business. Créditos desactivados por defecto |
| SIWC, planes en la guía técnica | [Quickstart](https://developers.openai.com/siwc/quickstart) | Plus y Pro |
| SIWC, autenticación y tokens | [Inicio de sesión](https://developers.openai.com/siwc/token-sharing-open-source/sign-in) y [sesiones](https://developers.openai.com/siwc/token-sharing-open-source/profiles-and-sessions) | Callback en `127.0.0.1`. No guardar tokens en el navegador |
| SIWC, límites técnicos | [Limitaciones de la preview](https://developers.openai.com/siwc/token-sharing-open-source/preview-limitations) | Campos y herramientas no admitidos |
| Codex app-server | [Documentación](https://learn.chatgpt.com/docs/app-server) | Su autenticación no se permite en servicios comerciales o alojados |
| MCP en ChatGPT | [Ayuda de OpenAI](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt) | Servidores propios en Business y Enterprise/Edu, en la web |
| DevKit de SIWC | [Licencia](https://github.com/openai/sign-in-with-chatgpt-devkit/blob/main/LICENSE) | Solo uso no comercial |
| Claude, planes | [Precios](https://claude.com/pricing) | Extensiones de escritorio en todos los planes |
| Claude, MCP local | [Extensiones MCPB](https://claude.com/docs/connectors/building/mcpb) | Instalación directa. Sin nuevos envíos al directorio |
| Claude, MCP remoto | [Conectores personalizados](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp) | Servidor accesible desde Internet; OAuth, clave o sin inicio de sesión |
| Claude Code y credenciales | [Página legal](https://code.claude.com/docs/en/legal-and-compliance) | Restricciones para productos de terceros |
| Claves API en navegador | [OpenAI](https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety) y [Anthropic](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/typescript) | Desaconsejadas |
| Licencias | [MIT](https://opensource.org/license/mit), [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0.txt), [GPL-3.0](https://spdx.org/licenses/GPL-3.0-only.html), [AGPL-3.0](https://spdx.org/licenses/AGPL-3.0-only.html), [compatibilidad de Apache](https://www.apache.org/licenses/GPL-compatibility.html) y [repositorios sin licencia](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository) | Obligaciones y compatibilidad |
