import { formatClock } from '@tupu/geo'
import { useMemo } from 'react'
import { View } from 'react-native'
import { db } from '../lib/db.ts'
import { formatDay } from '../lib/ride-date.ts'
import { ridePath, type SavedRide } from '../lib/rides.ts'
import { RideFigures } from './ride-figures.tsx'
import { RideSketch } from './ride-sketch.tsx'
import { Tap } from './tap.tsx'
import { Text } from './text.tsx'

export function RideRow({ ride, onPress }: { ride: SavedRide; onPress: () => void }) {
  const path = useMemo(() => ridePath(db, ride.id), [ride.id])

  return (
    <Tap
      onPress={onPress}
      accessibilityHint="Abre su mapa"
      className="flex-row items-center gap-4 rounded-md border border-border bg-card p-4"
    >
      <RideSketch path={path} />
      <View className="flex-1 gap-1">
        <Text variant="help" tone="muted">
          {formatDay(ride.startedAt)}, {formatClock(new Date(ride.startedAt))}
        </Text>
        <RideFigures ride={ride} />
      </View>
    </Tap>
  )
}
