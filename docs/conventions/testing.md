# Pruebas

Con `bun test`, en el mismo commit que el código (0044). `bun run check` las corre.

| Qué | Cómo |
|---|---|
| Función pura: `packages/geo`, `apps/mobile/lib` | Con los valores de la regla |
| API | La app de Hono entera, con un Valhalla simulado |
| Consultas a PostGIS | Sin prueba todavía: `curl` contra desarrollo |
| Pantalla | En el [emulador](../commands.md#emulador) y después en el teléfono |
| GPS, brújula, voz | En la calle, con fecha |

- Archivo `.test.ts` al lado del código que prueba.
- El código en inglés, la descripción en español: `un par invertido se voltea solo`.
- La prueba de una regla se escribe antes que el código, y se ve fallar.
- Cada error corregido deja una prueba que lo reproduce.
- La cobertura no es una meta. Qué prueba se queda y cuál sobra, en la skill `escribir-codigo`.
- Lo que no se puede probar se anota en su [regla](../features/README.md), con fecha o «sin
  verificar».
