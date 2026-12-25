import { z } from 'zod'
import { pointSchema } from './geo.ts'

export const routePlanRequestSchema = z.object({
  from: pointSchema,
  to: pointSchema,
})

const signSchema = z.enum([
  'straight',
  'left',
  'right',
  'slight-left',
  'slight-right',
  'roundabout',
  'arrival',
])

const maneuverSchema = z.object({
  // La flecha que se dibuja
  sign: signSchema,
  // Posición en `shape` ya decodificado
  shapeIndex: z.number().int().nonnegative(),
  // Para avisar antes de llegar; la salida no tiene
  alert: z.string().min(1).nullable(),
  // Para el momento del giro
  instruction: z.string().min(1),
})

export const routePlanResponseSchema = z.object({
  distanceM: z.number().nonnegative(),
  durationS: z.number().nonnegative(),
  // Polilínea de Valhalla, con precisión 6
  shape: z.string().min(1),
  maneuvers: z.array(maneuverSchema).min(1),
})

export type Sign = z.infer<typeof signSchema>
export type Maneuver = z.infer<typeof maneuverSchema>
export type RoutePlanRequest = z.infer<typeof routePlanRequestSchema>
export type RoutePlanResponse = z.infer<typeof routePlanResponseSchema>
