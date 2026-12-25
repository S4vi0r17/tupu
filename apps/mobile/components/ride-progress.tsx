import { formatClock, formatDistance } from '@tupu/geo'
import { View } from 'react-native'
import { Text } from './text.tsx'

const STEPS = Array.from({ length: 14 }, (_, i) => i)

/** La greca: catorce escalones que se llenan con el viaje. */
export function ProgressSteps({ fraction }: { fraction: number }) {
  const done = Math.round(fraction * STEPS.length)

  return (
    <View className="h-[21px] flex-row">
      {STEPS.map((step) => {
        const color = step < done ? 'bg-primary' : 'bg-border'
        return (
          <View key={step} className="flex-1 flex-row items-end">
            <View className={`h-[7px] flex-1 ${color}`} />
            <View className={`h-[14px] flex-1 ${color}`} />
            <View className={`h-[21px] flex-1 ${color}`} />
          </View>
        )
      })}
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
