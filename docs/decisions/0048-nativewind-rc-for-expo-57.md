# 0048 — NativeWind 5 en la versión candidata que corresponde a Expo 57

Aceptada · 2026-12-24 · Reemplaza en parte a 0036

## Contexto

Con `5.0.0-preview.4`, la base de los tamaños no se podía cambiar como dice la documentación: un
botón de 48 salía de 42. Ya hay versiones candidatas.

## Decisión

`nativewind@5.0.0-rc.1` con `react-native-css@3.1.0-rc.1`, las dos con versión exacta: una exige a la
otra. Se probaron contra Expo 57 y React Native 0.86.3, lo que usa tupu.

Sin `babel.config.js`: Metro ya aplica la transformación y Expo trae su preset.

## Se paga

- Sigue siendo una versión candidata.
- Subir a la siguiente va junto con Expo 58.

## Descartado

- **`5.0.0-rc.2`.** Es la más nueva, pero pide `react-native-css` 4, hecha para Expo 58.
- **Quedarse en la preliminar.** Obligaba a un ajuste propio para el tamaño de los botones.
