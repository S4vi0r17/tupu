import { useEffect, useState } from 'react'

export function useHasWaited(ms: number, isCounting = true): boolean {
  const [hasWaited, setHasWaited] = useState(false)

  useEffect(() => {
    if (!isCounting) return
    const timer = setTimeout(() => setHasWaited(true), ms)
    return () => clearTimeout(timer)
  }, [isCounting, ms])

  return hasWaited
}
