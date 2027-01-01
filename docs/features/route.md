# Ruta en bici entre dos puntos

Se elige un destino en el mapa, pegando coordenadas o de los lugares guardados, se mira la ruta entera
y se toca «Empezar» (0028, 0029, 0040, 0047, 0061).

## Los pasos

```mermaid
flowchart LR
  inicio["¿A dónde vas?"] --> destino["Marcar en el mapa o pegar coordenadas"]
  destino --> previa["Vista previa"]
  inicio --> lugar["Un lugar guardado"]
  lugar --> previa
  previa --> paseo["Pedalear"]
  paseo --> fin["¿Terminar el paseo?"]
  fin --> inicio
```

| Regla | Por qué | Se comprueba |
|---|---|---|
| La voz empieza con «Empezar», no al llegar la ruta | Mirar una ruta no es salir a pedalear | Emulador, 2026-12-24 |
| «Empezar» solo aparece cuando la ruta está lista | | Emulador, 2026-12-24 |
| Al empezar, el mapa se centra en el ciclista y gira con él | | El centro, emulador, 2026-12-24; el giro, sin verificar |
| «Terminar» pregunta antes: «¿Terminar el paseo?», y si guardarlo ([rides.md](rides.md)) | Un toque sin querer apagaría la voz | Emulador, 2026-12-24 |
| «Atrás» de Android vuelve al paso anterior; pedaleando, pregunta si terminar | Cerraría la app a medio elegir | El paso, prueba; el botón, emulador, 2026-12-24 |
| Deslizar la hoja abajo, o tocar su flecha, hace lo mismo que «Atrás»; en el inicio la pliega (0055) | No gasta un botón en cada paso | Emulador, 2026-12-25 |
| Volver al inicio borra la salida, el destino y el trazado, y centra el mapa en el ciclista | | Emulador, 2026-12-24 |

## Elegir los puntos

| Regla | Por qué | Se comprueba |
|---|---|---|
| Marcar en el mapa: el marcador queda fijo al centro y se mueve el mapa; «Ir aquí» toma ese punto | Es más exacto que el dedo, que tapa lo que señala | Emulador, 2026-12-24 |
| Un toque largo abre lo mismo, con el mapa centrado en ese punto. Pedaleando no hace nada | Es un atajo, y se puede corregir antes de confirmar | Emulador, 2026-12-24; pedaleando, sin verificar |
| «Pegar coordenadas» está en la pantalla de marcar el destino | El inicio queda más corto (0061) | Emulador, 2026-12-31 |
| Tocar el destino en la vista previa abre esa misma pantalla | | Emulador, 2026-12-31 |
| Volver no cambia la salida ni el destino | | El paso, prueba |
| «Pegar coordenadas» acepta `-12.1211, -77.0301`, sin espacio o sin coma | Es lo que copia Google Maps | Prueba |
| Un par invertido, `-77.0301, -12.1211`, se voltea solo | En Perú los rangos no se cruzan | Prueba |
| Un punto fuera de Perú, la coma decimal y el texto suelto se rechazan con aviso | El grafo es solo de Perú | Prueba; el aviso, sin verificar |

## Los lugares

| Regla | Por qué | Se comprueba |
|---|---|---|
| Los lugares salen en «Mis lugares», en el inicio, en el orden en que se guardaron. Tocar uno abre su vista previa | | El orden, prueba; la pantalla, emulador, 2026-12-31 |
| «Casa» y «Trabajo» llevan su ícono; los demás, el marcador | No hay que elegirlo | El ícono, prueba |
| «Agregar» pide mover el mapa hasta el lugar y después un nombre de 14 letras como máximo. Vacío no guarda. Al guardar vuelve al inicio | En la vista previa se confundía con guardar la ruta (0061) | Emulador, 2026-12-31 |
| Se guarda el punto bajo el marcador, aunque el mapa se mueva con el nombre abierto | Lo que se ve es lo que se guarda | Sin verificar |
| Un nombre que no entra en su ficha se corta con «…» | | Emulador, 2026-12-31 |
| Con cuatro guardados, «Agregar» no sale | Más taparían el mapa (0060) | Emulador, 2026-12-31 |
| Si el destino es un lugar, la vista previa lleva «Editar lugar»: cambia el nombre o lo borra | | Emulador, 2026-12-31 |
| Cambiar el nombre o borrar vuelve a la vista previa | La ruta sigue lista para empezar | Emulador, 2026-12-31 |
| «Guardar» cae donde estaba «Editar lugar» | Dos toques seguidos no borran | Emulador, 2026-12-31 |

