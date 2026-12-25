import type { Point } from '@tupu/geo'
import { z } from 'zod'

// El grafo de Valhalla es solo Perú: fuera de esta caja no hay ruta
const pointInPeruSchema = z.object({
  lat: z.number().min(-18.4).max(0.1),
  lng: z.number().min(-81.4).max(-68.6),
})

// `-12.1211, -77.0301`, el formato que copia Google Maps (0028)
const PAIR = /^\s*(-?\d+(?:\.\d+)?)\s*[,;\s]\s*(-?\d+(?:\.\d+)?)\s*$/

/** Lee `lat, lng`; si viene al revés lo voltea, porque en Perú los dos rangos no se cruzan. */
export function parseCoordinates(text: string): Point | null {
  const match = PAIR.exec(text)
  if (!match) return null

  const first = Number(match[1])
  const second = Number(match[2])

  const asWritten = pointInPeruSchema.safeParse({ lat: first, lng: second })
  if (asWritten.success) return asWritten.data

  const swapped = pointInPeruSchema.safeParse({ lat: second, lng: first })
  return swapped.success ? swapped.data : null
}
