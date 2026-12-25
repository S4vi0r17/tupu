import type { LngLatBounds } from '@maplibre/maplibre-react-native'
import { type Maneuver, routePlanResponseSchema } from '@tupu/contracts'
import { decodePolyline, type Point } from '@tupu/geo'
import { api } from './api.ts'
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

export class RoutePlanError extends Error {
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
