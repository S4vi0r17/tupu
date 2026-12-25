# Flujo de trabajo

## Un cambio, de punta a punta

1. En `develop`. Una rama aparte, `feat/…` o `fix/…`, solo si puede quedar a medias días (0042).
2. Un plan corto, que la persona aprueba. Un arreglo chico no lo necesita.
3. La regla antes que el código, en [`docs/features/`](../features/README.md) (0045), y su
   [prueba](testing.md), que se ve fallar.
4. El código, con los [comentarios](comments.md) justos.
5. Los docs que describen lo que cambió, en el mismo commit que el código:

   | Si cambia… | Se actualiza |
   |---|---|
   | Lo que la app garantiza | Su regla en `features/` |
   | Una pieza del MVP, o algo quedó a medias | `roadmap.md` |
   | Cómo funciona algo | `architecture.md` |
   | Un comando o un script | `commands.md` |
   | Una tabla o un contrato | `data-model.md` |
   | El despliegue o la infra | `infra/README.md` |
   | Algo decidido | Una decisión nueva ([docs.md](docs.md)) |

6. `bun run check`. El hook de pre-push lo corre igual; no hay CI (0023).
7. [Commits](commits.md) en inglés, sin trailers.
8. Push a `develop`: despliega desarrollo. Cuando anduvo en la calle, PR de `develop` a `main`:
   despliega producción. Después, `git pull origin main` en `develop`.

Se hace lo que se pidió. Lo demás que parezca útil se propone en una línea.

Si falla Expo, NativeWind u otra librería, primero se lee su documentación oficial, la de la versión
que usamos, y se hace lo que dice. Si no lo cubre, la solución más simple que se entienda sola: nada
de parches difíciles de mantener.

## Cómo se reporta

Breve: qué se hizo, qué se verificó y cómo, y qué no se pudo comprobar.

- Primero la respuesta a lo que se preguntó. Después, el porqué.
- De dónde sale cada cosa: visto en el código, probado o supuesto.
- Si algo dicho antes estaba mal, se dice al empezar.

## Antes del PR a `main`

- `bun run check` en verde.
- Nada en `docs/` que contradiga el código.
- Ningún archivo nuevo fuera de la estructura de [docs.md](docs.md).
- Si el contrato sumó un campo obligatorio, el API se despliega antes de repartir el APK (0046).
- Si el contrato cambió (commit con `!`), el APK instalado deja de funcionar con el API nuevo:
  hay que compilar y reinstalar uno nuevo.
- Las cifras nuevas (tamaños, tiempos), medidas y con fecha.

## Nombres

| Qué | Cómo |
|---|---|
| Carpetas y archivos, código y docs | Inglés, minúsculas, con guiones |
| Identificadores, campos del API, tablas | Inglés, según el lenguaje |
| Comentarios, docs, textos de la app | Español |
| Commits y ramas | Inglés |

Las excepciones son las que impone una herramienta: `README.md`, `AGENTS.md`, `_layout.tsx` de
Expo Router y las migraciones que genera Drizzle. También las
skills `forma-de-trabajo`, `escribir-*` y `cerrar-tarea`, que se llaman igual en todos los repos.

## Lo que no entra al repo

- `.env`, APKs, keystores, extractos de OSM. Ya están en `.gitignore`.
- Archivos de prueba, notas o borradores sueltos.
- Código comentado o muerto: se borra, git lo guarda.
