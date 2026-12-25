import {
  ELEVATION_INTERVAL_M,
  type Maneuver,
  type RoutePlanRequest,
  type RoutePlanResponse,
  type Sign,
} from '@tupu/contracts'
import { z } from 'zod'
import { config } from '../../shared/config.ts'
import { NoRouteError, UpstreamError } from '../../shared/errors.ts'

// Por debajo del defecto a propósito: rutas más largas y más tranquilas (0029)
const BICYCLE_COSTING_OPTIONS = {
  bicycle_type: 'Hybrid',
  cycling_speed: 18,
  use_roads: 0.2,
  use_hills: 0.2,
  avoid_bad_surfaces: 0.5,
} as const

// Más de 500 km (154), sin calle cerca (170-172), sin camino (442, 443); otro código es bug nuestro
const NO_ROUTE_ERROR_CODES = new Set([154, 170, 171, 172, 442, 443])

// Los tipos de Valhalla que no están, como seguir o salir, son «derecho»
const SIGNS: Record<number, Sign> = {
  4: 'arrival',
  5: 'arrival',
  6: 'arrival',
  9: 'slight-right',
  10: 'right',
  11: 'right',
  12: 'right',
  13: 'left',
  14: 'left',
  15: 'left',
  16: 'slight-left',
  18: 'slight-right',
  19: 'slight-left',
  20: 'slight-right',
  21: 'slight-left',
  23: 'slight-right',
  24: 'slight-left',
  26: 'roundabout',
  27: 'roundabout',
  37: 'slight-right',
  38: 'slight-left',
}

// Valhalla responde -32768 donde no hay datos de altitud
const LOWEST_ELEVATION_M = -500

const valhallaErrorSchema = z.object({ error_code: z.number() })

const valhallaManeuverSchema = z.object({
  type: z.number(),
  begin_shape_index: z.number(),
  roundabout_exit_count: z.number().optional(),
  verbal_transition_alert_instruction: z.string().min(1).optional(),
  verbal_pre_transition_instruction: z.string().min(1),
})

const valhallaRouteSchema = z.object({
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

function isNoRoute(body: unknown): boolean {
  const failure = valhallaErrorSchema.safeParse(body)
  return failure.success && NO_ROUTE_ERROR_CODES.has(failure.data.error_code)
}

type ValhallaManeuver = z.infer<typeof valhallaManeuverSchema>

function toManeuver(
  maneuver: ValhallaManeuver,
  index: number,
  all: readonly ValhallaManeuver[],
): Maneuver {
  const sign = SIGNS[maneuver.type] ?? 'straight'
  // Solo la entrada al óvalo trae el número: dentro se sigue mostrando
  const exit = maneuver.roundabout_exit_count ?? all[index - 1]?.roundabout_exit_count

  return {
    sign,
    roundaboutExit: sign === 'roundabout' ? (exit ?? null) : null,
    shapeIndex: maneuver.begin_shape_index,
    alert: maneuver.verbal_transition_alert_instruction ?? null,
    instruction: maneuver.verbal_pre_transition_instruction,
  }
}

/**
 * @throws {NoRouteError} Si no hay camino en bici entre los dos puntos.
 * @throws {UpstreamError} Si Valhalla no responde o su respuesta no cumple el esquema.
 */
export async function planRoute(request: RoutePlanRequest): Promise<RoutePlanResponse> {
  const response = await fetch(`${config.VALHALLA_URL}/route`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      locations: [
        { lat: request.from.lat, lon: request.from.lng },
        { lat: request.to.lat, lon: request.to.lng },
      ],
      costing: 'bicycle',
      costing_options: { bicycle: BICYCLE_COSTING_OPTIONS },
      language: 'es-ES',
      elevation_interval: ELEVATION_INTERVAL_M,
    }),
  }).catch((cause) => {
    throw new UpstreamError('Valhalla', cause)
  })

  const body: unknown = await response.json().catch(() => null)

  if (!response.ok) {
    if (isNoRoute(body)) throw new NoRouteError(body)
    throw new UpstreamError('Valhalla', body ?? `HTTP ${response.status}`)
  }

  const route = valhallaRouteSchema.safeParse(body)
  if (!route.success) throw new UpstreamError('Valhalla', route.error)

  const { summary, legs } = route.data.trip
  const [leg] = legs

  return {
    distanceM: Math.round(summary.length * 1000),
    durationS: Math.round(summary.time),
    shape: leg.shape,
    elevationM: leg.elevation.every((height) => height > LOWEST_ELEVATION_M) ? leg.elevation : [],
    maneuvers: leg.maneuvers.map(toManeuver),
  }
}
