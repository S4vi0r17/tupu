import type { Point } from '@tupu/geo'
import { useState } from 'react'
import { db } from './db.ts'
import { addPlace, deletePlace, listPlaces, type Place, renamePlace } from './places.ts'

type SavedPlaces = {
  places: Place[]
  add: (name: string, point: Point) => void
  rename: (id: string, name: string) => void
  remove: (id: string) => void
}

// Con la base rota, el mapa y la ruta sirven igual
function attempt(work: () => void): void {
  try {
    work()
  } catch (error) {
    console.error('Fallaron los lugares guardados', error)
  }
}

function load(): Place[] {
  let found: Place[] = []
  attempt(() => {
    found = listPlaces(db)
  })
  return found
}

export function useSavedPlaces(): SavedPlaces {
  const [places, setPlaces] = useState(load)

  const change = (work: () => void) => {
    attempt(work)
    setPlaces(load())
  }

  return {
    places,
    add: (name, point) => change(() => addPlace(db, name, point, Date.now())),
    rename: (id, name) => change(() => renamePlace(db, id, name)),
    remove: (id) => change(() => deletePlace(db, id)),
  }
}
