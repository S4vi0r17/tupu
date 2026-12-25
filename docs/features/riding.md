# La pantalla al pedalear

La distancia al giro, la flecha que se llena al acercarse y el avance del viaje (0047). Usa la misma
posición sobre la ruta que la [voz](voice.md). Cómo se mueve el mapa, en [camera.md](camera.md).

## El giro

| Regla | Por qué | Se comprueba |
|---|---|---|
| La distancia va de diez en diez: `80 m`; desde un kilómetro, `1,3 km`; a menos de 15 m, «Ahora» | Un número que baila no se lee | Prueba |
| La flecha está vacía a 200 m, a medias a 100 m y llena en la esquina | Se lee sin leer el número | Prueba |
| El giro sigue en pantalla hasta pasarlo, aunque la voz ya lo dijera a 25 m | | Prueba |
| Al lado de la flecha va solo la calle: «Avenida Arequipa». Sin nombre, la frase: «Gire a la izquierda hacia el carril bici.» | La flecha ya dice hacia dónde (0052) | El API, prueba; la pantalla, emulador, 2026-12-25 |
| Nada mide menos de 20 ni va en color apagado | En el manubrio está al doble de distancia que en la mano (0052) | Los tamaños, emulador, 2026-12-25; en el manubrio, sin verificar |
| Las siete señales: derecho, izquierda, derecha, por la izquierda, por la derecha, óvalo y llegada | | Lo que manda el API, prueba |
| Un giro cerrado o en U se dibuja como izquierda o derecha | La frase dice el resto | Sin verificar |
| En un óvalo, el número de salida va dentro del anillo, al entrar y al salir. No baja con cada salida que pasa | Valhalla no dice dónde está cada una | Prueba; emulador, 2026-12-25 |
| Al cambiar de giro, la flecha se teje en 450 ms. Con «reducir movimiento», no | | Sin verificar |
| La pendiente de los 90 m alrededor va siempre en el mismo lugar: «Sube 2 %», «Baja 1 %» o «Plano». Sin altitud, no sale | | Prueba; emulador, 2026-12-25 |
| La velocidad va arriba, en km/h, suavizada; por debajo de 2 marca 0 | Parado, el GPS nunca da cero | Prueba; emulador, 2026-12-25 |
| Si el GPS calla cinco segundos, la velocidad pasa a «–» | Una velocidad vieja engaña | Sin verificar |
| La pantalla no se apaga sola entre «Empezar» y «Terminar» o la llegada; con el botón, sí | | La marca de Android, emulador, 2026-12-25 |
| Antes de la primera posición: «Buscando tu ubicación» | | Sin verificar |

## El avance

| Regla | Por qué | Se comprueba |
|---|---|---|
| Muestra el porcentaje, lo que falta y la hora de llegada: `42 %`, `5,4 km`, `18:42` | | El avance, prueba; la pantalla, emulador, 2026-12-25 |
| Lo ya recorrido se apaga en el mapa | | El corte, prueba; emulador, 2026-12-25 |
| La hora sale del tiempo estimado de la ruta, no de la velocidad del ciclista | La velocidad de un momento no dice cuánto falta | Emulador, 2026-12-25 |
| «Ver toda la ruta» encuadra el trazado con el norte arriba y deja el próximo giro a la vista. La voz sigue | Alejarse sin pellizcar | Emulador, 2026-12-25; la voz y el norte, sin verificar |
| «Volver a mí», o «Atrás» de Android, regresa al mapa que gira | | El paso, prueba; emulador, 2026-12-25; el giro, sin verificar |

## Fuera de la ruta

Los tiempos están puestos a ojo: se afinan en la calle.

| Regla | Por qué | Se comprueba |
|---|---|---|
| A más de 40 m del trazado: «Estás fuera de la ruta», sin flecha ni avance | Serían falsos | La guía, prueba; el aviso, emulador, 2026-12-25 |
| A los 8 segundos seguidos fuera, pide otra ruta desde donde está el ciclista, y la pantalla y la voz siguen con ella | Un rebote del GPS no es salirse | Los 8 s, prueba; el cambio, emulador, 2026-12-25 |
| Mientras la pide, el aviso lleva la greca: «Buscando otra ruta.» | Dice que la app trabaja | Emulador, 2026-12-25 |
| La ruta nueva aparece de golpe, sin trazarse | Pedaleando nada se desliza (0053) | Sin verificar |
| Lo dice una vez: «Te saliste de la ruta. Buscando otra.» | Sin señal lo repetiría cada 15 segundos | Sin verificar |
| Sin respuesta, queda la ruta vieja y vuelve a pedir cada 15 segundos | Sin señal, volver a la línea sigue sirviendo | Los 15 s, prueba; el resto, sin verificar |
| Si el ciclista vuelve al trazado antes de la respuesta, sigue la ruta que tenía | | Sin verificar |
| Con más de 30 m de error del GPS no cuenta | | Prueba |

## La llegada

| Regla | Por qué | Se comprueba |
|---|---|---|
| A 25 m del destino sale «Llegaste», cuando la voz lo dice | El GPS rara vez cae en el punto exacto | Prueba; la pantalla, emulador, 2026-12-25 |
| Muestra la distancia recorrida y el tiempo desde «Empezar», con las paradas: `9,3 km en 36 min` | | Emulador, 2026-12-25 |
| Dice «Guardado en Mis rutas.»; si no se pudo guardar, no lo dice ([rides.md](rides.md)) | | Lo primero, emulador, 2026-12-25 |
| La llegada no corta la frase «Ha llegado a su destino.» | | Sin verificar |
| Con «¿Terminar el paseo?» abierto, la llegada espera a que se cierre | No se cambia la pregunta bajo el dedo | Emulador, 2026-12-25 |
| «Listo» vuelve al inicio y borra la ruta | | Emulador, 2026-12-25 |
