import { expect, it } from 'bun:test'
import { reliefColumns, slopeLabel } from './elevation.ts'

// Un valor cada 30 m
const CLIMB = [100, 100, 100, 101, 102, 103, 104]

it.each([
  [0, 'Plano'],
  [90, 'Sube 3 %'],
])('a %d m de una subida dice «%s»', (riddenM, expected) => {
  expect(slopeLabel(CLIMB, riddenM)).toBe(expected)
})

it('una bajada no lleva signo', () => {
  expect(slopeLabel([...CLIMB].reverse(), 60)).toBe('Baja 3 %')
})

it('sin altitud no dice nada', () => {
  expect(slopeLabel([], 0)).toBeNull()
})

it('el relieve marca la subida, y una ruta plana se ve plana', () => {
  expect(reliefColumns([100, 100, 120, 140], 4)).toEqual([
    { level: 1, isClimb: false },
    { level: 1, isClimb: false },
    { level: 5, isClimb: true },
    { level: 8, isClimb: true },
  ])
  expect(reliefColumns([100, 102, 101, 103], 4).every(({ level }) => level <= 2)).toBe(true)
})
