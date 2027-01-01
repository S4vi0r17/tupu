const day = new Intl.DateTimeFormat('es', { weekday: 'long', day: 'numeric', month: 'long' })

// El lunes a medianoche, como la cuenta la gente aquí
export function weekStartMs(atMs: number): number {
  const date = new Date(atMs)
  const daysSinceMonday = (date.getDay() + 6) % 7
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() - daysSinceMonday).getTime()
}

export function formatDay(atMs: number): string {
  const text = day.format(atMs)
  return text.charAt(0).toUpperCase() + text.slice(1)
}
