import type { FilterSpecification, LineLayerSpecification } from '@maplibre/maplibre-react-native'

// Parque Kennedy, hasta que llegue la ubicación
export const LIMA_CENTER: [number, number] = [-77.0297, -12.1219]

// Desde el API y no del tile, que no sabe de carriles pintados (0038)
export const CYCLEWAYS_SOURCE = 'tupu-cycleways'

export const IS_TRACK: FilterSpecification = ['==', ['get', 'kind'], 'track']
export const IS_LANE: FilterSpecification = ['==', ['get', 'kind'], 'lane']
export const IS_SHARED: FilterSpecification = ['==', ['get', 'kind'], 'shared']

type LineWidth = NonNullable<NonNullable<LineLayerSpecification['paint']>['line-width']>

// Píxeles a zoom 10, 14 y 18; MapLibre interpola en medio
function byZoom(at10: number, at14: number, at18: number): LineWidth {
  return ['interpolate', ['linear'], ['zoom'], 10, at10, 14, at14, 18, at18]
}

export const TRACK_WIDTH = byZoom(1.8, 4, 9)
export const CASING_WIDTH = byZoom(3.4, 7, 13)
// Carril y compartida, más finas que la vía propia
export const THIN_WIDTH = byZoom(1.2, 2.8, 6)

export const ROUTE_WIDTH = byZoom(3, 5.5, 11)
export const ROUTE_HALO_WIDTH = byZoom(5, 9, 16)

export const IS_ROUTE: FilterSpecification = ['==', ['get', 'part'], 'route']
export const IS_DONE: FilterSpecification = ['==', ['get', 'part'], 'done']

// Encima de la ruta: rayas entre autos, puntos con peatones (0051)
export const ROUTE_ROAD_MARK_WIDTH = byZoom(1, 1.8, 3.5)
export const ROUTE_ROAD_MARK_DASH: [number, number] = [3, 3.5]
export const ROUTE_FOOTWAY_MARK_WIDTH = byZoom(1.4, 2.6, 5)
// Con punta redonda, un guion casi nulo es un punto
export const ROUTE_FOOTWAY_MARK_DASH: [number, number] = [0.01, 2.2]
export const IS_ROAD: FilterSpecification = ['==', ['get', 'part'], 'road']
export const IS_FOOTWAY: FilterSpecification = ['==', ['get', 'part'], 'footway']

// Los guiones se leen como «sin separación del tráfico»
export const LANE_DASH: [number, number] = [3, 1.5]
export const SHARED_DASH: [number, number] = [1.5, 1.5]
