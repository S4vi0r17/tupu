import { describe, expect, it } from 'bun:test'
import { cumulativeMeters, locateOnPath, pathUntil } from './path.ts'

// Cien metros al norte y cien de vuelta por la misma calle
const METER = 1 / 111_195
const ORIGIN = { lat: -12, lng: -77 }
const NORTH = { lat: -12 + 100 * METER, lng: -77 }
const ROUND_TRIP = [ORIGIN, NORTH, ORIGIN]

const at = (northM: number, eastM = 0) => ({
  lat: -12 + northM * METER,
  lng: -77 + (eastM * METER) / Math.cos((12 * Math.PI) / 180),
})

it('cumulativeMeters da lo recorrido hasta cada punto', () => {
  const [start, middle, end] = cumulativeMeters(ROUND_TRIP)
  expect(start).toBe(0)
  expect(middle).toBeCloseTo(100, 1)
  expect(end).toBeCloseTo(200, 1)
})

describe('locateOnPath', () => {
  const cumulative = cumulativeMeters(ROUND_TRIP)

  it('da lo recorrido y lo lejos que está del trazado', () => {
    const position = locateOnPath(ROUND_TRIP, cumulative, at(30, 8), 0, 100)
    expect(position?.alongM).toBeCloseTo(30, 1)
    expect(position?.offsetM).toBeCloseTo(8, 1)
  })

  it('en una calle de ida y vuelta, busca solo en el tramo pedido', () => {
    expect(locateOnPath(ROUND_TRIP, cumulative, at(30), 0, 90)?.alongM).toBeCloseTo(30, 1)
    expect(locateOnPath(ROUND_TRIP, cumulative, at(30), 110, 200)?.alongM).toBeCloseTo(170, 1)
  })

  it('antes del inicio se queda en el inicio', () => {
    expect(locateOnPath(ROUND_TRIP, cumulative, at(-10), 0, 90)?.alongM).toBe(0)
  })
})

it('pathUntil corta el trazado en los metros recorridos', () => {
  const done = pathUntil(ROUND_TRIP, 130)
  expect(done).toHaveLength(3)
  expect(cumulativeMeters(done).at(-1)).toBeCloseTo(130, 1)
  // Una línea del mapa necesita dos puntos, también al salir
  expect(pathUntil(ROUND_TRIP, 0)).toEqual([ORIGIN, ORIGIN])
})
