import { expect, it } from 'bun:test'
import { noticeFor } from './notice.ts'

const FINE = {
  isRiding: false,
  isUnsaved: false,
  cyclewaysFailed: false,
  isLocationDenied: false,
  hasCompass: true,
  needsCalibration: false,
}

it.each([
  ['las ciclovías', { cyclewaysFailed: true }, 'No se cargaron las ciclovías'],
  ['la falta de brújula', { hasCompass: false }, 'Sin brújula'],
  ['la brújula perdida', { needsCalibration: true }, 'Brújula perdida'],
])('%s se avisa antes de salir, no pedaleando', (_, problem, title) => {
  expect(noticeFor({ ...FINE, ...problem })?.title).toBe(title)
  expect(noticeFor({ ...FINE, ...problem, isRiding: true })).toBeNull()
})

it.each([
  ['que no se guarda', { isUnsaved: true }, 'Este recorrido no se está guardando'],
  ['la falta de permiso', { isLocationDenied: true }, 'No sabemos dónde estás'],
])('%s se avisa también pedaleando', (_, problem, title) => {
  expect(noticeFor({ ...FINE, ...problem, isRiding: true })?.title).toBe(title)
})
