import { View } from 'react-native'
import { LaneLine, SharedLine, TrackLine } from './cycleway-lines.tsx'

export function LegendIcon() {
  return (
    <View className="gap-1.5">
      <TrackLine />
      <LaneLine />
      <SharedLine />
    </View>
  )
}
