# ADR-0002 — Bring Your Own AI

## Estado por ámbito

| Ámbito | Estado |
| --- | --- |
| Estrategia de acceso a IA | Aprobada por la Product Owner el 2026-12-24. |
| Revisión de Arquitectura | Aprobada con ajustes menores AR-001 a AR-003, resueltos en este ADR y en el [informe](../evidence/los-008-009/INFORME.md#revisión-y-aprobación). |
| Intercambio manual | Única vía obligatoria del MVP. Viabilidad experimental comprobada con ChatGPT y Claude. |
| Sign in with ChatGPT (SIWC) y MCP local | Opcionales condicionados, sin compromiso de implementación. |
| Claude Code CLI con suscripción | AWAITING ANTHROPIC CLARIFICATION. Hay condiciones generales, sin autorización formal específica para `claude -p`. No probado. |
| Implementación y distribución de integraciones | No autorizadas. |

## Contexto

Learning OS aprovecha asistentes que el estudiante ya usa, sin exigir API de pago ni backend. ChatGPT y Claude ofrecen mecanismos distintos y con condiciones propias. MCP no convierte una suscripción en API, y no se garantiza procesamiento desatendido desde la app.

## Decisión

1. El intercambio manual con ChatGPT y Claude es la única vía obligatoria del MVP.
2. El núcleo define puertos de procesamiento académico y tutoría contextual. Cada mecanismo es un adaptador reemplazable que declara si está disponible.
3. Toda respuesta entra por el mismo importador como dato no confiable: recepción del formato, contrato, referencias, revisión y aprobación explícita.
4. El importador conserva el original recibido y registra cada normalización. Solo retira marcas de transporte conocidas que se distinguen del contenido. No repara contenido en silencio y rechaza los casos ambiguos, incompletos o inválidos.
5. Ningún adaptador publica, amplía permisos ni cambia a una vía con otro coste. Todo fallo conserva la vía manual, que requiere un acto explícito.
6. SIWC y MCP local quedan como integraciones opcionales condicionadas.

## Alternativas

| Alternativa | Tratamiento |
| --- | --- |
| Intercambio manual | Adoptado para el MVP |
| SIWC desde un proceso local | Opcional condicionada |
| MCP local en Claude Desktop | Opcional condicionada |
| Claude Code CLI con suscripción | En espera de Anthropic |
| API con clave del usuario | Opcional, nunca obligatoria. No desde el navegador |
| MCP remoto | Diferida: requiere hosting y decidir la custodia |
| Login de Claude.ai propio o Agent SDK con suscripción en un producto | Descartada mientras no haya aprobación de Anthropic |
| Cookies, contraseñas, credenciales de sesión o automatización de las webs | Descartada |

## Evidencia y límites

El [informe de LOS-008 y LOS-009](../evidence/los-008-009/INFORME.md) recoge resultados, gates, fuentes fechadas y hashes. Las pruebas usaron datos ficticios, pocas repeticiones y un harness descartable. Demuestran viabilidad experimental y no conformidad del producto. El gate de costos (G5) sigue NOT VERIFIED en todas las vías.

## Consecuencias

- El importador debe tolerar formatos de copia conocidos, y la experiencia manual tiene fricción.
- Las integraciones exigen componentes locales y se mantienen por proveedor.
- El núcleo y los contratos siguen independientes del proveedor.

## Riesgos y mitigaciones

| Riesgo | Mitigación propuesta |
| --- | --- |
| Formato de copia variable | Pedir la respuesta en un bloque de código y probar con respuestas reales. |
| Servicios o condiciones que cambian | Adaptadores aislados y revisión de condiciones antes de distribuir. |
| Rutas alternativas del asistente, [TH-13](../architecture/TRUST_BOUNDARIES.md#matriz-de-amenazas), abierto con prioridad alta | No depender de carpetas legibles para aislar workspaces y advertir al usuario. |
| Prompt injection | Sin herramientas cuando sea posible y publicación fuera del alcance del asistente. |
| Coste inesperado | Aviso previo y sin cambio automático a una vía con otro coste. |

## Condiciones de las integraciones opcionales

Cada integración necesita autorización de la Product Owner. Las dos puertas se revisan por separado y superar una no implica superar la otra.

| Puerta | Condiciones |
| --- | --- |
| Antes de implementar | Validación de seguridad, permisos y privacidad. Costos verificados. Elegibilidad del plan y del uso confirmada con el proveedor. Contrato de [LOS-011](https://github.com/gaberse/learning-os/issues/11) y almacenamiento de [LOS-010](https://github.com/gaberse/learning-os/issues/10). Pruebas repetidas. Decisión sobre el componente local cuando la integración lo requiera. |
| Antes de distribuir | Licencia y modelo de distribución decididos. Condiciones del proveedor revisadas para ese modelo y aprobación escrita cuando se requiera. |

Los riesgos compartidos que afecten al MVP web, incluido TH-13, se evalúan antes de aprobar la arquitectura definitiva en [LOS-013](https://github.com/gaberse/learning-os/issues/13).

## Decisiones pendientes

Licencia, modelo comercial, y puente local frente a escritorio siguen sin decidir ([PDR-032 y PDR-033](../product/PRODUCT_DECISIONS.md#acceso-a-ia-y-público-inicial)). No bloquean el intercambio manual.
