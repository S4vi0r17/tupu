import { View } from 'react-native'
import { Text } from './text.tsx'

export function MapLegend() {
  return (
    <View className="m-3.5 gap-2.5 self-start rounded-md border border-border bg-card px-4 py-3">
      <Text className="text-[17px] font-bold text-foreground">tupu</Text>

      <View className="gap-1.5">
        <View className="flex-row items-center gap-2">
          <View className="h-1 w-5 bg-map-cycleway" />
          <Text className="text-[15px] text-foreground">vía propia</Text>
        </View>
        <View className="flex-row items-center gap-2">
          <View className="w-5 flex-row gap-[3px]">
            <View className="h-1 flex-[2] bg-map-cycleway" />
            <View className="h-1 flex-1 bg-map-cycleway" />
          </View>
          <Text className="text-[15px] text-foreground">carril pintado</Text>
        </View>
        <View className="flex-row items-center gap-2">
          <View className="w-5 flex-row gap-[3px]">
            <View className="h-1 flex-1 bg-map-shared" />
            <View className="h-1 flex-1 bg-map-shared" />
          </View>
          <Text className="text-[15px] text-foreground">compartida con autos</Text>
        </View>
      </View>
    </View>
  )
}
