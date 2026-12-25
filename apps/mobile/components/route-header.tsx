import { View } from 'react-native'
import { EndpointField } from './endpoint-field.tsx'

type RouteHeaderProps = {
  isStartOnMap: boolean
  onPressStart: () => void
  onPressDestination: () => void
}

export function RouteHeader({ isStartOnMap, onPressStart, onPressDestination }: RouteHeaderProps) {
  return (
    <View className="absolute inset-x-0 top-0 pt-safe" pointerEvents="box-none">
      <View className="m-3.5 gap-2">
        <EndpointField
          endpoint="start"
          value={isStartOnMap ? 'Punto en el mapa' : 'Mi ubicación'}
          onPress={onPressStart}
        />
        <EndpointField
          endpoint="destination"
          value="Destino marcado"
          onPress={onPressDestination}
        />
      </View>
    </View>
  )
}
