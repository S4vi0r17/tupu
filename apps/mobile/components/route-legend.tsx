import { View } from 'react-native'
import { WAY_COLORS } from '../lib/way-colors.ts'
import { FootwayRouteLine, PlainRouteLine, RoadRouteLine } from './route-lines.tsx'
import { Text } from './text.tsx'

const KINDS = [
  { Line: PlainRouteLine, color: WAY_COLORS.cycleway, name: 'Por ciclovía o carril' },
  { Line: RoadRouteLine, color: WAY_COLORS.road, name: 'Entre autos' },
  { Line: FootwayRouteLine, color: WAY_COLORS.footway, name: 'Con peatones' },
]

export function RouteLegend() {
  return (
    <View className="gap-3">
      {KINDS.map(({ Line, color, name }) => (
        <View key={name} className="flex-row items-center gap-3">
          <Line />
          <View className={`h-[18px] w-[18px] ${color}`} />
          <Text variant="field">{name}</Text>
        </View>
      ))}
    </View>
  )
}
