import { formatClock, formatDistance } from '@tupu/geo'
import { StyleSheet, View } from 'react-native'
import Animated, { useReducedMotion } from 'react-native-reanimated'
import { Text } from './text.tsx'

const STEPS = Array.from({ length: 14 }, (_, i) => i)
const WAVE_DELAY_MS = 90

/** La greca: catorce escalones que se llenan con el viaje. */
export function ProgressSteps({ fraction }: { fraction: number }) {
  const done = Math.round(fraction * STEPS.length)

  return (
    <View className="h-[21px] flex-row">
      {STEPS.map((step) => (
        <Step key={step} color={step < done ? 'bg-primary' : 'bg-border'} />
      ))}
    </View>
  )
}

/** La espera: la greca se llena en ola, sin fin. */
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

function Step({ color }: { color: string }) {
  return (
    <View className="flex-1 flex-row items-end">
      <View className={`h-[7px] flex-1 ${color}`} />
      <View className={`h-[14px] flex-1 ${color}`} />
      <View className={`h-[21px] flex-1 ${color}`} />
    </View>
  )
}

type RideProgressBarProps = {
  fraction: number
  remainingM: number
  remainingS: number
}

export function RideProgressBar({ fraction, remainingM, remainingS }: RideProgressBarProps) {
  const arrivesAt = new Date(Date.now() + remainingS * 1000)

  return (
    <View className="gap-2">
      <ProgressSteps fraction={fraction} />
      <View className="flex-row justify-between">
        <Text isNumber className="text-[26px] leading-[30px] font-bold text-foreground">
          {Math.round(fraction * 100)} %
        </Text>
        <Text isNumber className="text-[26px] leading-[30px] font-bold text-foreground">
          {formatDistance(remainingM)}
        </Text>
        <Text
          isNumber
          accessibilityLabel={`Llegas a las ${formatClock(arrivesAt)}`}
          className="text-[26px] leading-[30px] font-bold text-foreground"
        >
          {formatClock(arrivesAt)}
        </Text>
      </View>
    </View>
  )
}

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
