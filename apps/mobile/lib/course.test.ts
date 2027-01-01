import { expect, it } from 'bun:test'
import { nextCourse } from './course.ts'

const south = { degrees: 180, atMs: 0 }

it('en movimiento, la dirección es la del GPS', () => {
  const fix = { speedMps: 4, courseDegrees: 90, atMs: 1000 }
  expect(nextCourse(south, fix)).toEqual({ degrees: 90, atMs: 1000 })
})

it('parado en un semáforo, se queda la última', () => {
  expect(nextCourse(south, { speedMps: 0.5, courseDegrees: 90, atMs: 29_000 })).toBe(south)
})

it('a los 30 segundos parado, vuelve la brújula', () => {
  expect(nextCourse(south, { speedMps: 0, courseDegrees: 90, atMs: 30_000 })).toBeNull()
})

it('si el GPS no sabe el rumbo o la velocidad, se queda la última', () => {
  expect(nextCourse(south, { speedMps: 4, courseDegrees: null, atMs: 1000 })).toBe(south)
  expect(nextCourse(south, { speedMps: null, courseDegrees: 90, atMs: 1000 })).toBe(south)
})

it('antes de arrancar no hay dirección, y manda la brújula', () => {
  expect(nextCourse(null, { speedMps: 0, courseDegrees: 90, atMs: 1000 })).toBeNull()
})
