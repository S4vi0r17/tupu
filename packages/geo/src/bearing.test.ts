import { describe, expect, it } from 'bun:test'
import { angleDeltaDegrees, smoothHeadingDegrees } from './bearing.ts'

describe('angleDeltaDegrees', () => {
  it.each([
    [359, 1, 2],
    [1, 359, -2],
    [90, 45, -45],
  ])('de %d° a %d° gira %d°, por el lado corto', (from, to, expected) => {
    expect(angleDeltaDegrees(from, to)).toBe(expected)
  })
})

describe('smoothHeadingDegrees', () => {
  it('de 359° a 1° gira por el norte, no por el sur', () => {
    expect(smoothHeadingDegrees(359, 1)).toBeCloseTo(359.4, 2)
  })

  it('avanza 0,2 de lo que falta', () => {
    expect(smoothHeadingDegrees(10, 20)).toBeCloseTo(12, 1)
  })

  it('la primera lectura se toma tal cual', () => {
    expect(smoothHeadingDegrees(null, 200)).toBe(200)
  })
})
