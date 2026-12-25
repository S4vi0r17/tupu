import type { Sign } from '@tupu/contracts'
import { View } from 'react-native'
import { turnBlocks } from '../lib/turn-blocks.ts'

const SIZES = { small: { width: 56, height: 56 }, large: { width: 119, height: 119 } }

type TurnArrowProps = {
  sign: Sign
  /** De 0 a 1. */
  filled: number
  size: keyof typeof SIZES
}

export function TurnArrow({ sign, filled, size }: TurnArrowProps) {
  const blocks = turnBlocks(sign)

  return (
    <View style={SIZES[size]}>
      {[0, 1, 2, 3, 4, 5, 6].map((y) => (
        <View key={y} className="flex-1 flex-row">
          {[0, 1, 2, 3, 4, 5, 6].map((x) => {
            const block = blocks[y * 7 + x]
            const color = block && (block.order < filled ? 'bg-primary' : 'bg-border')
            return <View key={x} className={`flex-1 ${color ?? ''}`} />
          })}
        </View>
      ))}
    </View>
  )
}
