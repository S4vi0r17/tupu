import type { Point } from '@tupu/geo'
import * as Speech from 'expo-speech'
import { useEffect, useMemo } from 'react'
import { createGuide } from './guide.ts'
import type { RoutePlan } from './route.ts'

// Solo el idioma: expo-speech no entiende la región y con `es-ES` usaría el del teléfono
const LANGUAGE = 'es'

/** Dice cada giro mientras la app está abierta. */
export function useVoice(plan: RoutePlan, point: Point | null): void {
  const path = plan.status === 'ready' ? plan.path : null
  const maneuvers = plan.status === 'ready' ? plan.maneuvers : null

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
