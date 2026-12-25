# Código

Se entiende por el nombre de los archivos, las funciones y los tipos, sin abrir más de lo necesario.

## Archivos

- Un archivo hace lo que dice su nombre, y nada más. `route.ts` con la petición, el hook y los tipos son
  tres archivos.
- Cortos: pasadas unas 150 líneas, casi siempre hay otro archivo adentro. Es una señal, no un límite: una
  tabla de datos larga se queda entera.
- Un componente por archivo. Una pieza chica que solo usa ese componente puede quedarse con él; si la usa
  otro, sale a su archivo.
- Una pantalla de `app/` arma piezas: el estado va en hooks y lo que se ve, en `components/`.
- No se divide por dividir: dos funciones que siempre cambian juntas van juntas.

## Nombres

- Dicen qué es o qué hace, con su unidad: `distanceM`, `atMs`.
- Un booleano empieza por `is`, `has` o `should`.
- Un hook empieza por `use` y vive en un archivo con su nombre sin el `use`.

## Tipos

- Sin `any`, `!` ni `@ts-ignore`.
- `as`, solo para `as const` o donde el compilador no puede inferir, con su porqué.
- Los estados de algo son una unión con `status`, no varios booleanos.
- Lo que llega de fuera se valida con Zod (0046).

## Componentes

- Antes de escribir clases se busca la pieza: `Text`, `Sheet`, `Panel`, `Button`, `Tap`.
- Lo que cambia entre usos es una variante con nombre, `variant="title"`, no clases sueltas. Las clases de
  cada variante viven en el componente.
- Una variante nueva se crea cuando la usan dos sitios o cuando está en [design.md](design.md).
