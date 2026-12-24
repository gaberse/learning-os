# LOS-010 · Discovery de persistencia y almacenamiento local-first

Estado: discovery y protocolo de referencia. Los resultados, las decisiones vigentes y las condiciones de adopción están en la [reconciliación](RECONCILIACION.md). Fecha y consulta de fuentes: 2026-12-24. Baseline: `04811473369627c1e685e6c11c9ac28a906a5c63`. Issue: [LOS-010](https://github.com/gaberse/learning-os/issues/10).

El [protocolo](#protocolo-experimental) se redactó después de las pruebas de Codex y no las gobernó. No se ejecutó completo. Donde este documento propone guardar archivos como Blob, prevalece la reconciliación, que recomienda `ArrayBuffer`.

## Resumen

- **Recomendación preliminar:** IndexedDB para los registros y también para las copias de archivos, detrás de puertos separados. Es la opción con menos piezas y la única que confirma registros y archivos en una misma transacción.
- **Alternativas que deben poder ganarle:** OPFS para archivos grandes y SQLite/WASM para búsqueda y consultas. El protocolo fija de antemano qué resultado cambiaría la recomendación.
- **El mayor riesgo es perder datos, no la velocidad.** El navegador puede borrar todo el almacén de la aplicación. Safari lo hace tras siete días de uso del navegador sin interacción con el sitio. El respaldo verificable forma parte de la solución base.
- **TH-13 no se resuelve eligiendo motor.** Cualquier proceso con los permisos del usuario puede intentar leer el perfil del navegador o un respaldo sin cifrar.
- **Hay siete decisiones para la Product Owner**, reunidas en [una tabla](#decisiones-para-la-product-owner).

## Trabajo previo existente

Codex ejecutó un prototipo exploratorio de LOS-010 en la rama local `spike/los-010-local-persistence`, sin commits ni publicación. Se leyó sin modificarlo. Es anterior a este protocolo, así que se usa como indicio y no como resultado del spike.

| Observación exploratoria | Uso en este discovery |
| --- | --- |
| IndexedDB con Blob e IndexedDB con OPFS conservaron registros y archivos tras reabrir, con hasta 10 000 registros y archivos de 4 MiB, en Chrome sin interfaz y en WebKit de Playwright | Hipótesis razonable. Falta repetir con cargas mayores y navegadores reales |
| Un fallo entre OPFS e IndexedDB dejó un archivo huérfano. Con Blob no quedó ninguno | Confirma que OPFS exige reconciliación |
| La cuota agotada no se consiguió provocar con Blob | Caso obligatorio del protocolo |
| En WebKit de Playwright falló la carga offline de la aplicación: su caché quedó vacía | Causa sin establecer. Se debe probar en Safari real |
| `persist()` devolvió `false` en Chrome | No se puede contar con almacenamiento persistente |
| Una nota ficticia y un archivo se leyeron en claro desde otro proceso del mismo usuario | Confirma el alcance de TH-13 |

El prototipo no usó durabilidad `strict` ni comparó SQLite/WASM.

## Requisitos que condicionan la decisión

| Necesidad | Fuente |
| --- | --- |
| Estudiar, editar y practicar sin red, y conservar los cambios al reabrir | NFR-05, QS-05, AC-07-A, AC-10-B |
| Conservar el último estado válido ante interrupciones | NFR-03, QS-03 |
| Importar lo mismo dos veces sin duplicar | BR-06, KPI-008 |
| Restaurar con exactitud, sin extras ni faltantes | AC-15-A/B/C, KPI-007, QS-06 |
| Permisos separados para guardar, respaldar y transferir | PDR-022, BR-13, QS-02 |
| Aislar workspaces | BR-16, QS-01 |
| Distinguir copia gestionada y referencia externa, con su disponibilidad | PDR-015, BR-18, RQ-M02-01/02 |
| Núcleo independiente de plataforma y proveedor | AW-06, AW-07, PDR-029 |

## Persistencia estructurada en web

| Alternativa | A favor | En contra | Tratamiento |
| --- | --- | --- | --- |
| **A · IndexedDB**, con o sin librería | Transacciones e índices nativos. Admite archivos como Blob en la misma transacción. Funciona entre pestañas y sin cabeceras especiales | Sin claves foráneas ni búsqueda de texto. Las relaciones las valida la aplicación | Candidata base |
| **C · SQLite/WASM sobre OPFS** | SQL, claves foráneas y búsqueda FTS5. Motor común con móvil y escritorio | Requiere Worker. `opfs-sahpool` no admite varias conexiones sin coordinación. `opfs` admite varias pestañas, pero exige cabeceras COOP y COEP. Más peso inicial | Candidata limitada a consultas, búsqueda, migración y varias pestañas |
| Carpeta visible elegida por el usuario | Portabilidad inmediata | Solo en navegadores Chromium. Sin transacciones y muy expuesta a TH-13 | Descartada como almacén. Útil para exportar |
| `localStorage` | Simple | 5 MiB por origen y sin transacciones | Descartada |
| Cache API | Adecuada para servir la aplicación sin red | No es una base de datos | Solo para la propia aplicación |

**Trampa de portabilidad.** Una transacción de IndexedDB se confirma sola si la aplicación espera una operación ajena, como calcular un hash. SQLite no se comporta igual. El puerto debe recibir una unidad de trabajo ya preparada, con lecturas, revisiones esperadas y escrituras, y no una transacción abierta.

**Librería.** Dexie (Apache-2.0) e `idb` (ISC) son viables. La elección se hará en el ADR y no afecta al núcleo.

## Archivos académicos y referencias externas

| Alternativa | A favor | En contra |
| --- | --- | --- |
| **A · Blob en IndexedDB** | Registro y archivo se confirman juntos. No deja huérfanos | Comportamiento con archivos grandes por medir |
| **B · OPFS con metadatos en IndexedDB** | Escritura por partes y menor uso de memoria esperado | No hay transacción común. Exige preparar, verificar, activar y limpiar huérfanos. `createWritable` requiere Safari 26 |

Reglas propuestas para ambas:

- Separar la identidad de `SourceVersion`, el hash del contenido y la ubicación física.
- Activar una copia solo después de comprobar tamaño y hash.
- No reutilizar un archivo entre workspaces aunque el hash coincida.

**Referencias externas.** Chrome y Edge permiten guardar un acceso al archivo y volver a pedir permiso. Safari y Firefox no ofrecen esos selectores. Allí la referencia conserva nombre, tamaño, hash y localizador, y el estudiante vuelve a elegir el archivo. La aplicación compara el hash y muestra si es el mismo, si cambió o si falta.

## Durabilidad, cuotas y borrado

| Situación | Chrome y Edge | Firefox | Safari |
| --- | --- | --- | --- |
| Cuota por origen | Hasta 60 % del disco | El menor entre 10 % del disco y 10 GiB. Hasta 50 % con persistencia | Alrededor de 60 % del disco |
| Borrado por falta de espacio | Sí, si no es persistente | Sí, si no es persistente | Sí, si no es persistente |
| Borrado por inactividad | No documentado | No documentado | **Siete días de uso del navegador sin interacción** con prevención de rastreo activa |
| Concesión de `persist()` | Automática según uso | Pregunta al usuario | Automática, por ejemplo si se abre como app de pantalla de inicio |

- El borrado afecta a **todo** el origen: IndexedDB, OPFS y Cache API. OPFS no protege más que IndexedDB.
- Las apps web añadidas a la pantalla de inicio quedan exentas de los siete días. Sus datos están **separados de Safari**, así que instalar después de estudiar exige trasladarlos con un respaldo.
- El origen incluye protocolo, dominio y puerto. Cambiar cualquiera deja la aplicación con un almacén vacío. La dirección definitiva debe ser estable.
- Los navegadores usan por defecto durabilidad `relaxed`: un corte de energía puede perder los últimos segundos aunque la aplicación haya confirmado el guardado. Se propone `strict` para publicar, migrar, restaurar e importar, y medir su coste en la edición normal.

**Recuperación propuesta:** pedir persistencia, mostrar la fecha del último respaldo, avisar cuando haya cambios sin respaldar y detectar un almacén vacío inesperado para ofrecer la restauración. Un aviso no evita la pérdida.

## Integridad, migraciones e idempotencia

| Asunto | Propuesta para probar |
| --- | --- |
| Concurrencia | Cada escritura indica la revisión que espera. Si cambió, se rechaza y el estudiante decide |
| Idempotencia | Identificador de operación más hash del contenido. Mismo identificador y contenido, sin efecto. Mismo identificador y distinto contenido, conflicto visible |
| Relaciones | Validación en el núcleo antes de escribir, dentro de la misma unidad de trabajo |
| Migraciones | Versiones explícitas y consecutivas. Una versión más nueva que la aplicación se rechaza sin abrirla |
| Varias pestañas | Coordinar el cambio de versión y pedir recargar las pestañas antiguas |
| Versiones | Separar la del almacén interno y la del respaldo |

**Una base por workspace.** Se propone comparar dos organizaciones:

| Opción | A favor | En contra |
| --- | --- | --- |
| Base común con el workspace en cada clave | Menos conexiones | Un filtro olvidado puede cruzar datos. Restaurar reemplaza registros sobre datos activos |
| **Una base por workspace y un catálogo pequeño** (preferida) | Reduce el riesgo de cruce y simplifica borrar. Permite restaurar en una base nueva, verificarla y activarla con un solo cambio en el catálogo | Más bases que migrar y limpiar si una restauración se interrumpe |

## Respaldo, restauración y portabilidad

| Formato | A favor | En contra |
| --- | --- | --- |
| **ZIP con manifiesto, registros JSON y archivos originales** (preferido) | Abierto y legible sin Learning OS. No infla los archivos | Necesita una librería, límites de tamaño y defensa ante archivos maliciosos |
| JSON único con archivos en base64 | Una sola pieza | Aumenta un tercio el tamaño de los archivos y obliga a cargar mucho en memoria |
| Copia de la base SQLite | Rápida si se usa SQLite | Expone el esquema interno y ata el respaldo a un motor |

El manifiesto declara versión, workspace, inventario, relaciones, tamaños, hashes y elementos excluidos con su motivo, sin revelar contenido no autorizado. [LOS-011](https://github.com/gaberse/learning-os/issues/11) define el contrato final.

**Restauración propuesta:** validar el paquete, cargarlo en un almacén nuevo, releer y comparar inventario exacto, y solo entonces activarlo. Un registro adicional la invalida aunque se recupere todo lo esperado. El hash detecta daños, pero no demuestra quién creó el respaldo.

## iCloud y Google Drive

Son opciones futuras. Ninguna es necesaria para el MVP.

| | Respaldo | Sincronización |
| --- | --- | --- |
| Qué hace | Copia cerrada de un momento | Mantiene varios dispositivos al día |
| Conflictos | No tiene | Hay que detectarlos y resolverlos |
| Borrados | No se propagan | Se propagan y pueden destruir datos |
| Momento propuesto | MVP, como archivo que el usuario guarda donde quiera | Posterior, con decisión y ADR propios |

| Destino | Vía sin integración | Integración directa |
| --- | --- | --- |
| Google Drive | Guardar el archivo en la carpeta de Drive o subirlo | API con permiso `drive.file`, limitado a archivos de la app o elegidos por el usuario. En una web sin servidor, el token caduca pronto y se renueva con una acción del usuario. La carpeta oculta `appDataFolder` se borra al desinstalar la app, por lo que no sirve como único respaldo |
| iCloud | Guardar el archivo en iCloud Drive | CloudKit JS exige una app de CloudKit existente para iOS o macOS. No da acceso general a iCloud Drive |

La base activa no debe vivir en una carpeta sincronizada: copiarla durante una escritura puede corromperla.

**Conflictos que una sincronización futura debe resolver:**

| Conflicto | Recomendación |
| --- | --- |
| Dos ediciones de la misma nota | Conservar ambas y pedir decisión |
| Editar en un lado y borrar en otro | No borrar sin confirmación |
| Dos publicaciones distintas de una unidad | Conservar ambas revisiones y elegir la vigente |
| Permiso revocado en un dispositivo | Prevalece la restricción |
| Evidencias de aprendizaje de dos dispositivos | Unir por identidad, sin sobrescribir |

Desde ahora conviene guardar identificadores estables, revisión y autoría. No hace falta elegir un algoritmo de sincronización.

## Aislamiento, protección y TH-13

| Capa | Qué protege | Qué no protege |
| --- | --- | --- |
| Permisos en el núcleo | Cruces entre workspaces y usos no autorizados dentro de la app | Lecturas por fuera de la app |
| Una base por workspace | Errores de consulta | Código del mismo origen y otros procesos |
| Aislamiento por origen del navegador | Otros sitios web | Procesos del usuario y extensiones con acceso |
| Cifrado de disco del sistema | Equipo apagado o robado | Sesión iniciada |
| Cifrado en la app con clave guardada en el navegador | Inspección casual | Un proceso que lea el mismo perfil, donde también está la clave |
| Cifrado con frase de paso | Datos mientras la app está bloqueada | Datos en uso. Si se olvida la frase, se pierden. Limita índices y búsqueda |

**Mitigación propuesta para TH-13:**

1. No guardar el almacén ni respaldos automáticos en carpetas visibles.
2. Tratar cada respaldo como el punto más expuesto: es un archivo normal que un asistente con acceso a carpetas puede leer. Ofrecer cifrado con frase de paso y advertir si se exporta sin él.
3. Explicar en la aplicación qué protege y qué no. No prometer aislamiento frente a otros procesos.
4. Mantener TH-13 abierto. LOS-013 decide si el riesgo residual es aceptable.

Al revocar el permiso local se retira la copia del uso y se borra. El navegador no garantiza el borrado físico inmediato.

## Móvil y escritorio

| Plataforma | Persistencia probable | Qué se reutiliza | Pendiente |
| --- | --- | --- | --- |
| React Native Community CLI | SQLite nativo, por ejemplo `op-sqlite` (MIT, admite SQLCipher), y archivos en el directorio de la app | Núcleo, contratos, fixtures y oráculos | Prueba en iOS y Android |
| Escritorio con Chromium integrado | Igual que en web, o SQLite nativo | Todo el adaptador web | [#21](https://github.com/gaberse/learning-os/issues/21) |
| Escritorio con el WebView del sistema | SQLite nativo y archivos. En WebKit, la cuota del origen baja a un 15 % del disco | Núcleo y contratos | #21 |

Tres puertos bastan: almacén de registros, almacén de archivos y codificador de respaldo. El respaldo es el medio para mover datos entre plataformas. Las bases internas no se comparten.

## Perfiles de carga

Son supuestos para medir, no límites del producto. La Product Owner debe corregirlos con su experiencia real.

| Perfil | Supuesto | Registros | Archivos |
| --- | --- | ---: | ---: |
| S | Un curso | 1 000 | 20 archivos, 100 MB |
| M | Un ciclo de 6 cursos y 16 sesiones | 10 000 | 200 archivos, 1 GB |
| L | Seis ciclos | 60 000 | 1 200 archivos, 6 GB |

Archivos individuales de prueba: 5, 50 y 250 MB.

## Protocolo experimental

### Candidatos

| ID | Registros | Archivos | Alcance |
| --- | --- | --- | --- |
| A | IndexedDB | IndexedDB (Blob) | Todas las pruebas |
| B | IndexedDB | OPFS | Todas las pruebas |
| C | SQLite/WASM, `opfs-sahpool` | Fuera de alcance | E01, E03, E06, E07 y E12 |

Los tres usan el mismo núcleo, los mismos fixtures y los mismos oráculos. El harness es descartable y queda fuera del código de producción.

### Entornos

| Entorno | Uso |
| --- | --- |
| Chrome estable en macOS | Automatizado. Fallos inyectados y mediciones |
| Firefox estable en macOS | Automatizado donde la herramienta lo permita |
| Safari real en macOS y Safari en simulador de iOS | Recorrido funcional. WebKit de Playwright no cuenta como Safari |

Cada ejecución registra versiones, equipo, espacio libre, resultado de `persist()` y revisión del harness.

### Fixtures

Todos son ficticios, deterministas y con hash registrado.

| ID | Contenido |
| --- | --- |
| FX1 | Dos workspaces con el grafo completo: curso, sesión, fuente, versión, unidad, revisión, nota, anotación, evidencia, evaluación, obligación e historial |
| FX2 | Generador de los perfiles S, M y L |
| FX3 | Archivos de 5, 50 y 250 MB, dos versiones de una misma fuente y dos archivos idénticos en workspaces distintos |
| FX4 | Permisos: local sin respaldo, sin transferencia, revocado e indeterminado. Referencia externa disponible, cambiada, ausente y denegada |
| FX5 | Respaldos: válido, repetido, truncado, con byte alterado, con extra, con duplicado, con relación rota, versión anterior, versión futura, rutas maliciosas y tamaño desproporcionado |
| FX6 | Almacenes en versión 1, 2 y 3 para migrar |

El oráculo se calcula desde el fixture y nunca desde el resultado que se evalúa.

### Pruebas

| ID | Prueba | Resultado exigido |
| --- | --- | --- |
| E01 | Crear, leer, editar y borrar. Cerrar el navegador y reabrir | Igualdad exacta de valores, relaciones e identificadores |
| E02 | Recorrido sin red, incluido abrir la app desde cero tras instalarla. Reconectar | Todo lo local funciona y no hay envíos al reconectar |
| E03 | Cerrar el proceso a la fuerza en 50 puntos aleatorios de guardar, publicar, importar y migrar | Estado anterior o posterior completo, nunca intermedio |
| E04 | Importar archivos y fallar entre archivo y registro | Ningún archivo visible sin registro. Huérfanos detectados y limpiados |
| E05 | Agotar la cuota con registros y con archivos | Error visible y estado previo intacto |
| E06 | Migrar 1→2→3, fallar a mitad, abrir una versión futura y tener otra pestaña abierta | Identidades y valores intactos. Rechazo sin cambios |
| E07 | Dos pestañas editan el mismo registro | Una escritura aceptada y un conflicto visible |
| E08 | Importar dos veces lo mismo, y el mismo identificador con otro contenido | Cero duplicados. Conflicto visible |
| E09 | Exportar y restaurar en un perfil limpio. Aplicar todo FX5 e interrumpir | KPI-007 al 100 %, KPI-008 en cero, cero extras y rechazo de los inválidos |
| E10 | Borrar los datos del sitio y recuperar desde respaldo | La app detecta la pérdida y recupera lo respaldado |
| E11 | Leer, buscar, modificar y exportar cruzando workspaces. Revocar permisos | Cero registros ajenos. Revocado e indeterminado se bloquean |
| E12 | Medir abrir, guardar, consultar, buscar, exportar y restaurar en S, M y L | Datos completos según el método |
| E13 | Buscar marcadores ficticios desde otro proceso en un perfil desechable y en respaldos con y sin cifrado | Exposición documentada. El respaldo cifrado no muestra marcadores |
| E14 | Restaurar en A un respaldo creado en B, y al revés | Resultado equivalente |

No se simulan como si fueran reales el corte de energía, el borrado por presión del sistema ni los siete días de Safari. Quedan NOT VERIFIED, con apoyo documental, y E10 prueba la recuperación.

### Medición

- 20 repeticiones por operación, y 5 para archivos de 250 MB, exportación y restauración. Orden de candidatos alternado.
- Se informan mediana, percentil 95 cuando haya 20 repeticiones, mínimo, máximo y todos los datos brutos. Arranque en frío y en caliente por separado.
- También se registran memoria máxima, espacio ocupado, peso inicial descargado y bloqueos de la interfaz mayores de 200 ms.
- `relaxed` y `strict` se miden por separado.

Valores de referencia propuestos para el perfil M. Sirven para comparar en el spike. [LOS-013](https://github.com/gaberse/learning-os/issues/13) aprueba los umbrales del producto.

| Operación | Percentil 95 |
| --- | ---: |
| Abrir un workspace | 1 000 ms |
| Guardar una nota | 100 ms |
| Consultar una sesión | 100 ms |
| Buscar texto en títulos y conceptos | 300 ms |
| Exportar o restaurar | Sin límite, con progreso, cancelación e interfaz activa |

### Gates

Estados: PASS, FAIL, PARTIAL o NOT VERIFIED. Llevan prefijo P para no confundirlos con otros gates del proyecto.

| Gate | Criterio | Pruebas | Si falla |
| --- | --- | --- | --- |
| P1 Integridad | Cero pérdidas, duplicados y estados intermedios | E01, E03, E04, E07, E08 | Descarta al candidato |
| P2 Offline y recuperación | Trabajo sin red, cuota controlada y recuperación tras pérdida | E02, E05, E10 | Descarta al candidato |
| P3 Aislamiento y permisos | Cero accesos cruzados o no autorizados en la app | E11 | Descarta al candidato |
| P4 Respaldo y portabilidad | Restauración exacta y rechazo de inválidos | E09, E14 | Descarta al candidato |
| P5 Migración | Migrar o rechazar sin daño | E06 | Descarta al candidato |
| P6 Compatibilidad | Recorrido completo en los navegadores aprobados | E01, E02, E09 | Limita navegadores o descarta |
| P7 Rendimiento | Valores de referencia en M. L solo informa | E12 | Se compara y se decide |
| P8 Exposición local | TH-13 medido y explicado | E13 | No aprueba por sí solo. Informa a LOS-013 |
| P9 Móvil | Lectura, escritura y respaldo con identificadores estables | Según decisión D6 | Queda NOT VERIFIED |

P6 se evalúa en C solo con E01. C no puede recomendarse sin completar después las demás pruebas.

### Regla de decisión

1. Se descarta todo candidato que falle P1 a P5.
2. **Se mantiene A** si cumple los demás criterios, por ser la más simple.
3. **B sustituye a A para archivos** si A no admite el tamaño aprobado, o si B reduce al menos a la mitad la memoria máxima o el tiempo en los archivos de 50 o 250 MB, y supera E04 y P6.
4. **C pasa a evaluación completa** si A no alcanza la referencia de consulta o búsqueda en M y C sí la alcanza.
5. Si ninguno cumple, se informa y no se recomienda ninguno.

La regla se fija antes de medir. Un cambio posterior se registra con su motivo.

## Decisiones para la Product Owner

Propuestas originales, conservadas como historial. La Product Owner ya las resolvió o acotó, y **no aprobó D5**. Consulta el [estado vigente](RECONCILIACION.md#decisiones-de-la-product-owner).

| ID | Decisión | Opciones | Recomendación |
| --- | --- | --- | --- |
| D1 | Navegadores del MVP | Solo Chrome y Edge, o también Safari y Firefox | Las dos últimas versiones de Chrome, Edge, Firefox y Safari, con Safari 26 como mínimo |
| D2 | Tamaño y tipo de archivo copiado | Límite por archivo. Vídeos dentro o fuera | Probar hasta 250 MB. Clases en vídeo solo como referencia externa. Corregir los perfiles S, M y L si no reflejan el uso real |
| D3 | Pérdida tolerable y avisos de respaldo | Aviso diario, semanal o sin aviso | Avisar tras 7 días o antes si hay muchos cambios sin respaldar. En Safari, avisar antes |
| D4 | Protección del respaldo | Sin cifrar, cifrado opcional u obligatorio | Cifrado opcional, sugerido por defecto, con aviso de que perder la frase impide recuperarlo |
| D5 | Protección del almacén local | Confiar en el sistema o pedir frase de paso | Confiar en el cifrado del sistema en el MVP y explicarlo. Revisar en LOS-013 con P8 |
| D6 | Criterio móvil de la issue | Probar ahora en simuladores, o mantenerlo pendiente | Ejecutar primero web y mantener el criterio como parcial. LOS-010 no se cierra hasta probarlo o hasta que apruebes un cambio de alcance |
| D7 | Prototipo de Codex | Descartarlo, adoptarlo o reutilizarlo como indicio | Conservarlo como evidencia exploratoria y que un solo agente ejecute el protocolo aprobado |

## Criterios de LOS-010

| Criterio original | Cómo lo cubre el protocolo | Estado actual |
| --- | --- | --- |
| Probar lectura y escritura offline en web y móvil, y exportar e importar con identificadores estables | E01, E02 y E09 en web. Móvil según D6 | Pendiente |
| Comparar archivos locales, iCloud y Google Drive con sus límites | Análisis documental de este informe y FX4 | Análisis entregado. Prueba de archivos pendiente |
| Probar importación duplicada, migración y recuperación, y documentar conflictos de sincronización | E06, E08, E09 y E10. Conflictos descritos arriba | Pendiente |

## Riesgos abiertos

| Riesgo | Seguimiento |
| --- | --- |
| Pérdida total por borrado del navegador | D3, E10 y LOS-013 |
| TH-13, prioridad alta | D4, D5, E13 y LOS-013 |
| Cambio de dominio o puerto | Estrategia de distribución en LOS-013 |
| Extensiones del navegador o código comprometido con acceso al origen | TH-12 y LOS-013 |
| Contrato de respaldo todavía provisional | LOS-011 |
| Criterio móvil sin evidencia | D6 y [#20](https://github.com/gaberse/learning-os/issues/20) |

Al terminar el spike se propondrá un ADR de persistencia con los resultados. El spike no usa datos reales, cuentas de nube ni servicios de pago.

## Fuentes

Consultadas el 2026-12-24.

| Tema | Fuente |
| --- | --- |
| Cuotas y borrado | [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria) y [WebKit, política de almacenamiento](https://webkit.org/blog/14403/updates-to-storage-policy/) |
| Siete días en Safari y excepción de apps instaladas | [WebKit, prevención de rastreo](https://webkit.org/tracking-prevention/) |
| Durabilidad de IndexedDB | [Chrome](https://developer.chrome.com/blog/indexeddb-durability-mode-now-defaults-to-relaxed) y [especificación](https://w3c.github.io/IndexedDB/) |
| OPFS | [MDN](https://developer.mozilla.org/en-US/docs/Web/API/File_System_API/Origin_private_file_system) |
| Compatibilidad por navegador | [Datos de compatibilidad de MDN 8.1.14](https://github.com/mdn/browser-compat-data) |
| Permisos de archivos en Chrome | [Permisos persistentes](https://developer.chrome.com/blog/persistent-permissions-for-the-file-system-access-api) |
| SQLite/WASM | [Persistencia](https://sqlite.org/wasm/doc/trunk/persistence.md) y [causas de corrupción](https://www.sqlite.org/howtocorrupt.html) |
| Google Drive | [Permisos](https://developers.google.com/workspace/drive/api/guides/api-specific-auth), [`appDataFolder`](https://developers.google.com/workspace/drive/api/guides/appdata) y [tokens en web](https://developers.google.com/identity/oauth2/web/guides/use-token-model) |
| iCloud | [CloudKit JS](https://developer.apple.com/documentation/cloudkitjs) |
| Móvil | [op-sqlite](https://github.com/OP-Engineering/op-sqlite) |
