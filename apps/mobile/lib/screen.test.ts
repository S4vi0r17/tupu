import { expect, it } from 'bun:test'
import { previousScreen, type Screen } from './screen.ts'

it.each<[Screen, Screen | null]>([
  ['home', null],
  ['legend', 'home'],
  ['destination', 'home'],
  ['pick-destination', 'home'],
  ['coordinates', 'home'],
  ['preview', 'home'],
  ['start', 'preview'],
  ['place', 'preview'],
  ['pick-start', 'start'],
  ['overview', 'riding'],
  ['arrived', 'home'],
])('atrás desde %s va a %s', (screen, expected) => {
  expect(previousScreen(screen, false)).toBe(expected)
})

it('cambiar el destino de una ruta y arrepentirse vuelve a la vista previa', () => {
  expect(previousScreen('pick-destination', true)).toBe('destination')
  expect(previousScreen('coordinates', true)).toBe('destination')
  expect(previousScreen('destination', true)).toBe('preview')
})

it('la leyenda abierta desde la vista previa vuelve a ella', () => {
  expect(previousScreen('legend', true)).toBe('preview')
})

it('atrás pedaleando pregunta si terminar, y otra vez sigue el paseo', () => {
  expect(previousScreen('riding', true)).toBe('ending')
  expect(previousScreen('ending', true)).toBe('riding')
})
