import type { WayKind } from '@tupu/contracts'
import { View } from 'react-native'
import { summarizeWays, type Way } from '../lib/ways.ts'
import { Text } from './text.tsx'

const COLOR: Record<WayKind, string> = {
  cycleway: 'bg-map-cycleway',
  lane: 'bg-map-cycleway',
  road: 'bg-map-shared',
  footway: 'bg-border',
}

export function WayStrip({ ways }: { ways: Way[] }) {
  const summary = summarizeWays(ways)
  if (!summary) return null

  return (
    <View className="gap-1.5">
      <View className="h-[18px] flex-row">
        {ways.map(({ kind, startM, endM }) => (
          <View key={startM} style={{ flex: endM - startM }} className={COLOR[kind]} />
        ))}
      </View>
      <Text variant="body">{summary}</Text>
    </View>
  )
}
