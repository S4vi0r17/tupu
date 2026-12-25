# Voz en cada giro

En zonas peligrosas no se puede mirar el teléfono: la app dice cada giro (0040). Hoy el API ya
devuelve las frases; falta que la app las diga.

`POST /v1/routing/plan` devuelve `maneuvers`, en el orden del recorrido:

| Campo | Qué es |
|---|---|
| `shapeIndex` | El punto de `shape`, ya decodificado, donde ocurre |
| `alert` | La frase para avisar antes de llegar |
| `instruction` | La frase para el momento del giro |

## Reglas

| Regla | Por qué | Se comprueba |
|---|---|---|
| Las frases llegan en español: «Gire a la izquierda hacia Ciclovía Avenida Larco.» | Las escribe Valhalla, pedidas en `es-ES` | Prueba; contra el Valhalla de tupu, sin verificar |
| Cada maniobra trae dos frases: «Llegará a su destino.» antes y «Ha llegado a su destino.» en el momento | Avisar y confirmar no se dicen igual | Prueba |
| La salida tiene `alert` `null` | No hay nada antes de salir | Prueba |
| Con dos giros pegados, la `instruction` del primero trae los dos: «Gire a la derecha hacia el carril bici. Después Gire a la izquierda…» | No da tiempo a decir el segundo aparte | Servidor público de Valhalla, 2026-12-24 |
| Una ruta sin maniobras, o con una frase vacía, da 503 | Sin ellas la voz callaría sin avisar | Prueba |
