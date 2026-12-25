import { View } from 'react-native'
import { CyclewayLegend } from './cycleway-legend.tsx'
import { RouteLegend } from './route-legend.tsx'
import { Sheet } from './sheet.tsx'
import { Text } from './text.tsx'

export function MapLegend({ hasRoute, onClose }: { hasRoute: boolean; onClose: () => void }) {
  if (!hasRoute) {
    return (
      <Sheet title="Tipos de ciclovía" slideLabel="Volver" onSlide={onClose}>
        <CyclewayLegend />
      </Sheet>
    )
  }

  return (
    <Sheet title="Tu ruta" hint="En el mapa y en la franja." slideLabel="Volver" onSlide={onClose}>
      <RouteLegend />
      <View className="gap-3 border-t border-border pt-3">
        <Text variant="title">Tipos de ciclovía</Text>
        <CyclewayLegend />
      </View>
    </Sheet>
  )
}
