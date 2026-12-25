import { expect, it } from 'bun:test'
import { formatDistance, formatDuration, formatTurnDistance } from './format.ts'

it.each([
  [840, '840 m'],
  [999, '999 m'],
  [1000, '1,0 km'],
  [3440, '3,4 km'],
])('%d metros se lee «%s»', (meters, expected) => {
  expect(formatDistance(meters)).toBe(expected)
})

it.each([
  [779, '13 min'],
  [3600, '1 h'],
  [4800, '1 h 20 min'],
])('%d segundos se lee «%s»', (seconds, expected) => {
  expect(formatDuration(seconds)).toBe(expected)
})

it.each([
  [14, 'Ahora'],
  [15, '20 m'],
  [83, '80 m'],
  [996, '1,0 km'],
  [1340, '1,3 km'],
])('un giro a %d metros se lee «%s»', (meters, expected) => {
  expect(formatTurnDistance(meters)).toBe(expected)
})
