import { expect, it } from 'bun:test'
import { distanceMeters, pathLengthMeters } from './distance.ts'

const ORIGIN = { lat: -12, lng: -77 }
const NORTH = { lat: -11.99, lng: -77 }
const EAST = { lat: -12, lng: -76.99 }

it('una centésima de grado hacia el norte son 1112 m', () => {
  expect(distanceMeters(ORIGIN, NORTH)).toBeCloseTo(1111.95, 1)
})

it('hacia el este mide menos: los meridianos se juntan', () => {
  expect(distanceMeters(ORIGIN, EAST)).toBeCloseTo(1111.95 * Math.cos((12 * Math.PI) / 180), 1)
})

it('un recorrido suma sus tramos, y uno de un punto mide cero', () => {
  expect(pathLengthMeters([NORTH, ORIGIN, NORTH])).toBeCloseTo(2 * 1111.95, 1)
  expect(pathLengthMeters([ORIGIN])).toBe(0)
})
