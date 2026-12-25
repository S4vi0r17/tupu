import { View } from 'react-native'

const SHAPES = {
  start: 'rounded-full bg-map-rider',
  destination: 'bg-primary',
} as const

export function EndpointMark({ endpoint }: { endpoint: keyof typeof SHAPES }) {
  return <View className={`h-3.5 w-3.5 ${SHAPES[endpoint]}`} />
}
