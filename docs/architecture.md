# Cómo funciona

De OpenStreetMap a la pantalla. El porqué de cada pieza está en las [decisiones](decisions/).

## El repo

```
apps/api             Hono sobre Bun, por funcionalidad
apps/mobile          Expo Router
packages/contracts   esquemas de Zod entre el API y la app
packages/geo         matemática geográfica pura
infra/               Docker, PostGIS, Valhalla y la ingesta de OSM
docs/                reglas, decisiones, convenciones y cómo funciona
scripts/             comprobaciones del repo
.claude/ .agents/    configuración de agentes (conventions/agents.md)
.codex/
```

| Desde | Puede importar |
|---|---|
| `apps/*` | `packages/*` |
| `packages/*` | Nada de `apps/*` |
| `apps/mobile` | Del API, solo el tipo `AppType` |
| `apps/api` | Nada del móvil |
| `features/x` | De otra feature, solo su `index.ts` |

Lo hace cumplir Biome (0002, 0008). Una regla mal escrita no dispara y parece verde: si se tocan,
se prueban rompiéndolas a propósito.

## El recorrido de un dato

Dos caminos que salen de la misma descarga, para que el mapa no muestre una ciclovía por la que
el motor no sabe rutear (0020).

```
                Geofabrik: peru-latest.osm.pbf (245 MB)
                               │
                  osm:update, a mano, unos 20 min
                ┌──────────────┴──────────────┐
                ▼                             ▼
      osmium filtra ciclovías        valhalla_build_tiles
      ogr2ogr las carga              construye el grafo
                ▼                             ▼
      PostGIS: cycleways             Valhalla: /data/tiles
                │                             │
      GET /v1/cycleways              POST /v1/routing/plan
                ▼                             ▼
      GeoJSON                        polilínea, metros, segundos
                └──────────────┬──────────────┘
                               ▼
                     apps/mobile: MapLibre
```

## La ingesta

`infra/osm/update.sh` corre `apps/api/src/features/cycleways/ingest.ts`:

1. `osmium` se queda con las vías etiquetadas como infraestructura ciclista.
2. `ogr2ogr` las carga en una tabla cruda.
3. Un `insert ... select` las reduce a tres clases y reemplaza la tabla en una transacción.
4. Si la red queda en menos de la mitad que la corrida anterior, se revierte.

Cada corrida deja en `osm_imports` la fecha del extracto y cuántos tramos entraron.

| `kind` | Qué es | Cómo se dibuja |
|---|---|---|
| `track` | Vía propia, separada del tráfico | Turquesa continuo con borde |
| `lane` | Carril pintado en la calzada | Turquesa punteado, más fino |
| `shared` | Asfalto compartido con autos | Ocre punteado |

## El mapa

El fondo son tiles de OpenFreeMap (0016) con estilo propio, claro y oscuro: `mapStyle` (0047). Los
colores salen de `global.css`, como los del resto de la app; `useColor` se los pasa a MapLibre, que
no entiende clases. El estilo deja fuera comercios, edificios y flechas de sentido.

La red ciclista va encima,
desde el API: el tile no distingue carriles pintados y en el Centro traía 4 tramos donde PostGIS
tiene 128 (0038).

La red se pide entera una vez por sesión: 2338 tramos, 84 KB con gzip (0041). El API la manda
simplificada a dos metros y con cinco decimales.

## La brújula

```
magnetómetro + acelerómetro
        │  Android los fusiona y compensa la inclinación
        ▼
watchHeadingAsync  →  rumbo crudo
        ▼
cada 50 ms: smoothHeadingDegrees(anterior, crudo)
        ▼
icon-rotate del cono
```

- El rumbo del sistema compensa la inclinación del portacelular; el magnetómetro crudo no (0025).
- `trueHeading` vale -1 hasta el primer fix del GPS. Mientras tanto se usa el magnético: en Lima
  difieren un par de grados.
