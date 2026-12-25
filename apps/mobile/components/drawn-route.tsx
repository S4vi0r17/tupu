import { cumulativeMeters, type Point, pathUntil } from '@tupu/geo'
import { type ComponentProps, useEffect, useMemo, useState } from 'react'
import { useReducedMotion } from 'react-native-reanimated'
import { lineOf } from '../lib/route-line.ts'
import { RouteLayers } from './route-layers.tsx'

// 500 ms en total (0053)
const STEPS = 14
const STEP_MS = 36

type DrawnRouteProps = ComponentProps<typeof RouteLayers> & {
  path: Point[] | null
  /** Pedaleando, una ruta nueva entra de golpe. */
  isStill: boolean
}

/** La ruta, trazada por tramos la primera vez que aparece. */
export function DrawnRoute({ path, isStill, ...layers }: DrawnRouteProps) {
  const isMotionReduced = useReducedMotion()
  const [drawn, setDrawn] = useState<{ path: Point[] | null; step: number }>({
    path: null,
    step: 0,
  })
  const isDone = isStill || isMotionReduced || (drawn.path === path && drawn.step >= STEPS)

  useEffect(() => {
    // Al quitar la ruta se olvida: elegir el mismo destino la traza otra vez
    setDrawn({ path: null, step: 0 })
    if (!path) return
    let step = 0
    const timer = setInterval(() => {
      step += 1
      setDrawn({ path, step })
      if (step >= STEPS) clearInterval(timer)
    }, STEP_MS)
    return () => clearInterval(timer)
  }, [path])

  const lengthM = useMemo(() => (path ? (cumulativeMeters(path).at(-1) ?? 0) : 0), [path])

  if (!path || isDone) return <RouteLayers {...layers} />

  const step = drawn.path === path ? drawn.step : 0
  return (
    <RouteLayers
      {...layers}
      line={lineOf(pathUntil(path, (lengthM * step) / STEPS))}
      wayMarks={null}
    />
  )
}
