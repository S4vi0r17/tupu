# Red ciclista en el mapa

Las ciclovías de OSM, dibujadas sobre el mapa base (0012, 0020, 0038, 0041).

## Clases

Se lee `cycleway`, `cycleway:both`, `cycleway:left` y `cycleway:right`. La primera que aplica gana.

| Clase | Cuándo | Se dibuja |
|---|---|---|
| `track` | `highway=cycleway`, o `track` en alguna de las cuatro | Verde continuo con halo blanco |
| `lane` | `lane` u `opposite_lane` en alguna | Verde punteado, más fino |
| `shared` | El resto de lo filtrado | Ámbar punteado |

Hoy `opposite_track` cae en `shared` ([`roadmap.md`](../roadmap.md)).

## Reglas

| Regla | Por qué | Se comprueba |
|---|---|---|
| Un tramo con `cycleway:right=track` y `cycleway:left=lane` es `track` | Gana la clase más protegida | Lectura del código, 2026-10-16 |
| Un tramo con `bicycle=designated` y nada más es `shared` | | Lectura del código, 2026-10-16 |
| Un botón abre la leyenda: las tres clases con el color y el trazo del mapa | | Emulador, 2026-12-24 |
| Una ingesta que deja menos de la mitad de los tramos se revierte: de 2338, 1168 no pasa y 1169 sí | Es una ingesta rota, no una ciudad que borró ciclovías | Lectura del código, 2026-10-16 |
| `GET /v1/cycleways` devuelve la red entera, simplificada a unos dos metros y con cinco decimales | Pedirla por partes la hacía parpadear | Medido para 0041 |
| Con gzip pesa menos de 100 KB: 84 KB con 2338 tramos | Se baja con datos móviles | Medido para 0041 |
| La app la pide una vez por sesión | Solo cambia con `osm:update` | Sin verificar |
| Si falla: «No se cargaron las ciclovías. El mapa y las rutas funcionan igual.» | | Emulador, 2026-12-25 |
