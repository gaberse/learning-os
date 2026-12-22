# ADR-0001 — Mobile framework
Estado: propuesto / pendiente de spike.
## Alternativas
A: Expo framework con development builds; B: React Native Community CLI; C: Community CLI con módulos Expo selectivos.
## Criterios
Control de proyectos nativos, integración archivos iOS/Android, persistencia offline, compilación local, mantenimiento, accesibilidad y facilidad de actualización.
## Prueba
Implementar el mismo flujo mínimo en A y B; evaluar C si un módulo resuelve una necesidad concreta. Importar archivo desde selector del sistema (incluido iCloud si disponible), persistir unidad, cerrar/reabrir offline, compilar localmente iOS y Android y registrar dependencias, pasos, errores y esfuerzo real. No confundir importación desde iCloud con sincronización automática.
## Fuentes
https://reactnative.dev/docs/getting-started-without-a-framework
https://docs.expo.dev/bare/overview/
https://docs.expo.dev/develop/development-builds/introduction/
## Decisión
No tomada. Preferencia de la usuaria: Community CLI. Recomendación provisional: evaluar B como baseline y A como comparador.
