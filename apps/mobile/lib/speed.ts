import { useEffect, useState } from 'react'
import type { Fix } from './location.ts'

// Peso de la lectura nueva, de 0 a 1: más tiembla, menos va con retraso
const SMOOTHING = 0.4
const STANDING_KMH = 2
const STALE_MS = 5000

export function nextSpeed(previousMps: number | null, readingMps: number): number {
  if (previousMps === null) return readingMps
  return previousMps + (readingMps - previousMps) * SMOOTHING
}

export function speedKmh(speedMps: number): number {
  const kmh = speedMps * 3.6
  return kmh < STANDING_KMH ? 0 : Math.round(kmh)
}

/** En km/h; `null` si el GPS lleva cinco segundos callado. */
export function useSpeed(fix: Fix | null): number | null {
  const [speedMps, setSpeedMps] = useState<number | null>(null)

  useEffect(() => {
    if (!fix) return
    const reading = fix.speedMps
    setSpeedMps((previous) => (reading === null ? null : nextSpeed(previous, reading)))

    const timeout = setTimeout(() => setSpeedMps(null), STALE_MS)
    return () => clearTimeout(timeout)
  }, [fix])

  return speedMps === null ? null : speedKmh(speedMps)
}
