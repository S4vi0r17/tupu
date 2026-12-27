# Planeación

Estado del proyecto y lo que queda. Las decisiones están en [`decisions/`](decisions/).

Actualizado el 2026-12-26.

## Estado del MVP

| Pieza | Estado |
|---|---|
| Ciclovías en el mapa | Hecho. La red entera en una petición (0041) |
| Ruta en bici entre dos puntos | Hecho: elegir destino y salida, vista previa y «Empezar» ([route.md](features/route.md)). Probado en el emulador; falta la calle |
| Tipo de vía de cada tramo | Hecho y probado en el emulador ([ways.md](features/ways.md)); falta la calle |
| Voz en cada giro | Hecho en código con la app abierta ([voice.md](features/voice.md)). Falta la calle, y la pantalla apagada (0050) |
| Pantalla de pedaleo, velocímetro y llegada | Hecho y probado en el emulador ([riding.md](features/riding.md)); falta la calle |
| Recalcular al salirse de la ruta | Hecho y probado en el emulador; falta la calle |
| Grabación del recorrido | Hecho con la pantalla encendida ([rides.md](features/rides.md)); falta la calle |
| Pantalla que no se apaga sola | Hecho; falta la calle |
| Brújula y cámara que te sigue | Hecho y probado en la calle el 2026-09-10 (0025, 0039). El giro al pedalear cambió (0049) |
| Icono, arranque y animaciones | Hecho y probado en el emulador ([design.md](conventions/design.md), 0053, 0054). El arranque, probado en el teléfono; falta lo demás |
| Hoja que sigue al dedo | Hecho y probado en el emulador ([route.md](features/route.md), 0055); falta el teléfono |
| Servidor | Desarrollo y producción desplegados en Dokploy (0042, [infra](../infra/README.md)) |

## En curso

Próximo paso, en este orden:

1. **Probar la hoja en el teléfono**, con el APK del 2026-12-26 (0055): que siga al dedo sin saltos, que
   no baje con un roce ni cueste bajarla (60 px, a ojo: `SLIDE_PX` en `lib/sheet-slide.ts`), y que el
   teclado no tape «Ir ahí».
2. **Probar todo en la calle, en una sola salida.** Anotar el resultado en cada regla de
   [`features/`](features/README.md):
   - la voz se oye, avisa a tiempo (80 y 25 m) y dice completo «Ha llegado a su destino»;
   - el mapa y la flecha vacía se leen al sol, y el mapa que gira no marea;
   - con el teléfono en el manubrio se leen la calle, la pendiente y el tipo de vía (0052);
   - en un cruce con muchos caminos, el mapa se acerca a tiempo (100 m, a ojo) y se ve por cuál entrar;
   - las rayas y los puntos coinciden con la calle de verdad;
   - la velocidad y la pendiente se parecen a la realidad;
   - salirse una cuadra a propósito: otra ruta en unos 8 segundos (40 m y 8 s, a ojo);
   - el recorrido queda en «Mis rutas» con una distancia creíble, y al tocarlo sale su mapa (con el APK,
     sin verificar);
   - las animaciones van fluidas en el teléfono, sobre todo la ruta que se traza (0053).
3. **Corregir lo que falle** en esas pruebas, si algo falla.
4. **Voz y grabación con la pantalla apagada** (0015, 0050).

El API de desarrollo ya tiene lo que la app pide. El APK del 2026-12-26 apunta a él y
ya se llama `Tupu` (0056).

Producción sigue en la versión del 2026-10-16, sin `maneuvers` (comprobado el 2026-12-26): la app de
hoy no funciona contra ella. Cuando desarrollo pase la prueba de la calle, PR de `develop` a `main`
([workflow.md](conventions/workflow.md)). Después, un APK nuevo que apunte a producción
([commands.md](commands.md#apk)).

## Pendientes sin decisión

- Licencia del repositorio.
- Los prototipos de `docs/design/` muestran los paneles de antes de la hoja (0055): rehacerlos o quitarlos.
- La build de desarrollo se cierra a veces al abrir, dentro de React Native
  (`MountingCoordinator::pullTransaction`): 6 de 14 arranques forzados en el emulador (2026-12-25). El
  APK de `assembleRelease`, ninguno de 14.
- Mejorar las frases de Valhalla que suenan raro: «Incorpórese a Plaza 2 de Mayo y tome la salida 4.º».
- Cada despliegue corta el API unos 10 segundos (medido el 2026-12-24). Mientras tanto responde 502 o 404.
- Confirmar que el tupu medía el esfuerzo, como dice 0034, antes de contarlo en público: solo se
  encontraron fuentes de que era una medida de distancia.
- `opposite_track` cae en `shared` y no en `track`: falta en la clasificación de la ingesta
  ([cycleways.md](features/cycleways.md)). Arreglarlo pide correr `osm:update`.
- Etiquetas del mapa horizontales cuando el mapa gira (0039).
- La pantalla que explica el permiso de ubicación «siempre». Mal escrita, la gente lo niega (0015).
- Fijar versiones de imagen: Valhalla usa `latest` (lo medido fue 3.8.3) y la imagen de
  `infra/osm` usa `oven/bun:1-debian`. Un `latest` puede cambiar el grafo sin aviso.

## Aplazado, con disparador

| Qué | Cuándo | |
|---|---|---|
| Límite de uso en el API | **Antes de pasarle el APK a otra persona** | 0030 |
| Backups de la base | **Antes de la primera cuenta de usuario** | 0017 |
| EAS Build y keystore propio | El primer APK para otra persona, o iOS | 0005, 0019 |
| CI | Ya hay pruebas (0044): toca decidirlo | 0023 |
| Tiles del mapa propios | Cuando llegue el uso sin señal | 0016 |
| Cron para `osm:update` | Cuando correrlo a mano moleste | 0012, 0020 |
| iOS | Después del MVP | 0019 |
| `react-native-background-geolocation` | Si `expo-location` falla en la calle | 0015 |
| Buscar destino por nombre | Cuando pegar coordenadas moleste | 0028 |
| Afinar el perfil ciclista | Desde la primera salida en bici | 0029 |
| Exponer el perfil al usuario | Cuando se sepa qué valores son buenos | 0029 |
| Turborepo | Cuando los tests dejen de correr en segundos | 0001 |

El keystore va junto al límite de uso: un APK firmado con otra clave no se instala encima del
anterior, y desinstalar borra los recorridos guardados en el teléfono.

## Fuera del MVP

- Cuentas y sincronización de recorridos. Empezar con un token opaco en base no cierra puertas.
- Rutas alternativas. Valhalla ya las da.
- Uso sin señal.
- Caché del motor de ruteo.
- Ruteo en el teléfono, sin servidor. `valhalla-mobile` lo permite; falta un módulo de Expo.
- Distribución más allá de pasar el APK a mano.
