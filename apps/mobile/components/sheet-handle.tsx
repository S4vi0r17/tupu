import { Pressable } from 'react-native'
import { HANDLE_HEIGHT } from '../lib/sheet-slide.ts'
import { Blocks } from './blocks.tsx'

const DOWN = ['###.......###', '..###...###..', '....#####....']
const UP = [...DOWN].reverse()

type SheetHandleProps = {
  accessibilityLabel: string
  isPointingUp: boolean
  onPress: () => void
}

export function SheetHandle({ accessibilityLabel, isPointingUp, onPress }: SheetHandleProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={{ height: HANDLE_HEIGHT }}
      className="items-center justify-center"
    >
      <Blocks rows={isPointingUp ? UP : DOWN} blockSize={4} color="bg-primary" />
    </Pressable>
  )
}
