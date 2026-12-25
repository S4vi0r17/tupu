#!/usr/bin/env bash
# Comprueba que la configuración de agentes y editores esté entera.
set -uo pipefail
cd "$(dirname "$0")/.." || exit 1

errors=()

[ -f AGENTS.md ] || errors+=("falta AGENTS.md")
[ -f AGENTS.md ] && [ "$(wc -c < AGENTS.md)" -gt 32768 ] &&
  errors+=("AGENTS.md supera los 32 KiB que lee Codex")
[ -e CLAUDE.md ] && errors+=("sobra CLAUDE.md: Claude Code lee AGENTS.md solo si no existe")
[ "$(readlink .claude/skills)" = "../.agents/skills" ] ||
  errors+=(".claude/skills debe ser un symlink a ../.agents/skills")

for skill in .agents/skills/*/; do
  name=$(basename "$skill")
  grep -qx "name: $name" "$skill/SKILL.md" || errors+=("skill $name: falta SKILL.md o su name no coincide")
  grep -q '^description: .' "$skill/SKILL.md" || errors+=("skill $name sin description")
done

bun -e '
  const vscode = (await Bun.file(".vscode/tasks.json").json()).tasks.map((task) => task.label)
  const zed = (await Bun.file(".zed/tasks.json").json()).map((task) => task.label)
  process.exit(vscode.toSorted().join() === zed.toSorted().join() ? 0 : 1)
' || errors+=("las tareas de .vscode/tasks.json y .zed/tasks.json no coinciden")

[ "${#errors[@]}" -eq 0 ] && exit 0
printf '%s\n' "${errors[@]}" >&2
exit 1
