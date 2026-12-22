# Quality, Security & Validation — v0.1
## Escenarios de aceptación propuestos
- Reimportar la misma unidad no duplica sesiones ni tarjetas.
- Una referencia a fuente inexistente impide publicar como verificada.
- Una unidad parcial conserva explícitamente campos faltantes.
- Reprocesar no elimina anotaciones ni evidencia previa.
- Una unidad descargada se consulta offline; modo manual funciona sin cuenta IA.
- Exportar e importar un respaldo conserva IDs y relaciones; comprobar integridad y migración.
- Una cuenta no puede consultar ni modificar datos de otra.
## Seguridad
Autenticación oficial cuando disponible; no contraseñas de asistentes, cookies de sesión ni claves incrustadas en clientes. Tokens limitados, revocables y almacenados de forma segura. Consentimiento para transferir fuentes a IA; minimizar datos personales. Tratar documentos como datos no confiables, no como instrucciones. Validar salidas, sanitizar contenido renderizado, limitar tamaño y tipos de archivos. MCP con permisos por workspace y confirmación de escrituras sensibles.
## Pruebas
Unitarias de dominio, contratos con fixtures válidos/inválidos, integración de persistencia y migraciones, E2E web/móvil, pruebas de accesibilidad, seguridad y recuperación. Evaluación pedagógica con rúbrica y revisión de muestras; comparar resultados de proveedores sin exigir texto idéntico.
## Riesgos
Elegibilidad de suscripciones, exposición de documentos, divergencia de clientes, conflictos de sync, pérdida de datos locales, alucinaciones, sobreingeniería. Registrar propietario, mitigación y estado al iniciar implementación.