- El filtro avanza por reloj y no por lectura, porque Android deja de emitir cuando el rumbo se
  queda quieto y el cono se clavaría antes de llegar.
- Se promedian seno y coseno: la media de 359° y 1° en grados da 180°.
- El único valor a afinar es `HEADING_SMOOTHING`. Más alto tiembla; más bajo va con retraso.

| Situación | Cómo se detecta | Qué ve el usuario |
|---|---|---|
| Sin magnetómetro | Ninguna lectura en 6 s | Aviso, y cono solo al pedalear en movimiento |
| Descalibrada | Nivel de Android menor a 2, tras 12 lecturas | Pedido de mover el teléfono en ocho |
| Sin permiso de ubicación | Respuesta del diálogo | Aviso |

Al pedalear, `lib/course.ts` da el rumbo del GPS y reemplaza al de la brújula antes del filtro (0057).

El cono se alinea al mapa y no a la pantalla, así gira con él en `follow-heading`.

## La posición

`watchPositionAsync` de `expo-location`, cada segundo: por distancia, parado no llegaría nada y la
hora de llegada se quedaría clavada. En Android pide la posición solo a
Google Play Services: sin ellos no hay error, solo silencio. La brújula sí funciona, porque no
pasa por Google. `hasServicesEnabledAsync()` no lo detecta.

El `LocationManager` de MapLibre no depende de Google, pero solo funciona en primer plano, y la
voz y la grabación necesitan la pantalla apagada. Por eso la app requiere Google Play Services
(0040).

Al abrir, `useOpeningView` espera la última ubicación que recuerda Android o la primera del GPS, y recién
ahí se crea el mapa. El arranque lo tapa mientras tanto, 8 segundos como máximo.

## La cámara

| Modo | Centro | Rumbo del mapa |
|---|---|---|
| `free` | Quieto | Solo con dos dedos |
| `follow` | El ciclista | Norte arriba |
| `follow-heading` | El ciclista | El del cono |

El botón que los cicla está solo en el inicio; al pedalear se usa `follow-heading` y, si un dedo mueve
el mapa, `free` (0049).

`useFollowCamera` solo mueve la cámara si el punto cambió o el rumbo giró 3° o más. Sin umbral
serían veinte animaciones por segundo.

Cualquier gesto vuelve a `free`. En Android, `userInteraction` es `true` también en nuestras
animaciones; lo que distingue al dedo es `animated: false`.

## La ruta

La pantalla está siempre en un paso: `Screen`, en `lib/screen.ts`. `previousScreen` dice a dónde
vuelven deslizar la hoja y el botón «Atrás» de Android. Cada paso cambia lo de abajo; el mapa es el
mismo. Los pasos, en [`features/route.md`](features/route.md).

Marcar un punto toma el centro del mapa con `getCenter()`. Las coordenadas pegadas al revés se
voltean solas: en Perú los rangos de latitud y longitud no se cruzan.

Sin inicio fijado, la ruta sale del GPS. La posición se congela al elegir el destino; si no,
cada segundo sería una ruta nueva. Elegir otro destino la vuelve a tomar.

Inicio y destino viven en un store de Zustand, `useRouteEndpoints`, fuera de la
pantalla. La ruta es una consulta de TanStack Query: la polilínea se decodifica dentro, así una
mal formada es un error de la consulta y no tumba la pantalla. «No hay ruta» no se reintenta.

La vista previa pasa la cámara a `free` y encuadra el trazado. `boundsOf` nunca da menos de unos 200 m:
con un área de cero, MapLibre se acerca sin fin y agota la memoria. El trazado va en granate, debajo
del ciclista.
Qué ve el usuario en cada respuesta, en [`features/route.md`](features/route.md).

El API hace dos peticiones a Valhalla: `/route` da el trazado y `/trace_attributes` el tipo de vía de cada
tramo (0051). Si la segunda falla, la ruta sale sin él.

