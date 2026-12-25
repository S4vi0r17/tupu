import { View } from 'react-native'
import { Button } from './button.tsx'
import { LaneLine, SharedLine, TrackLine } from './cycleway-lines.tsx'
import { Panel } from './panel.tsx'
import { Text } from './text.tsx'

const KINDS = [
  { Line: TrackLine, name: 'Vía propia', meaning: 'Separada de los autos' },
  { Line: LaneLine, name: 'Carril pintado', meaning: 'Solo una línea en la pista' },
  { Line: SharedLine, name: 'Compartida', meaning: 'Vas con los autos' },
]

export function MapLegend({ onClose }: { onClose: () => void }) {
  return (
    <Panel title="Tipos de ciclovía">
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
      <Button label="Cerrar" onPress={onClose} />
    </Panel>
  )
}
