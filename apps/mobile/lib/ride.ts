import type { Point } from '@tupu/geo'
import * as Speech from 'expo-speech'
import { useEffect, useMemo, useState } from 'react'
import { createGuide, type RideStep } from './guide.ts'
import type { PlannedRoute } from './route.ts'

// Solo el idioma: expo-speech no entiende la región y con `es-ES` usaría el del teléfono
const LANGUAGE = 'es'

/** Dice cada giro y devuelve por dónde va el ciclista; `null` hasta la primera posición. */
export function useRide(route: PlannedRoute | null, point: Point | null): RideStep | null {
  const [step, setStep] = useState<RideStep | null>(null)
  const path = route?.path
  const maneuvers = route?.maneuvers

  // Aquí y no en la consulta: su caché devolvería una guía que ya dijo sus frases
  const guide = useMemo(
    () => (path && maneuvers ? createGuide(path, maneuvers) : null),
    [maneuvers, path],
  )

  useEffect(() => {
    if (!guide) return
    return () => {
      Speech.stop()
      setStep(null)
    }
  }, [guide])

  useEffect(() => {
    if (!guide || !point) return

    const next = guide.next(point)
    setStep(next)
    if (!next.phrase) return

    // Las frases se encolan: sin cortar la anterior, el giro llegaría tarde
    Speech.stop()
    Speech.speak(next.phrase, { language: LANGUAGE })
  }, [guide, point])

  return step
}
