import { useEffect, useState } from 'react'
import type { Fix } from './location.ts'

// A ojo: más lento que esto, el rumbo del GPS salta
const MOVING_MPS = 1

export function nextCourse(
  previous: number | null,
  { speedMps, courseDegrees }: Pick<Fix, 'speedMps' | 'courseDegrees'>,
): number | null {
  const isMoving = speedMps !== null && speedMps >= MOVING_MPS
  return isMoving && courseDegrees !== null ? courseDegrees : previous
}

// `null` hasta que el ciclista arranca
export function useCourse(fix: Fix | null, isRiding: boolean): number | null {
  const [course, setCourse] = useState<number | null>(null)

  useEffect(() => {
    setCourse((previous) => (isRiding && fix ? nextCourse(previous, fix) : null))
  }, [fix, isRiding])

  return course
}
