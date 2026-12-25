export const toRadians = (degrees: number): number => (degrees * Math.PI) / 180
const toDegrees = (radians: number): number => (radians * 180) / Math.PI

/** Normaliza un ángulo a [0, 360). */
function normalizeDegrees(degrees: number): number {
  return ((degrees % 360) + 360) % 360
}

/** Diferencia más corta, en [-180, 180]: cruzar el norte no da la vuelta entera. */
export function angleDeltaDegrees(from: number, to: number): number {
  return ((to - from + 540) % 360) - 180
}

// Peso de la lectura nueva, de 0 a 1: más tiembla, menos va con retraso
const HEADING_SMOOTHING = 0.2

/** Filtro paso bajo sobre seno y coseno: la media de 359° y 1° en grados daría 180°. */
export function smoothHeadingDegrees(previous: number | null, next: number): number {
  if (previous === null) return normalizeDegrees(next)

  const kept = 1 - HEADING_SMOOTHING
  const previousRadians = toRadians(previous)
  const nextRadians = toRadians(next)
  const sin = Math.sin(previousRadians) * kept + Math.sin(nextRadians) * HEADING_SMOOTHING
  const cos = Math.cos(previousRadians) * kept + Math.cos(nextRadians) * HEADING_SMOOTHING

  return normalizeDegrees(toDegrees(Math.atan2(sin, cos)))
}
