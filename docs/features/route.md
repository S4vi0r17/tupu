# Ruta en bici entre dos puntos

Se elige un destino en el mapa o pegando coordenadas, y la app dibuja la ruta (0028, 0029, 0040).

## Elegir los puntos

| Regla | Por qué | Se comprueba |
|---|---|---|
| Un toque largo marca el punto y ofrece «Ir aquí», «Salir de aquí» y «Cancelar» | Sin buscador, es la forma de señalar un lugar | Sin verificar |
| «Cancelar» quita el punto sin cambiar el inicio ni el destino | | Sin verificar |
| «Pegar coordenadas» acepta `-12.1211, -77.0301`, sin espacio o sin coma | Es lo que copia Google Maps | Prueba |
| Un par invertido, `-77.0301, -12.1211`, se voltea solo | En Perú los rangos no se cruzan | Prueba |
| Un punto fuera de Perú, la coma decimal y el texto suelto se rechazan con aviso | El grafo es solo de Perú | Prueba; el aviso, sin verificar |

## El inicio

| Regla | Por qué | Se comprueba |
|---|---|---|
| Sin inicio fijado, elegir el destino toma la posición de ese momento | Lo normal es salir de donde uno está | Sin verificar |
| Moverse después no recalcula la ruta; elegir otro destino vuelve a tomar la posición | Sería una ruta nueva cada 5 m | Sin verificar |
| Un inicio fijado a mano se conserva al cambiar el destino | | Sin verificar |
| Sin permiso de ubicación ni inicio, el panel pide fijarlo en el mapa | | Sin verificar |

## Lo que responde el API

`POST /v1/routing/plan`. El contrato, en [`data-model.md`](../data-model.md#contratos).

| Regla | Por qué | Se comprueba |
|---|---|---|
| Con ruta, 200 con distancia, duración, trazado y [maniobras](voice.md) | | Prueba |
| Los errores 154, 170, 171, 172, 442 y 443 de Valhalla dan 422 `no_route` | No hay camino: reintentar da lo mismo | Prueba |
| Un destino en el mar (`-14, -80`) o a más de 500 km (Iquitos) da 422 | Valhalla responde 171 y 154 | `curl` contra desarrollo, 2026-12-24 |
| Otro error de Valhalla, o que no responda, da 503 `upstream_unavailable` | Puede volver: vale la pena reintentar | Prueba |
| Una respuesta de Valhalla que no cumple su esquema da 503 | Mejor un aviso que una ruta a medias | Prueba |
| Una petición fuera del contrato da 400 `bad_request` y dice qué campo | | Prueba |

## Lo que ve el usuario

| Regla | Por qué | Se comprueba |
|---|---|---|
| Con ruta: el trazado en granate, `3,4 km · 13 min` y «Quitar ruta» | | Los textos, prueba; el resto, sin verificar |
| Al llegar la ruta, la cámara pasa a `free` y la encuadra | Para verla entera antes de salir | Sin verificar |
| Con 422: «No hay ruta en bici hasta ahí», sin reintentar | | Sin verificar |
| Con 503, sin señal o con una respuesta fuera del contrato: tres reintentos, y después el aviso con «Reintentar» | | Sin verificar |
| «Quitar ruta» borra el inicio, el destino y el trazado | | Sin verificar |
