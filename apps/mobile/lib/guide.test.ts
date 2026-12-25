import { expect, it } from 'bun:test'
import type { Maneuver } from '@tupu/contracts'
import { createGuide } from './guide.ts'
import type { Way } from './ways.ts'

const METER = 1 / 111_195

// Derecho al norte: el recorrido en metros es la latitud
const north = (meters: number, eastM = 0) => ({
  lat: -12 + meters * METER,
  lng: -77 + (eastM * METER) / Math.cos((12 * Math.PI) / 180),
})

const START: Maneuver = {
  sign: 'straight',
  roundaboutExit: null,
  street: null,
  shapeIndex: 0,
  alert: null,
  instruction: 'Vaya hacia el norte.',
}
const LEFT: Maneuver = {
  sign: 'left',
  roundaboutExit: null,
  street: null,
  shapeIndex: 1,
  alert: 'Gire a la izquierda.',
  instruction: 'Gire a la izquierda. Después Gire a la derecha.',
}
const ARRIVAL: Maneuver = {
  sign: 'arrival',
  roundaboutExit: null,
  street: null,
  shapeIndex: 2,
  alert: 'Llegará a su destino.',
  instruction: 'Ha llegado a su destino.',
}

const PATH = [north(0), north(200), north(400)]

function ride(guide: ReturnType<typeof createGuide>, meters: number[], eastM = 0) {
  return meters.map((m) => guide.next(north(m, eastM)).phrase).filter((phrase) => phrase !== null)
}

const every5m = (from: number, to: number) =>
  Array.from({ length: Math.floor((to - from) / 5) + 1 }, (_, i) => from + i * 5)

it('avisa a 80 m, dice el giro a 25 m y cada frase una sola vez', () => {
  const guide = createGuide(PATH, [START, LEFT, ARRIVAL])

  expect(ride(guide, every5m(0, 115))).toEqual(['Vaya hacia el norte.'])
  expect(ride(guide, [121, 121, 126])).toEqual(['En 80 metros, gire a la izquierda.'])
  expect(ride(guide, every5m(130, 170))).toEqual([])
  expect(ride(guide, [176, 176, 180, 200])).toEqual([
    'Gire a la izquierda. Después Gire a la derecha.',
  ])
  expect(ride(guide, every5m(205, 400))).toEqual([
    'En 80 metros, llegará a su destino.',
    'Ha llegado a su destino.',
  ])
})

it('no avisa un giro antes de pasar el anterior', () => {
  const path = [north(0), north(200), north(270), north(600)]
  const guide = createGuide(path, [
    START,
    LEFT,
    { ...LEFT, shapeIndex: 2, instruction: 'Segundo.' },
  ])

  ride(guide, every5m(0, 180))
  expect(ride(guide, [190, 195])).toEqual([])
  expect(ride(guide, [203])).toEqual(['En 70 metros, gire a la izquierda.'])
})

it('un giro a menos de 45 m del anterior se dice sin aviso', () => {
  const path = [north(0), north(200), north(240), north(600)]
  const guide = createGuide(path, [
    START,
    LEFT,
    { ...LEFT, shapeIndex: 2, instruction: 'Segundo.' },
  ])

  ride(guide, every5m(0, 195))
  expect(ride(guide, every5m(200, 240))).toEqual(['Segundo.'])
})

it('un giro que quedó atrás no se dice tarde', () => {
  const guide = createGuide(PATH, [START, LEFT, ARRIVAL])
  ride(guide, every5m(0, 100))
  expect(ride(guide, [220])).toEqual([])
  expect(ride(guide, [321])).toEqual(['En 80 metros, llegará a su destino.'])
})

it('un «Continúe.» a secas no se dice', () => {
  const guide = createGuide(PATH, [
    START,
    {
      sign: 'straight',
      roundaboutExit: null,
      street: null,
      shapeIndex: 1,
      alert: 'Continúe.',
      instruction: 'Continúe.',
    },
    ARRIVAL,
  ])
  expect(ride(guide, every5m(0, 300))).toEqual(['Vaya hacia el norte.'])
})

