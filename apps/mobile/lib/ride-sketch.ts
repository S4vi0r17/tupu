import type { Point } from '@tupu/geo'

// Por filas, de norte a sur: `true` donde pasó el recorrido
export function rideSketch(path: readonly Point[], size: number): boolean[][] {
  const rows = Array.from({ length: size }, () => Array.from({ length: size }, () => false))
  const [first] = path
  if (!first) return rows

  // Un grado de longitud mide menos que uno de latitud
  const lngScale = Math.cos((first.lat * Math.PI) / 180)
  const flat = path.map(({ lat, lng }) => ({ x: lng * lngScale, y: -lat }))
  // Con reduce y no con Math.min(...): una hora son 3600 puntos, y un viaje largo pasa el límite
  const box = flat.reduce(
    (found, { x, y }) => ({
      west: Math.min(found.west, x),
      east: Math.max(found.east, x),
      north: Math.min(found.north, y),
      south: Math.max(found.south, y),
    }),
    { west: Infinity, east: -Infinity, north: Infinity, south: -Infinity },
  )

  const middle = (size - 1) / 2
  const extent = Math.max(box.east - box.west, box.south - box.north)
  const scale = extent === 0 ? 0 : (size - 1) / extent
  const cells = flat.map(({ x, y }) => ({
    x: middle + (x - (box.west + box.east) / 2) * scale,
    y: middle + (y - (box.north + box.south) / 2) * scale,
  }))

  cells.forEach((to, i) => {
    const from = cells[i - 1] ?? to
    const steps = Math.max(
      1,
      Math.ceil(2 * Math.max(Math.abs(to.x - from.x), Math.abs(to.y - from.y))),
    )
    for (let step = 0; step <= steps; step++) {
      const x = Math.round(from.x + ((to.x - from.x) * step) / steps)
      const y = Math.round(from.y + ((to.y - from.y) * step) / steps)
      const row = rows[y]
      if (row) row[x] = true
    }
  })

  return rows
}
