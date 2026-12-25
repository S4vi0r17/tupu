import { View } from 'react-native'
import { Text } from './text.tsx'

export function SlopeMark({ label }: { label: string }) {
  const isDown = label.startsWith('Baja')
  const isFlat = label === 'Plano'

  return (
    <View className="flex-row items-center gap-2">
      <View className={`h-[21px] items-end ${isDown ? 'flex-row-reverse' : 'flex-row'}`}>
        <View className="h-[7px] w-[9px] bg-primary" />
        <View className={`w-[9px] bg-primary ${isFlat ? 'h-[7px]' : 'h-[14px]'}`} />
        <View className={`w-[9px] bg-primary ${isFlat ? 'h-[7px]' : 'h-[21px]'}`} />
      </View>
      <Text className="text-[22px] leading-[26px] font-semibold text-foreground">{label}</Text>
    </View>
  )
}
