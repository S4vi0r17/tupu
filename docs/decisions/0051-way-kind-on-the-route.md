# 0051 — La ruta dice por qué tipo de vía va cada tramo

Aceptada · 2026-12-25

## Contexto

Pedaleando no se sabía si la ruta iba por ciclovía o entre autos, ni qué venía: la línea granate tapa la
ciclovía. En la ruta de Miraflores al Centro son unos 790 m entre autos de 9,3 km (2026-12-24).

## Decisión

Después de calcular la ruta, el API pide a Valhalla el tipo de vía de cada tramo (`trace_attributes`,
con `edge_walk`) y lo reduce a cuatro: ciclovía, carril pintado, entre autos y con peatones.

La app lo muestra en la línea del mapa, en una fila del panel y en la vista previa. La fila
empieza visible; tocar la greca del avance la esconde o la muestra. La
voz avisa los tramos entre autos o con peatones de 100 m o más, dentro de la frase del giro si empiezan
ahí. Al volver a la ciclovía, calla.

Si esa segunda petición falla, la ruta sale igual, sin tipo de vía.

## Se paga

- Una petición más a Valhalla por ruta: 0,6 s contra el servidor público (2026-12-25).
- Con la fila, el panel es más alto y deja menos mapa. Que se esconde al tocar la greca no se ve a
  simple vista.
- Depende de que OpenStreetMap esté bien. Y dice por dónde va la ruta, no por qué lado de la calle rueda
  el ciclista: el GPS no llega a tanto.

## Descartado

- **Cruzar la posición con la red de PostGIS.** El GPS se equivoca más que el ancho de una calle: no
  distingue la ciclovía de la pista de al lado.
- **La fila solo cuando se acerca un cambio.** Aparece sin que nadie la pida y mueve el panel.
- **Un botón para la fila.** Ocupa el mapa que se quiere ganar.
- **Fallar la ruta entera si falta el tipo de vía.** Llegar importa más.
