import type { LngLatBounds } from '@maplibre/maplibre-react-native'
import type { RouteWay } from '@tupu/contracts'
import type { Point } from '@tupu/geo'

export type RouteLine = {
  type: 'Feature'
  properties: Record<string, never>
  geometry: { type: 'LineString'; coordinates: [number, number][] }
}

export function lineOf(path: readonly Point[]): RouteLine {
  return {
    type: 'Feature',
    properties: {},
    geometry: { type: 'LineString', coordinates: path.map(({ lat, lng }) => [lng, lat]) },
  }
}

// Unos 200 m. Con un área de cero, MapLibre se acerca sin fin y agota la memoria
const MIN_SPAN_DEGREES = 0.002

export function boundsOf(path: readonly Point[]): LngLatBounds {
  let [west, south, east, north] = [180, 90, -180, -90]
  for (const { lat, lng } of path) {
    west = Math.min(west, lng)
    east = Math.max(east, lng)
    south = Math.min(south, lat)
    north = Math.max(north, lat)
  }
  const padLng = Math.max(0, MIN_SPAN_DEGREES - (east - west)) / 2
  const padLat = Math.max(0, MIN_SPAN_DEGREES - (north - south)) / 2
  return [west - padLng, south - padLat, east + padLng, north + padLat]
}

export function wayMarksOf(path: readonly Point[], ways: readonly RouteWay[]) {
  return {
    type: 'FeatureCollection' as const,
    features: ways
      .filter(({ kind }) => kind === 'road' || kind === 'footway')
      .map(({ kind, startIndex, endIndex }) => ({
        ...lineOf(path.slice(startIndex, endIndex + 1)),
        properties: { part: kind },
      })),
  }
}

export type WayMarks = ReturnType<typeof wayMarksOf>
