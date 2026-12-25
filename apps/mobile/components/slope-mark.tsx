import { View } from 'react-native'
import { Text } from './text.tsx'

export function SlopeMark({ label }: { label: string }) {
  const isDown = label.startsWith('Baja')
  const isFlat = label === 'Plano'

  return (
    <View className="flex-row items-center gap-2">
      <View className={`h-[15px] items-end ${isDown ? 'flex-row-reverse' : 'flex-row'}`}>
        <View className="h-[5px] w-[7px] bg-primary" />
        <View className={`w-[7px] bg-primary ${isFlat ? 'h-[5px]' : 'h-[10px]'}`} />
        <View className={`w-[7px] bg-primary ${isFlat ? 'h-[5px]' : 'h-[15px]'}`} />
      </View>
      <Text className="text-[15px] font-semibold text-foreground">{label}</Text>
    </View>
  )
}
