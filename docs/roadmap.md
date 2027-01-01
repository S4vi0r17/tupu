# Planeación

Estado del proyecto y lo que queda. Las decisiones están en [`decisions/`](decisions/).

Actualizado el 2026-12-31.

## Estado del MVP

| Pieza | Estado |
|---|---|
| Ciclovías en el mapa | Hecho. La red entera en una petición (0041) |
| Ruta en bici entre dos puntos | Hecho: elegir destino y salida, vista previa y «Empezar» ([route.md](features/route.md)). Probado en la calle |
| Lugares guardados, hasta cuatro | Hecho y probado en el emulador ([route.md](features/route.md#los-lugares), 0060, 0061): falta el teléfono |
| Tipo de vía de cada tramo | Hecho y probado en la calle ([ways.md](features/ways.md)) |
| Voz en cada giro | Hecho en código con la app abierta ([voice.md](features/voice.md)). Probado en la calle; falta la pantalla apagada (0050) |
| Pantalla de pedaleo y llegada | Hecho y probado en la calle ([riding.md](features/riding.md)). Sin velocímetro (0058) |
| Recalcular al salirse de la ruta | Hecho y probado en la calle |
| Grabación del recorrido | Hecho con la pantalla encendida ([rides.md](features/rides.md)) y probado en la calle |
| Pantalla que no se apaga sola | Hecho y probado en la calle |
| Brújula y cámara que te sigue | Hecho y probado en la calle el 2026-09-10 (0025, 0039). Al pedalear, la dirección sale ahora del GPS (0057): falta la calle |
| Icono, arranque y animaciones | Hecho y probado en el emulador ([design.md](conventions/design.md), 0053, 0054), y en el teléfono. La greca en el arranque y los íconos de los botones (0062), solo en el emulador |
| Hoja que sigue al dedo | Hecho y probado en el emulador ([route.md](features/route.md), 0055), y en el teléfono |
| Servidor | Desarrollo y producción desplegados en Dokploy (0042, [infra](../infra/README.md)) |

## En curso

La salida con el APK del 2026-12-26 anduvo bien, contado el 2026-12-31 sin detalle por regla: las filas
«sin verificar» de [`features/`](features/README.md) siguen así. Falló la brújula, y el velocímetro no
coincidía con el de la bici.

Próximo paso, en este orden:

1. **Una salida corta con el APK del 2026-12-31** para probar la dirección del GPS (0057): que el cono aguante los
   baches, que el mapa no gire en el semáforo, que al doblar no llegue tarde y que tras 30 segundos
   parado vuelva la brújula. De paso, guardar la casa y el trabajo y ver cómo los nombra «Mis rutas».
2. **PR de `develop` a `main`** si eso anda ([workflow.md](conventions/workflow.md)), y un APK que apunte
   a producción ([commands.md](commands.md#apk)).
3. **Voz y grabación con la pantalla apagada** (0015, 0050).

Producción sigue en la versión del 2026-10-16, sin `maneuvers` (comprobado el 2026-12-26): la app de
hoy no funciona contra ella.

## Pendientes sin decisión

- Licencia del repositorio.
- Los prototipos de `docs/design/` muestran los paneles de antes de la hoja (0055) y el inicio sin
  secciones (0061): rehacerlos o quitarlos.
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
anterior, y desinstalar borra los recorridos y los lugares guardados en el teléfono.

## Fuera del MVP

- Cuentas y sincronización de recorridos. Empezar con un token opaco en base no cierra puertas.
- Rutas alternativas. Valhalla ya las da.
- Uso sin señal.
- Caché del motor de ruteo.
- Ruteo en el teléfono, sin servidor. `valhalla-mobile` lo permite; falta un módulo de Expo.
- Distribución más allá de pasar el APK a mano.
