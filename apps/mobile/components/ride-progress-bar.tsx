import { formatClock, formatDistance } from '@tupu/geo'
import { View } from 'react-native'
import { ProgressSteps } from './progress-steps.tsx'
import { Text } from './text.tsx'

type RideProgressBarProps = {
  riddenFraction: number
  remainingM: number
  remainingS: number
}

export function RideProgressBar({ riddenFraction, remainingM, remainingS }: RideProgressBarProps) {
  const arrivesAt = new Date(Date.now() + remainingS * 1000)

  return (
    <View className="gap-2">
      <ProgressSteps fraction={riddenFraction} />
      <View className="flex-row justify-between">
        <Text variant="progress">{Math.round(riddenFraction * 100)} %</Text>
        <Text variant="progress">{formatDistance(remainingM)}</Text>
        <Text accessibilityLabel={`Llegas a las ${formatClock(arrivesAt)}`} variant="progress">
          {formatClock(arrivesAt)}
        </Text>
      </View>
    </View>
  )
}
