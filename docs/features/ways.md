# Por dónde va la ruta

El tipo de vía de cada tramo: ciclovía, carril pintado, entre autos o con peatones (0051).

## Los tramos

| Regla | Por qué | Se comprueba |
|---|---|---|
| Una vía ciclista, o una calle con carril separado, es ciclovía. Una calle con carril pintado, carril. Vereda, sendero o escalera, con peatones. Todo lo demás, óvalos incluidos, entre autos | Ante la duda, se avisa de más | Prueba |
| Los tramos seguidos del mismo tipo se juntan | | Prueba |
| Un tramo de menos de 20 m se suma al anterior | Cruzar una esquina no es ir entre autos | Prueba |
| Si Valhalla no da el tipo de vía, la ruta sale igual: línea lisa, sin fila ni franja | Llegar importa más | El API, prueba; la pantalla, sin verificar |

## Lo que ve el usuario

| Regla | Por qué | Se comprueba |
|---|---|---|
| La línea va lisa por ciclovía o carril, con rayas claras entre autos y con puntos con peatones | Se lee sin leer | Las rayas, emulador, 2026-12-25; los puntos, sin verificar |
| Al cambiar de tema, las marcas y lo recorrido siguen encima de la ruta | El teléfono pasa a oscuro a mitad de camino | Emulador, 2026-12-25 |
| Pedaleando hay una fila con el corte de la calle, tu carril lleno y «Por ciclovía», «Por carril pintado», «Entre autos» o «Con peatones» | | Los textos, prueba; la fila, emulador, 2026-12-25 |
| Tocar la greca del avance esconde la fila, y otro toque la muestra. Empieza visible y se queda como la dejaste hasta cerrar la app. La voz avisa igual | Más mapa cuando no hace falta | Emulador, 2026-12-25; que se quede así en otra ruta, sin verificar |
| A 300 m o menos del cambio dice qué viene: «En 80 m, entre autos». Más lejos, cuánto falta: «2,4 km más así» | El largo lo dice la voz: aquí alargaría la frase | Prueba |
| Si lo que viene es entre autos, lleva el signo «!» | | Emulador, 2026-12-25 |
| La vista previa trae una franja con el viaje en orden y «90 % por ciclovía, 8 % entre autos (790 m)» | Se decide antes de salir | El texto, prueba; la franja, emulador, 2026-12-25 |
| Tocar la franja abre la leyenda: qué significan la línea lisa, las rayas, los puntos y cada color, y debajo los tipos de ciclovía. «Atrás» vuelve a la vista previa | La duda nace ahí | «Atrás», prueba; la pantalla, emulador, 2026-12-25 |

## Lo que dice la voz

| Regla | Por qué | Se comprueba |
|---|---|---|
| Si un tramo entre autos o con peatones de 100 m o más empieza a 30 m o menos de un giro, va en su frase: «En 80 metros, gire a la izquierda… Desde ahí vas entre autos, 620 metros.» | Dos frases seguidas se pisan | Prueba |
| Si empieza lejos de un giro, tiene su propia frase a 80 m: «En 80 metros vas entre autos, 450 metros.» | | Prueba |
| Se dice una sola vez | | Prueba |
| Un tramo más corto, o volver a la ciclovía, no se dice | Es buena noticia: no hace falta interrumpir | Prueba |
