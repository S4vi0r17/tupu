import { expect, it } from 'bun:test'
import { filledFraction, turnBlocks } from './turn-blocks.ts'

const filledAt = (meters: number) => {
  const arrow = turnBlocks('left').filter((block) => block !== null)
  return arrow.filter(({ order }) => order < filledFraction(meters)).length / arrow.length
}

it('la flecha está vacía a 200 m, a medias a 100 m y llena en la esquina', () => {
  expect(filledAt(350)).toBe(0)
  expect(filledAt(200)).toBe(0)
  expect(filledAt(100)).toBeGreaterThan(0.25)
  expect(filledAt(100)).toBeLessThan(0.75)
  expect(filledAt(0)).toBe(1)
})

it('la derecha es el reflejo de la izquierda', () => {
  const rows = (sign: 'left' | 'right') =>
    Array.from({ length: 7 }, (_, y) => turnBlocks(sign).slice(y * 7, y * 7 + 7))
  expect(rows('right')).toEqual(rows('left').map((row) => row.reverse()))
})
