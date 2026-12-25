import { useQuery } from '@tanstack/react-query'
import type { Point } from '@tupu/geo'
import { useEffect } from 'react'
import { fetchRoute, type PlannedRoute, RoutePlanError } from './planned-route.ts'
import { useRouteEndpoints } from './route-endpoints.ts'

export type RoutePlan =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'no-route' | 'unavailable'; retry: () => void }
  | ({ status: 'ready' } & PlannedRoute)

// Sin inicio fijado sale de la posición del GPS, congelada para no recalcular cada 5 m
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
