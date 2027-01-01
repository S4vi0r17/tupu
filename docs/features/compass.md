# El cono del ciclista

En el inicio muestra hacia dónde apunta el teléfono (0025, 0027). Al pedalear, hacia dónde se avanza
(0057).

## El cono

| Regla | Por qué | Se comprueba |
|---|---|---|
| Usa `trueHeading`; mientras vale -1, usa `magHeading` | Android no da el norte verdadero hasta el primer fix | Calle, 2026-09-10 |
| Cada 50 ms avanza 0,2 de lo que falta, aunque no lleguen lecturas | Android calla si el rumbo no cambia y el cono no llegaría | El avance, prueba; el resto, calle, 2026-09-10 |
| De 359° a 1° gira 2° por el norte, no 358° por el sur | | Prueba |
| En `follow-heading` gira con el mapa | Está alineado al mapa, no a la pantalla | Calle, 2026-09-10 |

## Al pedalear

| Regla | Por qué | Se comprueba |
|---|---|---|
| A 1 m/s o más, la dirección es la del GPS | En los baches y cerca de metal la brújula apunta mal | Prueba; emulador, 2026-12-31; la calle, sin verificar |
| Más lento, parado o sin rumbo del GPS, se queda la última por 30 segundos | Parado, el rumbo del GPS salta; y el mapa no gira en el semáforo | Prueba; la calle, sin verificar |
| Después de 30 segundos vuelve la brújula, hasta avanzar otra vez | Quien paró a comprar algo sale mirando a otro lado | Prueba; la calle, sin verificar |
| Desde «Empezar» hasta avanzar, manda la brújula | El GPS todavía no sabe hacia dónde se va | Prueba; la calle, sin verificar |
| El cono puede aparecer a medio paseo sin cerrar la app | Sin magnetómetro sale recién al avanzar | Emulador, 2026-12-31 |
| Un rumbo de 0 se ignora | Android da 0 cuando no lo sabe | Sin verificar |

## Cuando la brújula no sirve

| Situación | Cómo se detecta | Aviso |
|---|---|---|
| Sin permiso de ubicación | El diálogo lo niega | «No sabemos dónde estás», y pide dar permiso |
| Sin magnetómetro | Ninguna lectura en 6 s | «Sin brújula. Este teléfono no puede mostrar hacia dónde miras.» |
| Descalibrada | Precisión de Android menor a 2, desde la lectura 12 | «Brújula perdida. Mueve el teléfono dibujando un ocho.» |

| Regla | Por qué | Se comprueba |
|---|---|---|
| Los avisos de la brújula y el de las ciclovías salen solo en el inicio; sin permiso de ubicación o sin guardar, siempre | No impiden seguir, y taparían el mapa o al ciclista (0052) | Prueba |
| En el inicio el aviso va arriba y se cierra con «Entendido»; no vuelve hasta abrir la app otra vez, salvo que cambie | Ya se leyó | Cerrarlo, emulador, 2026-12-25; que vuelva, sin verificar |
| Sin magnetómetro no se dibuja el cono, salvo al pedalear en movimiento | Apuntaría a cualquier lado | Sin verificar: falta un teléfono sin magnetómetro |
| Las once primeras lecturas no piden calibrar, aunque Android diga 0 | Android arranca siempre en 0 | Calle, 2026-09-10 |
| Con precisión 2 o más no se pide calibrar | | Calle, 2026-09-10 |
