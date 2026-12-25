import { View } from 'react-native'
import { Button } from './button.tsx'
import { CyclewayLegend } from './cycleway-legend.tsx'
import { Panel } from './panel.tsx'
import { RouteLegend } from './route-legend.tsx'
import { Text } from './text.tsx'

export function MapLegend({ hasRoute, onClose }: { hasRoute: boolean; onClose: () => void }) {
  const close = <Button label="Cerrar" onPress={onClose} />

  if (!hasRoute) {
    return (
      <Panel title="Tipos de ciclovía">
        <CyclewayLegend />
        {close}
      </Panel>
    )
  }

  return (
    <Panel title="Tu ruta" hint="En el mapa y en la franja.">
      <RouteLegend />
      <View className="gap-3 border-t border-border pt-3">
        <Text variant="title">Tipos de ciclovía</Text>
        <CyclewayLegend />
      </View>
      {close}
    </Panel>
  )
}
