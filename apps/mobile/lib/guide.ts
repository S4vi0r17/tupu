import type { Maneuver } from '@tupu/contracts'
import { cumulativeMeters, locateOnPath, type Point } from '@tupu/geo'
import { isExposed, type Way } from './ways.ts'

// A ojo, para unos 18 km/h: se afinan en la calle
const ALERT_M = 80
const TURN_M = 25
const MIN_ALERT_M = 45
const MISSED_M = 15

const OFF_ROUTE_M = 40

// Primero se busca cerca de la última posición: la ruta puede volver por la misma calle
const LOOK_BACK_M = 30
const LOOK_AHEAD_M = 200

const MIN_EXPOSED_M = 100
// Más cerca que esto de un giro, se dice en la misma frase
const SAME_PLACE_M = 30

const NOTHING_TO_DO = 'Continúe.'

type RideProgress = {
  /** El giro que viene: sigue siendo este hasta pasarlo, aunque la voz ya lo haya dicho. */
  turn: Maneuver
  turnInM: number
  /** Hasta el próximo lugar donde no se sigue derecho; `null` si no queda ninguno. */
  junctionInM: number | null
  remainingM: number
  /** De 0 a 1. */
  fraction: number
  hasArrived: boolean
}

export type RideStep = {
  /** La frase que toca en esa posición, o `null`. Cada una sale una sola vez. */
  phrase: string | null
  /** Fuera de la ruta, hasta donde se siguió. */
  riddenM: number
  /** `null` fuera de la ruta. */
  progress: RideProgress | null
}

export type Guide = {
  next: (point: Point) => RideStep
}

const inTens = (meters: number) => Math.round(meters / 10) * 10

function exposedPhrase({ kind, startM, endM }: Way): string {
  const length = `${inTens(endM - startM)} metros`
  return kind === 'road'
    ? `vas entre autos, ${length}.`
    : `vas con peatones, ${length}: ve despacio.`
}

function alertPhrase(alert: string, remainingM: number): string {
  return `En ${inTens(remainingM)} metros, ${alert.charAt(0).toLowerCase()}${alert.slice(1)}`
}

export function createGuide(
  path: readonly Point[],
  maneuvers: readonly Maneuver[],
  ways: readonly Way[] = [],
): Guide {
  const cumulative = cumulativeMeters(path)
  const total = cumulative.at(-1) ?? 0
  const turns = maneuvers
    .filter(({ instruction }) => instruction !== NOTHING_TO_DO)
    .map((maneuver) => ({ maneuver, atM: cumulative[maneuver.shapeIndex] ?? total }))

  const pending = ways.filter((way) => isExposed(way) && way.endM - way.startM >= MIN_EXPOSED_M)

  /** El aviso de vía que toca decir junto a ese giro. */
  function takeWayNote(atM: number): string {
    const index = pending.findIndex(({ startM }) => Math.abs(startM - atM) <= SAME_PLACE_M)
    const [way] = index === -1 ? [] : pending.splice(index, 1)
    if (!way) return ''

    const phrase = exposedPhrase(way)
    return atM === 0 ? ` V${phrase.slice(1)}` : ` Desde ahí ${phrase}`
  }

  function wayPhraseAt(alongM: number): string | null {
    const index = pending.findIndex(({ startM }) => {
      const aheadM = startM - alongM
      const isWithTurn = turns.some(({ atM }) => Math.abs(startM - atM) <= SAME_PLACE_M)
      return !isWithTurn && aheadM >= MIN_ALERT_M && aheadM <= ALERT_M
    })
    const [way] = index === -1 ? [] : pending.splice(index, 1)
    return way ? `En ${inTens(way.startM - alongM)} metros ${exposedPhrase(way)}` : null
  }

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

  function phraseAt(alongM: number): string | null {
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
      return turn.maneuver.instruction + takeWayNote(turn.atM)
    }

    const { alert } = turn.maneuver
    if (alert && !isAlerted && remainingM <= ALERT_M && remainingM >= MIN_ALERT_M) {
      isAlerted = true
      return alertPhrase(alert, remainingM) + takeWayNote(turn.atM)
    }

    return null
  }

  function progressAt(alongM: number): RideProgress | null {
    const next = turns.find(({ atM }) => atM > alongM) ?? turns.at(-1)
    if (!next) return null

    const junction = turns.find(({ atM, maneuver }) => atM > alongM && maneuver.sign !== 'straight')
    const remainingM = total - alongM
    return {
      turn: next.maneuver,
      turnInM: Math.max(0, next.atM - alongM),
      junctionInM: junction ? junction.atM - alongM : null,
      remainingM,
      fraction: total === 0 ? 1 : alongM / total,
      hasArrived: remainingM <= TURN_M,
    }
  }

  return {
    next(point) {
      const alongM = locate(point)
      if (alongM === null) return { phrase: null, riddenM, progress: null }

      riddenM = alongM
      return {
        phrase: phraseAt(alongM) ?? wayPhraseAt(alongM),
        riddenM,
        progress: progressAt(alongM),
      }
    },
  }
}
