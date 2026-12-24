# Estándares de ingeniería

## Arquitectura y contratos

- Aplica Clean Architecture y Ports & Adapters para aislar dominio y casos de uso de UI, almacenamiento e IA. Mantén la dirección de monolito modular descrita en [arquitectura](../ARCHITECTURE.md).
- Define primero los contratos en los límites del sistema. Versiona los esquemas de intercambio y revisa compatibilidad, validación en frontera y migración de datos existentes cuando cambien.
- Mantén la procedencia y las referencias verificables. Usa las reglas de [metodología](../LEARNING.md) para distinguir material fuente, aportes docentes y contenido generado, y para registrar el aprendizaje por separado del procesamiento.
- Para cambiar el stack, documenta alternativas, criterios, evidencia y consecuencias en un ADR y obtén aprobación antes de adoptarlo en el producto. Mantén cualquier prototipo de evaluación aislado y descartable, dentro de la issue del spike.

## Pruebas y evidencia

Selecciona verificaciones en función del alcance y los [escenarios de calidad](../QUALITY.md).

| Tipo de cambio | Evidencia esperada |
| --- | --- |
| Documentación y plantillas | Revisión de alcance, enlaces, consistencia y correspondencia con los criterios. |
| Dominio y casos de uso | Pruebas unitarias de invariantes y de los casos afectados. |
| Contratos | Fixtures válidos e inválidos, validación y compatibilidad o migración cuando aplique. |
| Persistencia y adaptadores | Pruebas de integración. Cubre recuperación, reintentos e idempotencia cuando aplique. |
| Experiencia de usuario | Verificación del flujo afectado, incluida accesibilidad y operación offline cuando correspondan. |
| Spikes | Entorno, versiones, datos de prueba, pasos reproducibles, resultados observados y límites. |

Registra el comando o procedimiento, el entorno cuando afecte el resultado y el resultado observado. Marca el trabajo como **propuesto** mientras se evalúa, **implementado** cuando el cambio existe y **verificado** cuando hay evidencia de que cumple el criterio. Registra por separado las comprobaciones fallidas, pendientes o inaplicables y su motivo.

Identifica el commit evaluado con su SHA o enlaza una revisión inmutable del diff. Tras cualquier cambio que pueda afectar un resultado previo, vuelve a ejecutar las comprobaciones afectadas sobre la nueva revisión y actualiza la evidencia en la issue o el PR.

### Automatización futura

Queda pendiente configurar verificaciones automatizadas de documentación, enlaces y exposición de secretos. Define su alcance y herramientas en una issue de seguimiento antes de incorporar un pipeline.

## Criterios de finalización

- Cada criterio de aceptación tiene evidencia comprobable enlazada desde la issue o el PR.
- La revisión cubre alcance, arquitectura, privacidad y coherencia entre código y documentación según corresponda.
- Las comprobaciones aplicables se ejecutaron y se documentaron sus resultados. Las preguntas abiertas tienen seguimiento en GitHub.
- El cierre se realiza tras verificar los criterios y obtener autorización, siguiendo la [guía de contribución](../../CONTRIBUTING.md).

## Decisiones pendientes

| Tema | Seguimiento |
| --- | --- |
| Cliente móvil | Community CLI seleccionado por la Product Owner para el incremento posterior al MVP. Validación experimental, versión de producción y autorización de implementación pendientes. [ADR-0001](../adr/0001-mobile-framework.md) · [LOS-007](https://github.com/gaberse/learning-os/issues/7) · [#20](https://github.com/gaberse/learning-os/issues/20) |
| Cliente instalable de escritorio | Framework pendiente de un spike separado posterior al MVP web. [PDR-029](../product/PRODUCT_DECISIONS.md#estrategia-multiplataforma) · [#21](https://github.com/gaberse/learning-os/issues/21) |
| Acceso a IA y MCP | Estrategia aprobada: el intercambio manual es la única vía obligatoria del MVP. Las integraciones son opcionales y condicionadas. Siguen pendientes sus contratos, costos y permisos, y la respuesta de Anthropic. [ADR-0002](../adr/0002-ai-access.md) · [LOS-008](https://github.com/gaberse/learning-os/issues/8) · [LOS-009](https://github.com/gaberse/learning-os/issues/9) |
| Datos y almacenamiento | Persistencia web: IndexedDB con Dexie, dirección aprobada con condiciones. Siguen pendientes la protección de datos, los navegadores reales, los límites de recursos, el contrato de respaldo, la sincronización y el almacenamiento nativo. [ADR-0003](../adr/0003-local-first-storage.md) · [LOS-011](https://github.com/gaberse/learning-os/issues/11) · [LOS-013](https://github.com/gaberse/learning-os/issues/13) · [#24](https://github.com/gaberse/learning-os/issues/24) |
| Web y herramientas | Cliente React independiente o interfaz universal, tooling del monorepo y distribución. Revisar durante la aprobación de la arquitectura. [LOS-013](https://github.com/gaberse/learning-os/issues/13) |
| Autenticación, editor y repaso | Autenticación y límites de confianza, editor enriquecido y algoritmo de repaso por definir. [LOS-006](https://github.com/gaberse/learning-os/issues/6) · [LOS-012](https://github.com/gaberse/learning-os/issues/12) · [Metodología](../LEARNING.md) |
| Visibilidad y licencia | El repositorio es público. La estrategia de visibilidad y la licencia quedan pendientes de decisión de la Product Owner. |
