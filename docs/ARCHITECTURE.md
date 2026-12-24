# Arquitectura lógica de Learning OS

**Estado.** LOS-006 formaliza las decisiones AW-01 a AW-09 aprobadas por la Product Owner en el Architecture Workshop. La documentación de LOS-006 fue aprobada en la segunda revisión independiente de Arquitectura y Producto. La aprobación de la arquitectura técnica definitiva y la priorización se mantienen en [LOS-013](https://github.com/gaberse/learning-os/issues/13).

La arquitectura usa la [SRS v0.3](requirements/SRS.md) y el [modelo de dominio](domain/DOMAIN_MODEL.md) como fuentes canónicas. Su baseline de referencia es `6eb4626d28fe598e78bd4577fec6bb6aced775da`. Los artefactos de [PRD](PRD.md), [producto](product/MVP_SCOPE.md), [metodología](LEARNING.md) y [calidad](QUALITY.md) mantienen sus propios requisitos y verificaciones.

## Recorrido base

El MVP prioriza web de escritorio y adaptable, con React y TypeScript. El cliente ejecuta el núcleo de aplicación y dominio. Estudia, edita, practica y prepara solicitudes offline con datos disponibles y autorizados. El estudiante entrega explícitamente un paquete permitido a un asistente externo y devuelve el resultado para validación, revisión y publicación local. La reconexión conserva los borradores sin enviarlos automáticamente.

Local-first admite servicios opcionales sin hacerlos necesarios para el recorrido manual. Persistencia operativa, respaldo y sincronización tienen responsabilidades distintas. El dispositivo puede guardar copias gestionadas y referencias externas, con identidad, disponibilidad y autorización diferenciadas. La persistencia web sigue la dirección condicionada de [ADR-0003](adr/0003-local-first-storage.md). No se usan datos académicos reales hasta cumplir su puerta de protección.

## Plataformas posteriores al MVP

[PDR-029](product/PRODUCT_DECISIONS.md#estrategia-multiplataforma) extiende el roadmap con escritorio instalable y móvil. El núcleo TypeScript se conserva independiente de plataforma. Escritorio reutilizará la interfaz web cuando sea viable. La selección móvil y sus condiciones figuran en [ADR-0001](adr/0001-mobile-framework.md). Escritorio mantiene su propia evaluación tecnológica.

## Guía de revisión

- [Decisiones AW-01 a AW-09](architecture/ARCHITECTURE_DECISIONS.md)
- [Contexto, contenedores y componentes C4](architecture/C4_VIEWS.md)
- [Flujos críticos, manual y MCP opcional](architecture/CRITICAL_FLOWS.md)
- [Límites de confianza y amenazas](architecture/TRUST_BOUNDARIES.md)
- [Trazabilidad, pendientes y criterios de LOS-006](architecture/ARCHITECTURE_TRACEABILITY.md)

## Límites del alcance

Las vistas son lógicas. El núcleo modular se ejecuta dentro del cliente y los adaptadores encapsulan plataformas y proveedores. El código compartido no comparte datos ni garantiza reutilización total. La custodia remota, el contrato final de intercambio, los mecanismos de identidad y persistencia y los controles en ejecución quedan pendientes. La integración con asistentes de IA se sigue en [ADR-0002](adr/0002-ai-access.md). Las decisiones del taller no modifican requisitos ni constituyen resultados de spikes.
