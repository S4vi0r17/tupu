import { formatDistance, formatDuration } from '@tupu/geo'
import { View } from 'react-native'
import type { RideSummary } from '../lib/rides.ts'
import { Button } from './button.tsx'
import { Panel } from './panel.tsx'
import { ProgressSteps } from './ride-progress.tsx'
import { Text } from './text.tsx'
import { TurnArrow } from './turn-arrow.tsx'

type ArrivalPanelProps = {
  /** `null` si no se pudo guardar. */
  summary: RideSummary | null
  onDone: () => void
}

export function ArrivalPanel({ summary, onDone }: ArrivalPanelProps) {
  return (
    <Panel>
      <View className="flex-row items-center gap-4">
        <TurnArrow sign="arrival" filled={1} size="large" />
        <View className="flex-1 gap-1">
          <Text isNumber className="text-[44px] leading-[48px] font-bold text-foreground">
            Llegaste
          </Text>
          {summary ? (
            <Text className="text-[16px] leading-6 text-muted-foreground">
              {formatDistance(summary.distanceM)} en {formatDuration(summary.durationS)}. Guardado
              en Mis rutas.
            </Text>
          ) : null}
        </View>
      </View>
      <ProgressSteps fraction={1} />
      <Button label="Listo" onPress={onDone} primary />
    </Panel>
  )
}
