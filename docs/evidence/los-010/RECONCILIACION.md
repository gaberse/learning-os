# LOS-010 · Reconciliación de evidencia de persistencia

Estado: aceptada por Producto y Arquitectura, con veredicto APPROVED WITH ADOPTION CONDITIONS. Su revisión fue documental y no reprodujo los experimentos. La decisión está en [ADR-0003](../../adr/0003-local-first-storage.md). Fecha: 2026-12-24. Baseline: `04811473369627c1e685e6c11c9ac28a906a5c63`. Issue: [LOS-010](https://github.com/gaberse/learning-os/issues/10).

## Resultado

- **IndexedDB con Dexie se mantiene como candidato condicionado.** Guardó, migró, respaldó y restauró sin errores en los motores de Chrome, Firefox y WebKit.
- **Cambia la forma de guardar archivos.** Los dos trabajos proponían Blob. Con el disco lleno, WebKit confirmó guardados de Blob que quedaron truncados. Con `ArrayBuffer` no ocurrió. ADR-0003 adopta `ArrayBuffer` dentro de IndexedDB como representación inicial candidata.
- **Una pestaña antigua puede escribir en una base ya migrada** si no se cierra de forma explícita. La corrección se probó y funciona.
- **Una clave guardada en el navegador no protege los datos locales.** Protegerlos exige un secreto que no esté en el disco, por ejemplo una frase de paso.
- **Quedan sin verificar** Safari real, Edge, móvil, el corte de energía y el borrado por el sistema.

## Cronología y validez

1. Codex diseñó y ejecutó sus pruebas T1–T8.
2. Claude Code redactó después el [discovery](DISCOVERY.md), con el protocolo E01–E14, y ya conocía parte de esos resultados.
3. Arquitectura aprobó el informe de Codex con condiciones de adopción y la Product Owner transfirió LOS-010 a Claude Code.
4. Claude Code ejecutó las pruebas focalizadas de este documento.
5. Producto y Arquitectura revisaron esta reconciliación y aprobaron la decisión.

El protocolo **no gobernó** los experimentos de Codex, así que sus resultados no se presentan como cumplimiento de E01–E14. Las pruebas focalizadas tampoco ejecutan el protocolo completo.

La evidencia original se conserva en privado, sin cambios y con huellas SHA-256 verificadas. Las 84 cifras de rendimiento del informe de Codex (mediana y rango) se recalcularon desde sus datos y coinciden.

## Correspondencia entre pruebas

| Tema | Codex | Protocolo | Diferencia de método | Cobertura tras las pruebas focalizadas |
| --- | --- | --- | --- | --- |
| Persistencia al reabrir | T1 | E01 | Equivalente | Chrome, Firefox y WebKit |
| Sin red | T2 | E02 | Codex no probó el arranque en frío | Arranque en frío con el servidor apagado en los tres |
| Cierre forzado | T3, un punto | E03, 50 puntos | Diferencia material | 78 cierres en total. Ninguna operación alcanzó 50 en un mismo motor |
| Archivos y registros | T4 | E04 | Equivalente en Chrome y WebKit | Añadido Firefox |
| Falta de espacio | T4, sin conseguir con Blob | E05 | Diferencia material | Límite real en los tres |
| Migraciones | T6, 1→2 | E06, 1→2→3 | Falta la versión 3 | Añadidos cierre forzado y pestaña antigua |
| Pestañas concurrentes | T3 | E07 | Equivalente | Chrome y WebKit |
| Duplicados | T3 y T5 | E08 | Equivalente | Añadido Firefox |
| Respaldo y restauración | T5 | E09 | Faltan rutas maliciosas y tamaño abusivo | Añadidos cifrado y restauración entre motores |
| Pérdida del almacén | No ejecutada | E10 | Diferencia material | Recuperación en perfil vacío. Falta el aviso al usuario |
| Aislamiento y permisos | T8 | E11 | Equivalente a nivel de aplicación | Añadido Firefox |
| Rendimiento | T7, 3 repeticiones y 4 MiB | E12, 20 repeticiones y 250 MB | Diferencia material | 20 repeticiones con 10 000 registros. Archivos hasta 250 MB |
| Lectura desde otro proceso | TH-13, Chrome | E13 | Diferencia material | Tres motores, con y sin cifrado |
| Respaldo entre A y B | No ejecutada | E14 | Sin uso mientras B no se adopte | No ejecutada |

**Resultados exploratorios:** OPFS (opción B) queda como alternativa probada por Codex, con un archivo huérfano ante un fallo intermedio. SQLite/WASM solo tiene análisis documental.

## Pruebas focalizadas

Entorno: macOS en Apple M5 Pro, Dexie 4.4.7 y Playwright 1.66.1. Chrome 159, Firefox 162.0.1 y WebKit 27.2 de Playwright, sin interfaz. Datos sintéticos. Se reutilizaron el adaptador y los casos de Codex. **WebKit de Playwright no equivale a Safari.**

| Prueba | Chrome | Firefox | WebKit |
| --- | --- | --- | --- |
| Casos funcionales de Codex con Dexie 4.4.7 | PASS 6/6 | PASS 6/6 | PASS 6/6 |
| Reabrir con igualdad exacta | PASS | PASS | PASS |
| Abrir desde cero con el servidor apagado, editar y reconectar sin envíos | PASS | PASS | PASS |
| Cierres forzados sin estados intermedios ni confirmaciones perdidas | PASS 46/46 | PASS 16/16 | PASS 16/16 |
| Disco lleno, archivos como `ArrayBuffer` | PASS 5/5 | PASS 2/2 | PASS 4/4, con reapertura bloqueada hasta liberar espacio. Una quinta quedó incompleta |
| Disco lleno, archivos como Blob | PARTIAL 4/5 | PASS 2/2 | **FAIL 5/5** |
| Pestaña antigua tras migrar, comportamiento por defecto | **FAIL** | **FAIL** | **FAIL** |
| Pestaña antigua tras migrar, con cierre explícito | PASS | PASS | PASS |
| Respaldo cifrado restaurado en perfil vacío de los tres motores | PASS 3/3 | PASS 3/3 | PASS 3/3 |

### Disco lleno

Se usó un disco virtual con unos 50–60 MB libres y archivos de 8 MB.

- **WebKit con Blob:** confirmó 19 guardados en cada una de las cinco ejecuciones. En la comprobación posterior, 14 o 15 estaban dañados. Releer justo después de guardar no detectó ninguno. Además, un Blob de 250 MB falló al leerse con espacio de sobra, en 2 de 2 intentos.
- **WebKit con `ArrayBuffer`:** rechazó lo que no cabía. Mientras el disco siguió lleno, la base no se pudo abrir y la lista de bases aparecía vacía. Al liberar espacio, todo estaba intacto en las cuatro ejecuciones que llegaron a esa fase. La aplicación no debe interpretar ese estado como un workspace nuevo.
- **Chrome con Blob:** en una de cinco ejecuciones la base apareció vacía al reabrir. No se repitió y su causa no está establecida.
- El error varía entre motores: `QuotaExceededError`, `DataError`, `AbortError` o sin nombre. La aplicación debe tratar cualquier transacción abortada como guardado fallido.

Con `ArrayBuffer`, guardar 250 MB tardó unos 0,2 s en Chrome y 0,6 s en Firefox y WebKit. Obliga a tener el archivo completo en memoria, y esa memoria no se midió. No se probó si OPFS sufre el mismo fallo en WebKit.

### Cierres forzados

Los 78 cierres cubren guardar, publicar 300 registros, importar archivos y migrar. En Firefox y WebKit solo cubren publicar e importar. En WebKit se cerró el proceso principal, sin comprobar por separado el de almacenamiento.

En la migración de 60 000 registros en Chrome, cuatro cierres dejaron la versión 1 completa y tres la versión 2 completa. Tras un cierre, `indexedDB.databases()` puede anunciar una versión que no se confirmó, así que no sirve para decidir el estado. Terminar un proceso no equivale a un corte de energía.

### Rendimiento con 10 000 registros

Percentil 95 en milisegundos, 20 repeticiones en caliente. Son observaciones de un equipo rápido, no umbrales.

| Operación | Chrome | Firefox | WebKit |
| --- | ---: | ---: | ---: |
| Abrir y leer un registro | 0,5 | 5 | 2 |
| Guardar una nota | 0,8 | 1 | 2 |
| Consultar por tipo | 0,5 | 1 | 1 |
| Buscar texto contenido en títulos | 60 | 45 | 215 |

La durabilidad `strict` añadió menos de 1 ms de mediana por nota y cerca de 1 ms al publicar 300 registros. Se propone usarla en todas las escrituras del usuario. Ningún resultado justifica SQLite/WASM por rendimiento.

### Diferencia con el fallo offline de WebKit

Codex observó en WebKit 26.0 una caché vacía y un fallo de carga sin red. Con WebKit 27.2 no se reprodujo, tampoco con la misma cabecera `no-store`. También cambiaron Playwright y el recorrido, así que la causa no queda demostrada. El fallo original sigue siendo válido para su entorno y Safari real sigue pendiente.

## TH-13 y cifrado

Se buscaron marcadores ficticios en los archivos del perfil con el navegador cerrado, desde otro proceso del mismo usuario.

| Forma de guardar | Contenido legible en disco | Clave en disco |
| --- | --- | --- |
| Sin cifrar | Sí, en los tres | No aplica |
| Cifrado con clave no exportable guardada en IndexedDB | No | **Sí en Chrome y Firefox.** En WebKit no se encontró, lo que no prueba que esté protegida |
| Cifrado con clave derivada de una frase de paso | No | No se encontró en ninguno |

- **Datos revocados:** la aplicación dejó de mostrarlos, pero quedaron restos en disco de la nota en Chrome y del archivo en Firefox. Revocar no garantiza el borrado físico.
- **Respaldo cifrado:** AES-256-GCM con una clave aleatoria, protegida por la frase de paso y por un código de recuperación independiente (PBKDF2-SHA-256, 600 000 iteraciones). Ambos accesos funcionaron. Se rechazaron la frase errónea, un byte alterado y el paquete truncado. Quien pierda ambos secretos no podrá recuperar el respaldo.
- **Costo:** derivar la clave tardó entre 38 y 64 ms, y cifrar 10 000 registros entre 18 y 70 ms.
- **Límite:** ninguna opción protege mientras los datos están desbloqueados frente a código que controle la sesión, el navegador o el origen.

Estos resultados demuestran viabilidad experimental, no una política aprobada. LOS-013 decide el cifrado, la recuperación y el desbloqueo. TH-13 sigue abierto con prioridad alta y bloquea el uso de datos académicos reales (PDR-040).

## Decisiones de la Product Owner

| ID | Resolución |
| --- | --- |
| D1 | Chrome, Safari y Firefox (PDR-039). Edge y versiones mínimas pendientes |
| D2 | Copias y referencias (PDR-037). 250 MB es una hipótesis, no un límite. Política de vídeo pendiente |
| D3 | Destinos de respaldo opcionales (PDR-038). Frecuencia del aviso pendiente de UX |
| D4 | Cifrado y recuperación evaluados. Política pendiente en LOS-013 |
| D5 | No se aprueba depender solo del cifrado del sistema operativo (PDR-040) |
| D6 | Validación móvil diferida a [#24](https://github.com/gaberse/learning-os/issues/24) (PDR-041) |
| D7 | Evidencia de Codex conservada y usada. Claude Code consolidó LOS-010 |

Las [condiciones de adopción](../../adr/0003-local-first-storage.md#condiciones-de-adopción) C1 a C10, con responsables y momentos, se mantienen en ADR-0003.

## Criterios de LOS-010

| Criterio | Estado |
| --- | --- |
| Lectura y escritura offline en web y móvil, exportación e importación con identificadores estables | PARTIAL. Web verificada en tres motores. Móvil y Safari real NOT VERIFIED |
| Comparar archivos locales, iCloud y Google Drive con sus límites | Análisis documental en el [discovery](DISCOVERY.md#icloud-y-google-drive). Sin cuentas ni integraciones reales |
| Importación duplicada, migración, recuperación y conflictos de sincronización | Verificado en los tres motores. Conflictos documentados |

## Alcance revisado y Definition of Done

La Product Owner autorizó cerrar LOS-010 como **spike de decisión arquitectónica web condicionada**. Los criterios originales no verificados se conservan como parciales.

| Criterio revisado | Estado |
| --- | --- |
| Decisión web documentada con alternativas y límites | Cumplido, ADR-0003 |
| Decisiones de producto registradas | Cumplido, PDR-036 a PDR-041 |
| Evidencia reconciliada y original conservada con huellas | Cumplido |
| Condiciones de adopción con responsable, evidencia, dependencia y momento | Cumplido, C1 a C10 |
| TH-13 abierto y con bloqueo de datos académicos reales | Cumplido |
| Seguimiento móvil específico | Cumplido, #24 |

| Definition of Done original | Estado |
| --- | --- |
| Evidencia enlazada en la issue o el PR | Se completa con el PR de integración |
| Documentación revisada y preguntas registradas | Cumplido |
| Criterios verificados antes del cierre | PARTIAL en móvil y navegadores reales. Cierre autorizado con el alcance revisado |

Cerrar el spike no autoriza código de producción ni da por cumplida ninguna condición de adopción.
