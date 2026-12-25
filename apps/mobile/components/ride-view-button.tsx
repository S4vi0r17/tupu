import { View } from 'react-native'
import { Button } from './button.tsx'

type RideViewButtonProps = {
  isFollowing: boolean
  onReturn: () => void
  onShowRoute: () => void
}

export function RideViewButton({ isFollowing, onReturn, onShowRoute }: RideViewButtonProps) {
  return (
    <View className="self-end">
      {isFollowing ? (
        <Button label="Ver toda la ruta" onPress={onShowRoute} variant="map" />
      ) : (
        <Button label="Volver a mí" onPress={onReturn} variant="map" />
      )}
    </View>
  )
}
