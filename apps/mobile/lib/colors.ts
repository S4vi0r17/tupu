import { useUnstableNativeVariable } from 'react-native-css/native'

type ColorToken =
  | 'foreground'
  | 'muted-foreground'
  | 'map-ground'
  | 'map-road'
  | 'map-park'
  | 'map-water'
  | 'map-cycleway'
  | 'map-shared'
  | 'map-route'
  | 'map-rider'

/** Para lo que no acepta clases, como las capas de MapLibre. */
export function useColor(token: ColorToken): string {
  return useUnstableNativeVariable(`--${token}`)
}
