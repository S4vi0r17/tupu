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
| Parado menos de 30 segundos | La última del GPS |
| Parado más tiempo, antes de arrancar o en el inicio | La brújula |

Quien para a comprar algo puede salir mirando a otro lado: ahí hace falta la brújula para saber por
dónde seguir, y parado no hay baches.

El filtro es el mismo de 0025. En un semáforo corto el mapa ya no gira si se mueve el manubrio, que era
lo que se pagaba en 0049.

## Se paga

- El GPS da una posición por segundo: al doblar, el giro llega cerca de un segundo tarde.
- Si uno se da vuelta parado, el cono tarda hasta 30 segundos en enterarse.
- En un semáforo largo el mapa vuelve a girar con el manubrio.
- Una brújula descalibrada sigue apuntando mal al parar.
- 1 m/s y 30 segundos están puestos a ojo.

## Descartado

- **Suavizar más la brújula.** Tiembla menos, pero sigue apuntando mal.
- **Mezclar la brújula y el GPS.** Más código y otro valor que afinar, con el mismo sensor que falla.
- **La dirección de la línea de la ruta.** No tiembla, pero miente si se va en contra.
