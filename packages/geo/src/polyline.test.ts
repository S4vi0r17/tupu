import { expect, it } from 'bun:test'
import { decodePolyline } from './polyline.ts'

// Inicio de una ruta real de Valhalla que sale de Miraflores
const VALHALLA_SHAPE = '~~xbVxkp|qC|AmD'

it('decodifica el trazado de Valhalla en su sitio, con precisión 6', () => {
  const [start, next] = decodePolyline(VALHALLA_SHAPE)

  expect(start?.lat).toBeCloseTo(-12.1211, 3)
  expect(start?.lng).toBeCloseTo(-77.0301, 3)
  expect(next).toEqual({ lat: -12.121135, lng: -77.030006 })
})

it('rechaza una cadena cortada a mitad de un valor', () => {
  expect(() => decodePolyline('~~xbVxkp|')).toThrow(SyntaxError)
})
