# Decisiones

Una por archivo. El formato y cuándo escribir una, en
[`conventions/docs.md`](../conventions/docs.md).

| # | Decisión | Cambios |
|---|---|---|
| [0001](0001-monorepo-with-bun.md) | Monorepo con workspaces de Bun |  |
| [0002](0002-repo-layout.md) | Layout del repositorio |  |
| [0003](0003-code-language.md) | Código en inglés, comentarios en español | Reemplazada en parte por 0022 |
| [0004](0004-hono-for-the-api.md) | Hono sobre Bun en el API |  |
| [0005](0005-expo-for-mobile.md) | Expo + MapLibre en el móvil |  |
| [0006](0006-valhalla-for-routing.md) | Valhalla propio para calcular rutas |  |
| [0007](0007-drizzle-for-data-access.md) | Drizzle para el acceso a datos |  |
| [0008](0008-api-by-feature.md) | `apps/api` se organiza por funcionalidad |  |
| [0009](0009-deploy-on-dokploy.md) | Despliegue en Dokploy sobre un VPS |  |
| [0010](0010-mvp-scope.md) | Alcance del MVP | Reemplazada en parte por 0027 y 0040 |
| [0011](0011-postgis-from-the-start.md) | PostgreSQL con PostGIS desde el inicio |  |
| [0012](0012-osm-ingest-from-extract.md) | La red ciclista se ingiere de un extracto de OSM, a mano |  |
| [0013](0013-rides-in-local-sqlite.md) | El recorrido se guarda en SQLite en el teléfono |  |
| [0014](0014-expo-router-zustand-tanstack-query.md) | Expo Router, Zustand y TanStack Query en el móvil |  |
| [0015](0015-background-recording.md) | Grabación en segundo plano con `expo-location` | Reemplazada en parte por 0050 |
| [0016](0016-openfreemap-tiles-for-mvp.md) | Tiles del mapa: OpenFreeMap en el MVP, propios después |  |
| [0017](0017-backups-deferred-with-trigger.md) | Backups aplazados, con disparador |  |
| [0018](0018-no-staging-environment.md) | Sin entorno de pruebas: solo producción y local | Reemplazada por 0042 |
| [0019](0019-android-only-mvp.md) | El MVP es solo Android |  |
| [0020](0020-one-command-data-update.md) | Los datos de OSM se actualizan con un solo comando, a mano |  |
| [0021](0021-github-feature-branches.md) | GitHub, con rama por funcionalidad y pull request | Reemplazada en parte por 0042 |
| [0022](0022-commit-messages-in-english.md) | Mensajes de commit en inglés, con Conventional Commits | Reemplaza en parte a 0003 |
| [0023](0023-no-ci-dokploy-deploys.md) | Sin CI: Dokploy despliega al mergear |  |
| [0024](0024-no-tests-during-mvp.md) | Sin tests durante el MVP | Reemplazada por 0044 |
| [0025](0025-fused-compass-heading.md) | La brújula usa el rumbo fusionado del sistema, suavizado en el círculo | Reemplazada en parte por 0057 |
| [0026](0026-cycleways-drawn-from-tiles.md) | Las ciclovías se dibujan desde el tile | Reemplazada por 0038 |
| [0027](0027-compass-shows-facing-direction.md) | La brújula muestra hacia dónde mira el teléfono, no el destino | Reemplaza en parte a 0010 · Reemplazada en parte por 0039 y 0057 |
| [0028](0028-destination-by-map-or-coordinates.md) | El destino se elige tocando el mapa o pegando coordenadas | Ampliada por 0060 |
| [0029](0029-valhalla-cycling-profile.md) | Perfil ciclista: prioriza ciclovía y evita subidas |  |
| [0030](0030-no-api-rate-limit.md) | Sin límite de uso en el API, con disparador |  |
| [0031](0031-biome-for-lint-and-format.md) | Biome para lint y formato |  |
| [0032](0032-zod-for-contracts.md) | Zod para validar y definir los contratos | Ampliada por 0046 |
| [0033](0033-drizzle-on-the-phone.md) | Drizzle también en el teléfono |  |
| [0034](0034-project-named-tupu.md) | El proyecto se llama `tupu` | Reemplazada en parte por 0056 |
| [0035](0035-bun-hoisted-linker.md) | Bun instala con enlazador plano | Reemplazada por 0037 |
| [0036](0036-nativewind-for-styles.md) | NativeWind para los estilos del móvil | Reemplazada en parte por 0048 |
| [0037](0037-bun-isolated-linker.md) | Bun se queda con el enlazador aislado | Reemplaza a 0035 |
| [0038](0038-cycleways-drawn-from-api.md) | Las ciclovías se dibujan desde el API | Reemplaza a 0026 · Reemplazada en parte por 0041 |
| [0039](0039-three-camera-modes.md) | La cámara del mapa tiene tres modos, y un botón los cicla | Reemplaza en parte a 0027 · Reemplazada en parte por 0049 |
| [0040](0040-voice-scope-requires-google.md) | El MVP suma voz, velocímetro y pantalla encendida, y requiere Google Play Services | Reemplaza en parte a 0010 · Reemplazada en parte por 0050 y 0058 |
| [0041](0041-cycleways-in-one-request.md) | La red ciclista se pide entera, una vez | Reemplaza en parte a 0038 |
| [0042](0042-two-branches-two-environments.md) | Dos ramas, dos entornos: `develop` despliega desarrollo, `main` producción | Reemplaza a 0018 y en parte a 0021 |
| [0043](0043-specs-before-code.md) | Las reglas se escriben antes que el código, y se verifican a mano hasta que haya tests | Reemplazada por 0045 |
| [0044](0044-tests-where-errors-are-silent.md) | Pruebas con `bun test` donde los errores no avisan | Reemplaza a 0024 |
| [0045](0045-rules-with-tests-replace-specs.md) | Las reglas viven con su funcionalidad y las comprueba una prueba | Reemplaza a 0043 |
| [0046](0046-validate-every-boundary-with-zod.md) | Todo lo que cruza un borde se valida con Zod | Amplía a 0032 |
| [0047](0047-telar-design-system.md) | La app se ve como Telar: una flecha que se teje al acercarse al giro |  |
| [0048](0048-nativewind-rc-for-expo-57.md) | NativeWind 5 en la versión candidata que corresponde a Expo 57 |  |
| [0049](0049-riding-camera-always-turns.md) | Al pedalear, el mapa siempre gira contigo | Reemplaza en parte a 0039 |
| [0050](0050-record-rides-with-a-destination.md) | Se graba el paseo con destino, con la pantalla encendida | Reemplaza en parte a 0015 y 0040 |
| [0051](0051-way-kind-on-the-route.md) | La ruta dice por qué tipo de vía va cada tramo |  |
| [0052](0052-readable-from-the-handlebar.md) | Al pedalear, todo se lee desde el manubrio |  |
| [0053](0053-motion-and-waiting.md) | Todo movimiento avisa algo, y la única espera es la greca | Amplía a 0047. Reemplazada en parte por 0054 y 0055 |
| [0054](0054-splash-unweaves.md) | El arranque se desteje al irse | Reemplaza en parte a 0053 |
| [0055](0055-sheet-that-follows-the-finger.md) | Lo de abajo es una hoja que sigue al dedo | Reemplaza en parte a 0053 · Reemplazada en parte por 0059 |
| [0056](0056-tupu-capitalized-for-people.md) | El nombre se escribe `Tupu`; los identificadores, en minúscula | Reemplaza en parte a 0034 |
| [0057](0057-riding-direction-from-gps.md) | Al pedalear, la dirección sale del GPS | Reemplaza en parte a 0025 y 0027 |
| [0058](0058-no-speedometer.md) | Sin velocímetro | Reemplaza en parte a 0040 |
| [0059](0059-back-button-on-a-saved-ride.md) | Un recorrido guardado lleva el botón «Volver» | Reemplaza en parte a 0055 |
| [0060](0060-places-on-the-phone.md) | Los lugares se guardan en el teléfono, hasta cuatro | Amplía a 0028. Reemplazada en parte por 0061 |
| [0061](0061-save-places-from-home.md) | Los lugares se guardan desde el inicio | Reemplaza en parte a 0060 |
| [0062](0062-block-icons.md) | Los íconos se dibujan en bloques | |
