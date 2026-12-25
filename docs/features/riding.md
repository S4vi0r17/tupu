# La pantalla al pedalear

La distancia al giro, la flecha que se llena al acercarse y el avance del viaje (0047). Usa la misma
posición sobre la ruta que la [voz](voice.md). Cómo se mueve el mapa, en [camera.md](camera.md).

## El giro

| Regla | Por qué | Se comprueba |
|---|---|---|
| La distancia va de diez en diez: `80 m`; desde un kilómetro, `1,3 km`; a menos de 15 m, «Ahora» | Un número que baila no se lee | Prueba |
| La flecha está vacía a 200 m, a medias a 100 m y llena en la esquina | Se lee sin leer el número | Prueba |
| El giro sigue en pantalla hasta pasarlo, aunque la voz ya lo dijera a 25 m | | Prueba |
| Las siete señales: derecho, izquierda, derecha, por la izquierda, por la derecha, óvalo y llegada | | Lo que manda el API, prueba |
| Un giro cerrado o en U se dibuja como izquierda o derecha | La frase dice el resto | Sin verificar |
| A más de 40 m del trazado: «Estás fuera de la ruta», sin flecha ni avance | Serían falsos | La guía, prueba; el aviso, emulador, 2026-12-25 |
| Antes de la primera posición: «Buscando tu ubicación» | | Sin verificar |

## El avance

| Regla | Por qué | Se comprueba |
|---|---|---|
| Muestra el porcentaje, lo que falta y la hora de llegada: `42 %`, `5,4 km`, `18:42` | | El avance, prueba; la pantalla, emulador, 2026-12-25 |
| La hora sale del tiempo estimado de la ruta, no de la velocidad del ciclista | Todavía no hay velocímetro (0040) | Emulador, 2026-12-25 |
| «Ver toda la ruta» encuadra el trazado con el norte arriba y deja el próximo giro a la vista. La voz sigue | Alejarse sin pellizcar | Emulador, 2026-12-25; la voz y el norte, sin verificar |
| «Volver a mí», o «Atrás» de Android, regresa al mapa que gira | | El paso, prueba; emulador, 2026-12-25; el giro, sin verificar |

## La llegada

| Regla | Por qué | Se comprueba |
|---|---|---|
| A 25 m del destino sale «Llegaste», cuando la voz lo dice | El GPS rara vez cae en el punto exacto | Prueba; la pantalla, emulador, 2026-12-25 |
| Muestra la distancia de la ruta y el tiempo desde «Empezar», con las paradas: `9,3 km en 36 min` | | Emulador, 2026-12-25 |
| La llegada no corta la frase «Ha llegado a su destino.» | | Sin verificar |
| Con «¿Terminar el paseo?» abierto, la llegada espera a que se cierre | No se cambia la pregunta bajo el dedo | Emulador, 2026-12-25 |
| «Listo» vuelve al inicio y borra la ruta | | Emulador, 2026-12-25 |
