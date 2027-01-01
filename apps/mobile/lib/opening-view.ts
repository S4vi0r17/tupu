import { useState } from 'react'
import { FOLLOW_ZOOM } from './follow-camera.ts'
import { useHasWaited } from './has-waited.ts'
import type { CurrentLocation } from './location.ts'

type OpeningView = { center: [number, number]; zoom: number }

// La ciudad entera, cuando no se sabe dónde está el ciclista
const LIMA: OpeningView = { center: [-77.03, -12.06], zoom: 11 }

// Con el GPS apagado o bajo techo, la primera posición puede no llegar nunca
const LIMIT_MS = 8_000

// `null` mientras se busca: el mapa espera para no abrir en un lugar y saltar a otro
export function useOpeningView({ permission, lastPoint, fix }: CurrentLocation) {
  const [view, setView] = useState<OpeningView | null>(null)
  const isLate = useHasWaited(LIMIT_MS, permission === 'granted')

  if (view) return view

  const point = lastPoint ?? fix?.point
  const next = point
    ? { center: [point.lng, point.lat] as [number, number], zoom: FOLLOW_ZOOM }
    : null
  if (next) setView(next)
  else if (permission === 'denied' || isLate) setView(LIMA)
  return next
}
