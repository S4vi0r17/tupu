import { formatTurnDistance } from '@tupu/geo'
import { Pressable, View } from 'react-native'
import { slopePercent } from '../lib/elevation.ts'
import type { RideStep } from '../lib/guide.ts'
import { filledFraction } from '../lib/turn-blocks.ts'
import type { Way } from '../lib/ways.ts'
import { Button } from './button.tsx'
import { Panel } from './panel.tsx'
import { RideProgressBar } from './ride-progress-bar.tsx'
import { SlopeMark } from './slope-mark.tsx'
import { Text } from './text.tsx'
import { TurnArrow } from './turn-arrow.tsx'
import { WaitingSteps } from './waiting-steps.tsx'
import { WayRow } from './way-row.tsx'

type RidePanelProps = {
  step: RideStep | null
  durationS: number
  elevationM: number[]
  ways: Way[]
  isWayShown: boolean
  onToggleWay: () => void
  isRerouting: boolean
  // Solo en la vista de toda la ruta, que es más chica
  onReturn?: () => void
}

export function RidePanel({
  step,
  durationS,
  elevationM,
  ways,
  isWayShown,
  onToggleWay,
  isRerouting,
  onReturn,
}: RidePanelProps) {
  const back = onReturn ? <Button label="Volver a mí" onPress={onReturn} variant="primary" /> : null

  if (!step) {
    return (
      <Panel title="Buscando tu ubicación">
        <WaitingSteps />
        {back}
      </Panel>
    )
  }

  if (!step.progress) {
    return (
      <Panel
        isAlert
        title="Estás fuera de la ruta"
        hint={isRerouting ? 'Buscando otra ruta.' : 'Vuelve a la línea de la ruta.'}
      >
        {isRerouting ? <WaitingSteps /> : null}
        {back}
      </Panel>
    )
  }

  const { turn, turnInM, riddenFraction, remainingM } = step.progress
  const isCompact = onReturn !== undefined
  const slope = isCompact ? null : slopePercent(elevationM, step.riddenM)

  return (
    <Panel>
      <View className="flex-row items-center gap-3.5">
        <TurnArrow
          key={turn.shapeIndex}
          sign={turn.sign}
          filledFraction={filledFraction(turnInM)}
          size={isCompact ? 'small' : 'large'}
          roundaboutExit={turn.roundaboutExit}
        />
        <View className="flex-1 gap-1">
          <Text variant={isCompact ? 'distance' : 'turnDistance'}>
            {formatTurnDistance(turnInM)}
          </Text>
          {slope !== null ? <SlopeMark percent={slope} /> : null}
          <Text numberOfLines={3} variant="street">
            {turn.street ?? turn.alert ?? turn.instruction}
          </Text>
        </View>
      </View>
      {isWayShown ? <WayRow ways={ways} riddenM={step.riddenM} /> : null}
      <Pressable
        accessibilityRole="button"
        accessibilityHint={isWayShown ? 'Oculta el tipo de vía' : 'Muestra el tipo de vía'}
        onPress={onToggleWay}
        className="min-h-12 justify-center"
      >
        <RideProgressBar
          riddenFraction={riddenFraction}
          remainingM={remainingM}
          remainingS={durationS * (1 - riddenFraction)}
        />
      </Pressable>
      {back}
    </Panel>
  )
}
