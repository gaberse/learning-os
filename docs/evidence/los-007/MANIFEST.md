# Manifiesto de procedencia de la evidencia de LOS-007

Este directorio y la release propuesta contienen **copias depuradas para publicación**. No son la evidencia original. La Product Owner conserva los originales en privado y sin cambios.

Preparado el 2026-12-24.

## Revisiones

La baseline documental del repositorio durante el spike es `0160b9a09bdf6846db9d05e9fbb477c325b7595f`. No contiene los prototipos ni identifica su código. Los prototipos se desarrollaron fuera del repositorio y los paquetes no registran un commit propio. Cada revisión experimental se identifica por su paquete original, v1 o v2, y por estos lockfiles, iguales en ambas:

| Prototipo | Configuración | SHA-256 de `package-lock.json` |
| --- | --- | --- |
| A · `SpikeCli` | React Native 0.88.2, React 19.3.0, Community CLI 20.2.0 | `728ae1e2c2f8ac2ce59df9d930410f1b9e1b18e3e141f14588e12299cbfa89c5` |
| B · `SpikeExpo` y `ExpoRegenerated` | React Native 0.88.2, React 19.3.0, Expo 58.1.5 | `5cac162423898bbfdaba4cef664145c1ec60e5aaa838ee31626b5cfa34d7b7cc` |
| C · `SpikeSelective` | A con Expo 58.1.5, DocumentPicker 58.0.5 y FileSystem 58.0.18 | `be2d3ad095bc444b19fffb8394b0fdd02951cbd73916c659a3f0d80c824ed2ed` |

El núcleo `core.ts` es idéntico en todos los prototipos y en ambas revisiones: `a2ed7c77dc098f8ccaefb269dd7b2a69cf18beb7d3fe12945d63f7e1083faaec`.

Entre v1 y v2 cambiaron la instrumentación, las pantallas y los adaptadores de archivos. Las mediciones v1 de B son anteriores al ajuste del selector de destino en Android. `ExpoRegenerated` solo está en v2. Los ensayos de actualización de R06 usaron copias con otros lockfiles, incluidas en `evidence/remediation/upgrades-a` y `upgrades-b`.

## Fixture F3

| Archivo | Tamaño | SHA-256 |
| --- | --- | --- |
| `fixtures/F3.bin` | 10.485.760 bytes (10 MiB) | `aecf3c2ab8aca74852bca07b54136cecb3fdafdc35540068ed952c0b89538e0d` |

Es idéntico en los paquetes originales y depurados, v1 y v2. En los intentos de R07 en Android, A y B verificaron tres lecturas exactas de F1 y ninguna de F3.

## Correspondencia

| Original (privado) | SHA-256 original | Copia depurada | SHA-256 depurado |
| --- | --- | --- | --- |
| `LOS-007-spike-discovery.txt` | `7e727b218540d5ac22fb604634cb2ffc0acb2b5728c7bbcdc2d979f1c82b9598` | `protocol.txt` (extracto) | `3e006f04d74d59eb5c98a1d53f96e2844691f4ab0f9d2a893da8bd420ecd381f` |
| `LOS-007-spike-results.txt` | `97846d6f77fed116e81662037ae52dcf3d2a5180178ea7a4e0edc2a3120a4c87` | `results-v1.txt` | `08457ee86830c7e065765d14fe580378e6e982d582c5aa81a216e0fc48cd8871` |
| `LOS-007-spike-results-v2.txt` | `cf6cc5ab6b7df6503107720631ced3d634e0266d70c6f3eb8a6e0022326f3fa5` | `results-v2.txt` | `e33dc64c90cd91825cb6ed963cead1e0db757700e7fcfed41f2d126ce1956a52` |
| `LOS-007-spike-evidence.tar.gz` | `57c83bcddad19fbcb5ac4f3bec8bb4afe1130fb6d6ca66e69f896c035a125a07` | `LOS-007-spike-evidence-v1-sanitized.tar.gz` | `bfcdd5e8a8987631fe835168a9b5e109ddbdcaf17ac1c6ddc49250ae98290cb5` |
| `LOS-007-spike-evidence-v2.tar.gz` | `b348c11765d4fee6dacf391ec8b879f9c6724a3ba95e8950ccbecc60476dd9e7` | `LOS-007-spike-evidence-v2-sanitized.tar.gz` | `eb7f148b022fa4b16cc0a454ce4c88f9331ce3443d1ed929c5caa75ce815bf2f` |

El detalle por archivo, con hash original, hash depurado y número de redacciones, está en:

| Archivo | Entradas | Modificadas | SHA-256 |
| --- | --- | --- | --- |
| `files-v1.tsv` | 526 | 70 | `fe2ec72f6994a6f11ab1470cfac22818fa7a255c25a47673a2693cdbf76c8652` |
| `files-v2.tsv` | 933 | 108 | `f88a451d08d8327bd59e2c21d9b3e02cc52fcced89bf41560da3a5163dd5e77b` |

Los hashes que citan los informes corresponden a los archivos originales.

## Redacciones

| Regla | Qué se retiró | Sustitución | Archivos v1 / v2 |
| --- | --- | --- | --- |
| R1 | Clave pública de depuración ADB | `[CLAVE_ADB_OMITIDA]` | 1 / 2 |
| R2 | Nombre de usuario del equipo | `USUARIO_OMITIDO` | 30 / 52 |
| R3 | Identificador de la carpeta temporal del usuario | `/var/folders/OMITIDO` | 31 / 52 |
| R4 | Sufijo del directorio temporal del spike | `los007-spike.XXXXXX` | 67 / 102 |
| R5 | Rutas de herramientas personales en `PATH` | `RUTA_LOCAL_OMITIDA` | 30 / 52 |
| R6 | Identificadores numéricos de usuario y grupo | `OMITIDO` | 29 / 50 |
| R7 | Zona horaria con nombre | `zona horaria omitida` | 1 / 3 |
| R8 | Desplazamiento horario | `[TZ_OMITIDA]` | 8 / 22 |

Los propietarios registrados en los tar se sustituyeron por valores neutros. Se conservan nombres, orden, permisos y fechas de los archivos, con precisión de segundos.

`protocol.txt` contiene íntegras las secciones 5 y 6 del original y el criterio de finalización de la sección 8. Se omite el resto, incluido el inventario del equipo.

Se conservan a propósito el nombre del repositorio público, las versiones de sistema y herramientas, las rutas genéricas como `~/Library/Android/sdk` y la dirección local `127.0.0.1`.

## Impacto en la reproducibilidad

- No se modificó ningún fixture, lockfile, binario, imagen, prototipo ni código de prueba. El único script modificado es `scripts/generate-results-v2.py`, en el texto de la zona horaria.
- Los resultados, mediciones, fallos y estados NOT VERIFIED se conservan. Ningún archivo se omitió de los paquetes.
- Las rutas con `XXXXXX` deben sustituirse por el directorio de trabajo de quien reproduzca las pruebas.
- Las marcas de hora con `[TZ_OMITIDA]` conservan la hora local, sin permitir calcular la hora absoluta.
- El `PATH` completo del equipo no puede reconstruirse. Las versiones necesarias figuran en los informes.

## Límites conocidos de la evidencia

- G2 móvil: NOT VERIFIED para A y B.
- R01 pendiente. R04 parcial en A. R07 parcial en A y B, sin lecturas exactas repetidas del binario F3 de 10 MiB en Android.
- Perfiles simulados y datos sintéticos.
- La matriz no identifica un ganador experimental.
