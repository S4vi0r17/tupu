import { expect, it } from 'bun:test'
import { createOffRouteWatch } from './off-route.ts'

const away = (atS: number, accuracyM = 5) => ({ isOffRoute: true, accuracyM, atMs: atS * 1000 })

it('pide otra ruta a los 8 segundos seguidos fuera', () => {
  const shouldReroute = createOffRouteWatch()
  expect(shouldReroute(away(0))).toBe(false)
  expect(shouldReroute(away(7))).toBe(false)
  expect(shouldReroute(away(8))).toBe(true)
})

it('volver al trazado reinicia la cuenta', () => {
  const shouldReroute = createOffRouteWatch()
  shouldReroute(away(0))
  shouldReroute({ ...away(5), isOffRoute: false })
  expect(shouldReroute(away(9))).toBe(false)
  expect(shouldReroute(away(17))).toBe(true)
})

it('si no hubo ruta nueva, vuelve a pedirla cada 15 segundos', () => {
  const shouldReroute = createOffRouteWatch()
  shouldReroute(away(0))
  expect(shouldReroute(away(8))).toBe(true)
  expect(shouldReroute(away(20))).toBe(false)
  expect(shouldReroute(away(23))).toBe(true)
})

it('con más de 30 m de error no decide', () => {
  const shouldReroute = createOffRouteWatch()
  shouldReroute(away(0))
  expect(shouldReroute(away(8, 31))).toBe(false)
  expect(shouldReroute(away(9))).toBe(true)
})
