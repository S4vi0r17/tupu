import { View } from 'react-native'

// Como en el mapa: vacío donde se sale, lleno donde se llega
const SHAPES = {
  start: 'border-[3px] border-map-route',
  destination: 'bg-map-route',
} as const

export function EndpointMark({ endpoint }: { endpoint: keyof typeof SHAPES }) {
  return <View className={`h-3.5 w-3.5 rounded-full ${SHAPES[endpoint]}`} />
}
