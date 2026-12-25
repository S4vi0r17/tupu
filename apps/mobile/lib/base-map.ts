import { useMemo } from 'react'
import { useColor } from './colors.ts'
import { mapStyle } from './map-style.ts'

export function useBaseMap() {
  const ground = useColor('map-ground')
  const road = useColor('map-road')
  const park = useColor('map-park')
  const water = useColor('map-water')
  const label = useColor('muted-foreground')

  return useMemo(
    () => mapStyle({ ground, road, park, water, label }),
    [ground, road, park, water, label],
  )
}
