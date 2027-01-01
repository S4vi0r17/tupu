# Funcionalidades

Lo que la app garantiza, un archivo por área (0045). Cómo funciona por dentro, en
[`architecture.md`](../architecture.md).

| Archivo | De qué trata |
|---|---|
| [`route.md`](route.md) | Salida, destino y lugares guardados, el API de ruteo y lo que ve el usuario |
| [`voice.md`](voice.md) | Las frases de cada giro |
| [`riding.md`](riding.md) | La pantalla al pedalear y la llegada |
| [`ways.md`](ways.md) | Ciclovía, carril, entre autos o con peatones |
| [`rides.md`](rides.md) | Lo que se graba y «Mis rutas» |
| [`cycleways.md`](cycleways.md) | Las clases de la red, la ingesta y cómo viaja |
| [`compass.md`](compass.md) | El cono y los avisos de la brújula |
| [`camera.md`](camera.md) | Dónde abre el mapa, los tres modos y cuándo se mueve |

La que viene: voz y grabación con la pantalla apagada (0050).

## Una regla

Una fila: qué garantiza, por qué y cómo se comprueba.

- Concreta: «2,9° no mueve la cámara, 3° sí», no «la cámara es estable».
- Con el texto real que ve el usuario, si lo hay.
- La columna «Se comprueba» dice «prueba», «emulador», «teléfono» o «calle» con su fecha, o «sin verificar».
- Se escribe antes que el código. Si contradice otra regla o una decisión, se pregunta.
- Una regla que ya no vale se borra: queda en git.

Qué lleva prueba, en [`testing.md`](../conventions/testing.md).
