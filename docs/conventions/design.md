# Diseño

Cómo se ven y se mueven las pantallas (0047). Las páginas se abren en el navegador:

| Página | Qué muestra |
|---|---|
| [system.html](../design/system.html) | Tokens, contraste, letra, piezas, movimiento e icono |
| [flows.html](../design/flows.html) | Un prototipo que se toca y todas las pantallas |
| [motion.html](../design/motion.html) | Cada animación, las esperas y sus tiempos |
| [street-cases.html](../design/street-cases.html) | Óvalos, tramos entre autos y carriles poco comunes |

Muestran la meta, no lo que ya hace la app. Lo que la app garantiza está en
[`features/`](../features/README.md). Son anteriores a la hoja: donde dicen «Cancelar» o «Quitar ruta»,
manda 0055.

## Color

Tres capas: el material (`grana-600`), su papel (`primary`) y la pieza que lo usa. Las pantallas usan
solo papeles, nunca un material ni un color suelto. Los valores viven en `apps/mobile/global.css`;
MapLibre los pide con `useColor`.

- `primary`, granate, es la acción: la flecha, la ruta y un solo botón por pantalla.
- No hay rojo de error. Un aviso es un `Panel` con `isAlert`: el signo «!» en `accent`, un título y qué
  hacer. Nunca una franja de color.
- El color nunca habla solo: las ciclovías cambian también de trazo.
- Contraste mínimo en los dos temas: 4,5 en texto, 3 en bordes y líneas del mapa.
- Los colores del mapa también son papeles: `map-route`, `map-cycleway`, `map-rider`.

## Letra

Saira en el texto y Saira Condensed en los números. Ambas respetan el tamaño que la persona eligió en
su teléfono.

| Uso | Tamaño |
|---|---|
| Distancia al giro | 64 |
| Tiempo total y «Llegaste» | 46 |
| Distancia de un recorrido | 36 |
| La calle, el tipo de vía y el avance | 26 |
| Título de panel | 24 |
| Pendiente y lo que viene | 22 |
| Botones, y el texto de un panel | 20 |
| Campos | 17 |
| Ayuda, y el nombre en la ficha de un lugar | 15 |

Cada uso es una variante de `Text`, y `tone` da el color. Un tamaño nuevo entra primero en esta tabla.

Pedaleando, el teléfono está en el manubrio, a unos 70 cm: nada menor a 20 y nada en color apagado
(0052). En las demás pantallas, nada menor a 15.

## Forma

- Flechas, íconos, avance, relieve y botón principal salen de la misma cuadrícula de bloques.
- Esquinas en escalón o de 4 px. Lo redondo es solo el ciclista, su punto y su
  cono, y las marcas de la ruta: vacía en la salida, llena en la llegada.
- Controles de 48 px o más; el principal, 54. `Button` tiene cuatro variantes:
  `primary`, uno por pantalla; `secondary`, dentro de un panel; `row`, la entrada a otra pantalla;
  `map`, suelto sobre el mapa.
- Un ícono es un dibujo de 11 × 11 en `icon.tsx`, y siempre va con su palabra (0062).
- Sin soles, llamas ni símbolos con significado inventado. Cada bloque informa algo.

## La hoja

Lo de abajo, fuera del pedaleo, es una `Sheet` pegada al borde (0055). `Panel` es la tarjeta flotante:
los avisos y el pedaleo.

- La flecha en escalera de arriba es el agarre. Apunta a dónde va la hoja: abajo, o arriba si está
  plegada. Tocarla hace lo mismo que deslizar.
- Deslizar abajo es volver; en el inicio, plegar. Por eso no lleva ✕ ni «Cancelar». Un
  recorrido guardado sí lleva «Volver», para que «Borrar» no sea el único botón (0059).
- Sigue al dedo. Si adentro hay scroll, primero termina el scroll.
- Nunca pasa de la barra de estado ni queda bajo el teclado: lo que no entra se desliza adentro.

## Al pedalear

- Un número manda: la distancia al giro. El avance del viaje va abajo.
- El mapa se acerca solo en cada cruce ([camera.md](../features/camera.md)).
- El texto no repite la flecha: solo la calle.
- Los avisos que no se resuelven pedaleando no salen.
- La flecha se llena en los últimos 200 m, siempre los mismos: a medias son 100 m.
- La pendiente tiene lugar fijo, para que nada salte: «Sube 2 %», «Baja 1 %» o «Plano».
- En un óvalo, el número de salida va dentro del anillo y baja con cada salida que pasa.
- Entre autos, la ruta lleva rayas claras. Con peatones, puntos.

## Movimiento

Se ve funcionando en [motion.html](../design/motion.html) (0053).

| Pieza | Cuándo | Duración |
|---|---|---|
| Tocar | Se apoya el dedo en un botón | 100 ms |
| Salir | Una hoja o un panel se va, sin rebote | 150 ms |
| Pasar | Se va a «Mis rutas» o a un recorrido | La de Android |
| Tejer | Cambia el giro, o se llega | 450 ms |
| Abrir | El mapa está listo: la flecha del arranque se desteje y el fondo sube en escalera | 830 ms |
| Subir | Entra una hoja o un panel, con resorte | 500 ms |
| Seguir | La hoja va con el dedo; al soltarla vuelve con resorte | La del dedo, y 400 ms |
| Trazar | Aparece la ruta en la vista previa, en 14 tramos | 500 ms |
| Esperar | Se busca la ruta o el GPS, también en el arranque. Es el único bucle | 1,4 s |

- El panel nuevo entra cuando el viejo ya salió: nunca se cruzan.
- La única espera es la greca. Nada de círculos que giran.
- Buscando la ruta, antes de 300 ms no sale nada, y a los 8 s dice que está tardando.
- Al pedalear solo se mueven la flecha y el mapa. La excepción es la greca mientras se pide otra ruta.
- Con «reducir movimiento», nada: la greca queda quieta y los botones cambian de tono.

## Icono y arranque

La flecha con tres esquinas de maíz, sobre `grana-600` en los dos temas. Al abrir, el mismo dibujo queda
quieto hasta que se sabe dónde abrir ([camera.md](../features/camera.md)) y el mapa está listo, para lo
que espera 3 segundos como máximo. Si la ubicación tarda más de un segundo, debajo sale la greca.
Android solo sabe desvanecerlo: la app pone encima el mismo dibujo, `splash-curtain.tsx`, y lo
desteje (0054).

Los dibujos son los `.svg` de `apps/mobile/assets/`. Al cambiar uno se exporta su `.png`, con
`rsvg-convert icon.svg -o icon.png`, y se recompila. Si cambia `splash.svg`, también `splash-curtain.tsx`.
