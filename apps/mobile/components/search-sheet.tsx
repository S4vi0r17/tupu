import Animated from 'react-native-reanimated'
import { useHasWaited } from '../lib/has-waited.ts'
import { rise } from '../lib/motion.ts'
import { Sheet } from './sheet.tsx'
import { WaitingSteps } from './waiting-steps.tsx'

// A ojo (0053)
const WAIT_MS = 300
const SLOW_MS = 8_000

// Si la ruta llega antes de `WAIT_MS`, no sale nada
export function SearchSheet({ onQuit }: { onQuit: () => void }) {
  const isWaiting = useHasWaited(WAIT_MS)
  const isSlow = useHasWaited(SLOW_MS)
  if (!isWaiting) return null

  return (
    <Animated.View entering={rise(0)}>
      <Sheet
        slideLabel="Quitar ruta"
        onSlide={onQuit}
        title="Buscando tu ruta"
        hint={isSlow ? 'Está tardando. Puede ser tu señal.' : 'Prefiere ciclovías y evita subidas.'}
      >
        <WaitingSteps />
      </Sheet>
    </Animated.View>
  )
}
