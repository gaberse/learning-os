# Calidad, seguridad y verificación

La [SRS v0.3](requirements/SRS.md) conserva requisitos y [escenarios de calidad](requirements/NON_FUNCTIONAL_REQUIREMENTS.md#escenarios-de-calidad) canónicos. AW-09 define la estrategia de verificación. Las pruebas de producto, auditorías, perfilado y resultados del piloto siguen pendientes.

## Controles y escenarios

- Aislamiento y confidencialidad requieren comprobar Actor, workspace, recurso y propósito. Una referencia, dato importado o texto generado no confiere permiso. Almacenamiento local, respaldo y transferencia se evalúan por separado. La incertidumbre bloquea y la disponibilidad se comprueba en forma independiente. [AW-02 y AW-04](architecture/ARCHITECTURE_DECISIONS.md) · [Límites y amenazas](architecture/TRUST_BOUNDARIES.md)
- Validación de contrato e integridad y verificación semántica tienen resultados separados. Una parcial apta declara faltantes y afirmaciones sin verificar. Ambas modalidades requieren aprobación explícita; el fallo conserva la publicación anterior permitida y el trabajo personal. La importación equivalente no duplica registros. AC-05-A/B, AC-06-A/B/C, AC-08-A y QS-03/04.
- Offline requiere datos locales autorizados. Reabrir y recuperar borradores no dispara envíos a IA. La vía manual evita una API pagada obligatoria. Permisos y autenticación para integraciones oficiales siguen sujetos a su spike y excluyen reutilizar credenciales de sesión. QS-02/05 y [flujos críticos](architecture/CRITICAL_FLOWS.md).
- Respaldo incluye únicamente lo autorizado. Restaurar exige cotejo de inventario, valores, cardinalidad, relaciones y archivos esperados. Extras, duplicados, datos incorrectos o faltantes bloquean la aceptación, incluso si se recupera el 100 % de lo esperado. AC-15-B/C, QS-06 y KPI-007/008.

## Evidencia por riesgo y vertical slice

| Nivel | Evidencia planificada |
| --- | --- |
| Unitario | Invariantes de dominio y casos de uso, decisión de publicar, atribución de evidencia, permisos y separación de métricas. |
| Integración y contrato | Fixtures válidos, inválidos y parciales, migración, duplicados, interrupción, recuperación y exclusión de datos no autorizados. Los contratos neutrales no exigen que los proveedores generen texto idéntico. |
| E2E y revisión independiente | Recorrido manual crítico, edición y práctica offline, regreso de conexión, restauración exacta y estados visibles. Verificar el diff, decisiones y evidencia del trabajo de agentes de manera independiente. |
| Accesibilidad, i18n y rendimiento | Auditar WCAG 2.2 AA en el alcance acordado, verificar estados y flujos en los idiomas admitidos, y medir con cargas y entornos representativos antes de fijar umbrales. NFR-07/09/10 y QS-07/09/10. |
| Privacidad, integridad y portabilidad | Verificaciones negativas de aislamiento, revocación y propósito, procedencia semántica, pérdida, duplicados, restauración exacta y recuperación offline. Revisar por criticidad antes de ampliar el vertical slice. |

Para cambios documentales aplicar los [estándares de ingeniería](engineering/ENGINEERING_STANDARDS.md). LOS-013 consolida la estrategia y LOS-014 sigue la automatización. El [registro de amenazas](architecture/TRUST_BOUNDARIES.md#matriz-de-amenazas) propone controles y pruebas, sin declararlos implementados ni aceptar riesgo residual.
