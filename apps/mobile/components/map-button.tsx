import { Tap } from './tap.tsx'
import { Text } from './text.tsx'

export function MapButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Tap
      onPress={onPress}
      className="min-h-12 justify-center rounded-md border border-border bg-card px-4"
    >
      <Text className="text-[20px] font-semibold text-foreground">{label}</Text>
    </Tap>
  )
}
