import { View } from 'react-native'
import { Button } from './button.tsx'

export function RideHeader({ onEnd }: { onEnd: () => void }) {
  return (
    <View className="absolute inset-x-0 top-0 pt-safe" pointerEvents="box-none">
      <View className="m-3.5 flex-row justify-end" pointerEvents="box-none">
        <Button label="Terminar" onPress={onEnd} variant="map" />
      </View>
    </View>
  )
}
