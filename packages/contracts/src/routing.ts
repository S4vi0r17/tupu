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
  // Qué salida tomar; `null` fuera de un óvalo
  roundaboutExit: z.number().int().positive().nullable(),
  // La calle a la que se entra; `null` si no tiene nombre
  street: z.string().min(1).nullable(),
  // Para avisar antes de llegar; la salida no tiene
  alert: z.string().min(1).nullable(),
  // Para el momento del giro
  instruction: z.string().min(1),
})

const wayKindSchema = z.enum(['cycleway', 'lane', 'road', 'footway'])

const routeWaySchema = z.object({
  kind: wayKindSchema,
  // Posiciones en `shape` ya decodificado
  startIndex: z.number().int().nonnegative(),
  endIndex: z.number().int().nonnegative(),
})

export const ELEVATION_INTERVAL_M = 30

export const routePlanResponseSchema = z.object({
  distanceM: z.number().nonnegative(),
  durationS: z.number().nonnegative(),
  // Polilínea de Valhalla, con precisión 6
  shape: z.string().min(1),
  // Un valor cada ELEVATION_INTERVAL_M; vacío donde el grafo no tiene altitud
  elevationM: z.array(z.number()),
  // En orden y sin huecos; vacío si Valhalla no dio el tipo de vía (0051)
  ways: z.array(routeWaySchema),
  maneuvers: z.array(maneuverSchema).min(1),
})

export type Sign = z.infer<typeof signSchema>
export type WayKind = z.infer<typeof wayKindSchema>
export type RouteWay = z.infer<typeof routeWaySchema>
export type Maneuver = z.infer<typeof maneuverSchema>
export type RoutePlanRequest = z.infer<typeof routePlanRequestSchema>
export type RoutePlanResponse = z.infer<typeof routePlanResponseSchema>
