# 0060 — Los lugares se guardan en el teléfono, hasta cuatro

Aceptada · 2026-12-31 · Amplía a 0028 · Reemplazada en parte por 0061

## Contexto

Ir a casa pedía marcar el punto o pegar coordenadas cada vez. 0028 ya lo anotaba como costo: sin
favoritos.

## Decisión

- Un lugar es un nombre y un punto, en la tabla `places` de SQLite, junto a los recorridos (0013).
- Se guarda y se edita con un botón en la vista previa. Sale en el inicio: un toque y se ve la ruta.
- Cuatro como máximo: más taparían el mapa.
- «Mis rutas» compara la salida y la llegada con los lugares, a 100 m o menos, y nombra el recorrido:
  «De Casa a Trabajo». El nombre no se guarda en el recorrido: cambiar el lugar lo cambia en todos.

## Se paga

- Desinstalar la app los borra, como a los recorridos.
- Los 100 m están puestos a ojo: dos lugares en la misma cuadra se confunden.
- Borrar un lugar no pregunta. Volver a guardarlo son dos toques.

## Descartado

- **Guardarlos en el servidor.** Dicen dónde vive alguien, y sin cuentas no se sabe de quién son.
- **Ponerle nombre a cada recorrido.** Hay que escribirlo cada vez; lo que se repite es el lugar.
- **Editar dejando el dedo apoyado.** Un gesto que no se ve.
