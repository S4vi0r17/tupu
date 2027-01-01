import { View } from 'react-native'
import { EndpointMark } from './endpoint-mark.tsx'
import { Tap } from './tap.tsx'
import { Text } from './text.tsx'

const ROW = 'min-h-12 flex-row items-center gap-3'

type RouteEndpointsProps = {
  isStartOnMap: boolean
  destinationName: string | null
  onPressStart: () => void
  onPressDestination: () => void
}

export function RouteEndpoints({
  isStartOnMap,
  destinationName,
  onPressStart,
  onPressDestination,
}: RouteEndpointsProps) {
  return (
    <View className="-my-2">
      <Tap onPress={onPressStart} accessibilityHint="Cambia la salida" className={ROW}>
        <EndpointMark endpoint="start" />
        <Text variant="field">{isStartOnMap ? 'Punto en el mapa' : 'Mi ubicación'}</Text>
      </Tap>
      <Tap onPress={onPressDestination} accessibilityHint="Cambia el destino" className={ROW}>
        <EndpointMark endpoint="destination" />
        <Text variant="field">{destinationName ?? 'Destino marcado'}</Text>
      </Tap>
      <View className="absolute inset-y-0 left-[5px] justify-center gap-1" pointerEvents="none">
        <View className="h-1 w-1 bg-input" />
        <View className="h-1 w-1 bg-input" />
        <View className="h-1 w-1 bg-input" />
      </View>
    </View>
  )
}
