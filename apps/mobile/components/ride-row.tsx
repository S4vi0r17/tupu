import { formatClock } from '@tupu/geo'
import { formatDay } from '../lib/ride-date.ts'
import type { SavedRide } from '../lib/rides.ts'
import { RideFigures } from './ride-figures.tsx'
import { Tap } from './tap.tsx'
import { Text } from './text.tsx'

export function RideRow({ ride, onPress }: { ride: SavedRide; onPress: () => void }) {
  return (
    <Tap onPress={onPress} className="gap-1 rounded-md border border-border bg-card p-4">
      <Text variant="help" tone="muted">
        {formatDay(ride.startedAt)}, {formatClock(new Date(ride.startedAt))}
      </Text>
      <RideFigures ride={ride} />
    </Tap>
  )
}
