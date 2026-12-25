# 0045 — Las reglas viven con su funcionalidad y las comprueba una prueba

Aceptada · 2026-12-24 · Reemplaza a 0043

## Contexto

0043 pedía una spec por cambio: ID, origen, criterios numerados y verificación anotada a mano. Lo
admitía ella misma: nada hacía cumplir los criterios. Con pruebas (0044), los criterios repiten en
prosa lo que la prueba ya comprueba.

## Decisión

Un documento por área en [`docs/features/`](../features/README.md). Cada regla es una fila: qué
garantiza, por qué y cómo se comprueba. Sin IDs ni plantilla.

Sigue igual lo que servía: la regla se escribe antes que el código, con valores concretos. Si se
puede probar, su prueba va primero.

Se borran la skill `new-spec` y el agente `sdd`.

## Se paga

- Sin IDs, una regla se cita por su documento, no por un código.
- Que la prueba y la fila digan lo mismo depende de quien las escribe.

## Descartado

- **Specs además de pruebas.** Dos textos que mantener para lo mismo.
- **Solo pruebas, sin documento.** No dicen por qué, ni cubren lo que se verifica en la calle.
