import type { CameraRef, LngLatBounds } from '@maplibre/maplibre-react-native'
import { type RefObject, useEffect } from 'react'
import type { CameraMode } from './follow-camera.ts'

// Deja libre la hoja de abajo, con aire: la salida puede estar a unos metros del trazado
const PADDING = { top: 90, right: 40, bottom: 450, left: 40 }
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
