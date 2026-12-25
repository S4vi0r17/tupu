# 0047 — La app se ve como Telar: una flecha que se teje al acercarse al giro

Aceptada · 2026-12-24

## Contexto

Las pantallas usan colores sueltos y paneles siempre oscuros sobre un mapa claro. El teléfono va en
el manubrio a pleno sol, donde se mira un segundo, o en el bolsillo, donde manda la voz.

Se busca algo amigable, intuitivo y confiable, con identidad propia: geometría andina sin postal,
como Honda hizo con la moto café racer.

## Decisión

Telar, elegido entre diez direcciones y ocho mezclas sobre calles reales de Lima. La flecha del giro
es una cuadrícula de 7 × 7 bloques que se llena en los últimos 200 m: la señal y el avance son lo
mismo. Colores granate e índigo, letra Saira, tema claro y oscuro.

Las reglas están en [`conventions/design.md`](../conventions/design.md).

## Se paga

- Hay que dibujar cada señal en bloques: óvalo, bifurcación, llegada.
- La flecha arranca vacía. Falta comprobar al sol que se distingue.
- El mapa necesita un estilo propio, claro y oscuro: el de OpenFreeMap solo viene claro.
- La pendiente y el tipo de vía no están en el contrato: el API tiene que pedirlos a Valhalla.
- Una familia de letra más en el APK.

## Descartado

- **Faro.** Un tablero redondo con un aro de avance. Tapa más mapa, y el aro no dice si mide el giro
  o el viaje.
- **Lente**, como el Beeline Moto II. Muestra poco alrededor para orientarse.
- **Garúa.** Neblina y letra fina: la más débil al sol.
- **El porcentaje del giro en número.** Repite lo que dice la flecha; su lugar lo ocupa la pendiente.
- **Copiar el sistema de barrabas o de gest-con.** De ellos queda el método: tokens en tres capas y un
  solo resorte.
