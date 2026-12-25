---
name: forma-de-trabajo
description: Cómo desarrollo con agentes - ciclo de una tarea, reglas con su prueba, decisiones, commits, documentación y cómo se organiza un repo para Claude Code o Codex por igual. Usar al empezar un repo, al portar esta forma a uno que ya existe y en cualquier tarea de un repo que no tenga su propio flujo escrito.
---

# Forma de trabajo

El agente trabaja con lo que está escrito en el repo, y la persona aprueba el plan y el resultado.

Si el repo tiene su propia regla, manda la del repo.

## Una tarea

1. Leer `AGENTS.md`, la convención que aplique, el documento de la funcionalidad y lo que quedó en curso.
2. Proponer un plan corto y esperar el visto bueno. Un arreglo chico no lo necesita.
3. Escribir la regla en el documento de su funcionalidad.
4. Si se puede probar, su prueba va antes que el código, y se ve fallar.
5. Código, con la skill `escribir-codigo`. Solo lo que se pidió: lo demás se propone en una línea.
6. Correr la verificación del repo, un solo comando para personas, hooks y CI.
7. Cerrar: documentos al día, decisión si la hubo, y lo que quedó a medias con su próximo paso.
8. Reportar.

## Reglas

No hay especificaciones aparte por tarea. Cada funcionalidad tiene un documento que dice qué garantiza, y la prueba comprueba que el código cumple.

| Regla | Por qué | Se comprueba |
|---|---|---|
| Un par de coordenadas invertido se voltea solo | En Perú los rangos no se cruzan | Prueba |

- Con valores concretos y el texto real que ve la persona.
- Lo que no se puede probar dice cómo y cuándo se verificó, o «sin verificar».

## Decisiones

Una por archivo, numerada y con fecha, cuando se eligió entre alternativas que alguien podría volver a discutir. Lleva contexto, decisión, lo que se paga y lo descartado con su motivo.

No se reabre lo decidido: para cambiarlo se escribe otra que la reemplace, y se marca en las dos.

## Lo que entra de afuera se valida

Peticiones, variables de entorno, formularios y respuestas de otros servicios pasan por un esquema al entrar. El tipo sale del esquema. Adentro ya no se valida: se confía en los tipos.

## Commits

- En inglés, `type(scope): subject`, en imperativo. Un commit, un cambio, con sus pruebas y documentos.
- Solo cuando se pide. El push, aparte y solo si se pide.
- Sin coautor ni atribución de IA. Nunca `--no-verify` ni `push --force`: si un hook rechaza, se corrige la causa.

Ramas, PR y CI dependen de cada repo y se escriben en su flujo.

## El repo

No depende del agente: da igual abrirlo con Claude Code o con Codex.

| Qué | Dónde |
|---|---|
| Instrucciones | `AGENTS.md`, corto y con enlaces. Sin `CLAUDE.md`: Claude Code lee `AGENTS.md` si no existe |
| Skills | `.agents/skills/`, y `.claude/skills` como symlink a `../.agents/skills` |
| Convenciones, funcionalidades y decisiones | `docs/`, un tema por archivo, con un índice |
| Lo que se hace cumplir | Hooks de git y el comando de verificación, no la configuración de un agente |

Nada en la memoria de un agente: lo que haya que recordar va al repo.

## Reportar

Primero la respuesta. Qué se hizo, qué se verificó y cómo, y qué no se pudo comprobar. Si algo dicho antes estaba mal, se dice al empezar.

## Llevarla a un repo

1. Leer lo que el repo ya tiene y compararlo con esto en una tabla: portar, adaptar o dejar como está.
2. Mostrar la tabla y esperar el visto bueno.
3. Copiar a `.agents/skills/` esta skill y las tres `escribir-*`: `escribir-codigo`, `escribir-documentos` y `escribir-mensajes`.
4. Escribir en el repo lo que es suyo: comando de verificación, qué se prueba y con qué, scopes, arquitectura, ramas y despliegue.

No se copia lo que el repo no necesita: una app personal no lleva reuniones ni videos para el cliente.
