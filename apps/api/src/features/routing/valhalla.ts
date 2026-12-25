import { z } from 'zod'
import { config } from '../../shared/config.ts'

// Por debajo del defecto a propósito: rutas más largas y más tranquilas (0029)
const BICYCLE_COSTING_OPTIONS = {
  bicycle_type: 'Hybrid',
  cycling_speed: 18,
  use_roads: 0.2,
  use_hills: 0.2,
  avoid_bad_surfaces: 0.5,
} as const

export const BICYCLE_COSTING = {
  costing: 'bicycle',
  costing_options: { bicycle: BICYCLE_COSTING_OPTIONS },
}

export const valhallaErrorSchema = z.object({ error_code: z.number() })

const valhallaManeuverSchema = z.object({
  type: z.number(),
  begin_shape_index: z.number(),
  roundabout_exit_count: z.number().optional(),
  street_names: z.array(z.string().min(1)).optional(),
  verbal_transition_alert_instruction: z.string().min(1).optional(),
  verbal_pre_transition_instruction: z.string().min(1),
})

export const valhallaRouteSchema = z.object({
  trip: z.object({
    // En km y segundos
    summary: z.object({ length: z.number(), time: z.number() }),
    // Entre dos puntos hay un solo tramo
    legs: z.tuple([
      z.object({
        shape: z.string().min(1),
        maneuvers: z.array(valhallaManeuverSchema).min(1),
        elevation: z.array(z.number()).default([]),
      }),
    ]),
  }),
})

export const valhallaEdgesSchema = z.object({
  edges: z.array(
    z.object({
      use: z.string(),
      cycle_lane: z.string(),
      begin_shape_index: z.number(),
      end_shape_index: z.number(),
    }),
  ),
})

export type ValhallaManeuver = z.infer<typeof valhallaManeuverSchema>
export type ValhallaEdge = z.infer<typeof valhallaEdgesSchema>['edges'][number]

export function postToValhalla(
  path: '/route' | '/trace_attributes',
  body: object,
  signal?: AbortSignal,
): Promise<Response> {
  return fetch(`${config.VALHALLA_URL}${path}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
    signal,
  })
}
