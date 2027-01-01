import { Database } from 'bun:sqlite'
import { beforeEach, expect, it } from 'bun:test'
import { resolve } from 'node:path'
import { drizzle } from 'drizzle-orm/bun-sqlite'
import { migrate } from 'drizzle-orm/bun-sqlite/migrator'
import {
  addPlace,
  deletePlace,
  listPlaces,
  placeIcon,
  placeNear,
  renamePlace,
  rideTitle,
} from './places.ts'

const north = (meters: number) => ({ lat: -12 + meters / 111_195, lng: -77 })
const home = { id: 'a', name: 'Casa', ...north(0), createdAt: 1 }
const work = { id: 'b', name: 'Trabajo', ...north(150), createdAt: 2 }

function openDb() {
  const db = drizzle(new Database(':memory:'))
  migrate(db, { migrationsFolder: resolve(import.meta.dir, '../drizzle') })
  return db
}

let db: ReturnType<typeof openDb>
beforeEach(() => {
  db = openDb()
})

const names = () => listPlaces(db).map(({ name }) => name)

it('los lugares salen en el orden en que se guardaron', () => {
  addPlace(db, 'Trabajo', north(0), 1000)
  addPlace(db, 'Casa', north(500), 2000)
  expect(names()).toEqual(['Trabajo', 'Casa'])
})

it('cambiar el nombre o borrar toca solo ese lugar', () => {
  addPlace(db, 'Casa', north(0), 1000)
  addPlace(db, 'Trabajo', north(500), 2000)
  const [first, second] = listPlaces(db)
  if (!first || !second) throw new Error('Faltan los lugares')

  renamePlace(db, first.id, 'Mi casa')
  expect(names()).toEqual(['Mi casa', 'Trabajo'])
  deletePlace(db, second.id)
  expect(names()).toEqual(['Mi casa'])
})

it('un punto es de un lugar hasta los 100 m, y del más cercano', () => {
  expect(placeNear([home], north(99))?.name).toBe('Casa')
  expect(placeNear([home], north(101))).toBeNull()
  expect(placeNear([home, work], north(90))?.name).toBe('Trabajo')
})

it('el recorrido se llama por los lugares que conoce', () => {
  expect(rideTitle(home, work)).toBe('De Casa a Trabajo')
  expect(rideTitle(null, home)).toBe('A Casa')
  expect(rideTitle(home, null)).toBe('Desde Casa')
  expect(rideTitle(null, null)).toBeNull()
})

it('solo Casa y Trabajo tienen su ícono, como sea que se escriban', () => {
  expect(placeIcon('casa')).toBe('home')
  expect(placeIcon('TRABAJO')).toBe('work')
  expect(placeIcon('Casa de Ana')).toBe('pin')
})
