import { expect, it } from 'bun:test'
import { nextSpeed, speedKmh } from './speed.ts'

it('un salto del GPS se suaviza, y sostenido se alcanza en segundos', () => {
  expect(speedKmh(nextSpeed(5, 10))).toBe(25)

  let speed = 0
  for (let second = 0; second < 6; second++) speed = nextSpeed(speed, 5)
  expect(speedKmh(speed)).toBeGreaterThanOrEqual(17)
})

it('la primera lectura se toma tal cual', () => {
  expect(speedKmh(nextSpeed(null, 5))).toBe(18)
})

it('por debajo de 2 km/h marca 0: parado, el GPS nunca da cero', () => {
  expect(speedKmh(0.5)).toBe(0)
  expect(speedKmh(0.6)).toBe(2)
})
