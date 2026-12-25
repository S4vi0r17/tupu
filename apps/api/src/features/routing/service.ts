import {
  ELEVATION_INTERVAL_M,
  type RoutePlanRequest,
  type RoutePlanResponse,
} from '@tupu/contracts'
import { NoRouteError, UpstreamError } from '../../shared/errors.ts'
import { toManeuver } from './maneuver.ts'
import {
  BICYCLE_COSTING,
  postToValhalla,
  valhallaErrorSchema,
  valhallaRouteSchema,
} from './valhalla.ts'
import { fetchWays } from './ways.ts'

// Más de 500 km (154), sin calle cerca (170-172), sin camino (442, 443); otro código es bug nuestro
const NO_ROUTE_ERROR_CODES = new Set([154, 170, 171, 172, 442, 443])

// Valhalla responde -32768 donde no hay datos de altitud
const LOWEST_ELEVATION_M = -500

export async function planRoute(request: RoutePlanRequest): Promise<RoutePlanResponse> {
  const response = await postToValhalla('/route', {
    ...BICYCLE_COSTING,
    locations: [
      { lat: request.from.lat, lon: request.from.lng },
      { lat: request.to.lat, lon: request.to.lng },
    ],
    language: 'es-ES',
    elevation_interval: ELEVATION_INTERVAL_M,
  }).catch((cause: unknown) => {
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

function isNoRoute(body: unknown): boolean {
  const failure = valhallaErrorSchema.safeParse(body)
  return failure.success && NO_ROUTE_ERROR_CODES.has(failure.data.error_code)
}
