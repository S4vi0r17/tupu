import {
  ELEVATION_INTERVAL_M,
  type Maneuver,
  type RoutePlanRequest,
  type RoutePlanResponse,
  type RouteWay,
  type Sign,
  type WayKind,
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
  street_names: z.array(z.string().min(1)).optional(),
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

const valhallaEdgesSchema = z.object({
  edges: z.array(
    z.object({
      use: z.string(),
      cycle_lane: z.string(),
      begin_shape_index: z.number(),
      end_shape_index: z.number(),
    }),
  ),
})

const WALKED_USES = new Set([
  'footway',
  'pedestrian',
  'sidewalk',
  'pedestrian_crossing',
  'path',
  'steps',
])

// La ruta no espera más por un dato que puede faltar (0051)
const WAYS_TIMEOUT_MS = 3000

function wayKindOf({ use, cycle_lane }: { use: string; cycle_lane: string }): WayKind {
  if (use === 'cycleway') return 'cycleway'
  if (WALKED_USES.has(use)) return 'footway'
  if (cycle_lane === 'separated') return 'cycleway'
  if (cycle_lane === 'dedicated') return 'lane'
  return 'road'
}

async function fetchWays(shape: string): Promise<RouteWay[]> {
  const body: unknown = await fetch(`${config.VALHALLA_URL}/trace_attributes`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    signal: AbortSignal.timeout(WAYS_TIMEOUT_MS),
    body: JSON.stringify({
      encoded_polyline: shape,
      // El trazado salió de este mismo grafo: se recorre exacto, sin adivinar calles
      shape_match: 'edge_walk',
      costing: 'bicycle',
      costing_options: { bicycle: BICYCLE_COSTING_OPTIONS },
      filters: {
        action: 'include',
        attributes: [
          'edge.use',
          'edge.cycle_lane',
          'edge.begin_shape_index',
          'edge.end_shape_index',
        ],
      },
    }),
  })
    .then((response) => response.json())
    .catch(() => null)

  const trace = valhallaEdgesSchema.safeParse(body)
  if (!trace.success) {
    console.warn('Valhalla no dio el tipo de vía', body ?? 'sin respuesta')
    return []
  }

  const ways: RouteWay[] = []
  for (const edge of trace.data.edges) {
    const kind = wayKindOf(edge)
    const previous = ways.at(-1)
    if (previous?.kind === kind) previous.endIndex = edge.end_shape_index
    else ways.push({ kind, startIndex: edge.begin_shape_index, endIndex: edge.end_shape_index })
  }
  return ways
}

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
    street: maneuver.street_names?.[0] ?? null,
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
    ways: await fetchWays(leg.shape),
    maneuvers: leg.maneuvers.map(toManeuver),
  }
}
