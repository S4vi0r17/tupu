---
name: cerrar-tarea
description: Cierra una tarea de tupu - revisa el diff, verifica, deja los docs y el roadmap al día y, si se pidió, hace los commits. Usar al terminar cualquier cambio, antes de reportar.
---

# Cerrar tarea

1. Leer el diff completo, como dice «Antes de entregar» en
   [escribir-codigo](../escribir-codigo/SKILL.md).
2. `bun run lint:fix` y `bun run check`. Si algo falla, se corrige la causa.
3. Los docs que pide la tabla de [workflow.md](../../../docs/conventions/workflow.md):
   - La regla en `docs/features/`, con cómo se comprobó.
   - «En curso» en `docs/roadmap.md`: lo que quedó a medias y el próximo paso, o nada.
   - Una elección que alguien podría volver a discutir, con la skill `new-decision`.
4. Solo si la persona lo pidió, los commits según
   [commits.md](../../../docs/conventions/commits.md): un commit, un cambio. El push, aparte y
   solo si lo pide.
5. Reportar como dice «Cómo se reporta» en `workflow.md`.

Nunca `--no-verify`, `push --force`, atribución de IA ni un `.env` en el commit.
