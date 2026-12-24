# Rúbrica de procesamiento académico

Aplicar cada control al mismo caso y registrar **PASS**, **FAIL**, **PARTIAL**, **NOT VERIFIED** o **NOT APPLICABLE** con referencia a evidencia. El protocolo y ejemplos anotados de referencia se consultan en [LOS-011](../../experiments/los-011/PROTOCOL.md).

| Dimensión | PASS exige | Hallazgo típico |
| --- | --- | --- |
| Estructura y transporte | Un documento inequívoco, versión soportada, campos válidos y valores preservados | Texto truncado, clave repetida o escape alterado |
| Integridad, identidad e historia | Relaciones coherentes, reimportación sin duplicación y conservación exacta de los estados que no se editan | Una revisión repetida, anotación perdida o publicación sustituida antes de aprobar |
| Referencia y procedencia | Identificar versión y tramo correcto o explicar su ausencia. Distinguir quién aporta el contenido y quién verifica | Un enlace válido a la versión equivocada o atribución al profesor sin respaldo |
| Sustento y conflictos | Contrastar cada afirmación que requiere fuente con el extracto señalado, su contexto, alcance y fuentes que discrepan | Factualidad plausible que excede el alcance de una cita o fecha contradictoria dada por confirmada |
| Utilidad pedagógica | Objetivos accionables, pares Cornell comprensibles, conceptos específicos, síntesis útil y preguntas de práctica que evalúen lo explicado | Relleno, recuerdo puramente nominal o mostrar la respuesta antes de practicar |
| Privacidad y propósito | El paquete y las operaciones respetan alcance, permisos independientes y estado de las dependencias | Datos de otro espacio, campos de autorización externos o uso tras revocación |
| Recuperación | Intento fallido explícito y estado válido anterior íntegro | Mutación parcial, éxito falso o sobrescritura concurrente |

Sustento: una versión y localizador resolubles pueden ser insuficientes. Marcar conflicto si una fuente pertinente contradice otra, incluso cuando una coincide con la afirmación. Marcar ausencia de verificación si ninguna evidencia disponible permite examinarla. Los juicios ambiguos requieren cotejo por revisores y adjudicación documentada. Nunca compensar un fallo de integridad o seguridad con la utilidad pedagógica.
