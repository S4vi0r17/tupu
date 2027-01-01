# Recorridos guardados

Cada viaje con destino queda en el teléfono: el trazo, la fecha, la distancia y el tiempo (0050). Las
tablas, en [data-model.md](../data-model.md#teléfono).

## La grabación

| Regla | Por qué | Se comprueba |
|---|---|---|
| Graba desde «Empezar» hasta llegar o terminar, con la pantalla encendida | | Emulador, 2026-12-25 |
| Al llegar se guarda solo | | Emulador, 2026-12-25 |
| Al terminar antes se elige: «Terminar y guardar» o «Terminar sin guardar» | No todo viaje a medias interesa | Emulador, 2026-12-25 |
| Cada punto se escribe al llegar, uno por segundo | Si Android cierra la app se pierden segundos (0013) | Prueba |
| La distancia suma solo movimientos de 5 m o más | Parado, el GPS baila y sumaría metros | Prueba |
| Un punto con más de 30 m de error se guarda, pero no suma distancia | Un salto del GPS no es camino | Prueba |
| Un recorrido que quedó abierto se cierra al abrir la app, con la hora de su último punto; sin puntos, se borra | Android cerró la app a medio viaje | Prueba; emulador, 2026-12-25 |
| Si no se puede guardar: «Este recorrido no se está guardando». El viaje sigue | La ruta importa más | Sin verificar |

## Mis rutas

| Regla | Por qué | Se comprueba |
|---|---|---|
| «Mis rutas» está en el inicio y lista del más nuevo al más viejo, con fecha, distancia y tiempo | | El orden, prueba; la pantalla, emulador, 2026-12-25 |
| Cada uno lleva su trazo en bloques, con el norte arriba y sin estirarse | Se reconoce sin leer, y sin cargar un mapa por fila | El trazo, prueba; la fila, emulador, 2026-12-25 |
| Si la salida o la llegada está a 100 m o menos de un lugar guardado, lo dice: «De Casa a Trabajo», «A Casa» o «Desde Casa» | Se reconoce sin abrirlo (0060) | El nombre, prueba; la pantalla, emulador, 2026-12-31 |
| Al abrir uno, la salida y la llegada van con la marca del mapa, su lugar y su hora. Sin lugar, «Salida» y «Llegada» | La leyenda se explica sola | Emulador, 2026-12-31 |
| Al tocar uno se ve su trazo en el mapa, con el norte arriba | | Emulador, 2026-12-25 |
| «Esta semana: 42,0 km» va arriba de la lista y cuenta desde el lunes. Sin recorridos en la semana, no sale | | La cuenta, prueba; la pantalla, emulador, 2026-12-31 |
| En un recorrido se ve el tiempo en movimiento: lo que se fue a 1 m/s o más. Sin velocidad del GPS, no sale | Separa pedalear de las paradas | La cuenta, prueba; la pantalla, emulador, 2026-12-31 |
| «Ir de nuevo» abre la vista previa hacia el destino de ese recorrido, desde donde uno está. Sin destino guardado, hacia donde terminó | No hay que marcarlo otra vez. La ruta es nueva: el camino puede cambiar | Emulador, 2026-12-31; sin destino guardado, sin verificar |
| «Ir de nuevo» va abajo, y «Volver» y «Borrar» encima. Al preguntar, «Conservar» cae donde estaba «Borrar» | Dos toques seguidos no borran (0059) | Emulador, 2026-12-31 |
| «Borrar» pregunta antes, y borra también sus puntos | | Los puntos, prueba; la pregunta, emulador, 2026-12-25 |
| Sin recorridos: «Todavía no hay rutas» | | Emulador, 2026-12-25 |
| Desinstalar la app los borra | No hay cuentas (0010) | |
