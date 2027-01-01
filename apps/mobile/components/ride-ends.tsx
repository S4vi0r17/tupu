import { formatClock } from '@tupu/geo'
import { View } from 'react-native'
import { EndpointMark } from './endpoint-mark.tsx'
import { Text } from './text.tsx'

type RideEnd = { placeName: string | null; atMs: number }

export function RideEnds({ start, end }: { start: RideEnd; end: RideEnd }) {
  return (
    <View className="gap-2">
      <RideEndRow endpoint="start" label={start.placeName ?? 'Salida'} atMs={start.atMs} />
      <RideEndRow endpoint="destination" label={end.placeName ?? 'Llegada'} atMs={end.atMs} />
    </View>
  )
}

type RideEndRowProps = { endpoint: 'start' | 'destination'; label: string; atMs: number }

function RideEndRow({ endpoint, label, atMs }: RideEndRowProps) {
  return (
    <View accessible className="flex-row items-center gap-3">
      <EndpointMark endpoint={endpoint} />
      <View className="flex-1">
        <Text variant="label">{label}</Text>
      </View>
      <Text variant="body">{formatClock(new Date(atMs))}</Text>
    </View>
  )
}
