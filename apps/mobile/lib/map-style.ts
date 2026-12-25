import type {
  FilterSpecification,
  LineLayerSpecification,
  StyleSpecification,
} from '@maplibre/maplibre-react-native'

// Cambiar de proveedor de tiles es cambiar estas dos direcciones (0016)
const TILES_URL = 'https://tiles.openfreemap.org/planet'
const GLYPHS_URL = 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf'

// Las líneas van debajo: encima taparían el nombre de su avenida
export const FIRST_LABEL_LAYER = 'road-name'

const SOURCE = 'openmaptiles'
const FONT = ['Noto Sans Regular']

export type MapStyleColors = {
  ground: string
  road: string
  park: string
  water: string
  label: string
}

function road(
  id: string,
  classes: string[],
  color: string,
  minzoom: number,
  [at12, at15, at18]: [number, number, number],
): LineLayerSpecification {
  return {
    id,
    type: 'line',
    source: SOURCE,
    'source-layer': 'transportation',
    minzoom,
    filter: ['match', ['get', 'class'], classes, true, false],
    layout: { 'line-cap': 'round', 'line-join': 'round' },
    paint: {
      'line-color': color,
      'line-width': ['interpolate', ['exponential', 1.4], ['zoom'], 12, at12, 15, at15, 18, at18],
    },
  }
}

export function mapStyle({ ground, road: roadColor, park, water, label }: MapStyleColors) {
  const text = { 'text-color': label, 'text-halo-color': ground, 'text-halo-width': 1.5 }
  const isGreen: FilterSpecification = ['match', ['get', 'class'], ['wood', 'grass'], true, false]

  const style: StyleSpecification = {
    version: 8,
    glyphs: GLYPHS_URL,
    sources: { [SOURCE]: { type: 'vector', url: TILES_URL } },
    layers: [
      { id: 'ground', type: 'background', paint: { 'background-color': ground } },
      {
        id: 'green',
        type: 'fill',
        source: SOURCE,
        'source-layer': 'landcover',
        filter: isGreen,
        paint: { 'fill-color': park },
      },
      {
        id: 'park',
        type: 'fill',
        source: SOURCE,
        'source-layer': 'park',
        paint: { 'fill-color': park },
      },
      {
        id: 'water',
        type: 'fill',
        source: SOURCE,
        'source-layer': 'water',
        paint: { 'fill-color': water },
      },
      {
        id: 'waterway',
        type: 'line',
        source: SOURCE,
        'source-layer': 'waterway',
        paint: { 'line-color': water, 'line-width': 2 },
      },
      road('road-path', ['path', 'pedestrian', 'service', 'track'], roadColor, 14, [0.5, 1.5, 6]),
      road('road-minor', ['minor'], roadColor, 12, [0.6, 4, 18]),
      road('road-medium', ['secondary', 'tertiary'], roadColor, 9, [2, 7, 26]),
      road('road-major', ['motorway', 'trunk', 'primary'], roadColor, 5, [3, 9, 32]),
      {
        id: FIRST_LABEL_LAYER,
        type: 'symbol',
        source: SOURCE,
        'source-layer': 'transportation_name',
        minzoom: 13,
        layout: {
          'symbol-placement': 'line',
          'text-field': ['get', 'name'],
          'text-font': FONT,
          'text-size': ['interpolate', ['linear'], ['zoom'], 13, 12, 16, 14, 17, 20],
        },
        paint: text,
      },
      {
        id: 'place-name',
        type: 'symbol',
        source: SOURCE,
        'source-layer': 'place',
        maxzoom: 15,
        layout: {
          'text-field': ['get', 'name'],
          'text-font': FONT,
          'text-size': ['match', ['get', 'class'], 'city', 18, 14],
          'text-max-width': 8,
        },
        paint: text,
      },
    ],
  }

  return style
}
