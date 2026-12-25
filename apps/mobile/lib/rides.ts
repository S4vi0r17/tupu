import { distanceMeters, type Point } from '@tupu/geo'
import { desc, eq, isNotNull, isNull, max } from 'drizzle-orm'
import type { BaseSQLiteDatabase } from 'drizzle-orm/sqlite-core'
import type { Fix } from './location.ts'
import { ridePoints, rides } from './rides-schema.ts'

// Parado, el GPS baila unos metros: sin mínimo, un semáforo sumaría distancia
const MIN_MOVE_M = 5
export const MAX_ERROR_M = 30

// El del teléfono y el de las pruebas
type Db = BaseSQLiteDatabase<'sync', unknown>

export type RideSummary = { distanceM: number; durationS: number }

export type Recorder = {
  add: (fix: Fix) => void
  finish: (atMs: number) => RideSummary
  discard: () => void
}

export function startRide(db: Db, destination: Point, startedAt: number): Recorder {
  const { id } = db
    .insert(rides)
    .values({ startedAt, destinationLat: destination.lat, destinationLng: destination.lng })
    .returning({ id: rides.id })
    .get()

  let seq = 0
  let distanceM = 0
  let lastCounted: Point | null = null

  return {
    add({ point, accuracyM, altitudeM, speedMps, atMs }) {
      if (accuracyM <= MAX_ERROR_M) {
        const movedM = lastCounted ? distanceMeters(lastCounted, point) : 0
        if (movedM >= MIN_MOVE_M) distanceM += movedM
        if (!lastCounted || movedM >= MIN_MOVE_M) lastCounted = point
      }

      db.transaction((tx) => {
        tx.insert(ridePoints)
          .values({ rideId: id, seq, ...point, recordedAt: atMs, accuracyM, altitudeM, speedMps })
          .run()
        tx.update(rides).set({ distanceM }).where(eq(rides.id, id)).run()
      })
      seq += 1
    },
    finish(atMs) {
      db.update(rides).set({ endedAt: atMs }).where(eq(rides.id, id)).run()
      return { distanceM, durationS: (atMs - startedAt) / 1000 }
    },
    discard: () => deleteRide(db, id),
  }
}

/** Los que Android cerró a medio viaje. */
export function closeInterruptedRides(db: Db): void {
  const open = db
    .select({ id: rides.id, lastAt: max(ridePoints.recordedAt) })
    .from(rides)
    .leftJoin(ridePoints, eq(ridePoints.rideId, rides.id))
    .where(isNull(rides.endedAt))
    .groupBy(rides.id)
    .all()

  for (const { id, lastAt } of open) {
    if (lastAt === null) deleteRide(db, id)
    else db.update(rides).set({ endedAt: lastAt }).where(eq(rides.id, id)).run()
  }
}

export function listRides(db: Db) {
  return db
    .select()
    .from(rides)
    .where(isNotNull(rides.endedAt))
    .orderBy(desc(rides.startedAt))
    .all()
}

export function findRide(db: Db, id: string) {
  return db.select().from(rides).where(eq(rides.id, id)).get()
}

export function ridePath(db: Db, id: string): Point[] {
  return db
    .select({ lat: ridePoints.lat, lng: ridePoints.lng })
    .from(ridePoints)
    .where(eq(ridePoints.rideId, id))
    .orderBy(ridePoints.seq)
    .all()
}

export function deleteRide(db: Db, id: string): void {
  db.delete(rides).where(eq(rides.id, id)).run()
}
