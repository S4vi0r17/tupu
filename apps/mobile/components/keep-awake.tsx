import { useKeepAwake } from 'expo-keep-awake'

/** Mientras está montado, la pantalla no se apaga sola. */
export function KeepAwake() {
  useKeepAwake()
  return null
}
