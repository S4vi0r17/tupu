import { formatClock } from '@tupu/geo'
import { useMemo } from 'react'
import { View } from 'react-native'
import { db } from '../lib/db.ts'
import { type Place, placeNear, rideTitle } from '../lib/places.ts'
import { formatDay } from '../lib/ride-date.ts'
import { ridePath, type SavedRide } from '../lib/rides.ts'
import { RideFigures } from './ride-figures.tsx'
import { RideSketch } from './ride-sketch.tsx'
import { Tap } from './tap.tsx'
import { Text } from './text.tsx'

type RideRowProps = { ride: SavedRide; places: Place[]; onPress: () => void }

export function RideRow({ ride, places, onPress }: RideRowProps) {
  const path = useMemo(() => ridePath(db, ride.id), [ride.id])
  const [start, end] = [path[0], path.at(-1)]
  const title = start && end ? rideTitle(placeNear(places, start), placeNear(places, end)) : null

  return (
    <Tap
      onPress={onPress}
      accessibilityHint="Abre su mapa"
      className="flex-row items-center gap-4 rounded-md border border-border bg-card p-4"
    >
      <RideSketch path={path} />
      <View className="flex-1 gap-1">
        {title ? <Text variant="label">{title}</Text> : null}
        <Text variant="help" tone="muted">
          {formatDay(ride.startedAt)}, {formatClock(new Date(ride.startedAt))}
        </Text>
        <RideFigures ride={ride} />
      </View>
    </Tap>
  )
}
