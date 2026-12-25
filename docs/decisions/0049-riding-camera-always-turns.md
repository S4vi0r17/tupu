# 0049 — Al pedalear, el mapa siempre gira contigo

Aceptada · 2026-12-25 · Reemplaza en parte a 0039

## Contexto

0039 deja tres modos de cámara y un botón que los cicla, también al pedalear. En el manubrio se mira
un segundo: si el mapa no está como uno espera, hay que recordar en qué modo quedó, y volver puede
pedir dos toques.

## Decisión

Pedaleando hay dos estados: el mapa te sigue y gira, o lo moviste con el dedo. En el segundo aparece
«Volver a mí», que regresa siempre al mapa que gira.

El modo con el norte arriba y el botón que cicla quedan en el inicio.

## Se paga

- Parado en un semáforo, el mapa gira si se mueve el manubrio. La salida es arrastrarlo, y deja de
  seguir al ciclista hasta tocar «Volver a mí».

## Descartado

- **Los tres modos también al pedalear.** El mapa quieto ayuda en el semáforo, pero suma un botón que
  mirar y un modo que recordar.
