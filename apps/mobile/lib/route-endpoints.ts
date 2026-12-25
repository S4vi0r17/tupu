import type { Point } from '@tupu/geo'
import { create } from 'zustand'

type RouteStart = {
  point: Point
  /** Tomado del GPS al fijar el destino; se vuelve a tomar si cambia el destino. */
  fromGps: boolean
}

type RouteEndpoints = {
  start: RouteStart | null
  destination: Point | null
  setStart: (start: RouteStart) => void
  startFromGps: () => void
  setDestination: (destination: Point) => void
  clear: () => void
}

export const useRouteEndpoints = create<RouteEndpoints>()((set) => ({
  start: null,
  destination: null,
  setStart: (start) => set({ start }),
  startFromGps: () => set({ start: null }),
  setDestination: (destination) =>
    set(({ start }) => ({ destination, start: start?.fromGps ? null : start })),
  clear: () => set({ start: null, destination: null }),
}))
