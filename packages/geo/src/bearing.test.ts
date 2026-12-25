import { describe, expect, it } from 'bun:test'
import { angleDeltaDegrees, bearingDegrees, smoothHeadingDegrees } from './bearing.ts'

const MIRAFLORES = { lat: -12.12, lng: -77.03 }

describe('bearingDegrees', () => {
  it.each([
    ['norte', { lat: -12.11, lng: -77.03 }, 0],
    ['este', { lat: -12.12, lng: -77.02 }, 90],
    ['sur', { lat: -12.13, lng: -77.03 }, 180],
    ['oeste', { lat: -12.12, lng: -77.04 }, 270],
  ])('hacia el %s', (_, to, expected) => {
    expect(bearingDegrees(MIRAFLORES, to)).toBeCloseTo(expected, 1)
  })
})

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
