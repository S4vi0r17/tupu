# La cámara que te sigue

En el inicio, un botón cicla tres modos (0039). Al pedalear, el mapa siempre gira con el ciclista
(0049).

| Modo | Centro | Rumbo del mapa |
|---|---|---|
| `free` | Quieto | Solo con dos dedos |
| `follow` | El ciclista, a zoom 16 | Norte arriba |
| `follow-heading` | El ciclista, a zoom 17 (0052) | El del cono ([compass.md](compass.md)) |

## Reglas

| Regla | Por qué | Se comprueba |
|---|---|---|
| El mapa abre en la última ubicación que recuerda Android, o en la primera del GPS si llega antes. Hasta entonces sigue el arranque | Abrir en otro lugar y saltar confunde | Emulador, 2026-12-31 |
| Si pasa un segundo sin ubicación, el arranque muestra la greca y «Buscando tu ubicación» | Quieto parecería colgado | Emulador, 2026-12-31 |
| Sin permiso, o a los 8 segundos sin ubicación, abre con Lima entera | Sin GPS también se puede planear una ruta | Emulador, 2026-12-31 |
| Una ruta o un recorrido muy corto se encuadra con unos 200 m alrededor | Ir a un lugar estando ahí cerraba la app por falta de memoria | Prueba; emulador, 2026-12-31 |
| La app arranca en `follow` | El primer fix del GPS centra el mapa | Calle, 2026-09-10 |
| El botón pasa de `free` a `follow`, a `follow-heading` y vuelve a `free` | | Calle, 2026-09-10 |
| El nombre accesible del botón dice lo que hará el toque, no el modo actual | | Calle, 2026-09-10 |
| Siguiendo, una posición nueva mueve la cámara en 300 ms | | Calle, 2026-09-10 |
| En `follow-heading`, un giro de 2,9° no la mueve; uno de 3° sí | Serían veinte animaciones por segundo | Calle, 2026-09-10 |
| Pedaleando, a 100 m de un giro, un óvalo o la llegada, el mapa se acerca de zoom 17 a 18, y al pasarlo se aleja. Un «Continúe» no cuenta: se mira el cruce que le sigue | Con muchos caminos juntos hay que ver por cuál entrar sin usar los dedos | El cuándo, prueba; la pantalla, emulador, 2026-12-25 |
| Con dos cruces a menos de 100 m se queda cerca hasta pasar el último | | Sin verificar |
| Ya cerca, se aleja recién a 120 m | Parado a 100 m, el GPS salta y el mapa iría y vendría | Prueba |
| Un gesto con el dedo pasa a `free`; las animaciones propias, no | | Calle, 2026-09-10 |
| Pedaleando no está el botón que cicla. Con el mapa en `free` aparece «Volver a mí», que pasa a `follow-heading` | Se mira un segundo: no hay que recordar un modo | Emulador, 2026-12-25; el giro, sin verificar |
| La vista previa y marcar un punto pasan a `free`; «Empezar» pasa a `follow-heading` | | Emulador, 2026-12-24 |
