import { useState } from 'react'
import type { RideStep } from './guide.ts'

// Unos 200 m por delante, legibles desde el manubrio (0052)
export const HEADING_ZOOM = 17
// Unos 100 m por delante: se distingue por cuál calle entrar
const TURN_ZOOM = 18
const NEAR_M = 100
// Más que NEAR_M: parado en ese punto, el GPS salta y el mapa iría y vendría
const FAR_M = 120

/** Acerca el mapa al llegar a un cruce y lo aleja al pasarlo. */
export function followZoom(junctionInM: number | null, currentZoom: number): number {
  if (junctionInM === null) return HEADING_ZOOM

  const limitM = currentZoom === TURN_ZOOM ? FAR_M : NEAR_M
  return junctionInM <= limitM ? TURN_ZOOM : HEADING_ZOOM
}

export function useFollowZoom(step: RideStep | null): number {
  const [zoom, setZoom] = useState(HEADING_ZOOM)
  const next = followZoom(step?.progress?.junctionInM ?? null, zoom)
  if (next !== zoom) setZoom(next)

  return next
}
