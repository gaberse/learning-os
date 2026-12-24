# ADR-0003 — Persistencia web local-first

## Estado por ámbito

| Ámbito | Estado |
| --- | --- |
| Dirección tecnológica web | Aprobada con condiciones de adopción por Producto y Arquitectura el 2026-12-24. La revisión fue documental, sin reproducir los experimentos. |
| Validación experimental | Parcial. Motores automatizados de Chrome, Firefox y WebKit. Safari real, Edge, corte de energía y borrado por el sistema: NOT VERIFIED. |
| Protección de datos | Abierta. [TH-13](../architecture/TRUST_BOUNDARIES.md#matriz-de-amenazas) sigue con prioridad alta y **bloquea el uso de datos académicos reales**. |
| Almacenamiento nativo móvil | Fuera de esta decisión. Seguimiento en [#24](https://github.com/gaberse/learning-os/issues/24). |
| Implementación de producción | No autorizada. |

## Contexto

El MVP web debe permitir estudiar, editar y practicar sin red, conservar el último estado válido y restaurar con exactitud, sin backend obligatorio. El navegador puede borrar el almacén, quedarse sin espacio o conservar pestañas con código antiguo. Otros procesos del mismo usuario pueden leer sus archivos.

Decisiones relacionadas: [PDR-036 a PDR-041](../product/PRODUCT_DECISIONS.md#persistencia-y-protección-de-datos).

## Decisión

1. **IndexedDB con Dexie** es la dirección condicionada para la persistencia web del MVP, detrás de puertos del núcleo. No determina los adaptadores nativos.
2. **`ArrayBuffer`** es la representación inicial candidata de los archivos gestionados dentro de IndexedDB. **Blob no se usa** como representación persistente predeterminada, por la corrupción silenciosa observada.
3. Registros y archivos que dependan entre sí se confirman en **una misma transacción**.
4. Las escrituras del usuario solicitan durabilidad `strict` cuando el navegador la admite. No equivale a una garantía ante cortes de energía, y su efecto en cada motor no se verificó.
5. Las copias gestionadas y las referencias externas se distinguen por identidad, disponibilidad y autorización.
6. El respaldo es un paquete cerrado que el usuario guarda donde elija. iCloud Drive y Google Drive son destinos manuales opcionales. La base activa no vive en carpetas sincronizadas.

`ArrayBuffer` no fija un tamaño máximo ni demuestra que los archivos grandes sean viables en cualquier equipo.

## Alternativas

| Alternativa | Tratamiento |
| --- | --- |
| IndexedDB con archivos como Blob | Descartada como opción predeterminada. WebKit confirmó guardados truncados con el disco lleno |
| Archivos en OPFS | Alternativa futura condicionada. Exige limpiar huérfanos y probar el disco lleno |
| SQLite/WASM | Solo análisis documental. Ningún resultado justifica hoy su adopción |
| Carpeta visible elegida por el usuario | Útil para exportar. Descartada como almacén activo |
| Backend obligatorio | Contrario al recorrido base local-first |

## Evidencia y límites

La [reconciliación](../evidence/los-010/RECONCILIACION.md) recoge resultados, diferencias de método y cronología. El protocolo E01–E14 del [discovery](../evidence/los-010/DISCOVERY.md) se redactó después de los primeros experimentos y **no se ejecutó completo**.

- WebKit de Playwright no equivale a Safari real.
- Una de las cinco ejecuciones de WebKit con `ArrayBuffer` y disco lleno quedó incompleta.
- En una de cinco ejecuciones de Chrome con Blob la base apareció vacía. La causa no está determinada.
- Los 250 MB son una hipótesis experimental. La memoria no se midió.

## Modelo de amenazas del almacén local

El aislamiento por workspace es lógico: evita cruces dentro de la aplicación, no lecturas desde fuera de ella.

| Situación | Observado o conocido | Límite o pendiente |
| --- | --- | --- |
| Dispositivo apagado o bloqueado | El cifrado del sistema puede ayudar, según su configuración | No basta por sí solo (PDR-040). No se probó |
| Sesión desbloqueada bajo control ajeno | Ninguna opción evaluada la cubre | No prometer protección |
| Otros procesos del usuario | Leyeron en claro los datos sin cifrar del perfil | Exige un secreto que no esté en el disco |
| Perfil y sesión del navegador | Los datos pertenecen al origen. Extensiones o código comprometido pueden acceder | Controles en LOS-013 |
| Claves | Una clave no exportable guardada en IndexedDB apareció en disco en Chrome y Firefox | No es protección suficiente |
| Respaldos | Son archivos legibles si no se cifran. El cifrado con frase y código de recuperación funcionó en el harness | Diseño criptográfico de producción sin aprobar. Perder todos los secretos impide recuperar |
| Revocación y retención | La aplicación deja de mostrar el dato, pero pueden quedar restos en disco | No prometer borrado seguro |
| Asistentes externos | Pueden buscar por rutas ajenas a Learning OS | TH-13 abierto |

## Condiciones de adopción

Ninguna condición de esta tabla se da por cumplida en producción. Las que bloquean no impiden cerrar el spike.

| ID | Condición y criterio verificable | Responsable | Evidencia requerida | Dependencia | Momento |
| --- | --- | --- | --- | --- | --- |
| C1 Integridad de archivos | Identidad y versión estables. Hash verificado al recuperar, exportar y restaurar. Una lectura inmediata no se toma como prueba de durabilidad | Ingeniería | Pruebas con disco lleno y reapertura, cero archivos dañados aceptados | LOS-011 para identidad y versión | Antes de aceptar la gestión de archivos |
| C2 Migraciones | Cierre explícito de conexiones antiguas, rechazo de versiones desconocidas, cero escrituras de clientes incompatibles y datos intactos tras interrumpir | Ingeniería | Pruebas con pestaña antigua, versión futura, versiones intermedias y cierre forzado | Ninguna | Antes de publicar un segundo esquema. El cierre explícito existe desde el primero |
| C3 Fallos y recuperación | Todo aborto es un fallo visible y conserva el estado publicado. Se distinguen almacén nuevo, vacío, inaccesible, eliminado e indeterminado. No se crea un workspace sobre un almacén recuperable. Se tratan falta de espacio, persistencia denegada y pérdida | Ingeniería, con Producto para los mensajes | Una prueba por estado y por tipo de fallo, cero confirmaciones falsas | LOS-012 para la experiencia | Antes de aceptar el primer incremento vertical |
| C4 Navegadores | Persistencia, arranque offline en frío y recuperación en Chrome, Safari y Firefox reales. Edge y versiones mínimas decididos | Ingeniería ejecuta. Product Owner decide la matriz | Resultados por navegador, versión y equipo. Lo no probado sigue NOT VERIFIED | LOS-013 | Antes de declarar compatibilidad y de liberar el MVP |
| C5 TH-13 | Protección verificable del almacén, evaluando secretos externos y alternativas. Límites comunicados al usuario | Arquitectura propone. Product Owner aprueba | Modelo de amenazas completo y prueba de lectura desde otro proceso | LOS-013 | **Antes de usar datos académicos reales** |
| C6 Seguridad del respaldo | Política de cifrado, recuperación y desbloqueo aprobada, con aviso de la pérdida de todos los secretos | Arquitectura propone. Product Owner aprueba | Revisión del diseño y pruebas de restauración, secreto erróneo y alteración | LOS-013 y LOS-011 | **Antes de usar datos académicos reales** |
| C7 Revocación y retención | Permisos revalidados por propósito, dependencias y derivados identificados, y revocación lógica separada de la eliminación física | Arquitectura e Ingeniería. Product Owner aprueba la retención | Pruebas de revocación con derivados y respaldos | LOS-011 y LOS-013 | **Antes de usar datos académicos reales** |
| C8 Rendimiento y recursos | Perfiles y presupuestos aprobados. Memoria, archivos grandes, concurrencia y presión de almacenamiento medidos | Ingeniería mide. Product Owner y Arquitectura aprueban | Mediciones reproducibles en equipos representativos | LOS-013, NFR-09 y QS-09 | Antes de fijar tamaños o política de vídeo y de aceptar el MVP |
| C9 Contratos de respaldo | Requisitos de la [sección siguiente](#requisitos-trasladados-a-los-011) especificados y con fixtures | Arquitectura e Ingeniería | Fixtures válidos, inválidos y maliciosos | LOS-011 | Antes de implementar exportación o restauración |
| C10 Validación nativa | Criterios de [#24](https://github.com/gaberse/learning-os/issues/24), coordinados con [#20](https://github.com/gaberse/learning-os/issues/20) | Ingeniería ejecuta. Arquitectura dictamina. Product Owner autoriza | Pruebas en iOS y Android | LOS-011 y LOS-013 | Antes de implementar móvil. No bloquea la web |

**Para cerrar el spike** bastan la decisión documentada, la evidencia conservada, los límites explícitos y cada condición asignada. Los riesgos que también afecten a web no pueden diferirse como riesgos solo móviles.

### Requisitos trasladados a LOS-011

- Integridad de datos y relaciones, y compatibilidad de versiones.
- Inventario autorizado independiente del paquete. Un hash no demuestra por sí solo autenticidad ni autorización.
- Rechazo de registros adicionales, duplicados o inválidos, y de entradas maliciosas.
- Límites de tamaño y recursos.
- Restauración idempotente, sin sobrescribir cambios concurrentes y con el estado anterior intacto ante un fallo.

## Consecuencias

- Guardar un archivo exige tenerlo completo en memoria, y la recuperación necesita estados propios en la interfaz.
- El borrado por el navegador sigue siendo posible, así que el respaldo forma parte de la solución base.
- Dexie es reemplazable detrás del puerto. El harness usó las versiones 4.2.1 y 4.4.7, y la de producción queda por fijar.
- Identidad estable, versionado y permisos permiten añadir después adaptadores remotos, como los de la iniciativa [Learning OS Cloud](../product/PRODUCT_DECISIONS.md#iniciativa-futura-learning-os-cloud), sin que el núcleo dependa de ellos.

## Cuándo revisar esta decisión

- Safari real u otro navegador objetivo pierde o daña datos con `ArrayBuffer`.
- Los tamaños aprobados superan lo que admite la memoria de los equipos representativos.
- Una consulta necesaria no cumple el presupuesto de LOS-013.
- La política de protección resulta incompatible con IndexedDB.
