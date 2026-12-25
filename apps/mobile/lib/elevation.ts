import { ELEVATION_INTERVAL_M } from '@tupu/contracts'

const LEVELS = 8
// Con menos desnivel, una ruta plana se vería como una sierra
const MIN_RANGE_M = 40
const CLIMB_M = 4

/** `Sube 2 %`, `Baja 1 %` o `Plano`, en los 90 m alrededor; `null` sin altitud. */
export function slopeLabel(elevationM: readonly number[], riddenM: number): string | null {
  const index = Math.floor(riddenM / ELEVATION_INTERVAL_M)
  const from = Math.max(0, index - 1)
  const to = Math.min(elevationM.length - 1, index + 2)
  const [start, end] = [elevationM[from], elevationM[to]]
  if (start === undefined || end === undefined || to <= from) return null

  const percent = Math.round(((end - start) / ((to - from) * ELEVATION_INTERVAL_M)) * 100)
  if (percent === 0) return 'Plano'
  return `${percent > 0 ? 'Sube' : 'Baja'} ${Math.abs(percent)} %`
}

export type ReliefColumn = { level: number; isClimb: boolean }

/** El relieve en columnas de 1 a 8 bloques. */
export function reliefColumns(elevationM: readonly number[], count: number): ReliefColumn[] {
  const lowest = Math.min(...elevationM)
  const range = Math.max(MIN_RANGE_M, Math.max(...elevationM) - lowest)
  const samples = Array.from(
    { length: count },
    (_, i) => elevationM[Math.round((i * (elevationM.length - 1)) / (count - 1))] ?? lowest,
  )

  return samples.map((height, i) => ({
    level: 1 + Math.round(((height - lowest) / range) * (LEVELS - 1)),
    isClimb: height - (samples[i - 1] ?? height) > CLIMB_M,
  }))
}
