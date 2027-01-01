import { useEffect, useState } from 'react'
import type { Fix } from './location.ts'

// A ojo: más lento que esto, el rumbo del GPS salta
const MOVING_MPS = 1
// A ojo: más que un semáforo corto, menos que una compra
const STOPPED_MS = 30_000

type Course = { degrees: number; atMs: number }

// `null` cuando manda la brújula (0057)
export function nextCourse(
  previous: Course | null,
  { speedMps, courseDegrees, atMs }: Pick<Fix, 'speedMps' | 'courseDegrees' | 'atMs'>,
): Course | null {
  const isMoving = speedMps !== null && speedMps >= MOVING_MPS
  if (isMoving && courseDegrees !== null) return { degrees: courseDegrees, atMs }

  return previous && atMs - previous.atMs < STOPPED_MS ? previous : null
}

export function useCourse(fix: Fix | null, isRiding: boolean): number | null {
  const [course, setCourse] = useState<Course | null>(null)

  useEffect(() => {
    setCourse((previous) => (isRiding && fix ? nextCourse(previous, fix) : null))
  }, [fix, isRiding])

  return course?.degrees ?? null
}
