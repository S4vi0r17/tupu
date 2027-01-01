# 0058 — Sin velocímetro

Aceptada · 2026-12-31 · Reemplaza en parte a 0040

## Contexto

0040 puso un velocímetro en el MVP. En la calle marcó a veces muy distinto del controlador de la bici.
Nuestro suavizado tarda unos 5 segundos en alcanzar un cambio brusco, y sin él el número tiembla.

## Decisión

La pantalla al pedalear no muestra la velocidad. La hora de llegada no la necesita: sale de lo que
falta de la ruta.

La velocidad del GPS se sigue guardando con cada recorrido y dice si el ciclista avanza (0057).

## Se paga

- Quien no tiene otro velocímetro se queda sin el dato.

## Descartado

- **Suavizar menos.** Responde antes, pero baila, y un número que baila no se lee.
- **Mostrarlo como opción.** Un ajuste más para un dato que no ayuda a seguir la ruta.
