import { distanceMeters, type Point } from '@tupu/geo'
import { eq } from 'drizzle-orm'
import { MAX_ERROR_M } from './gps-accuracy.ts'
import type { Fix } from './location.ts'
import { type Db, deleteRide } from './rides.ts'
import { ridePoints, rides } from './rides-schema.ts'

// Parado, el GPS baila unos metros: sin mínimo, un semáforo sumaría distancia
const MIN_MOVE_M = 5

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