it('a más de 40 m del trazado calla, y al volver sigue desde ahí', () => {
  const guide = createGuide(PATH, [START, LEFT, ARRIVAL])
  ride(guide, [0])
  expect(ride(guide, every5m(5, 330), 45)).toEqual([])
  expect(ride(guide, [330])).toEqual(['En 70 metros, llegará a su destino.'])
})

it('en una calle de ida y vuelta no salta a la vuelta', () => {
  const path = [north(0), north(300), north(0)]
  const guide = createGuide(path, [START, LEFT, ARRIVAL])
  expect(ride(guide, every5m(0, 100))).toEqual(['Vaya hacia el norte.'])
})

it('el giro sigue a la vista hasta pasarlo, aunque la voz ya lo haya dicho', () => {
  const guide = createGuide(PATH, [START, LEFT, ARRIVAL])
  ride(guide, every5m(0, 180))

  const before = guide.next(north(190)).progress
  expect(before?.turn).toEqual(LEFT)
  expect(before?.turnInM).toBeCloseTo(10, 0)

  const after = guide.next(north(205)).progress
  expect(after?.turn).toEqual(ARRIVAL)
  expect(after?.turnInM).toBeCloseTo(195, 0)
})

it('el avance se mide por la ruta', () => {
  const progress = createGuide(PATH, [START, LEFT, ARRIVAL]).next(north(100)).progress
  expect(progress?.riddenFraction).toBeCloseTo(0.25, 2)
  expect(progress?.remainingM).toBeCloseTo(300, 0)
})

it('fuera de la ruta no hay giro ni avance, pero queda lo recorrido', () => {
  const guide = createGuide(PATH, [START, LEFT, ARRIVAL])
  guide.next(north(100))
  const step = guide.next(north(100, 45))
  expect(step.progress).toBeNull()
  expect(step.riddenM).toBeCloseTo(100, 0)
})

it('llega a 25 m del destino, cuando la voz lo dice', () => {
  const guide = createGuide(PATH, [START, LEFT, ARRIVAL])
  ride(guide, every5m(0, 370))
  expect(guide.next(north(370)).progress?.hasArrived).toBe(false)
  expect(guide.next(north(376))).toMatchObject({
    phrase: 'Ha llegado a su destino.',
    progress: { hasArrived: true },
  })
})

const road = (startM: number, endM: number): Way => ({ kind: 'road', startM, endM })

it('ir entre autos desde un giro se dice en la frase del giro, una sola vez', () => {
  const guide = createGuide(PATH, [START, LEFT, ARRIVAL], [road(210, 350)])
  expect(ride(guide, every5m(0, 200))).toEqual([
    'Vaya hacia el norte.',
    'En 80 metros, gire a la izquierda. Desde ahí vas entre autos, 140 metros.',
    'Gire a la izquierda. Después Gire a la derecha.',
  ])
})

it('salir con peatones se dice con la primera frase', () => {
  const guide = createGuide(
    PATH,
    [START, LEFT, ARRIVAL],
    [{ kind: 'footway', startM: 0, endM: 150 }],
  )
  expect(ride(guide, every5m(0, 100))).toEqual([
    'Vaya hacia el norte. Vas con peatones, 150 metros: ve despacio.',
  ])
})

it('ir entre autos lejos de un giro tiene su propia frase', () => {
  const path = [north(0), north(1000)]
  const guide = createGuide(path, [START, { ...ARRIVAL, shapeIndex: 1 }], [road(400, 850)])
  expect(ride(guide, every5m(0, 800))).toEqual([
    'Vaya hacia el norte.',
    'En 80 metros vas entre autos, 450 metros.',
  ])
})

it('un tramo de menos de 100 m entre autos no se dice', () => {
  const guide = createGuide(PATH, [START, LEFT, ARRIVAL], [road(50, 149)])
  expect(ride(guide, every5m(0, 110))).toEqual(['Vaya hacia el norte.'])
})

it('el próximo cruce se salta los «seguir derecho»', () => {
  const guide = createGuide(PATH, [START, { ...LEFT, sign: 'straight' }, ARRIVAL])
  expect(guide.next(north(150)).progress).toMatchObject({
    turnInM: expect.closeTo(50, 0),
    junctionInM: expect.closeTo(250, 0),
  })
})
