import type { Point } from '@tupu/geo'
import { desc, eq, isNotNull, isNull, max } from 'drizzle-orm'
import type { BaseSQLiteDatabase } from 'drizzle-orm/sqlite-core'
import { weekStartMs } from './ride-date.ts'
import { ridePoints, rides } from './rides-schema.ts'

// El del teléfono y el de las pruebas
export type Db = BaseSQLiteDatabase<'sync', unknown>

export type SavedRide = typeof rides.$inferSelect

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

export function listRides(db: Db): SavedRide[] {
  return db
    .select()
    .from(rides)
    .where(isNotNull(rides.endedAt))
    .orderBy(desc(rides.startedAt))
    .all()
}

export function findRide(db: Db, id: string): SavedRide | undefined {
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

export function rideDurationS({ startedAt, endedAt }: SavedRide): number {
  return ((endedAt ?? startedAt) - startedAt) / 1000
}

export function weekDistanceM(
  rides: readonly Pick<SavedRide, 'startedAt' | 'distanceM'>[],
  nowMs: number,
): number {
  const weekStart = weekStartMs(nowMs)
  return rides
    .filter(({ startedAt }) => startedAt >= weekStart)
    .reduce((total, { distanceM }) => total + distanceM, 0)
}
