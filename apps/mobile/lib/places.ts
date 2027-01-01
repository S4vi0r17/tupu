import { distanceMeters, type Point } from '@tupu/geo'
import { asc, eq } from 'drizzle-orm'
import { places } from './places-schema.ts'
import type { Db } from './rides.ts'

// Más no entran en el inicio sin tapar el mapa (0060)
export const MAX_PLACES = 4

// A ojo: el GPS y la puerta rara vez caen en el mismo punto
const NEAR_M = 100

export type Place = typeof places.$inferSelect

export function listPlaces(db: Db): Place[] {
  return db.select().from(places).orderBy(asc(places.createdAt)).all()
}

export function addPlace(db: Db, name: string, { lat, lng }: Point, createdAt: number): void {
  db.insert(places).values({ name, lat, lng, createdAt }).run()
}

export function renamePlace(db: Db, id: string, name: string): void {
  db.update(places).set({ name }).where(eq(places.id, id)).run()
}

export function deletePlace(db: Db, id: string): void {
  db.delete(places).where(eq(places.id, id)).run()
}

export function placeNear(known: readonly Place[], point: Point): Place | null {
  const [nearest] = known
    .map((place) => ({ place, awayM: distanceMeters(place, point) }))
    .filter(({ awayM }) => awayM <= NEAR_M)
    .sort((a, b) => a.awayM - b.awayM)
  return nearest?.place ?? null
}

export function placeIcon(name: string): 'home' | 'work' | 'pin' {
  const known = name.toLowerCase()
  if (known === 'casa') return 'home'
  return known === 'trabajo' ? 'work' : 'pin'
}

export function rideTitle(from: Place | null, to: Place | null): string | null {
  if (from && to) return `De ${from.name} a ${to.name}`
  if (to) return `A ${to.name}`
  return from ? `Desde ${from.name}` : null
}
