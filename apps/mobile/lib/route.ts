import type { LngLatBounds } from '@maplibre/maplibre-react-native'
import { useQuery } from '@tanstack/react-query'
import { type Maneuver, routePlanResponseSchema } from '@tupu/contracts'
import { decodePolyline, type Point } from '@tupu/geo'
import { useEffect } from 'react'
import { api } from './api.ts'
import { useRouteEndpoints } from './route-endpoints.ts'
import { boundsOf, lineOf, type RouteLine, type WayMarks, wayMarksOf } from './route-line.ts'
import { type Way, waysInMeters } from './ways.ts'

export type PlannedRoute = {
  line: RouteLine
  wayMarks: WayMarks
  bounds: LngLatBounds
  distanceM: number
  durationS: number
  path: Point[]
  maneuvers: Maneuver[]
  elevationM: number[]
  ways: Way[]
}

export type RoutePlan =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'no-route' | 'unavailable'; retry: () => void }
  | ({ status: 'ready' } & PlannedRoute)

class RoutePlanError extends Error {
  constructor(readonly kind: 'no-route' | 'unavailable') {
    super(`No se pudo calcular la ruta: ${kind}`)
    this.name = 'RoutePlanError'
  }
}

export async function fetchRoute(from: Point, to: Point): Promise<PlannedRoute> {
  const response = await api.v1.routing.plan.$post({ json: { from, to } }).catch(() => {
    throw new RoutePlanError('unavailable')
  })

  if (response.status === 422) throw new RoutePlanError('no-route')
  if (!response.ok) throw new RoutePlanError('unavailable')

  const plan = routePlanResponseSchema.safeParse(await response.json().catch(() => null))
  if (!plan.success) {
    console.error('El API respondió algo fuera del contrato', plan.error)
    throw new RoutePlanError('unavailable')
  }

  const { shape, ...rest } = plan.data
  const path = decodePolyline(shape)

  return {
    ...rest,
    path,
    ways: waysInMeters(path, rest.ways),
    wayMarks: wayMarksOf(path, rest.ways),
    line: lineOf(path),
    bounds: boundsOf(path),
  }
}

/** Sin inicio fijado sale de la posición del GPS, congelada para no recalcular cada 5 m. */
export function useRoutePlan(currentPoint: Point | null): RoutePlan {
  const { start, destination, setStart } = useRouteEndpoints()

  useEffect(() => {
    if (destination && !start && currentPoint) setStart({ point: currentPoint, fromGps: true })
  }, [currentPoint, destination, setStart, start])

  const from = start?.point ?? null

  const query = useQuery({
    queryKey: ['route', from?.lat, from?.lng, destination?.lat, destination?.lng],
    enabled: from !== null && destination !== null,
    staleTime: Number.POSITIVE_INFINITY,
    // Reintentar «no hay ruta» da la misma respuesta
    retry: (failureCount, error) =>
      !(error instanceof RoutePlanError && error.kind === 'no-route') && failureCount < 3,
    queryFn: () => {
      if (!from || !destination) throw new Error('Falta el inicio o el destino')
      return fetchRoute(from, destination)
    },
  })

  if (!destination) return { status: 'idle' }
  // Con posición, la salida se fija enseguida: no falta nada
  if (!from) return { status: currentPoint ? 'loading' : 'idle' }
  if (query.data) return { status: 'ready', ...query.data }

  if (query.isError) {
    const kind = query.error instanceof RoutePlanError ? query.error.kind : 'unavailable'
    return { status: kind, retry: () => void query.refetch() }
  }

  return { status: 'loading' }
}
