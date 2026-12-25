import { View } from 'react-native'
import type { CameraMode } from '../lib/follow-camera.ts'
import { Button } from './button.tsx'
import { CameraModeButton } from './camera-mode-button.tsx'
import { EndpointField } from './endpoint-field.tsx'
import { LegendButton } from './legend-button.tsx'

type HomeControlsProps = {
  mode: CameraMode
  onCycleMode: () => void
  onOpenRides: () => void
  onOpenLegend: () => void
  onPickDestination: () => void
}

export function HomeControls({
  mode,
  onCycleMode,
  onOpenRides,
  onOpenLegend,
  onPickDestination,
}: HomeControlsProps) {
  return (
    <>
      <View className="items-end gap-2.5 self-end">
        <Button label="Mis rutas" onPress={onOpenRides} variant="map" />
        <LegendButton onPress={onOpenLegend} />
        <CameraModeButton mode={mode} onPress={onCycleMode} />
      </View>
      <EndpointField endpoint="destination" value="¿A dónde vas?" onPress={onPickDestination} />
    </>
  )
}
