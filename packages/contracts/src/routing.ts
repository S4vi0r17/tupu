import { z } from 'zod'
import { pointSchema } from './geo.ts'

export const routePlanRequestSchema = z.object({
  from: pointSchema,
  to: pointSchema,
})

export const maneuverSchema = z.object({
  // Posición en `shape` ya decodificado
  shapeIndex: z.number().int(),
  // Para avisar antes de llegar; la salida no tiene
  alert: z.string().nullable(),
  // Para el momento del giro
  instruction: z.string(),
})

export const routePlanResponseSchema = z.object({
  distanceM: z.number(),
  durationS: z.number(),
  // Polilínea de Valhalla, con precisión 6
  shape: z.string(),
  maneuvers: z.array(maneuverSchema),
})

export type Maneuver = z.infer<typeof maneuverSchema>
export type RoutePlanRequest = z.infer<typeof routePlanRequestSchema>
export type RoutePlanResponse = z.infer<typeof routePlanResponseSchema>
