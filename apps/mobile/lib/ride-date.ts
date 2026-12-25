const day = new Intl.DateTimeFormat('es', { weekday: 'long', day: 'numeric', month: 'long' })

export function formatDay(atMs: number): string {
  const text = day.format(atMs)
  return text.charAt(0).toUpperCase() + text.slice(1)
}
