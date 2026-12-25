import { View } from 'react-native'
import { Text } from './text.tsx'

export function AlertSign() {
  return (
    <View className="h-9 w-9 items-center justify-center">
      <View className="absolute inset-x-0 inset-y-[9px] bg-accent" />
      <View className="absolute inset-x-[9px] inset-y-0 bg-accent" />
      <Text variant="alertMark" tone="onAccent">
        !
      </Text>
    </View>
  )
}
