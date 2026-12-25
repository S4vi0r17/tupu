import { GeoJSONSource, Layer } from '@maplibre/maplibre-react-native'
import type { CyclewayCollection } from '@tupu/contracts'
import { useColor } from '../lib/color.ts'
import {
  CASING_WIDTH,
  CYCLEWAYS_SOURCE,
  IS_LANE,
  IS_SHARED,
  IS_TRACK,
  LANE_DASH,
  SHARED_DASH,
  THIN_WIDTH,
  TRACK_WIDTH,
} from '../lib/map-layers.ts'
import { FIRST_LABEL_LAYER } from '../lib/map-style.ts'

export function CyclewayLayers({ collection }: { collection: CyclewayCollection }) {
  const casing = useColor('map-ground')
  const cycleway = useColor('map-cycleway')
  const shared = useColor('map-shared')

  return (
    <GeoJSONSource id={CYCLEWAYS_SOURCE} data={collection}>
      <Layer
        id="tupu-shared"
        beforeId={FIRST_LABEL_LAYER}
        type="line"
        source={CYCLEWAYS_SOURCE}
        filter={IS_SHARED}
        layout={{ 'line-cap': 'butt', 'line-join': 'round' }}
        paint={{
          'line-color': shared,
          'line-width': THIN_WIDTH,
          'line-dasharray': SHARED_DASH,
        }}
      />

      <Layer
        id="tupu-lane"
        beforeId={FIRST_LABEL_LAYER}
        type="line"
        source={CYCLEWAYS_SOURCE}
        filter={IS_LANE}
        layout={{ 'line-cap': 'butt', 'line-join': 'round' }}
        paint={{
          'line-color': cycleway,
          'line-width': THIN_WIDTH,
          'line-dasharray': LANE_DASH,
        }}
      />

      <Layer
        id="tupu-track-casing"
        beforeId={FIRST_LABEL_LAYER}
        type="line"
        source={CYCLEWAYS_SOURCE}
        filter={IS_TRACK}
        layout={{ 'line-cap': 'round', 'line-join': 'round' }}
        paint={{ 'line-color': casing, 'line-width': CASING_WIDTH, 'line-opacity': 0.9 }}
      />

      <Layer
        id="tupu-track"
        beforeId={FIRST_LABEL_LAYER}
        type="line"
        source={CYCLEWAYS_SOURCE}
        filter={IS_TRACK}
        layout={{ 'line-cap': 'round', 'line-join': 'round' }}
        paint={{ 'line-color': cycleway, 'line-width': TRACK_WIDTH }}
      />
    </GeoJSONSource>
  )
}
