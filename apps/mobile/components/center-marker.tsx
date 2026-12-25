import { View } from 'react-native'

// El margen de abajo compensa el alto: la punta queda en el centro exacto del mapa
export function CenterMarker() {
  return (
    <View className="absolute inset-0 items-center justify-center" pointerEvents="none">
      <View className="mb-[44px] h-[44px] items-center">
        <View className="h-8 w-8 items-center justify-center rounded-md border border-input bg-card">
          <View className="h-4 w-4 bg-primary" />
        </View>
        <View className="h-3 w-1 bg-foreground" />
      </View>
    </View>
  )
}
