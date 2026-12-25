# 0052 — Al pedalear, todo se lee desde el manubrio

Aceptada · 2026-12-25

## Contexto

La letra de 0047 se eligió con el teléfono en la mano, a unos 35 cm. En el manubrio está a unos 70 cm
(estimado): lo mismo se ve la mitad de grande, vibra y se mira un segundo. La calle iba a 17, y la
pendiente y el tipo de vía a 15.

## Decisión

- Pedaleando, nada mide menos de 20, y lo que se busca de un vistazo mide 26 o más. A 70 cm, 20 se ve
  como 10 en la mano.
- Menos palabras: la flecha dice hacia dónde y el texto solo la calle, «Avenida Arequipa». El API manda
  el nombre aparte. Sin nombre, sale la frase.
- El texto va en el color fuerte, nunca apagado.
- El mapa que gira se acerca a zoom 17.
- Los avisos que no se resuelven pedaleando no salen: taparían al ciclista.

Las medidas, en [`conventions/design.md`](../conventions/design.md). Falta la prueba en el manubrio.

## Se paga

- El panel crece. La fila del tipo de vía se esconde tocando la greca.
- A zoom 17 se ven unos 200 m por delante, no 400. Para más, «Ver toda la ruta».

## Descartado

- **Otra letra y otros botones solo para pedalear.** Dos juegos de cada pieza. Los botones y títulos
  crecen en toda la app.
- **Que cada uno suba la letra en Android.** Funciona, pero agranda también lo que ya se lee.
