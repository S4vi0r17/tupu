import { expect, it } from 'bun:test'
import { createGuide } from './guide.ts'

const METER = 1 / 111_195

// Derecho al norte: el recorrido en metros es la latitud
const north = (meters: number, eastM = 0) => ({
  lat: -12 + meters * METER,
  lng: -77 + (eastM * METER) / Math.cos((12 * Math.PI) / 180),
})

const START = { shapeIndex: 0, alert: null, instruction: 'Vaya hacia el norte.' }
const LEFT = {
  shapeIndex: 1,
  alert: 'Gire a la izquierda.',
  instruction: 'Gire a la izquierda. Después Gire a la derecha.',
}
const ARRIVAL = {
  shapeIndex: 2,
  alert: 'Llegará a su destino.',
  instruction: 'Ha llegado a su destino.',
}

const PATH = [north(0), north(200), north(400)]

function ride(guide: ReturnType<typeof createGuide>, meters: number[], eastM = 0) {
  return meters.map((m) => guide.next(north(m, eastM))).filter((phrase) => phrase !== null)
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
    { shapeIndex: 1, alert: 'Continúe.', instruction: 'Continúe.' },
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
