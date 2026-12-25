import { formatDistance, formatDuration } from '@tupu/geo'
import { View } from 'react-native'
import { Button } from './button.tsx'
import { Panel } from './panel.tsx'
import { ProgressSteps } from './ride-progress.tsx'
import { Text } from './text.tsx'
import { TurnArrow } from './turn-arrow.tsx'

type ArrivalPanelProps = {
  distanceM: number
  durationS: number
  onDone: () => void
}

export function ArrivalPanel({ distanceM, durationS, onDone }: ArrivalPanelProps) {
  return (
    <Panel>
      <View className="flex-row items-center gap-4">
        <TurnArrow sign="arrival" filled={1} size="large" />
        <View className="flex-1 gap-1">
          <Text isNumber className="text-[44px] leading-[48px] font-bold text-foreground">
            Llegaste
          </Text>
          <Text className="text-[16px] text-muted-foreground">
            {formatDistance(distanceM)} en {formatDuration(durationS)}
          </Text>
        </View>
      </View>
      <ProgressSteps fraction={1} />
      <Button label="Listo" onPress={onDone} primary />
    </Panel>
  )
}
