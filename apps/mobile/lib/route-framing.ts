import type { CameraRef, LngLatBounds } from '@maplibre/maplibre-react-native'
import { type RefObject, useEffect } from 'react'
import type { CameraMode } from './follow-camera.ts'

// Deja libres los dos puntos arriba y el panel abajo
const PADDING = { top: 190, right: 40, bottom: 385, left: 40 }
const EASE_MS = 600

type RouteFramingOptions = {
  cameraRef: RefObject<CameraRef | null>
  bounds: LngLatBounds | null
  isActive: boolean
  changeMode: (next: CameraMode) => void
}

export function useRouteFraming({ cameraRef, bounds, isActive, changeMode }: RouteFramingOptions) {
  useEffect(() => {
    if (!isActive || !bounds) return
    changeMode('free')
    cameraRef.current?.fitBounds(bounds, { bearing: 0, padding: PADDING, duration: EASE_MS })
  }, [bounds, cameraRef, changeMode, isActive])
}
