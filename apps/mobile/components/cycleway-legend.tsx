import { View } from 'react-native'
import { LaneLine, SharedLine, TrackLine } from './cycleway-lines.tsx'
import { Text } from './text.tsx'

const KINDS = [
  { Line: TrackLine, name: 'Vía propia', meaning: 'Separada de los autos' },
  { Line: LaneLine, name: 'Carril pintado', meaning: 'Solo una línea en la pista' },
  { Line: SharedLine, name: 'Compartida', meaning: 'Vas con los autos' },
]

export function CyclewayLegend() {
  return (
    <View className="gap-3">
      {KINDS.map(({ Line, name, meaning }) => (
        <View key={name} className="flex-row items-center gap-3">
          <Line />
          <View>
            <Text variant="field">{name}</Text>
            <Text variant="help" tone="muted">
              {meaning}
            </Text>
          </View>
        </View>
      ))}
    </View>
  )
}
