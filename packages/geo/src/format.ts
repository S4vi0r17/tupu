/** `840 m` o `12,4 km`, con coma decimal porque lo lee el usuario. */
export function formatDistance(meters: number): string {
  if (meters < 1000) return `${Math.round(meters)} m`

  const km = meters / 1000
  return `${km.toFixed(1).replace('.', ',')} km`
}

/** `Ahora`, `80 m` o `1,3 km`: de diez en diez, para que el número no baile. */
export function formatTurnDistance(meters: number): string {
  if (meters < 15) return 'Ahora'
  return formatDistance(Math.round(meters / 10) * 10)
}

/** `18 min` o `1 h 20 min`. */
export function formatDuration(seconds: number): string {
  const totalMinutes = Math.round(seconds / 60)
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60

  if (hours === 0) return `${minutes} min`
  if (minutes === 0) return `${hours} h`
  return `${hours} h ${minutes} min`
}

/** `18:05`, en la hora del teléfono. */
export function formatClock(date: Date): string {
  return `${date.getHours()}:${String(date.getMinutes()).padStart(2, '0')}`
}
