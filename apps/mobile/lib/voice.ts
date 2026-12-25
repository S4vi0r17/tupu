import type { Point } from '@tupu/geo'
import * as Speech from 'expo-speech'
import { useEffect, useMemo } from 'react'
import { createGuide } from './guide.ts'
import type { PlannedRoute } from './route.ts'

// Solo el idioma: expo-speech no entiende la región y con `es-ES` usaría el del teléfono
const LANGUAGE = 'es'

export function useVoice(route: PlannedRoute | null, point: Point | null): void {
  const path = route?.path
  const maneuvers = route?.maneuvers

  // Aquí y no en la consulta: su caché devolvería una guía que ya dijo sus frases
  const guide = useMemo(
    () => (path && maneuvers ? createGuide(path, maneuvers) : null),
    [maneuvers, path],
  )

  useEffect(() => {
    if (!guide || !point) return

    const phrase = guide.next(point)
    if (!phrase) return

    // Las frases se encolan: sin cortar la anterior, el giro llegaría tarde
    Speech.stop()
    Speech.speak(phrase, { language: LANGUAGE })
  }, [guide, point])

  useEffect(() => {
    if (!guide) return
    return () => {
      Speech.stop()
    }
  }, [guide])
}
