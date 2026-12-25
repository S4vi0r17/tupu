import { expect, it } from 'bun:test'
import { noticeFor } from './notice.ts'

const FINE = {
  isHome: true,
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
])('%s se avisa en el inicio y en ningún otro paso', (_, problem, title) => {
  expect(noticeFor({ ...FINE, ...problem })?.title).toBe(title)
  expect(noticeFor({ ...FINE, ...problem, isHome: false })).toBeNull()
})

it.each([
  ['que no se guarda', { isUnsaved: true }, 'Este recorrido no se está guardando'],
  ['la falta de permiso', { isLocationDenied: true }, 'No sabemos dónde estás'],
])('%s se avisa también pedaleando', (_, problem, title) => {
  expect(noticeFor({ ...FINE, ...problem, isHome: false })?.title).toBe(title)
})