## La hoja

| Regla | Por qué | Se comprueba |
|---|---|---|
| La hoja sigue al dedo mientras está apoyado. Soltarla antes de 60 px, o volver a subirla, la deja donde estaba | Uno se puede arrepentir | Emulador, 2026-12-25 |
| Un tirón corto y rápido también la baja | | Emulador, 2026-12-25 |
| Con scroll adentro, el dedo mueve primero el contenido; la hoja baja solo cuando ya está arriba, sin levantar el dedo | Leer hacia arriba no debe cerrarla | Emulador, 2026-12-25 |
| Un impulso desde el fondo llega arriba y no la cierra | | Emulador, 2026-12-25 |
| Con el teclado abierto se ven el campo, la ayuda y «Ir ahí» | | Emulador, 360×640 y letra a 1,3, 2026-12-25 |
| Al volver, el teclado se cierra | Android lo deja abierto sin campo | Emulador, 2026-12-25 |

## El inicio

| Regla | Por qué | Se comprueba |
|---|---|---|
| Sin inicio fijado, elegir el destino toma la posición de ese momento | Lo normal es salir de donde uno está | Sin verificar |
| Moverse después no recalcula la ruta; elegir otro destino vuelve a tomar la posición | Sería una ruta nueva cada segundo | Sin verificar |
| Un inicio fijado a mano se conserva al cambiar el destino | | Sin verificar |
| En la vista previa se tocan la salida y el destino para cambiarlos | Para planear desde otro lugar | La salida, emulador, 2026-12-24; el destino, emulador, 2026-12-31 |
| «Mi ubicación» vuelve a tomar la posición de ese momento | | Sin verificar |
| Sin permiso de ubicación ni inicio, la vista previa ofrece «Marcar mi salida» | | Sin verificar |

## La espera

| Regla | Por qué | Se comprueba |
|---|---|---|
| Mientras busca, «Buscando tu ruta» con la greca llenándose en ola | Dice que la app trabaja | Emulador, 2026-12-25 |
| Si la ruta llega antes de 300 ms, ese panel no sale | Un parpadeo parece un error | Sin verificar |
| A los 8 segundos: «Está tardando. Puede ser tu señal.» | | Sin verificar |
| Con GPS no pasa por «Buscando tu ubicación» | No falta nada que buscar | Emulador, 2026-12-25 |
| La ruta nueva se traza de la salida al destino en 500 ms; con «reducir movimiento», sale entera | | Trazarse, emulador, 2026-12-25; entera, sin verificar |

## Lo que responde el API

`POST /v1/routing/plan`. El contrato, en [`data-model.md`](../data-model.md#contratos).

| Regla | Por qué | Se comprueba |
|---|---|---|
| La altitud llega cada 30 m; donde al grafo le faltan datos, llega vacía | Valhalla responde -32768 | Prueba |
| Con ruta, 200 con distancia, duración, trazado y [maniobras](voice.md) | | Prueba |
| Los errores 154, 170, 171, 172, 442 y 443 de Valhalla dan 422 `no_route` | No hay camino: reintentar da lo mismo | Prueba |
| Un destino en el mar (`-14, -80`) o a más de 500 km (Iquitos) da 422 | Valhalla responde 171 y 154 | `curl` contra desarrollo, 2026-12-24 |
| Otro error de Valhalla, o que no responda, da 503 `upstream_unavailable` | Puede volver: vale la pena reintentar | Prueba |
| Una respuesta de Valhalla que no cumple su esquema da 503 | Mejor un aviso que una ruta a medias | Prueba |
| Una petición fuera del contrato da 400 `bad_request` y dice qué campo | | Prueba |

## Lo que ve el usuario

| Regla | Por qué | Se comprueba |
|---|---|---|
| Con ruta: el trazado en granate, `13 min`, `3,4 km` y «Empezar» | | Los textos, prueba; el resto, emulador, 2026-12-24 |
| El relieve va en columnas: en granate, donde sube. Una ruta plana se ve plana | Se sabe la subida antes de salir | Prueba; emulador, 2026-12-25 |
| La vista previa pasa la cámara a `free` y encuadra la ruta | Para verla entera antes de salir | Emulador, 2026-12-24 |
| Con 422: «No hay ruta en bici hasta ahí» y «Mover el destino», sin reintentar | | Emulador, 2026-12-24 |
| Con 503, sin señal o con una respuesta fuera del contrato: tres reintentos, y después el aviso con «Reintentar» | | Sin verificar |
