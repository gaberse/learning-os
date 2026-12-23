# Flujos arquitectónicos críticos

Las secuencias son especificaciones documentales. Las guardas provienen de la [SRS v0.3](../requirements/SRS.md) y del [modelo de dominio](../domain/DOMAIN_MODEL.md). Se indican los límites de confianza en [TB-01 a TB-06](TRUST_BOUNDARIES.md#límites-de-confianza).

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
    Client->>Policy: Verificar Actor, workspace, acceso y propósito
    alt Permiso indeterminado o recurso inaccesible
        Policy-->>Client: Bloquear uso no autorizado o inaccesible
        Client-->>Student: Mostrar faltantes y conservar borrador permitido
    else Contexto permitido y disponible
        Client-->>Student: Preparar selección mínima para revisar
        Student->>Client: Solicitar entrega explícita
        Client->>Policy: Revalidar antes de entregar el paquete
        alt Permiso cambió o ya no se puede determinar
            Client-->>Student: Bloquear la entrega afectada
        else Entrega permitida
            Student->>Assistant: Transferir manualmente el paquete permitido
            Assistant-->>Student: Devolver resultado externo
            Student->>Review: Importar datos no confiables
            Review->>Review: Registrar intento y validar candidata
            alt Contrato o integridad bloqueante
                Review-->>Student: Rechazo técnico sin sustituir la vigente
            else Candidata apta completa o parcial
                Review-->>Student: Mostrar versión, faltantes y estado semántico
                alt Cambio material, rechazo o abandono
                    Review-->>Student: Revalidar cambio o dejar la vigente intacta
                else Aprobación explícita de versión exacta
                    Student->>Review: Aprobar como estudiante autorizado
                    Review->>Store: Cambiar revisión vigente con guarda de consistencia
                    alt Fallo de publicación
                        Store-->>Review: Mantener la vigente previa permitida
                    else Publicación confirmada
                        Review-->>Student: Avisar de la revisión sin sobrescribir cuaderno personal
                    end
                end
            end
        end
    end
```

- **Preparación.** Seleccionar versión, localizador, procedencia y fragmentos. Usar solo contexto mínimo autorizado para transferencia. Si se excluye una fuente, hacer explícito el faltante y revisar un nuevo paquete antes de entregarlo. El producto controla lo que prepara o entrega; el estudiante controla lo que posteriormente copia fuera de Learning OS.
- **Importación y revisión.** Manejar intento, candidata, validación, aprobación y vigente como estados distinguibles. Validar el contrato y la integridad antes de publicar. La verificación semántica evalúa sustento por afirmación y no se deduce de una referencia válida. Una parcial apta expone faltantes visibles y afirmaciones sin respaldo como no verificadas. La importación equivalente no duplica sesiones, fichas o revisiones equivalentes. Los denominadores de KPI-001/002 permanecen.
- **Aprobación y publicación.** Vincular el acto humano a la versión validada, con Actor y Learner del contexto. Cambiar materialmente la candidata exige revisar validación y obtener aprobación nueva. Un rechazo, abandono o fallo no sustituye la vigente previa permitida. La transición describe consistencia observable. El mecanismo transaccional, recuperación física y esquema detallado quedan en LOS-010/011.
- **Cuaderno personal.** La llegada de revisión conserva ediciones, anotaciones, identidad e historial autorizado. Avisar de la nueva revisión. Incorporar fragmentos aprobados requiere acción explícita con procedencia; reanclar una anotación es manual. AC-07-A, AC-08-A/B.
- **Offline y reconexión.** Con datos locales autorizados se puede seleccionar, revisar, editar, practicar y preparar solicitudes. Una referencia externa inaccesible o una autorización indeterminada se informa y bloquea para la operación afectada. El salto al asistente requiere que el usuario pueda usarlo fuera del flujo local. Volver a estar en línea no transfiere paquetes ni reintenta IA automáticamente. QS-05, BR-12/13/18.

## Variante MCP condicional

```mermaid
sequenceDiagram
    participant Student as Estudiante
    participant Client as Cliente local
    participant Gateway as Gateway opcional
    participant Provider as Proveedor oficial por verificar
    participant Review as Frontera local de importación
    Student->>Client: Iniciar integración para contexto revisado
    Client->>Client: Comprobar permiso, disponibilidad y conexión
    alt Sin conexión, elegibilidad o autorización comprobada
        Client-->>Student: Conservar borrador local y ofrecer recorrido manual
    else Conexión y mecanismo oficial validados
        Client->>Gateway: Enviar selección permitida con alcance explícito
        Gateway->>Gateway: Comprobar identidad y alcance
        Gateway->>Provider: Operación autorizada
        Provider-->>Gateway: Resultado no confiable
        Gateway-->>Client: Resultado sujeto a revalidación
        Client->>Review: Importar como candidata con las guardas locales
        Review-->>Student: Revisar y aprobar explícitamente si es apta
    end
```

Variante conceptual condicionada a LOS-008/009. No supone que una suscripción ofrezca API, MCP o un sentido concreto de llamada. El gateway delimita permisos. Si hiciera falta staging, su custodia se aprobaría por separado. Sync es otra decisión y no concede lectura al proveedor de un almacén local desconectado. Un retorno inválido o sin vigencia de autorización queda bloqueado en la frontera local. Las modalidades de contrato, credenciales oficiales, alcance, conectividad y costo deben demostrarse. ADR-0002 y AW-05.

## Flujos complementarios

| Flujo y límites | Camino normal | Resultado adverso y evidencia prevista |
| --- | --- | --- |
| Respaldo y restauración · TB-01/02/03/05 | Delimitar workspace y propósito Backup, enumerar registros, relaciones y archivos esperados autorizados, emitir exportación abierta y versionada. Al restaurar, cotejar versión, identidad, valores, cardinalidad, relaciones y archivos antes de activar el resultado. | Referencias externas no implican inclusión de bytes. Incompatibilidad, duplicados, faltantes, valores incorrectos y extras bloquean, incluso con 100 % recuperado según KPI-007. Preservar último estado válido ante fallo. AC-15-A/B/C, QS-03/06, KPI-007/008. |
| Revocación · TB-01/02/03/04/06 | Revocar el propósito afectado. Identificar dependencias autorizadas por versión y fragmento y reevaluar la operación y retención por contexto. | Bloquear si no se determina autorización. No propagar indiscriminadamente a todos los derivados ni prometer recuperar o eliminar material ya transferido. Retener solo contenido y metadatos permitidos. AC-11-B/C, QS-02, IC-26/27. |
| Práctica y evidencia · TB-01/02 | Crear LearningAttempt situado. Guardar trabajo original, Learner, Actor y contexto; registrar evaluaciones separadas y derivar dominio y WDL desde evidencia válida. | Intentos repetidos, incompletos, corrección o reevaluación no duplican evidencia, reescriben respuestas ni cambian retrospectivamente logros por sí solos. Faltante no es cero. AC-10-A/B/C/D/E, KPI-010. |
| Tutor contextual · TB-01/02/04/05 | Preparar pregunta y selección autorizada localmente. Distinguir contexto oficial, docente y personal, explicar qué se compartirá y revalidar al entregar. Respuesta externa vuelve por revisión como dato no confiable. | Fuente inaccesible o revocada queda fuera. Una sugerencia no equivale a evaluación válida, publicación ni acción autorizada. Offline permite preparar y guardar sin autoenvío. AC-11-A/B/C, QS-02/05. |
