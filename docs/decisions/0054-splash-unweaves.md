# 0054 — El arranque se desteje al irse

Aceptada · 2026-12-25 · Reemplaza en parte a 0053

## Contexto

0053 dejó el arranque quieto: se desvanecía en 200 ms cuando el mapa estaba listo. `expo-splash-screen`
solo sabe mostrar una imagen fija y desvanecerla.

## Decisión

Mientras carga el mapa, el dibujo sigue quieto. Al estar listo, la app pone encima el mismo dibujo, la
flecha se desteje fila por fila y el fondo sube en escalera, en 14 columnas como la greca.

## Se paga

- El mapa se ve entero unos 0,6 s después que antes: la salida dura 830 ms.
- El dibujo vive en dos sitios, `splash.svg` y `splash-curtain.tsx`: si difieren, se nota el salto.
- Fluido en el emulador; falta el teléfono.

## Descartado

- **Un ícono vectorial animado de Android.** Pide código nativo y solo sirve desde Android 12.
- **Solo desvanecer.** Era lo que había: no cuesta tiempo, pero no dice nada de tupu.
