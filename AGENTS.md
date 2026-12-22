# Instrucciones para agentes de desarrollo

Estas reglas se aplican a todo el repositorio y a cualquier agente de desarrollo.

## Inicio de sesión

1. Recupera la issue, sus criterios, el estado de sus dependencias y el último traspaso en la issue o el PR asociado. Usa GitHub como fuente del estado del trabajo.
2. Comprueba la rama, la revisión actual, los cambios locales y la relación con la rama remota. Conserva cambios ajenos y continúa en la rama de la issue si existe. Sigue la [guía de contribución](CONTRIBUTING.md).
3. Lee el [contexto del producto](docs/PROJECT_CONTEXT.md), el [README](README.md), los documentos de dominio y los ADR aplicables.
4. Mantén el cambio dentro de la issue. Si encuentras una contradicción que cambia el alcance o una decisión aprobada, regístrala en la revisión y resuélvela con la persona responsable antes de implementar la parte afectada.

## Límites arquitectónicos

- Conserva las reglas de negocio en dominio y aplicación. UI, persistencia, almacenamiento e IA se conectan mediante puertos y adaptadores. Las dependencias apuntan hacia el dominio.
- Versiona contratos y esquemas de intercambio, valida en los límites y documenta las migraciones. Conserva procedencia, referencias y anotaciones personales. Mantén separados el procesamiento de clases y la evidencia de aprendizaje.
- Mantén el núcleo independiente de instituciones, interfaces y proveedores. Conserva la persistencia local como base y la sincronización como opción. Las skills de aprendizaje, sus esquemas y validadores pertenecen al repositorio.
- Los cambios de stack y las dependencias que condicionen la arquitectura requieren un ADR resuelto y aprobado. Actualiza el ADR antes de cambiar una decisión aprobada. Limita los prototipos descartables a spikes autorizados por su issue. Consulta [arquitectura](docs/ARCHITECTURE.md) y [decisiones pendientes](docs/engineering/ENGINEERING_STANDARDS.md#decisiones-pendientes).

## Revisión y pruebas

- Revisa el diff completo contra los criterios de la issue. Comprueba alcance, límites arquitectónicos, datos sensibles y coherencia con la documentación.
- Ejecuta las verificaciones pertinentes y registra qué comprobaste, cómo y con qué resultado. Cuando una prueba falle, quede pendiente o resulte inaplicable, registra el motivo. Usa los [estándares de ingeniería](docs/engineering/ENGINEERING_STANDARDS.md#pruebas-y-evidencia) y [los escenarios de calidad](docs/QUALITY.md).
- Usa datos sintéticos para ejemplos, pruebas y evidencias. Mantén secretos, credenciales y material académico privado fuera de archivos versionados, logs, capturas e issues.
- Distingue propuestas, cambios implementados y resultados verificados. Solicita autorización antes de hacer push, merge o cerrar issues.

## Cierre de sesión

Antes de terminar o transferir el trabajo, registra el traspaso en el PR asociado o en la issue si aún no hay PR. Incluye la rama y la revisión evaluada, los cambios y su estado, las verificaciones con resultados y enlaces a evidencia, las decisiones tomadas o pendientes, los bloqueos y la siguiente acción concreta.

Si falta acceso o autorización para publicar, deja el traspaso listo en la respuesta de cierre e indica que sigue pendiente de registrar en GitHub. Conserva el historial del trabajo en la issue o el PR.

Escribe la documentación en español y conserva los identificadores técnicos en inglés.
