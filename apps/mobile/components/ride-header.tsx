import { View } from 'react-native'
import { Button } from './button.tsx'
import { SpeedBadge } from './speed-badge.tsx'

export function RideHeader({ kmh, onEnd }: { kmh: number | null; onEnd: () => void }) {
  return (
    <View className="absolute inset-x-0 top-0 pt-safe" pointerEvents="box-none">
      <View className="m-3.5 flex-row items-start justify-between" pointerEvents="box-none">
        <SpeedBadge kmh={kmh} />
        <Button label="Terminar" onPress={onEnd} variant="map" />
      </View>
    </View>
  )
}
