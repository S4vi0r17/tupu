# 0056 — El nombre se escribe `Tupu`; los identificadores, en minúscula

Aceptada · 2026-12-26 · Reemplaza en parte a 0034

## Contexto

0034 fijó `tupu` en minúscula para todo. En el teléfono queda entre apps que empiezan con mayúscula, y
en una frase se lee como una palabra común.

## Decisión

`Tupu` donde lo lee una persona: bajo el ícono, en los avisos de Android y en los textos. En minúscula
donde lo lee una máquina:

```
@tupu/*   pe.tupu.app   tupu://   tupu.db   tupu-api.s4vi0r.dev
```

Las decisiones anteriores no se reescriben.

## Se paga

- El nombre bajo el ícono sale del código nativo: hay que correr `prebuild`, compilar e instalar.
- Dos formas del mismo nombre.

## Descartado

- **Cambiar también los identificadores.** Con otro `package id`, Android instala otra app, y los
  recorridos se quedan en la anterior.
- **Dejar todo en minúscula.** No confunde a nadie, pero parece un descuido.
