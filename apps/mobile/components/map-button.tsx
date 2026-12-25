import { Pressable } from 'react-native'
import { Text } from './text.tsx'

export function MapButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className="min-h-12 justify-center rounded-md border border-border bg-card px-4"
    >
      <Text className="text-[20px] font-semibold text-foreground">{label}</Text>
    </Pressable>
  )
}
