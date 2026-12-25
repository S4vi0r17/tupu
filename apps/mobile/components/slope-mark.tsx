import { View } from 'react-native'
import { slopeLabel } from '../lib/elevation.ts'
import { Text } from './text.tsx'

export function SlopeMark({ percent }: { percent: number }) {
  const isDown = percent < 0
  const isFlat = percent === 0

  return (
    <View className="flex-row items-center gap-2">
      <View className={`h-[21px] items-end ${isDown ? 'flex-row-reverse' : 'flex-row'}`}>
        <View className="h-[7px] w-[9px] bg-primary" />
        <View className={`w-[9px] bg-primary ${isFlat ? 'h-[7px]' : 'h-[14px]'}`} />
        <View className={`w-[9px] bg-primary ${isFlat ? 'h-[7px]' : 'h-[21px]'}`} />
      </View>
      <Text variant="upcoming">{slopeLabel(percent)}</Text>
    </View>
  )
}
