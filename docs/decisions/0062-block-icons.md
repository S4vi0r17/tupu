# 0062 — Los íconos se dibujan en bloques

Aceptada · 2026-12-31

## Contexto

Los botones eran solo texto. En el inicio costaba distinguir de un vistazo un lugar de una acción.

## Decisión

- Nueve íconos de 11 × 11 bloques en `icon.tsx`, dibujados con `Blocks`, como la flecha de volver.
- Siempre van con su palabra: el ícono ayuda a encontrar, no reemplaza el texto.
- «Casa» y «Trabajo» llevan el suyo por el nombre. No se elige.

## Se paga

- Cada ícono nuevo se dibuja a mano.

## Descartado

- **Una librería de íconos.** Trae miles hechos, pero de línea fina y curva: no combinan con las flechas.
