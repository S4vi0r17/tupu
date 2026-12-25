import { expect, it } from 'bun:test'
import { followZoom } from './follow-zoom.ts'

it('a 100 m del cruce el mapa se acerca', () => {
  expect(followZoom(101, 17)).toBe(17)
  expect(followZoom(100, 17)).toBe(18)
})

it('parado cerca de los 100 m, el salto del GPS no acerca y aleja el mapa', () => {
  expect(followZoom(115, 18)).toBe(18)
  expect(followZoom(121, 18)).toBe(17)
})

it('sin cruce por delante, queda alejado', () => {
  expect(followZoom(null, 18)).toBe(17)
})
