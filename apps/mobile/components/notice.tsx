import { View } from 'react-native'
import { Text } from './text.tsx'

export function Notice({ text }: { text: string }) {
  return (
    <View className="rounded-md bg-accent px-4 py-3" pointerEvents="none">
      <Text className="text-[15px] leading-5 font-semibold text-accent-foreground">{text}</Text>
    </View>
  )
}
