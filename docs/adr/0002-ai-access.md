# ADR-0002 — Bring Your Own AI
Estado: requisito de producto aceptado; mecanismos pendientes de validación.
## Decisión de producto
No exigir API de pago. Importación manual de paquete estructurado como fallback universal; MCP como integración candidata; acceso directo mediante suscripción solo cuando exista autorización oficial y elegibilidad comprobada. BYO API Key opcional.
## Consecuencias
MCP no convierte por sí solo una suscripción en API. El asistente puede iniciar herramientas autorizadas según su plan y cliente; no se garantiza procesamiento desatendido desde la app. No reutilizar tokens de sesión privados ni automatizar interfaces para eludir condiciones.
## Spike
Probar un flujo lectura de fuente autorizada -> generación -> validación -> staging -> aprobación en ChatGPT y Claude. Documentar plan, permisos, límites, costo, cliente, autenticación y disponibilidad. Si falla, conservar flujo manual.
