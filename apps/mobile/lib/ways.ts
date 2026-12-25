import type { RouteWay, WayKind } from '@tupu/contracts'
import { cumulativeMeters, formatDistance, type Point } from '@tupu/geo'

// Cruzar una esquina no es ir entre autos
const MIN_WAY_M = 20
const SOON_M = 300

export type Way = { kind: WayKind; startM: number; endM: number }

const TITLE: Record<WayKind, string> = {
  cycleway: 'Vas por ciclovía',
  lane: 'Vas por carril pintado',
  road: 'Vas entre autos',
  footway: 'Vas con peatones',
}

const NAME: Record<WayKind, string> = {
  cycleway: 'ciclovía',
  lane: 'carril pintado',
  road: 'entre autos',
  footway: 'con peatones',
}

export const isExposed = ({ kind }: Way): boolean => kind === 'road' || kind === 'footway'

export function waysInMeters(path: readonly Point[], ways: readonly RouteWay[]): Way[] {
  const cumulative = cumulativeMeters(path)
  const total = cumulative.at(-1) ?? 0
  const merged: Way[] = []

  for (const { kind, startIndex, endIndex } of ways) {
    const startM = cumulative[startIndex] ?? total
    const endM = cumulative[endIndex] ?? total
    const previous = merged.at(-1)

    if (previous && (previous.kind === kind || endM - startM < MIN_WAY_M)) previous.endM = endM
    else merged.push({ kind, startM, endM })
  }

  return merged
}

// El espacio duro no deja la unidad sola en otra línea
const inTens = (meters: number) =>
  formatDistance(Math.max(10, Math.round(meters / 10) * 10)).replace(' ', '\u00a0')

type WayDescription = { kind: WayKind; title: string; hint: string; isWarning: boolean }

/** Por dónde va y qué viene; `null` si Valhalla no dio el tipo de vía. */
export function describeWay(ways: readonly Way[], riddenM: number): WayDescription | null {
  const index = ways.findIndex(({ endM }) => riddenM < endM)
  const way = ways.at(index)
  if (!way) return null

  const { kind } = way
  const title = TITLE[kind]
  const remainingM = way.endM - riddenM
  const next = index === -1 ? undefined : ways[index + 1]

  if (next && remainingM <= SOON_M) {
    const length = isExposed(next) ? ` por ${inTens(next.endM - next.startM)}` : ''
    return {
      kind,
      title,
      hint: `En ${inTens(remainingM)}, ${NAME[next.kind]}${length}`,
      isWarning: next.kind === 'road',
    }
  }

  const hint = remainingM < 10 ? 'Ya casi termina' : `${inTens(remainingM)} más así`
  return { kind, title, hint, isWarning: false }
}

/** `90 % por ciclovía, 8 % entre autos (790 m)`; el carril pintado cuenta como ciclovía. */
export function summarizeWays(ways: readonly Way[]): string | null {
  const total = ways.at(-1)?.endM
  if (!total) return null

  const lengthOf = (...kinds: WayKind[]) =>
    ways
      .filter(({ kind }) => kinds.includes(kind))
      .reduce((sum, { startM, endM }) => sum + endM - startM, 0)
  const percent = (meters: number) => `${Math.round((meters / total) * 100)} %`

  const roadM = lengthOf('road')
  const cycleway = `${percent(lengthOf('cycleway', 'lane'))} por ciclovía`
  return roadM === 0 ? cycleway : `${cycleway}, ${percent(roadM)} entre autos (${inTens(roadM)})`
}
