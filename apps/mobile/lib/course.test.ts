import { expect, it } from 'bun:test'
import { nextCourse } from './course.ts'

it('en movimiento, la dirección es la del GPS', () => {
  expect(nextCourse(90, { speedMps: 4, courseDegrees: 180 })).toBe(180)
})

it('parado en un semáforo, se queda la última', () => {
  expect(nextCourse(90, { speedMps: 0.5, courseDegrees: 180 })).toBe(90)
})

it('si el GPS no sabe el rumbo o la velocidad, se queda la última', () => {
  expect(nextCourse(90, { speedMps: 4, courseDegrees: null })).toBe(90)
  expect(nextCourse(90, { speedMps: null, courseDegrees: 180 })).toBe(90)
})

it('antes de arrancar no hay dirección, y manda la brújula', () => {
  expect(nextCourse(null, { speedMps: 0, courseDegrees: 180 })).toBeNull()
})
