import type { ReactNode } from 'react'
import { View } from 'react-native'

function RouteLine({ children }: { children?: ReactNode }) {
  return (
    <View className="h-2 w-12 flex-row items-center justify-around bg-map-route">{children}</View>
  )
}

export function PlainRouteLine() {
  return <RouteLine />
}

export function RoadRouteLine() {
  return (
    <RouteLine>
      <View className="h-[3px] w-2 bg-map-ground" />
      <View className="h-[3px] w-2 bg-map-ground" />
      <View className="h-[3px] w-2 bg-map-ground" />
    </RouteLine>
  )
}

export function FootwayRouteLine() {
  return (
    <RouteLine>
      <View className="h-1 w-1 rounded-full bg-map-ground" />
      <View className="h-1 w-1 rounded-full bg-map-ground" />
      <View className="h-1 w-1 rounded-full bg-map-ground" />
      <View className="h-1 w-1 rounded-full bg-map-ground" />
    </RouteLine>
  )
}
