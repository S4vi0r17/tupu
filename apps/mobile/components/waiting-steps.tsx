import { StyleSheet, View } from 'react-native'
import Animated, { useReducedMotion } from 'react-native-reanimated'
import { STEPS, Step } from './progress-steps.tsx'

const WAVE_DELAY_MS = 90

const VARIANTS = {
  panel: { resting: 'bg-border', wave: 'bg-primary' },
  // Sobre el granate del arranque, igual en los dos temas
  splash: { resting: 'bg-[#fbf8f140]', wave: 'bg-[#fbf8f1]' },
} as const

export function WaitingSteps({ variant = 'panel' }: { variant?: keyof typeof VARIANTS }) {
  const { resting, wave } = VARIANTS[variant]
  const isMotionReduced = useReducedMotion()
  return (
    <View className="h-[21px] flex-row">
      {STEPS.map((step) => (
        <View key={step} className="flex-1 flex-row">
          <Step color={resting} />
          {isMotionReduced ? null : (
            <Animated.View style={[styles.wave, { animationDelay: step * WAVE_DELAY_MS }]}>
              <Step color={wave} />
            </Animated.View>
          )}
        </View>
      ))}
    </View>
  )
}

// Las clases de NativeWind no llegan a Animated.View
const styles = StyleSheet.create({
  wave: {
    ...StyleSheet.absoluteFill,
    flexDirection: 'row',
    opacity: 0,
    animationName: {
      '0%': { opacity: 0 },
      '25%': { opacity: 1 },
      '60%': { opacity: 0 },
      '100%': { opacity: 0 },
    },
    animationDuration: 1400,
    animationIterationCount: 'infinite',
  },
})
