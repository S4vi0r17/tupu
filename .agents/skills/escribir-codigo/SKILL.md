---
name: escribir-codigo
description: Escribe código y pruebas simples, minimalistas y explícitos - sin comentarios que sobren, sin abstracciones por si acaso y solo con pruebas que aportan. Usar siempre antes de escribir, cambiar o revisar código o pruebas, aunque el cambio sea de una línea.
---

# Escribir código

Simple, minimalista y explícito. Quien lo lee lo entiende sin que nadie se lo explique.

Si el repo tiene su propia regla, manda la del repo.

## Alcance

- Se hace lo que se pidió. Una mejora de paso se propone en una línea, no se hace.
- La solución más simple que resuelve bien el problema. Sin opciones, capas ni parámetros para después.
- Primero lo que trae el lenguaje o el framework. Una dependencia nueva se pregunta.
- Se sigue el estilo del archivo que se toca. Se renombra solo lo que confunde, no por un sinónimo.

## Comentarios

Por defecto, ninguno. Un buen nombre explica qué hace el código.

Se escribe uno solo si, al borrarlo, alguien rompería algo o se preguntaría por qué está así: un límite de la librería, un orden que importa, un caso que no se ve.

- De una línea, en una frase normal. Cuenta el porqué, no el qué.
- No repite el nombre de la función, del campo ni de la prueba.
- No cuenta la historia del cambio ni nombra tickets.
- Que el código de al lado tenga comentarios no es razón para agregar otro.

```ts
// Sobra: el nombre ya lo dice
// Si la planilla ya está en el celular
hasSheet(siteId: string, date: string): boolean

// Se queda: sin esto, alguien lo «simplifica» y falla
// Un upsert respondería que guardó aunque el id fuera de otra persona
const { count } = await tx.note.updateMany({ where: { id, ownerId }, data });
```

## Tipos

- Sin `any`, tampoco en las pruebas.
- `unknown`, solo si de verdad no se sabe qué llega. Si la forma se conoce, se escribe.
- `as`, solo donde el compilador no puede inferir. Antes se intenta tipar la variable o el retorno.

## Pruebas

Una prueba se queda si falla cuando se rompe algo que importa:

- una regla del negocio;
- un error que ya pasó;
- un camino difícil: dos a la vez, un vacío con significado, un borde de fechas.

Sobra la que repite el código, la que revisa lo que ya valida otra capa y la que solo mira si se llamó a un mock.

- Para un error, la prueba va primero: se ve fallar por ese motivo, se corrige y se ve pasar.
- Una consulta se prueba contra una base real, no comparando el objeto que arma el código.
- Antes de culpar al cambio, se corre la prueba sin él.

## Antes de entregar

1. Leer el diff completo, como quien lo revisa.
2. Mirar cada comentario agregado. Si al borrarlo no se pierde un porqué, se borra.
3. Quitar lo que nadie pidió.
4. Correr formato, tipos y pruebas. Decir qué se comprobó y qué no.
