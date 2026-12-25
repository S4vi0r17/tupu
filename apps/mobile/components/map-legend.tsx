import { Pressable, View } from 'react-native'
import { Button } from './button.tsx'
import { Panel } from './panel.tsx'
import { Text } from './text.tsx'

function TrackLine() {
  return <View className="h-1 w-6 bg-map-cycleway" />
}

function LaneLine() {
  return (
    <View className="w-6 flex-row gap-[3px]">
      <View className="h-1 flex-[2] bg-map-cycleway" />
      <View className="h-1 flex-1 bg-map-cycleway" />
    </View>
  )
}

function SharedLine() {
  return (
    <View className="w-6 flex-row gap-[3px]">
      <View className="h-1 flex-1 bg-map-shared" />
      <View className="h-1 flex-1 bg-map-shared" />
      <View className="h-1 flex-1 bg-map-shared" />
    </View>
  )
}

export function LegendButton({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Ver los tipos de ciclovía"
      onPress={onPress}
      className="h-12 w-12 items-center justify-center gap-1.5 rounded-md border border-border bg-card"
    >
      <TrackLine />
      <LaneLine />
      <SharedLine />
    </Pressable>
  )
}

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
            <Text className="text-[16px] font-semibold text-foreground">{name}</Text>
            <Text className="text-[15px] text-muted-foreground">{meaning}</Text>
          </View>
        </View>
      ))}
      <Button label="Cerrar" onPress={onClose} />
    </Panel>
  )
}
