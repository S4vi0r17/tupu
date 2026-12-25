# 0046 — Todo lo que cruza un borde se valida con Zod

Aceptada · 2026-12-24 · Amplía a 0032

## Contexto

Zod validaba las peticiones y el entorno del API. Lo demás se creía con un `as`: la respuesta de
Valhalla, las filas de PostGIS y lo que recibe la app. Una frase vacía de Valhalla habría llegado
hasta la voz, que callaría en un giro sin ningún error.

## Decisión

| Borde | Si no cumple |
|---|---|
| Petición al API | 400 `bad_request` |
| Respuesta de Valhalla | 503 `upstream_unavailable` |
| Lo que responde el API, filas de PostGIS incluidas | 500 `internal` |
| Lo que recibe la app | El mismo aviso que si el API no respondiera |
| Variables de entorno | No arranca |
| Coordenadas pegadas | Se rechazan con aviso |

Un `as` sobre algo que viene de fuera no se acepta. Adentro no se vuelve a validar: se confía en los
tipos.

## Se paga

- Un campo obligatorio nuevo rompe la app nueva contra un API viejo: el API se despliega primero.
- Un valor nuevo en un `enum`, como otra clase de ciclovía, rompe el APK ya instalado.
- La red entera, 2320 tramos, tarda 11 ms en validarse en la laptop (2026-12-24). En el teléfono,
  sin medir.

## Descartado

- **Validar solo lo que entra al API.** Deja sin red a la voz, que es donde más importa.
- **Que la app ignore el dato que no cumple y siga.** Una ruta sin un giro es peor que un aviso.
- **Validar también la posición y la brújula de `expo-location`.** Llegan tipadas del sistema, en el
  mismo proceso, hasta varias veces por segundo.
