import { type Point, pathUntil } from '@tupu/geo'
import * as Speech from 'expo-speech'
import { useEffect, useMemo, useRef, useState } from 'react'
import { createGuide, type RideStep } from './guide.ts'
import type { Fix } from './location.ts'
import { createOffRouteWatch } from './off-route.ts'
import { fetchRoute, type PlannedRoute } from './route.ts'
import { lineOf, type RouteLine } from './route-line.ts'

// Solo el idioma: expo-speech no entiende la región y con `es-ES` usaría el del teléfono
const LANGUAGE = 'es'

function say(phrase: string) {
  // Las frases se encolan: sin cortar la anterior, el giro llegaría tarde
  Speech.stop()
  Speech.speak(phrase, { language: LANGUAGE })
}

type RideOptions = {
  isActive: boolean
  planned: PlannedRoute | null
  destination: Point | null
  fix: Fix | null
}

type Ride = {
  /** La planeada, o la última que se recalculó. */
  route: PlannedRoute | null
  /** `null` hasta la primera posición. */
  step: RideStep | null
  doneLine: RouteLine | null
  isRerouting: boolean
}

/** Dice cada giro, mide el avance y busca otra ruta si el ciclista se sale. */
export function useRide({ isActive, planned, destination, fix }: RideOptions): Ride {
  const [rerouted, setRerouted] = useState<PlannedRoute | null>(null)
  const [isRerouting, setIsRerouting] = useState(false)
  const [step, setStep] = useState<RideStep | null>(null)
  const isLost = useRef(false)

  const route = rerouted ?? planned
  const path = route?.path
  const maneuvers = route?.maneuvers
  const ways = route?.ways

  // Aquí y no en la consulta: su caché devolvería una guía que ya dijo sus frases
  const session = useMemo(
    () =>
      isActive && path && maneuvers && ways
        ? { guide: createGuide(path, maneuvers, ways), shouldReroute: createOffRouteWatch() }
        : null,
    [isActive, maneuvers, path, ways],
  )

  useEffect(() => {
    if (!isActive) return
    return () => {
      Speech.stop()
      isLost.current = false
      setRerouted(null)
      setIsRerouting(false)
      setStep(null)
    }
  }, [isActive])

  useEffect(() => {
    if (!session || !fix || !destination) return

    const next = session.guide.next(fix.point)
    setStep(next)
    if (next.phrase) say(next.phrase)

    const isOffRoute = next.progress === null
    if (!isOffRoute) {
      isLost.current = false
      setIsRerouting(false)
    }
    if (!session.shouldReroute({ isOffRoute, accuracyM: fix.accuracyM, atMs: fix.atMs })) return

    if (!isLost.current) say('Te saliste de la ruta. Buscando otra.')
    isLost.current = true
    setIsRerouting(true)

    fetchRoute(fix.point, destination)
      .then((found) => {
        // Volvió solo al trazado, o terminó el paseo, mientras llegaba la respuesta
        if (isLost.current) setRerouted(found)
      })
      // Sin señal queda la ruta vieja: se vuelve a intentar mientras siga fuera
      .catch(() => {})
      .finally(() => setIsRerouting(false))
  }, [destination, fix, session])

  const riddenM = step?.riddenM
  const doneLine = useMemo(
    () => (path && riddenM !== undefined ? lineOf(pathUntil(path, riddenM)) : null),
    [path, riddenM],
  )

  return { route, step, doneLine, isRerouting }
}
