import { expect, it } from 'bun:test'
import { describeWay, summarizeWays, type Way, waysInMeters } from './ways.ts'

const METER = 1 / 111_195
const at = (meters: number) => ({ lat: -12 + meters * METER, lng: -77 })

it('pasa los tramos a metros y suma los de menos de 20 m al anterior', () => {
  const path = [at(0), at(500), at(515), at(900)]
  const ways = waysInMeters(path, [
    { kind: 'cycleway', startIndex: 0, endIndex: 1 },
    { kind: 'road', startIndex: 1, endIndex: 2 },
    { kind: 'cycleway', startIndex: 2, endIndex: 3 },
  ])
  expect(ways).toEqual([{ kind: 'cycleway', startM: 0, endM: expect.closeTo(900, 0) }])
})

const WAYS: Way[] = [
  { kind: 'footway', startM: 0, endM: 200 },
  { kind: 'cycleway', startM: 200, endM: 8720 },
  { kind: 'road', startM: 8720, endM: 9340 },
]

it.each([
  [100, 'Vas con peatones', 'En 100 m, ciclovía', false],
  [200, 'Vas por ciclovía', '8,5 km más así', false],
  [8640, 'Vas por ciclovía', 'En 80 m, entre autos por 620 m', true],
  [8800, 'Vas entre autos', '540 m más así', false],
  [9340, 'Vas entre autos', 'Ya casi termina', false],
])('a %d m dice «%s» y «%s»', (riddenM, title, hint, isWarning) => {
  expect(describeWay(WAYS, riddenM)).toMatchObject({
    title,
    hint: hint.replace(/(\d) (k?m)\b/g, '$1\u00a0$2'),
    isWarning,
  })
})

it('sin tipo de vía no hay fila ni resumen', () => {
  expect(describeWay([], 0)).toBeNull()
  expect(summarizeWays([])).toBeNull()
})

it('la vista previa resume cuánto va por ciclovía y cuánto entre autos', () => {
  expect(summarizeWays(WAYS)).toBe('91 % por ciclovía, 7 % entre autos (620\u00a0m)')
  expect(summarizeWays([{ kind: 'lane', startM: 0, endM: 900 }])).toBe('100 % por ciclovía')
})
