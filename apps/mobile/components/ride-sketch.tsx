import type { Point } from '@tupu/geo'
import { useMemo } from 'react'
import { View } from 'react-native'
import { rideSketch } from '../lib/ride-sketch.ts'

const SIZE = 18
const BLOCK_SIZE = 4

export function RideSketch({ path }: { path: Point[] }) {
  const blocks = useMemo(
    () =>
      rideSketch(path, SIZE).flatMap((row, y) =>
        row.flatMap((isPath, x) => (isPath ? [{ x, y }] : [])),
      ),
    [path],
  )

  return (
    <View className="h-[72px] w-[72px]">
      {blocks.map(({ x, y }) => (
        <View
          key={`${x}-${y}`}
          className="absolute h-1 w-1 bg-map-route"
          style={{ left: x * BLOCK_SIZE, top: y * BLOCK_SIZE }}
        />
      ))}
    </View>
  )
}
