import { View } from 'react-native'

export function TrackLine() {
  return <View className="h-1 w-6 bg-map-cycleway" />
}

export function LaneLine() {
  return (
    <View className="w-6 flex-row gap-[3px]">
      <View className="h-1 flex-[2] bg-map-cycleway" />
      <View className="h-1 flex-1 bg-map-cycleway" />
    </View>
  )
}

export function SharedLine() {
  return (
    <View className="w-6 flex-row gap-[3px]">
      <View className="h-1 flex-1 bg-map-shared" />
      <View className="h-1 flex-1 bg-map-shared" />
      <View className="h-1 flex-1 bg-map-shared" />
    </View>
  )
}
