import { formatTurnDistance } from '@tupu/geo'
import { Pressable, View } from 'react-native'
import { slopeLabel } from '../lib/elevation.ts'
import type { RideStep } from '../lib/guide.ts'
import { filledFraction } from '../lib/turn-blocks.ts'
import type { Way } from '../lib/ways.ts'
import { Button } from './button.tsx'
import { Panel } from './panel.tsx'
import { RideProgressBar, WaitingSteps } from './ride-progress.tsx'
import { SlopeMark } from './slope-mark.tsx'
import { Text } from './text.tsx'
import { TurnArrow } from './turn-arrow.tsx'
import { WayRow } from './way-row.tsx'

type RidePanelProps = {
  step: RideStep | null
  durationS: number
  elevationM: number[]
  ways: Way[]
  isWayShown: boolean
  onToggleWay: () => void
  isRerouting: boolean
  /** En la vista de toda la ruta: más chico y con «Volver a mí». */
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
  const back = onReturn ? <Button label="Volver a mí" onPress={onReturn} primary /> : null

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

  const { turn, turnInM, fraction, remainingM } = step.progress
  const isCompact = onReturn !== undefined
  const slope = isCompact ? null : slopeLabel(elevationM, step.riddenM)

  return (
    <Panel>
      <View className="flex-row items-center gap-3.5">
        <TurnArrow
          key={turn.shapeIndex}
          sign={turn.sign}
          filled={filledFraction(turnInM)}
          size={isCompact ? 'small' : 'large'}
          exit={turn.roundaboutExit}
        />
        <View className="flex-1 gap-1">
          <Text
            isNumber
            className={`font-bold text-foreground ${isCompact ? 'text-[36px] leading-[40px]' : 'text-[64px] leading-[66px]'}`}
          >
            {formatTurnDistance(turnInM)}
          </Text>
          {slope ? <SlopeMark label={slope} /> : null}
          <Text
            numberOfLines={3}
            className="text-[26px] leading-[30px] font-semibold text-foreground"
          >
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
          fraction={fraction}
          remainingM={remainingM}
          remainingS={durationS * (1 - fraction)}
        />
      </Pressable>
      {back}
    </Panel>
  )
}
