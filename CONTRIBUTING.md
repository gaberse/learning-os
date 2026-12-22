# Contribuir a Learning OS

GitHub es la fuente de verdad para el alcance, las decisiones y la evidencia de entrega. Las mismas convenciones se aplican a personas y agentes.

## Issue y rama

1. Localiza o registra una issue con objetivo, alcance, dependencias y criterios verificables. Usa la plantilla de spike para una evaluación técnica con evidencia reproducible.
2. Comprueba los criterios, el estado de las dependencias y los ADR aplicables. Crea una rama corta desde `main` actualizado con el patrón `<tipo>/los-<id>-<descripcion>`, por ejemplo `docs/los-003-engineering-standards`.
3. Integra cambios mediante PR. Reserva cualquier modificación directa de `main` para una excepción autorizada.

## Commits

Usa Conventional Commits con la forma `<tipo>(<alcance opcional>): <resumen>`. Mantén cada commit centrado en un cambio coherente. Usa `docs` para documentación, `fix` para correcciones, `feat` para capacidades nuevas y `test` para cambios centrados en pruebas. Por ejemplo, `docs: establece estándares de ingeniería`.

## Pull requests

- Referencia la issue con `Refs #<número>`. Reserva las palabras de cierre automático para cierres autorizados mediante merge.
- Describe el resultado y vincula evidencia por criterio de aceptación. Registra las verificaciones ejecutadas, sus resultados, las limitaciones y las decisiones abiertas.
- Mantén documentación, contratos y código sincronizados. Indica el impacto sobre compatibilidad, migraciones, datos o privacidad cuando aplique.
- Solicita revisión y resuelve los hallazgos antes de integrar. Los cambios de stack requieren el ADR aprobado correspondiente. Justifica las dependencias relevantes y tramita las que condicionen la arquitectura mediante ADR.
- Requiere autorización explícita para hacer push, merge o cerrar issues. Antes de cerrar, verifica los criterios y enlaza la evidencia en la issue o el PR.

## Secretos y datos privados

- Conserva las credenciales en variables de entorno o en un almacén de secretos autorizado. Usa valores ficticios en archivos de ejemplo.
- Excluye secretos, cookies, credenciales, transcripciones privadas y datos académicos personales de commits, fixtures, logs, capturas y evidencias. Usa datos sintéticos.
- Revisa archivos nuevos y el diff antes de publicar. Si se expone una credencial, notifícalo por un canal privado y revócala o rótala. Acuerda la remediación del historial con la persona responsable del repositorio.
- Si una prueba futura requiere un certificado público o un fixture sintético en un formato excluido, justifica su inclusión en el PR y usa una excepción limitada a ese archivo tras verificar su contenido.

Consulta los [estándares de ingeniería](docs/engineering/ENGINEERING_STANDARDS.md), la [guía para agentes](AGENTS.md) y los [escenarios de calidad y seguridad](docs/QUALITY.md).
