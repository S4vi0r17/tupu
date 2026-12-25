import { View } from 'react-native'
import { WAY_COLORS } from '../lib/way-colors.ts'
import { summarizeWays, type Way } from '../lib/ways.ts'
import { LegendIcon } from './legend-icon.tsx'
import { Tap } from './tap.tsx'
import { Text } from './text.tsx'

export function WayStrip({ ways, onPress }: { ways: Way[]; onPress: () => void }) {
  const summary = summarizeWays(ways)
  if (!summary) return null

  return (
    <Tap
      onPress={onPress}
      accessibilityHint="Explica los colores y las marcas de la ruta"
      className="gap-1.5"
    >
      <View className="h-[18px] flex-row">
        {ways.map(({ kind, startM, endM }) => (
          <View key={startM} style={{ flex: endM - startM }} className={WAY_COLORS[kind]} />
        ))}
      </View>
      <View className="flex-row items-center gap-3">
        <View className="flex-1">
          <Text variant="body">{summary}</Text>
        </View>
        <LegendIcon />
      </View>
    </Tap>
  )
}
