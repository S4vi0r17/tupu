import { MAX_ERROR_M } from './gps-accuracy.ts'

// A ojo: se afinan en la calle
const PATIENCE_MS = 8000
const RETRY_MS = 15_000

type Reading = { isOffRoute: boolean; accuracyM: number; atMs: number }

// Dice cuándo pedir otra ruta: un rebote del GPS no es salirse
export function createOffRouteWatch(): (reading: Reading) => boolean {
  let nextRequestMs: number | null = null

  return ({ isOffRoute, accuracyM, atMs }) => {
    if (accuracyM > MAX_ERROR_M) return false
    if (!isOffRoute) {
      nextRequestMs = null
      return false
    }

    nextRequestMs ??= atMs + PATIENCE_MS
    if (atMs < nextRequestMs) return false

    nextRequestMs = atMs + RETRY_MS
    return true
  }
}
