# Instrucciones para agentes de desarrollo

Estas reglas se aplican a todo el repositorio y a cualquier agente de desarrollo.

## Antes de editar

1. Lee la issue en GitHub, sus dependencias y criterios de aceptación. Consulta el [README](README.md), los documentos de dominio y los ADR que afecten al cambio.
2. Inspecciona el estado de Git, conserva cambios ajenos y trabaja en una rama corta. Sigue la [guía de contribución](CONTRIBUTING.md) para ramas, commits y PR.
3. Mantén el cambio dentro de la issue. Si encuentras una contradicción que cambia el alcance o una decisión aprobada, regístrala en la revisión y resuélvela con la persona responsable antes de implementar la parte afectada.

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

Escribe la documentación en español y conserva los identificadores técnicos en inglés.
