import { StyleSheet, View } from 'react-native'
import Animated, { useReducedMotion } from 'react-native-reanimated'
import { ProgressSteps, STEPS, Step } from './progress-steps.tsx'

const WAVE_DELAY_MS = 90

export function WaitingSteps() {
  const isMotionReduced = useReducedMotion()
  if (isMotionReduced) return <ProgressSteps fraction={0} />

  return (
    <View className="h-[21px] flex-row">
      {STEPS.map((step) => (
        <View key={step} className="flex-1 flex-row">
          <Step color="bg-border" />
          <Animated.View style={[styles.wave, { animationDelay: step * WAVE_DELAY_MS }]}>
            <Step color="bg-primary" />
          </Animated.View>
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
