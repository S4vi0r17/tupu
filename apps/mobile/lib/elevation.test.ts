import { expect, it } from 'bun:test'
import { reliefColumns, slopeLabel, slopePercent } from './elevation.ts'

const labelAt = (elevationM: number[], riddenM: number) => {
  const percent = slopePercent(elevationM, riddenM)
  return percent === null ? null : slopeLabel(percent)
}

// Un valor cada 30 m
const CLIMB = [100, 100, 100, 101, 102, 103, 104]

it.each([
  [0, 'Plano'],
  [90, 'Sube 3 %'],
])('a %d m de una subida dice «%s»', (riddenM, expected) => {
  expect(labelAt(CLIMB, riddenM)).toBe(expected)
})

it('una bajada no lleva signo', () => {
  expect(labelAt([...CLIMB].reverse(), 60)).toBe('Baja 3 %')
})

it('sin altitud no dice nada', () => {
  expect(labelAt([], 0)).toBeNull()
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
