# 0057 — Al pedalear, la dirección sale del GPS

Aceptada · 2026-12-31 · Reemplaza en parte a 0025 y 0027

## Contexto

En la calle, la brújula se descalibra y en los baches el cono apunta a otro lado. Lo probable, sin
medir: el metal y el motor desvían el magnetómetro, y la sacudida confunde la inclinación.

0025 descartó el rumbo del GPS porque dice hacia dónde se avanza y no hacia dónde apunta el teléfono.
Pedaleando, lo que importa es hacia dónde se avanza.

## Decisión

| Situación | Dirección del cono y del mapa |
|---|---|
| Pedaleando, a 1 m/s o más | La del GPS |
| Parado, después de haber avanzado | La última del GPS |
| En el inicio, o antes de arrancar | La brújula |

El filtro es el mismo de 0025. El mapa ya no gira en el semáforo si se mueve el manubrio, que era lo que
se pagaba en 0049.

## Se paga

- El GPS da una posición por segundo: al doblar, el giro llega cerca de un segundo tarde.
- Si uno se da vuelta parado, el cono no se entera hasta avanzar.
- El límite de 1 m/s está puesto a ojo.

## Descartado

- **Suavizar más la brújula.** Tiembla menos, pero sigue apuntando mal.
- **Mezclar la brújula y el GPS.** Más código y otro valor que afinar, con el mismo sensor que falla.
- **La dirección de la línea de la ruta.** No tiembla, pero miente si se va en contra.
