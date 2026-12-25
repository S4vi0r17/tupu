import { toRadians } from './bearing.ts'
import { distanceMeters } from './distance.ts'
import type { Point } from './point.ts'

const METERS_PER_DEGREE = distanceMeters({ lat: 0, lng: 0 }, { lat: 1, lng: 0 })

type PathPosition = {
  alongM: number
  offsetM: number
}

export function cumulativeMeters(path: readonly Point[]): number[] {
  let total = 0
  return path.map((point, i) => {
    const previous = path[i - 1]
    if (previous) total += distanceMeters(previous, point)
    return total
  })
}

/** El punto más cercano entre `fromM` y `toM`; sin ese límite, una calle de ida y vuelta se confunde. */
export function locateOnPath(
  path: readonly Point[],
  cumulative: readonly number[],
  point: Point,
  fromM: number,
  toM: number,
): PathPosition | null {
  const metersPerLng = METERS_PER_DEGREE * Math.cos(toRadians(point.lat))
  let best: PathPosition | null = null

  for (let i = 1; i < path.length; i++) {
    const [start, end] = [path[i - 1], path[i]]
    const [startM, endM] = [cumulative[i - 1], cumulative[i]]
    if (!start || !end || startM === undefined || endM === undefined) continue
    if (endM < fromM || startM > toM || endM === startM) continue

    // En metros, con el ciclista en el origen: a esta escala la Tierra es plana
    const x = (start.lng - point.lng) * metersPerLng
    const y = (start.lat - point.lat) * METERS_PER_DEGREE
    const dx = (end.lng - start.lng) * metersPerLng
    const dy = (end.lat - start.lat) * METERS_PER_DEGREE

    const nearest = -(x * dx + y * dy) / (dx * dx + dy * dy)
    const lowest = Math.max(0, (fromM - startM) / (endM - startM))
    const highest = Math.min(1, (toM - startM) / (endM - startM))
    const fraction = Math.min(highest, Math.max(lowest, nearest))

    const offsetM = Math.hypot(x + fraction * dx, y + fraction * dy)
    if (!best || offsetM < best.offsetM) {
      best = { alongM: startM + fraction * (endM - startM), offsetM }
    }
  }

  return best
}

/** El tramo ya recorrido, cortado justo en `meters`. */
export function pathUntil(path: readonly Point[], meters: number): Point[] {
  const done: Point[] = []
  let total = 0

  for (const point of path) {
    const previous = done.at(-1)
    const stepM = previous ? distanceMeters(previous, point) : 0
    if (previous && total + stepM >= meters) {
      const fraction = stepM === 0 ? 0 : (meters - total) / stepM
      done.push({
        lat: previous.lat + (point.lat - previous.lat) * fraction,
        lng: previous.lng + (point.lng - previous.lng) * fraction,
      })
      return done
    }
    total += stepM
    done.push(point)
  }

  return done
}
