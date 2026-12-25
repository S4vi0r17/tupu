import { Pressable, View } from 'react-native'
import type { CameraMode } from '../lib/camera.ts'

// Lo que hará el toque, no el modo actual
const NEXT_ACTION_LABEL: Record<CameraMode, string> = {
  free: 'Centrar el mapa en tu posición',
  follow: 'Girar el mapa hacia donde miras',
  'follow-heading': 'Dejar de seguir tu posición',
}

function ModeIcon({ mode }: { mode: CameraMode }) {
  if (mode === 'follow-heading') {
    // Triángulo hecho con bordes: React Native no dibuja polígonos
    return (
      <View className="h-0 w-0 border-r-[7px] border-b-[13px] border-l-[7px] border-r-transparent border-l-transparent border-b-map-rider" />
    )
  }

  if (mode === 'follow') {
    return (
      <View className="h-4.5 w-4.5 items-center justify-center rounded-full border-2 border-map-rider">
        <View className="h-1.5 w-1.5 rounded-full bg-map-rider" />
      </View>
    )
  }

  return <View className="h-4.5 w-4.5 rounded-full border-2 border-foreground" />
}

type CameraModeButtonProps = {
  mode: CameraMode
  onPress: () => void
}

export function CameraModeButton({ mode, onPress }: CameraModeButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={NEXT_ACTION_LABEL[mode]}
      onPress={onPress}
    >
      <View className="h-12 w-12 items-center justify-center rounded-md border border-border bg-card">
        {/* Sin `key`, el círculo hereda los bordes transparentes del triángulo */}
        <ModeIcon key={mode} mode={mode} />
      </View>
    </Pressable>
  )
}
