# Herramientas de IA

El repo no depende de la herramienta. `AGENTS.md` es la única fuente de instrucciones:

| Herramienta | Cómo lee las instrucciones | Configuración |
|---|---|---|
| Claude Code | `AGENTS.md`, solo si no existe `CLAUDE.md` | `.claude/settings.json`: permisos, atribución y formato |
| Codex | `AGENTS.md` | `.codex/config.toml`: aprobación y sandbox |
| Copilot, Windsurf, Cline, Zed | `AGENTS.md` | |

No se crea `CLAUDE.md` ni se copian instrucciones a la carpeta de una herramienta. Lo que importa lo
hacen cumplir los hooks de git y `bun run check`, no la configuración de un agente.

## Skills

La fuente está en `.agents/skills/<nombre>/`, donde buscan Codex, Copilot y VS Code. `.claude/skills` es
un symlink a esa carpeta: una skill nueva no necesita nada más. Se invocan con `/nombre` en Claude Code
y `$nombre` en Codex.

| | Qué hace |
|---|---|
| `/new-decision` | Una decisión, con su formato, índice y reemplazos |
| `/cerrar-tarea` | Revisar, verificar y dejar los docs al día |
| `/forma-de-trabajo` | La forma general, para llevarla a otro repo. Aquí manda [workflow.md](workflow.md) |
| `/escribir-codigo` | Código y pruebas: lo simple, sin comentarios ni pruebas que sobren |
| `/escribir-documentos` | Notas y documentación |
| `/escribir-mensajes` | PR, commits y avisos |

`forma-de-trabajo` y las tres `escribir-*` valen en cualquier proyecto: se copian tal cual. Lo
propio de aquí va en las convenciones, que mandan.

## Worktrees

Claude Code con `--worktree` y Codex le dan a cada agente su worktree. Los de Claude Code van en
`.claude/worktrees/`, que git ignora. En cada uno, `bun install` una vez: instala y activa los
hooks.

Lint y tipos corren en paralelo sin problema. Solo un worktree levanta `infra:up` y `dev:api`: el
compose fija el nombre del proyecto y los puertos.

## Restricciones

- Ninguna herramienta añade atribución de IA a commits ni a PR.
- Ninguna guarda reglas en su memoria local: lo que se aprende va a `docs/`, para que cualquiera
  lo encuentre sin depender de un agente.
- Prohibidos en Claude Code: `push --force`, `--no-verify` y leer o editar los `.env`.
- Piden confirmación: `git push`, `git reset --hard`, `git clean`, `rm -rf`, `infra:down` y
  `osm:update`.
- Codex corre con sandbox `workspace-write` y pide aprobación (`on-request`).
- Cada edición de Claude Code pasa por el formato de Biome (`.claude/hooks/format.sh`).

`scripts/check-agents.sh` comprueba que nada de esto se rompa: `AGENTS.md` y su tamaño,
que no haya `CLAUDE.md` y las skills. Lo corre `bun run check`.