Línea, marcas y parte recorrida comparten una sola fuente de MapLibre. Al cambiar de tema, la librería
repone las fuentes en cualquier orden; las capas de una misma fuente conservan el suyo.

## La voz

`lib/guide.ts` decide qué frase toca y mide lo que falta; `lib/ride.ts` dice la frase y le pasa el
avance a la pantalla, así las dos salen de la misma cuenta. La guía no conoce React ni el teléfono:
se prueba y se simula sola. Con cada posición ubica al ciclista sobre el trazado: primero cerca de
donde iba, y si no está, en el resto de la ruta. Cuándo habla, en
[`features/voice.md`](features/voice.md).

La guía recuerda lo que ya dijo. Por eso se crea al tocar «Empezar» y no en la consulta: la caché
devolvería una que ya habló.

Si el ciclista se sale, `lib/ride.ts` pide otra ruta y crea otra guía. `lib/off-route.ts` decide cuándo.

## Los recorridos

`lib/ride-recorder.ts` graba en SQLite con Drizzle; `lib/rides.ts` lista, lee y borra. Ninguno conoce
React ni Expo: las pruebas corren las mismas consultas sobre `bun:sqlite`. Las tablas, en [`data-model.md`](data-model.md#teléfono).

«Ir de nuevo» solo fija el destino en `useRouteEndpoints` y vuelve al mapa. `useScreenNavigation` ve un
destino en el inicio y abre la vista previa.

`lib/places.ts` guarda los lugares y nombra los recorridos por ellos (0060).

Las migraciones van dentro del APK y se aplican al abrir la app. Sus `.sql` se importan como texto: de
ahí el `babel.config.js` y el `sql` en `metro.config.js`.

## El API

Una carpeta por funcionalidad (0008):

```
features/cycleways/
  routes.ts    ruta HTTP y validación
  queries.ts   PostGIS
  schema.ts    tablas de Drizzle
  index.ts     lo único que otra feature puede importar
```

En SRID 4326, `geometry` mide en grados: las distancias se calculan con `::geography`. El índice
GiST está sobre esa expresión; sobre la columna, el planificador hacía `Seq Scan`.

`features/routing/valhalla.ts` lleva el perfil ciclista:

```ts
bicycle_type: 'Hybrid', cycling_speed: 18,
use_roads: 0.2,   // lejos de las avenidas
use_hills: 0.2,   // lejos de las subidas
avoid_bad_surfaces: 0.5,
```

Están puestos a ojo (0029). `use_hills` solo funciona si el grafo se construyó con elevación; si
no, se ignora sin avisar.

Cada maniobra viaja con dos frases de Valhalla, pedidas en `es-ES`: una para avisar antes y otra para
el momento del giro ([`features/voice.md`](features/voice.md)). `shapeIndex` la ubica en el trazado y `sign` dice qué flecha
dibujar: el servicio reduce los tipos de Valhalla a siete.

| Código | HTTP | Cuándo |
|---|---|---|
| `bad_request` | 400 | Zod rechazó la petición |
| `no_route` | 422 | Valhalla no encontró camino: sin calle cerca o a más de 500 km |
| `upstream_unavailable` | 503 | Valhalla no respondió, o respondió algo que no cumple su esquema |
| `internal` | 500 | Cualquier otra cosa |

## Contratos

`packages/contracts` son esquemas de Zod: dan la validación y el tipo a la vez (0032). El API valida
lo que recibe y lo que responde, y la app lo que le llega (0046). El móvil
usa el cliente RPC de Hono tipado con `AppType`, así que renombrar un campo en el API rompe la
compilación del móvil (0004).

## Producción

Dos entornos de Dokploy con el mismo compose: desarrollo desde `develop` y producción desde `main`
(0042). Cada uno con su API, PostGIS y Valhalla; solo el API sale a internet. Detalle en
[`infra/README.md`](../infra/README.md).
