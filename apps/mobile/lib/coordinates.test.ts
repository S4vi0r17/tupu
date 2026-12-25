import { expect, it } from 'bun:test'
import { parseCoordinates } from './coordinates.ts'

const MIRAFLORES = { lat: -12.1211, lng: -77.0301 }

it.each(['-12.1211, -77.0301', '-12.1211,-77.0301', '-12.1211 -77.0301'])('acepta «%s»', (text) => {
  expect(parseCoordinates(text)).toEqual(MIRAFLORES)
})

it('un par invertido se voltea solo', () => {
  expect(parseCoordinates('-77.0301, -12.1211')).toEqual(MIRAFLORES)
})

it.each([
  ['un punto fuera de Perú', '40.4, -3.7'],
  ['la coma decimal', '-12,1211 -77,0301'],
  ['el texto suelto', 'Parque Kennedy'],
])('rechaza %s', (_, text) => {
  expect(parseCoordinates(text)).toBeNull()
})
