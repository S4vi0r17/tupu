import { formatDistance, formatDuration } from '@tupu/geo'
import { View } from 'react-native'
import { rideDurationS, type SavedRide } from '../lib/rides.ts'
import { Text } from './text.tsx'

export function RideFigures({ ride }: { ride: SavedRide }) {
  return (
    <View className="flex-row items-end justify-between">
      <Text variant="distance">{formatDistance(ride.distanceM)}</Text>
      <Text variant="label">{formatDuration(rideDurationS(ride))}</Text>
    </View>
  )
}
