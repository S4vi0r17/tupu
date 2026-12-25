# 0053 — Todo movimiento avisa algo, y la única espera es la greca

Aceptada · 2026-12-25 · Amplía a 0047 · Reemplazada en parte por 0054 y 0055

## Contexto

0047 nombró cuatro movimientos y la app solo tenía uno, la flecha que se teje. Un botón no respondía al
dedo, los paneles cambiaban de golpe y buscar una ruta era un texto quieto.

## Decisión

- Ocho movimientos con nombre y duración, en [`conventions/design.md`](../conventions/design.md).
- Un solo resorte, el del panel que entra. Entra cuando el anterior ya salió.
- Una sola espera: la greca del avance, llenándose en ola.
- La ruta se traza de la salida al destino en 14 tramos, los mismos de la greca.
- El icono y el arranque son el mismo dibujo, quieto y sobre granate en los dos temas.

## Se paga

- 150 ms más en cada cambio de panel.
- `expo-splash-screen`, una dependencia nativa más.
- Trazar cambia los datos de la línea 14 veces en medio segundo. Fluido en el emulador; falta el teléfono.
- Los 300 ms y los 8 s de la espera están puestos a ojo.

## Descartado

- **Un círculo que gira.** Lo redondo es solo el ciclista (0047), y serían dos señales para lo mismo.
- **Animar el icono al abrir.** Obliga a esperar aunque el mapa ya esté listo.
- **Deslizar los paneles al pedalear.** Se llevan la vista de la calle.
