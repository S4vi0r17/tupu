import { View } from 'react-native'
import { Text } from './text.tsx'

/** El «!» en un bloque de esquinas en escalón. */
export function AlertSign() {
  return (
    <View className="h-9 w-9 items-center justify-center">
      <View className="absolute inset-x-0 inset-y-[9px] bg-accent" />
      <View className="absolute inset-x-[9px] inset-y-0 bg-accent" />
      <Text isNumber className="text-[24px] leading-[28px] font-bold text-accent-foreground">
        !
      </Text>
    </View>
  )
}
