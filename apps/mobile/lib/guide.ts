import type { Maneuver } from '@tupu/contracts'
import { cumulativeMeters, locateOnPath, type Point } from '@tupu/geo'

// A ojo, para unos 18 km/h: se afinan en la calle
const ALERT_M = 80
const TURN_M = 25
const MIN_ALERT_M = 45
const MISSED_M = 15

const OFF_ROUTE_M = 40

// Primero se busca cerca de la última posición: la ruta puede volver por la misma calle
const LOOK_BACK_M = 30
const LOOK_AHEAD_M = 200

const NOTHING_TO_DO = 'Continúe.'

export type Guide = {
  /** La frase que toca en esa posición, o `null`. Cada una sale una sola vez. */
  next: (point: Point) => string | null
}

function alertPhrase(alert: string, remainingM: number): string {
  const meters = Math.round(remainingM / 10) * 10
  return `En ${meters} metros, ${alert.charAt(0).toLowerCase()}${alert.slice(1)}`
}

export function createGuide(path: readonly Point[], maneuvers: readonly Maneuver[]): Guide {
  const cumulative = cumulativeMeters(path)
  const total = cumulative.at(-1) ?? 0
  const turns = maneuvers
    .filter(({ instruction }) => instruction !== NOTHING_TO_DO)
    .map((maneuver) => ({ ...maneuver, atM: cumulative[maneuver.shapeIndex] ?? total }))

  let riddenM = 0
  let upcoming = 0
  let isAlerted = false

  const advance = () => {
    upcoming += 1
    isAlerted = false
  }

  function locate(point: Point): number | null {
    const from = riddenM - LOOK_BACK_M
    for (const to of [riddenM + LOOK_AHEAD_M, total]) {
      const position = locateOnPath(path, cumulative, point, from, to)
      if (position && position.offsetM <= OFF_ROUTE_M) return position.alongM
    }
    return null
  }

  return {
    next(point) {
      const alongM = locate(point)
      if (alongM === null) return null
      riddenM = alongM

      let turn = turns[upcoming]
      while (turn && alongM - turn.atM > MISSED_M) {
        advance()
        turn = turns[upcoming]
      }
      if (!turn) return null

      const previous = turns[upcoming - 1]
      if (previous && alongM < previous.atM) return null

      const remainingM = turn.atM - alongM
      if (remainingM <= TURN_M) {
        advance()
        return turn.instruction
      }

      if (turn.alert && !isAlerted && remainingM <= ALERT_M && remainingM >= MIN_ALERT_M) {
        isAlerted = true
        return alertPhrase(turn.alert, remainingM)
      }

      return null
    },
  }
}
