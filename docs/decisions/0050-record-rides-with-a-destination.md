# 0050 — Se graba el paseo con destino, con la pantalla encendida

Aceptada · 2026-12-25 · Reemplaza en parte a 0015 y 0040

## Contexto

0040 pedía grabar cuando no hay ruta. Lo que se quiere guardar es otra cosa: los viajes de un punto a
otro, con su fecha, distancia y tiempo. Y la posición con la pantalla apagada (0015) es la pieza más
incierta: frenaba a las que no dependen de ella.

## Decisión

Se graba desde «Empezar», siempre con destino. Al llegar se guarda solo; al terminar antes, se elige
guardar o descartar.

Por ahora la posición se toma con la app abierta y la pantalla encendida, que `expo-keep-awake`
mantiene así. La tarea de fondo de 0015 sigue siendo el camino, para después: con ella vienen la voz
y la grabación con la pantalla apagada.

## Se paga

- Con la pantalla apagada u otra app delante, la voz calla y al trazo le falta ese tramo.
- La pantalla encendida todo el viaje: más batería.
- Salir a dar vueltas sin destino no se graba.

## Descartado

- **Un botón «Grabar sin destino».** Llena la lista de recorridos que no se querían guardar.
- **Un botón aparte para grabar.** Si se olvida, el viaje se pierde.
- **La tarea de fondo ahora.** Falla distinto en cada marca, y probarla retrasa todo lo demás.
