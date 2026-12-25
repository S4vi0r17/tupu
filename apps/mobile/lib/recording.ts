import type { Point } from '@tupu/geo'
import { useCallback, useEffect, useRef, useState } from 'react'
import { db } from './db.ts'
import type { Fix } from './location.ts'
import { type Recorder, type RideSummary, startRide } from './ride-recorder.ts'

type Recording = {
  // Si la base falla, el viaje sigue sin grabarse
  isFailed: boolean
  start: (destination: Point) => void
  finish: () => RideSummary | null
  discard: () => void
}

export function useRecording(fix: Fix | null): Recording {
  const recorder = useRef<Recorder | null>(null)
  const [isFailed, setIsFailed] = useState(false)

  const attempt = useCallback(<T>(write: () => T): T | null => {
    try {
      return write()
    } catch (error) {
      console.error('No se pudo guardar el recorrido', error)
      recorder.current = null
      setIsFailed(true)
      return null
    }
  }, [])

  useEffect(() => {
    if (fix) attempt(() => recorder.current?.add(fix))
  }, [attempt, fix])

  const start = useCallback(
    (destination: Point) => {
      setIsFailed(false)
      recorder.current = attempt(() => startRide(db, destination, Date.now()))
    },
    [attempt],
  )

  const finish = useCallback(() => {
    const summary = attempt(() => recorder.current?.finish(Date.now()) ?? null)
    recorder.current = null
    return summary
  }, [attempt])

  const discard = useCallback(() => {
    attempt(() => recorder.current?.discard())
    recorder.current = null
  }, [attempt])

  return { isFailed, start, finish, discard }
}
