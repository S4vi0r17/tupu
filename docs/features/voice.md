# Voz en cada giro

En zonas peligrosas no se puede mirar el teléfono: la app dice cada giro (0040). Hoy habla
con la app abierta y la pantalla encendida; con la pantalla apagada, todavía no.

`POST /v1/routing/plan` devuelve `maneuvers`, en el orden del recorrido:

| Campo | Qué es |
|---|---|
| `sign` | La flecha que se dibuja ([riding.md](riding.md)) |
| `roundaboutExit` | Qué salida tomar en un óvalo |
| `shapeIndex` | El punto de `shape`, ya decodificado, donde ocurre |
| `alert` | La frase para avisar antes de llegar |
| `instruction` | La frase para el momento del giro |

## Las frases

| Regla | Por qué | Se comprueba |
|---|---|---|
| Las frases llegan en español: «Gire a la izquierda hacia Ciclovía Avenida Larco.» | Las escribe Valhalla, pedidas en `es-ES` | Prueba; contra desarrollo, 2026-12-24 |
| Cada maniobra trae dos frases: «Llegará a su destino.» antes y «Ha llegado a su destino.» en el momento | Avisar y confirmar no se dicen igual | Prueba |
| La salida tiene `alert` `null` | No hay nada antes de salir | Prueba |
| Con dos giros pegados, la `instruction` del primero trae los dos: «Gire a la derecha hacia el carril bici. Después Gire a la izquierda…» | No da tiempo a decir el segundo aparte | Servidor público de Valhalla, 2026-12-24 |
| Una ruta sin maniobras, o con una frase vacía, da 503 | Sin ellas la voz callaría sin avisar | Prueba |

## Cuándo habla

La app ubica al ciclista sobre el trazado y mide lo que falta por la ruta, no en línea recta. Las
distancias están puestas a ojo: se afinan en la calle. Simulada la ruta de Miraflores a San Isidro,
con 6 m de ruido en el GPS se perdieron 7 giros de 2200, y con 10 m, 39 (2026-12-24).

| Regla | Por qué | Se comprueba |
|---|---|---|
| A 80 m del giro avisa: «En 80 metros, gire a la izquierda hacia…» | A 18 km/h son 16 segundos | Prueba |
| A 25 m dice la `instruction` | Son 5 segundos: lo que tarda la frase | Prueba |
| Cada frase se dice una sola vez, aunque el ciclista se detenga | | Prueba |
| No avisa un giro antes de pasar el anterior | «En 30 metros, gire» en la esquina equivocada confunde | Prueba |
| Si el giro aparece a menos de 45 m, no hay aviso: solo la `instruction` | Las dos frases se pisarían | Prueba |
| Un giro que quedó más de 15 m atrás no se dice | Tarde es peor que callado | Prueba |
| Un «Continúe.» a secas no se dice | No pide hacer nada | Prueba |
| A más de 40 m del trazado, calla los giros; al volver, sigue desde ahí. Si se recalcula, sigue con la ruta nueva ([riding.md](riding.md)) | Fuera de la ruta las frases son falsas | Prueba |
| Si la ruta pasa dos veces por la misma calle, no se confunde de pasada | | Prueba |
| Habla solo entre «Empezar» y «Terminar» ([route.md](route.md)) | Mirar una ruta no es salir a pedalear | Emulador, 2026-12-24 |
| Terminar y volver a empezar la dice desde el principio | | Sin verificar |
| Una frase nueva corta a la anterior | Encoladas, el giro llegaría tarde | Sin verificar |
| Terminar el paseo la calla | | Sin verificar |
| Habla en español aunque el teléfono esté en otro idioma, si tiene la voz instalada | Las frases son en español | Sin verificar |
