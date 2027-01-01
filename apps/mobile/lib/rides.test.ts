import { Database } from 'bun:sqlite'
import { beforeEach, expect, it } from 'bun:test'
import { resolve } from 'node:path'
import { drizzle } from 'drizzle-orm/bun-sqlite'
import { migrate } from 'drizzle-orm/bun-sqlite/migrator'
import { startRide } from './ride-recorder.ts'
import {
  closeInterruptedRides,
  deleteRide,
  listRides,
  rideMovingS,
  ridePath,
  weekDistanceM,
} from './rides.ts'
import { ridePoints, rides } from './rides-schema.ts'

const DESTINATION = { lat: -12.05, lng: -77.04 }

function openDb() {
  const sqlite = new Database(':memory:')
  sqlite.run('PRAGMA foreign_keys = ON')
  const db = drizzle(sqlite)
  migrate(db, { migrationsFolder: resolve(import.meta.dir, '../drizzle') })
  return db
}

let db: ReturnType<typeof openDb>
beforeEach(() => {
  db = openDb()
})

const fix = (meters: number, atS: number, accuracyM = 5) => ({
  point: { lat: -12 + meters / 111_195, lng: -77 },
  accuracyM,
  altitudeM: null,
  speedMps: null,
  courseDegrees: null,
  atMs: atS * 1000,
})

it('guarda cada punto al llegar y suma la distancia', () => {
  const recorder = startRide(db, DESTINATION, 0)
  recorder.add(fix(0, 1))
  recorder.add(fix(10, 2))
  recorder.add(fix(20, 3))

  expect(db.select().from(ridePoints).all()).toHaveLength(3)
  expect(db.select().from(rides).get()?.distanceM).toBeCloseTo(20, 0)
  expect(recorder.finish(4000)).toEqual({ distanceM: expect.closeTo(20, 0), durationS: 4 })
})

it('parado, el baile del GPS no suma', () => {
  const recorder = startRide(db, DESTINATION, 0)
  for (let second = 0; second < 60; second++) recorder.add(fix((second % 2) * 4, second))
  expect(recorder.finish(60_000).distanceM).toBe(0)
})

it('un punto con más de 30 m de error se guarda pero no suma', () => {
  const recorder = startRide(db, DESTINATION, 0)
  recorder.add(fix(0, 1))
  recorder.add(fix(300, 2, 31))
  recorder.add(fix(10, 3))
  expect(recorder.finish(4000).distanceM).toBeCloseTo(10, 0)
  expect(db.select().from(ridePoints).all()).toHaveLength(3)
})

it('la lista va del más nuevo al más viejo, sin el que se está grabando', () => {
  startRide(db, DESTINATION, 1000).finish(2000)
  startRide(db, DESTINATION, 5000).finish(6000)
  startRide(db, DESTINATION, 9000)
  expect(listRides(db).map(({ startedAt }) => startedAt)).toEqual([5000, 1000])
})

it('al abrir, cierra el que quedó a medias y borra el que no tiene puntos', () => {
  const recorder = startRide(db, DESTINATION, 0)
  recorder.add(fix(0, 1))
  recorder.add(fix(10, 7))
  startRide(db, DESTINATION, 50_000)

  closeInterruptedRides(db)
  expect(listRides(db).map(({ endedAt }) => endedAt)).toEqual([7000])
  expect(db.select().from(rides).all()).toHaveLength(1)
})

it('el tiempo en movimiento no cuenta el semáforo', () => {
  const recorder = startRide(db, DESTINATION, 0)
  for (const [atS, speedMps] of [
    [0, 0],
    [10, 4],
    [20, 4],
    [50, 0.3],
    [60, 5],
  ] as const) {
    recorder.add({ ...fix(0, atS), speedMps })
  }
  recorder.finish(60_000)
  const [ride] = listRides(db)
  if (!ride) throw new Error('Falta el recorrido')

  expect(rideMovingS(db, ride.id)).toBe(30)
})

it('la semana empieza el lunes a medianoche', () => {
  const sunday = new Date(2026, 11, 27, 23, 59).getTime()
  const monday = new Date(2026, 11, 28, 0, 0).getTime()
  const rides = [
    { startedAt: monday, distanceM: 5000 },
    { startedAt: sunday, distanceM: 900 },
  ]

  expect(weekDistanceM(rides, monday)).toBe(5000)
  expect(weekDistanceM(rides, new Date(2027, 0, 3, 23, 59).getTime())).toBe(5000)
  expect(weekDistanceM(rides, new Date(2027, 0, 4).getTime())).toBe(0)
})

it('borrar un recorrido borra sus puntos', () => {
  const recorder = startRide(db, DESTINATION, 0)
  recorder.add(fix(0, 1))
  recorder.finish(2000)
  const [ride] = listRides(db)
  if (!ride) throw new Error('Falta el recorrido')

  expect(ridePath(db, ride.id)).toHaveLength(1)
  deleteRide(db, ride.id)
  expect(db.select().from(ridePoints).all()).toHaveLength(0)
})
