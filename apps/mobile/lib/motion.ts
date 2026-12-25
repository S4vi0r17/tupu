import { useEffect, useState } from 'react'
import {
  Easing,
  type EntryExitAnimationFunction,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated'

// Los tiempos, en design.md (0053)
export const LEAVE_MS = 150
const APPEAR_MS = 200
const RISE_MS = 500
const RISE_FROM = 60
const LEAVE_TO = 24

/** Sube con resorte después de esperar `delayMs`, sin verse antes. */
export function rise(delayMs: number): EntryExitAnimationFunction {
  return () => {
    'worklet'
    return {
      initialValues: { opacity: 0, transform: [{ translateY: RISE_FROM }] },
      animations: {
        opacity: withDelay(delayMs, withTiming(1, { duration: 0 })),
        transform: [
          {
            translateY: withDelay(delayMs, withSpring(0, { duration: RISE_MS, dampingRatio: 0.6 })),
          },
        ],
      },
    }
  }
}

export const appear: EntryExitAnimationFunction = () => {
  'worklet'
  return {
    initialValues: { opacity: 0 },
    animations: { opacity: withDelay(LEAVE_MS, withTiming(1, { duration: APPEAR_MS })) },
  }
}

/** De golpe, cuando ya se fue lo anterior. */
export const cut: EntryExitAnimationFunction = () => {
  'worklet'
  return {
    initialValues: { opacity: 0 },
    animations: { opacity: withDelay(LEAVE_MS, withTiming(1, { duration: 0 })) },
  }
}

export const leave: EntryExitAnimationFunction = () => {
  'worklet'
  const config = { duration: LEAVE_MS, easing: Easing.in(Easing.quad) }
  return {
    initialValues: { opacity: 1, transform: [{ translateY: 0 }] },
    animations: {
      opacity: withTiming(0, config),
      transform: [{ translateY: withTiming(LEAVE_TO, config) }],
    },
  }
}

/** Pasa a `true` cuando el componente lleva montado ese tiempo. */
export function useHasWaited(ms: number): boolean {
  const [hasWaited, setHasWaited] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setHasWaited(true), ms)
    return () => clearTimeout(timer)
  }, [ms])

  return hasWaited
}
