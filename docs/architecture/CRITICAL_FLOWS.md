# Flujos arquitectónicos críticos

Las secuencias son especificaciones documentales. Las guardas provienen de la [SRS v0.3](../requirements/SRS.md) y del [modelo de dominio](../domain/DOMAIN_MODEL.md). Se indican los límites de confianza en [TB-01 a TB-07](TRUST_BOUNDARIES.md#límites-de-confianza).

## Procesamiento manual y publicación

```mermaid
sequenceDiagram
    participant Student as Estudiante y Actor
    participant Client as Cliente local
    participant Policy as Política y disponibilidad
    participant Assistant as Asistente externo
    participant Review as Importación y revisión local
    participant Store as Almacén local
    Student->>Client: Seleccionar fuentes y propósito
    Client->>Policy: Comprobar autorización y disponibilidad por separado
    break Permiso denegado, revocado o indeterminado o fuente inaccesible
        Client-->>Student: Bloquear uso afectado y mostrar faltantes
    end
    Client-->>Student: Preparar selección mínima para revisar
    Student->>Client: Solicitar entrega explícita
    Client->>Policy: Revalidar Actor, workspace, recursos, propósito y dependencias
    break Transferencia no autorizada o contexto no disponible
        Client-->>Student: Bloquear entrega y conservar lo permitido
    end
    Student->>Assistant: Transferir manualmente el paquete permitido
    Assistant-->>Student: Devolver resultado externo
    Student->>Review: Solicitar importación como datos no confiables
    Review->>Policy: Aplicar guarda de importación G1
    break Importación denegada, revocada o indeterminada
        Review-->>Student: Bloquear incorporación y explicar el estado permitido
    end
    Review->>Review: Comprobar disponibilidad y validar contrato e integridad
    break Error bloqueante
        Review-->>Student: Rechazo técnico sin cambiar la vigente
    end
    Review-->>Student: Mostrar versión, faltantes y dictamen semántico
    break Cambio material, rechazo o abandono
        Review-->>Student: Revalidar cambios o dejar la vigente sin sustituir
    end
    Student->>Review: Aprobar explícitamente la versión exacta
    Review->>Policy: Aplicar guarda de publicación G2 sobre la decisión actual
    break Publicación denegada, revocada o indeterminada
        Review-->>Student: Bloquear cambio y conservar solo lo autorizado
    end
    Review->>Store: Cambiar CurrentPublication si se cumplen las guardas
    alt Fallo de publicación
        Store-->>Review: No sustituir revisión previa autorizada
    else Publicación confirmada
        Review-->>Student: Avisar sin sobrescribir el cuaderno personal autorizado
    end
```

### Guardas locales compartidas

| Guarda | Momento y alcance | Resultado si no procede |
| --- | --- | --- |
| G1 · Autorización de importación | Antes de incorporar el resultado al workspace, resolver Actor, workspace de destino, recurso recibido, propósito de incorporación local y dependencias afectadas. Las referencias declaradas por el resultado se tratan como datos; comprobar el permiso aplicable cuando se identifican y antes de cualquier efecto. La autorización previa para transferir contexto no concede autorización de importación. | Ante permiso revocado, denegado o indeterminado, bloquear la incorporación afectada sin activar candidata ni cambiar CurrentPublication. Retener contenido o diagnósticos únicamente cuando lo permitan los permisos vigentes. |
| G2 · Autorización de publicación | Inmediatamente antes del cambio de CurrentPublication, volver a evaluar Actor, workspace, revisión exacta, propósito de publicación local y dependencias afectadas. Comprobar la vigencia de permisos y restricciones para el uso propuesto. La aprobación de esa revisión expresa una decisión humana y no sustituye la autorización. | Ante permiso revocado, denegado o indeterminado, bloquear el cambio. Mantener la revisión previa, el cuaderno personal y sus anotaciones hasta donde sigan autorizados. Comunicar las restricciones sin reintroducir contenido no permitido. |

En ambas puertas, **autorización** determina si se puede efectuar la operación; **disponibilidad** determina si puede accederse al recurso. La **validación técnica** verifica contrato e integridad. La **verificación semántica** evalúa sustento de las afirmaciones. La **aprobación explícita** identifica la revisión exacta que el estudiante autorizado desea publicar. La falta de una fuente puede permitir una parcial cuando el contrato lo admite; un permiso no resuelto sobre el contenido incorporado o publicado no se convierte en un faltante admisible. Evaluar dependencias según propósito, sin heredar restricciones indiscriminadamente.

- **Preparación.** Seleccionar versión, localizador, procedencia y fragmentos. Usar solo contexto mínimo autorizado para transferencia. Si se excluye una fuente, hacer explícito el faltante y revisar un nuevo paquete antes de entregarlo. El producto controla lo que prepara o entrega; el estudiante controla lo que posteriormente copia fuera de Learning OS.
- **Importación y revisión.** Manejar intento, candidata, validación, aprobación y vigente como estados distinguibles. Validar el contrato y la integridad antes de publicar. La verificación semántica evalúa sustento por afirmación y no se deduce de una referencia válida. Una parcial apta expone faltantes visibles y afirmaciones sin respaldo como no verificadas. La importación equivalente no duplica sesiones, fichas o revisiones equivalentes. Los denominadores de KPI-001/002 permanecen.
- **Aprobación y publicación.** Vincular el acto humano a la versión validada, con Actor y Learner del contexto. Cambiar materialmente la candidata exige revisar validación y obtener aprobación nueva. Un rechazo, abandono o fallo no sustituye la vigente previa permitida. La transición exige G2 y describe consistencia observable. El mecanismo transaccional, recuperación física y esquema detallado quedan en LOS-010/011.
- **Cuaderno personal.** La llegada de revisión conserva ediciones, anotaciones, identidad e historial autorizado. Avisar de la nueva revisión. Incorporar fragmentos aprobados requiere acción explícita con procedencia; reanclar una anotación es manual. AC-07-A, AC-08-A/B.
- **Offline y reconexión.** Con datos locales autorizados se puede seleccionar, revisar, editar, practicar y preparar solicitudes. Una referencia externa inaccesible o una autorización indeterminada se informa y bloquea para la operación afectada. El salto al asistente requiere que el usuario pueda usarlo fuera del flujo local. Volver a estar en línea no transfiere paquetes ni reintenta IA automáticamente. QS-05, BR-12/13/18.

## Variante MCP condicional

```mermaid
sequenceDiagram
    participant Student as Estudiante autorizado
    participant Client as Cliente local
    participant Bridge as Integración opcional por validar
    participant Provider as Proveedor oficial por verificar
    participant Review as Importación y publicación locales
    Student->>Client: Iniciar integración para contexto revisado
    Client->>Client: Revalidar permiso, disponibilidad y conexión
    break Sin conexión, elegibilidad o permiso vigente y determinado
        Client-->>Student: Bloquear el envío y ofrecer recorrido manual
    end
    Client->>Bridge: Entregar selección de alcance permitido
    Bridge->>Provider: Interacción oficial de topología por validar
    alt Fallo, cancelación o autorización revocada
        Bridge-->>Client: Informar interrupción sin publicar
        Client-->>Student: Conservar lo permitido y volver al recorrido manual
    else Resultado recibido
        Provider-->>Client: Resultado no confiable por vía autorizada
        Client->>Review: Solicitar importación y aplicar G1
        alt G1 falla o la candidata no supera validación
            Review-->>Student: Bloquear incorporación o publicación según la etapa
        else Candidata apta
            Review-->>Student: Mostrar versión y dictamen para revisión
            Student->>Review: Aprobar explícitamente la revisión exacta
            Review->>Review: Aplicar G2 antes de cambiar CurrentPublication
            alt Revocación, permiso denegado o indeterminado, o fallo
                Review-->>Student: Bloquear cambio y conservar solo lo autorizado
            else Guardas locales satisfechas
                Review-->>Student: Confirmar cambio local y preservar trabajo permitido
            end
        end
    end
```

Variante conceptual condicionada a [ADR-0002](../adr/0002-ai-access.md#condiciones-de-las-integraciones-opcionales). LOS-008/009 probaron una [variante local](../evidence/los-008-009/INFORME.md), no este tramo remoto. No supone que una suscripción ofrezca API, MCP o un sentido concreto de llamada. El gateway delimita permisos. Si hiciera falta staging, su custodia se aprobaría por separado. Sync es otra decisión y no concede lectura al proveedor de un almacén local desconectado. Las flechas del tramo remoto ilustran responsabilidades y no fijan intermediarios ni dirección de un protocolo. G1 y G2 son las mismas guardas del recorrido manual. Si se rechaza, abandona o modifica materialmente la revisión, aplican sus mismas reglas de bloqueo y revalidación. Un retorno inválido o una autorización revocada, denegada o indeterminada se trata en la etapa local que corresponda. El fallback manual requiere un acto explícito y sus propios permisos vigentes; no reenvía automáticamente. Las modalidades de contrato, credenciales oficiales, alcance, conectividad y costo deben demostrarse. ADR-0002 y AW-05.

## Flujos complementarios

| Flujo y límites | Camino normal | Resultado adverso y evidencia prevista |
| --- | --- | --- |
| Respaldo y restauración · TB-01/02/03/05 | Delimitar workspace y propósito Backup, enumerar registros, relaciones y archivos esperados autorizados, emitir exportación abierta y versionada. Al restaurar, cotejar versión, identidad, valores, cardinalidad, relaciones y archivos antes de activar el resultado. | Referencias externas no implican inclusión de bytes. Incompatibilidad, duplicados, faltantes, valores incorrectos y extras bloquean, incluso con 100 % recuperado según KPI-007. Preservar último estado válido ante fallo. AC-15-A/B/C, QS-03/06, KPI-007/008. |
| Revocación · TB-01/02/03/04/06 | Revocar el propósito afectado. Identificar dependencias autorizadas por versión y fragmento y reevaluar la operación y retención por contexto. | Bloquear si no se determina autorización. No propagar indiscriminadamente a todos los derivados ni prometer recuperar o eliminar material ya transferido. Retener solo contenido y metadatos permitidos. AC-11-B/C, QS-02, IC-26/27. |
| Práctica y evidencia · TB-01/02 | Crear LearningAttempt situado. Guardar trabajo original, Learner, Actor y contexto; registrar evaluaciones separadas y derivar dominio y WDL desde evidencia válida. | Intentos repetidos, incompletos, corrección o reevaluación no duplican evidencia, reescriben respuestas ni cambian retrospectivamente logros por sí solos. Faltante no es cero. AC-10-A/B/C/D/E, KPI-010. |
| Tutor contextual · TB-01/02/04/05 | Preparar pregunta y selección autorizada localmente. Distinguir contexto oficial, docente y personal, explicar qué se compartirá y revalidar al entregar. Respuesta externa vuelve por revisión como dato no confiable. | Fuente inaccesible o revocada queda fuera. Una sugerencia no equivale a evaluación válida, publicación ni acción autorizada. Offline permite preparar y guardar sin autoenvío. AC-11-A/B/C, QS-02/05. |
