import { Pressable, View } from 'react-native'
import { Text } from './text.tsx'

type EndpointFieldProps = {
  endpoint: 'start' | 'destination'
  value: string
  onPress: () => void
}

export function EndpointField({ endpoint, value, onPress }: EndpointFieldProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className="min-h-[54px] flex-row items-center gap-3 rounded-md border border-input bg-card px-4"
    >
      <View
        className={`h-3.5 w-3.5 ${endpoint === 'start' ? 'rounded-full bg-map-rider' : 'bg-primary'}`}
      />
      <Text className="text-[17px] font-semibold text-foreground">{value}</Text>
    </Pressable>
  )
}
