import { formatTurnDistance } from '@tupu/geo'
import { View } from 'react-native'
import { slopeLabel } from '../lib/elevation.ts'
import type { RideStep } from '../lib/guide.ts'
import { filledFraction } from '../lib/turn-blocks.ts'
import { Button } from './button.tsx'
import { Panel } from './panel.tsx'
import { RideProgressBar } from './ride-progress.tsx'
import { SlopeMark } from './slope-mark.tsx'
import { Text } from './text.tsx'
import { TurnArrow } from './turn-arrow.tsx'

type RidePanelProps = {
  step: RideStep | null
  durationS: number
  elevationM: number[]
  isRerouting: boolean
  /** En la vista de toda la ruta: más chico y con «Volver a mí». */
  onReturn?: () => void
}

export function RidePanel({ step, durationS, elevationM, isRerouting, onReturn }: RidePanelProps) {
  const back = onReturn ? <Button label="Volver a mí" onPress={onReturn} primary /> : null

  if (!step) return <Panel title="Buscando tu ubicación">{back}</Panel>

  if (!step.progress) {
    return (
      <Panel
        isAlert
        title="Estás fuera de la ruta"
        hint={isRerouting ? 'Buscando otra ruta.' : 'Vuelve a la línea granate para seguir.'}
      >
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
            className={`font-bold text-foreground ${isCompact ? 'text-[36px] leading-[40px]' : 'text-[44px] leading-[48px]'}`}
          >
            {formatTurnDistance(turnInM)}
          </Text>
          {slope ? <SlopeMark label={slope} /> : null}
          <Text
            numberOfLines={4}
            className="text-[17px] leading-[21px] font-semibold text-foreground"
          >
            {turn.alert ?? turn.instruction}
          </Text>
        </View>
      </View>
      <RideProgressBar
        fraction={fraction}
        remainingM={remainingM}
        remainingS={durationS * (1 - fraction)}
      />
      {back}
    </Panel>
  )
}
