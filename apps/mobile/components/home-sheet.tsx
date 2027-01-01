import { useState } from 'react'
import { View } from 'react-native'
import type { CameraMode } from '../lib/follow-camera.ts'
import type { Place } from '../lib/places.ts'
import { Button } from './button.tsx'
import { CameraModeButton } from './camera-mode-button.tsx'
import { LegendButton } from './legend-button.tsx'
import { Sheet } from './sheet.tsx'

type HomeSheetProps = {
  mode: CameraMode
  places: Place[]
  onGoTo: (place: Place) => void
  onCycleMode: () => void
  onOpenLegend: () => void
  onPickOnMap: () => void
  onPasteCoordinates: () => void
  onOpenRides: () => void
}

export function HomeSheet({
  mode,
  places,
  onGoTo,
  onCycleMode,
  onOpenLegend,
  onPickOnMap,
  onPasteCoordinates,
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
            {places.length > 0 ? (
              <View className="flex-row flex-wrap gap-2.5">
                {places.map((place) => (
                  <View key={place.id} className="grow basis-[45%]">
                    <Button label={place.name} onPress={() => onGoTo(place)} />
                  </View>
                ))}
              </View>
            ) : null}
            <Button label="Marcar en el mapa" onPress={onPickOnMap} variant="primary" />
            <View className="flex-row flex-wrap gap-2.5">
              <View className="grow">
                <Button label="Pegar coordenadas" onPress={onPasteCoordinates} />
              </View>
              <View className="grow">
                <Button label="Mis rutas" onPress={onOpenRides} />
              </View>
            </View>
          </>
        )}
      </Sheet>
    </>
  )
}
