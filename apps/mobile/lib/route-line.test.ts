import { expect, it } from 'bun:test'
import { boundsOf } from './route-line.ts'

it('una ruta al mismo punto se encuadra con unos 200 m alrededor', () => {
  const here = { lat: -12.0975, lng: -77.0365 }
  const [west, south, east, north] = boundsOf([here, here])
  expect(east - west).toBeCloseTo(0.002)
  expect(north - south).toBeCloseTo(0.002)
  expect((west + east) / 2).toBeCloseTo(here.lng)
})

it('una ruta larga se encuadra justa', () => {
  const path = [
    { lat: -12.1, lng: -77.05 },
    { lat: -12.05, lng: -77 },
  ]
  expect(boundsOf(path)).toEqual([-77.05, -12.1, -77, -12.05])
})
