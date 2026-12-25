import { expect, it } from 'bun:test'
import { rideSketch } from './ride-sketch.ts'

const at = (eastM: number, northM: number) => ({
  lat: -12 + northM / 111_195,
  lng: -77 + eastM / (111_195 * Math.cos((12 * Math.PI) / 180)),
})

const drawn = (path: { lat: number; lng: number }[]) =>
  rideSketch(path, 5).map((row) => row.map((isPath) => (isPath ? '#' : '.')).join(''))

it('dobla donde dobló el recorrido, con el norte arriba y sin huecos entre puntos', () => {
  expect(drawn([at(0, 0), at(0, 400), at(400, 400)])).toEqual([
    '#####',
    '#....',
    '#....',
    '#....',
    '#....',
  ])
})

it('uno alargado no se estira: queda al medio', () => {
  expect(drawn([at(0, 0), at(400, 0)])).toEqual(['.....', '.....', '#####', '.....', '.....'])
})

it('parado en un punto es un bloque, y sin puntos no hay nada', () => {
  expect(drawn([at(0, 0), at(0, 0)])[2]).toBe('..#..')
  expect(drawn([]).join('')).not.toContain('#')
})
