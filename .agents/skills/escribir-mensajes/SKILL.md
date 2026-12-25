---
name: escribir-mensajes
description: Escribe mensajes cortos y directos que suenan a una persona - cuerpos de PR, commits, comentarios y respuestas en GitHub, avisos a otro equipo o al cliente. Usar siempre antes de escribir algo que otra persona va a leer fuera del código.
---

# Escribir mensajes

Simple, directo y corto. Se entiende sin haber estado en la conversación.

Si el repo tiene su propia regla, manda la del repo.

## Siempre

- La primera frase es el punto. Sin saludo ni agradecimiento.
- Hechos, no adjetivos: nada de «robusto», «importante» ni «claramente».
- El porqué se cuenta por lo que la persona ve, no por funciones ni archivos.
- No se defiende ni se explica de más: qué pasa y qué se hace.
- Sin emojis, sin guiones largos y sin negritas en media frase.
- Sin cierre que resume u ofrece más ayuda. Una pregunta, solo si hace falta la respuesta.
- Nada que delate a una IA: «excelente punto», «cabe destacar», «en resumen», tríos de adjetivos, atribución.

## PR

De 1 a 3 párrafos cortos, sin títulos ni listas de pendientes.

- Título: qué cambia, en una frase y en presente.
- Primer párrafo: el comportamiento nuevo. En un error, qué fallaba y qué hace ahora.
- Segundo, solo si no es obvio: por qué.
- Otra pieza va en su párrafo y empieza con «Aparte,».
- Lo movido sin cambios se dice, para que nadie busque diferencias.
- No cuenta cómo se probó: probar es parte del trabajo. Eso va en la conversación o en el registro del repo.

```
Las notas se pueden escribir sin señal. Quedan en el celular con sus fotos y se envían solas cuando vuelve.

Si se corta la señal al guardar cualquier formulario, lo escrito sigue en la pantalla. Antes se perdía.

Aparte, la jornada anotada sin señal llegaba sin su foto. Ahora llega con ella.
```

## Commits

- Uno por pieza, con su prueba. Mover o renombrar va aparte.
- Dice qué cambia, no cómo.

## Comentarios y respuestas

De 1 o 2 frases, en primera persona del singular.

| Caso                | Molde                                             |
| ------------------- | ------------------------------------------------- |
| Aceptado            | `Hecho en a1b2c3d.`                               |
| Aceptado con matiz  | `Hecho. También moví X.`                          |
| Para después        | `Lo tengo planeado para <cuándo>, junto con <qué>.` |
| No aplica           | `Lo dejo así: <motivo en una frase>.`             |
| Revisar lo de otro  | `<Qué cambiar>: <por qué>.`                       |

## Avisos a otro equipo

- Solo lo que cambió para quien lo usa: qué recibe, qué devuelve, qué error es nuevo, qué ya no está.
- Con un ejemplo real de pedido y respuesta.
- No le dice al otro cómo hacer su parte.
- Si algo todavía no está publicado, se dice.
