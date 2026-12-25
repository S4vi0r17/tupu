import { GeoJSONSource, Layer } from '@maplibre/maplibre-react-native'
import type { Point } from '@tupu/geo'
import { useMemo } from 'react'
import { useColor } from '../lib/colors.ts'
import { ROUTE_HALO_WIDTH, ROUTE_WIDTH } from '../lib/map.ts'
import { FIRST_LABEL_LAYER } from '../lib/map-style.ts'
import type { RouteLine } from '../lib/route-line.ts'

const ROUTE_SOURCE = 'tupu-route'
const DONE_SOURCE = 'tupu-route-done'
const ENDPOINTS_SOURCE = 'tupu-route-endpoints'

type Role = 'start' | 'destination'

function endpoint(role: Role, { lat, lng }: Point) {
  return {
    type: 'Feature' as const,
    properties: { role },
    geometry: { type: 'Point' as const, coordinates: [lng, lat] },
  }
}

type RouteLayersProps = {
  line: RouteLine | null
  /** Lo ya recorrido, encima y apagado. */
  doneLine: RouteLine | null
  start: Point | null
  destination: Point | null
}

export function RouteLayers({ line, doneLine, start, destination }: RouteLayersProps) {
  const route = useColor('map-route')
  const done = useColor('map-done')
  const casing = useColor('map-ground')

  const endpoints = useMemo(() => {
    const marks: [Role, Point | null][] = [
      ['start', start],
      ['destination', destination],
    ]
    return {
      type: 'FeatureCollection' as const,
      features: marks.flatMap(([role, point]) => (point ? [endpoint(role, point)] : [])),
    }
  }, [start, destination])

  return (
    <>
      {line ? (
        <GeoJSONSource id={ROUTE_SOURCE} data={line}>
          <Layer
            id="tupu-route-halo"
            beforeId={FIRST_LABEL_LAYER}
            type="line"
            source={ROUTE_SOURCE}
            layout={{ 'line-cap': 'round', 'line-join': 'round' }}
            paint={{ 'line-color': casing, 'line-width': ROUTE_HALO_WIDTH }}
          />
          <Layer
            id="tupu-route-line"
            beforeId={FIRST_LABEL_LAYER}
            type="line"
            source={ROUTE_SOURCE}
            layout={{ 'line-cap': 'round', 'line-join': 'round' }}
            paint={{ 'line-color': route, 'line-width': ROUTE_WIDTH }}
          />
        </GeoJSONSource>
      ) : null}

      {doneLine ? (
        <GeoJSONSource id={DONE_SOURCE} data={doneLine}>
          <Layer
            id="tupu-route-done-line"
            beforeId={FIRST_LABEL_LAYER}
            type="line"
            source={DONE_SOURCE}
            layout={{ 'line-cap': 'round', 'line-join': 'round' }}
            paint={{ 'line-color': done, 'line-width': ROUTE_WIDTH }}
          />
        </GeoJSONSource>
      ) : null}

      <GeoJSONSource id={ENDPOINTS_SOURCE} data={endpoints}>
        <Layer
          id="tupu-route-endpoints"
          type="circle"
          source={ENDPOINTS_SOURCE}
          paint={{
            'circle-radius': 7,
            'circle-color': ['match', ['get', 'role'], 'start', casing, route],
            'circle-stroke-width': 3,
            'circle-stroke-color': ['match', ['get', 'role'], 'start', route, casing],
            'circle-pitch-alignment': 'map',
          }}
        />
      </GeoJSONSource>
    </>
  )
}
