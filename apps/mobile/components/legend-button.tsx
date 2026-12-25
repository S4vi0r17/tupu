import { LaneLine, SharedLine, TrackLine } from './cycleway-lines.tsx'
import { MapIconButton } from './map-icon-button.tsx'

export function LegendButton({ onPress }: { onPress: () => void }) {
  return (
    <MapIconButton accessibilityLabel="Ver los tipos de ciclovía" onPress={onPress}>
      <TrackLine />
      <LaneLine />
      <SharedLine />
    </MapIconButton>
  )
}
