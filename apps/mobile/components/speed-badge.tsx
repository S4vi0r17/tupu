import { View } from 'react-native'
import { Text } from './text.tsx'

export function SpeedBadge({ kmh }: { kmh: number | null }) {
  return (
    <View
      accessible
      accessibilityLabel={kmh === null ? 'Sin velocidad' : `${kmh} kilómetros por hora`}
      className="min-h-12 min-w-[84px] items-center rounded-md border border-border bg-card px-4 py-1.5"
    >
      <Text isNumber className="text-[52px] leading-[54px] font-bold text-foreground">
        {kmh ?? '–'}
      </Text>
      <Text className="text-[20px] leading-6 font-semibold text-foreground">km/h</Text>
    </View>
  )
}
