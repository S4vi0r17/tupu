import { useEffect, useState } from 'react'
import type { Fix } from './location.ts'
import { isMoving } from './moving.ts'

// A ojo: más que un semáforo corto, menos que una compra
const STOPPED_MS = 30_000

type Course = { degrees: number; atMs: number }

// `null` cuando manda la brújula (0057)
export function nextCourse(
  previous: Course | null,
  { speedMps, courseDegrees, atMs }: Pick<Fix, 'speedMps' | 'courseDegrees' | 'atMs'>,
): Course | null {
  if (isMoving(speedMps) && courseDegrees !== null) return { degrees: courseDegrees, atMs }

  return previous && atMs - previous.atMs < STOPPED_MS ? previous : null
}

export function useCourse(fix: Fix | null, isRiding: boolean): number | null {
  const [course, setCourse] = useState<Course | null>(null)

  useEffect(() => {
    setCourse((previous) => (isRiding && fix ? nextCourse(previous, fix) : null))
  }, [fix, isRiding])

  return course?.degrees ?? null
}
