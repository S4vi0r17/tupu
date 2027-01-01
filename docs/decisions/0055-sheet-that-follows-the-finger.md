# 0055 — Lo de abajo es una hoja que sigue al dedo

Aceptada · 2026-12-25 · Reemplaza en parte a 0053 · Reemplazada en parte por 0059

## Contexto

Cada paso era un panel flotante con su botón «Cancelar» o «Quitar ruta», y la salida y el destino iban
arriba. El mapa quedaba entre dos bloques, y volver gastaba un botón en cada pantalla.

## Decisión

Fuera del pedaleo, lo de abajo es una hoja pegada al borde, con una flecha en escalera como agarre.
Deslizarla hacia abajo, o tocar la flecha, es volver; en el inicio la pliega. Sin ✕. La salida y el
destino van dentro.

- La hoja sigue al dedo mientras está apoyado, y vuelve a su sitio si se suelta antes de 60 px.
- Si el contenido no entra, se desliza adentro. La hoja baja solo cuando el contenido ya está arriba.
- El teclado empuja la hoja: nunca tapa el campo ni el botón.

El gesto usa `react-native-gesture-handler`, en la versión que pide Expo 57. Ya venía dentro del APK por
Expo Router. Al pedalear sigue el panel de siempre.

## Se paga

- Volver ya no dice «Cancelar»: hay que reconocer la flecha. TalkBack sí lee qué hace, y «Atrás» de
  Android hace lo mismo.
- Una dependencia directa más.

## Descartado

- **`PanResponder`, que trae React Native.** Decide en JavaScript: en un deslizamiento rápido, el scroll
  de Android puede ganarle el dedo.
- **Una librería de hojas, como `@gorhom/bottom-sheet`.** Trae alturas intermedias, fondo y teclado
  propios; aquí solo se baja o se pliega.
- **Una ✕ en la esquina.** Repite lo que ya hace deslizar.
- **Deslizar también al pedalear.** Un roce sacaría la flecha de la vista.
