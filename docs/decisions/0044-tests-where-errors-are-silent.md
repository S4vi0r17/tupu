# 0044 — Pruebas con `bun test` donde los errores no avisan

Aceptada · 2026-12-24 · Reemplaza a 0024

## Contexto

0024 dejó las pruebas para el primer error de cálculo que llegara a la calle. La voz (0040) va a
depender de medir bien a qué distancia está cada giro, y ese error se descubriría pedaleando, sin
mirar el teléfono. Además, sin pruebas nada comprueba las reglas (0045).

## Decisión

`bun test` en `packages/geo`, en la lógica pura del móvil y en el API, con un Valhalla simulado.
Las corre `bun run check`, y con él el hook de pre-push.

Pantallas, GPS, brújula y voz se siguen probando en el teléfono y en la calle.

## Se paga

- Un Valhalla simulado no avisa si el real cambia su respuesta.
- La ingesta y las consultas a PostGIS siguen sin red.
- La lógica dentro de un hook de React no se prueba hasta separarla en una función.

## Descartado

- **Esperar al disparador de 0024.** La voz lo vuelve más caro y más peligroso.
- **PostGIS real con Testcontainers.** Cubre las consultas, pero pide Docker en cada push para dos
  consultas que casi no cambian.
- **Pruebas de pantalla en el teléfono, con Maestro o Detox.** Desproporcionado para el MVP.
