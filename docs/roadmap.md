# Planeación

Estado del proyecto y lo que queda. Las decisiones están en [`decisions/`](decisions/).

Actualizado el 2026-12-24.

## Estado del MVP

| Pieza | Estado |
|---|---|
| Ciclovías en el mapa | Hecho. La red entera en una petición (0041) |
| Ruta en bici entre dos puntos | Hecho en código: toque largo o coordenadas, y el trazado en el mapa (0028). Falta probarla en la calle |
| Voz en cada giro | Hecho en código con la app abierta ([voice.md](features/voice.md)). Falta probarla en la calle, la pantalla apagada y recalcular (0040) |
| Grabación del recorrido | Por hacer (0013, 0015) |
| Brújula y cámara que te sigue | Hecho y probado en la calle el 2026-09-10 (0025, 0039) |
| Velocímetro | Por hacer (0040) |
| Pantalla que no se apaga sola | Por hacer (0040) |
| Servidor | Desarrollo y producción desplegados en Dokploy (0042, [infra](../infra/README.md)) |

## En curso

- Voz: la app dice los giros con la pantalla encendida. Próximo paso: compilar la app contra
  el API de desarrollo, que ya trae las frases, y probarla en la calle para afinar las distancias.
  `expo-speech` es nativo: pide una build nueva. Después, la pantalla apagada.
- Diseño (0047): los colores, la letra y el mapa claro y oscuro ya están en la app. Próximo paso:
  elegir destino, ver la ruta y «Empezar», como en [flows.html](design/flows.html). Después, la
  pantalla de pedaleo con la flecha tejida.

## Pendientes sin decisión

- Licencia del repositorio.
- Avisar los tramos entre autos y los óvalos ([street-cases.html](design/street-cases.html)). El API
  no dice el tipo de vía. En la ruta de Miraflores al Centro son unos 790 m de 9,3 km (2026-12-24).
- Si al pedalear queda el modo con el norte arriba (0039): en el diseño, «Volver a mí» regresa siempre
  al mapa que gira.
- Exportar el icono, ya dibujado en [system.html](design/system.html).
- `opposite_track` cae en `shared` y no en `track`: falta en la clasificación de la ingesta
  ([cycleways.md](features/cycleways.md)). Arreglarlo pide correr `osm:update`.
- Etiquetas del mapa horizontales cuando el mapa gira (0039).
- La pantalla que explica el permiso de ubicación «siempre». Mal escrita, la gente lo niega (0015).
- Detectar que el ciclista se salió de la ruta y recalcularla (0040).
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
