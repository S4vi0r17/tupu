import { useState } from 'react'
import { View } from 'react-native'
import type { CameraMode } from '../lib/follow-camera.ts'
import type { Place } from '../lib/places.ts'
import { Button } from './button.tsx'
import { CameraModeButton } from './camera-mode-button.tsx'
import { LegendButton } from './legend-button.tsx'
import { PlaceTiles } from './place-tiles.tsx'
import { Sheet } from './sheet.tsx'
import { Text } from './text.tsx'

type HomeSheetProps = {
  mode: CameraMode
  places: Place[]
  onGoTo: (place: Place) => void
  onCycleMode: () => void
  onOpenLegend: () => void
  onPickOnMap: () => void
  onAddPlace: () => void
  onOpenRides: () => void
}

export function HomeSheet({
  mode,
  places,
  onGoTo,
  onCycleMode,
  onOpenLegend,
  onPickOnMap,
  onAddPlace,
  onOpenRides,
}: HomeSheetProps) {
  const [isFolded, setIsFolded] = useState(false)

  return (
    <>
      <View className="mx-3.5 gap-2.5 self-end">
        <LegendButton onPress={onOpenLegend} />
        <CameraModeButton mode={mode} onPress={onCycleMode} />
      </View>
      <Sheet
        title="¿A dónde vas?"
        slideLabel={isFolded ? 'Desplegar' : 'Plegar'}
        onSlide={() => setIsFolded((wasFolded) => !wasFolded)}
        isFolded={isFolded}
      >
        {isFolded ? null : (
          <>
            <Button label="Marcar en el mapa" icon="pin" onPress={onPickOnMap} variant="primary" />
            <View className="h-px bg-border" />
            <Text variant="label">Mis lugares</Text>
            <PlaceTiles places={places} onGoTo={onGoTo} onAdd={onAddPlace} />
            <View className="h-px bg-border" />
            <Button label="Mis rutas" icon="rides" onPress={onOpenRides} variant="row" />
          </>
        )}
      </Sheet>
    </>
  )
}
