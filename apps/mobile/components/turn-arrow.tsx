import type { Sign } from '@tupu/contracts'
import { StyleSheet, View } from 'react-native'
import Animated, { FadeIn } from 'react-native-reanimated'
import { turnBlocks } from '../lib/turn-blocks.ts'
import { Text } from './text.tsx'

const SIZES = { small: { width: 56, height: 56 }, large: { width: 119, height: 119 } }
const CELLS = [0, 1, 2, 3, 4, 5, 6]

// Siete filas escalonadas: 450 ms en total (design.md)
const ROW_MS = 150
const ROW_DELAY_MS = 50

type TurnArrowProps = {
  sign: Sign
  /** De 0 a 1. */
  filled: number
  size: keyof typeof SIZES
  /** El número dentro del óvalo. */
  exit?: number | null
}

/** Se teje al montarse: con otro `key` por giro, se teje en cada uno. */
export function TurnArrow({ sign, filled, size, exit = null }: TurnArrowProps) {
  const blocks = turnBlocks(sign)

  return (
    <View style={SIZES[size]}>
      {CELLS.map((y) => (
        <Animated.View
          key={y}
          entering={FadeIn.duration(ROW_MS).delay(y * ROW_DELAY_MS)}
          style={styles.row}
        >
          {CELLS.map((x) => {
            const block = blocks[y * CELLS.length + x]
            const color = block && (block.order < filled ? 'bg-primary' : 'bg-border')
            return <View key={x} className={`flex-1 ${color ?? ''}`} />
          })}
        </Animated.View>
      ))}
      {exit !== null ? (
        <View className="absolute inset-0 items-center justify-center">
          <Text
            isNumber
            className={`font-bold text-foreground ${size === 'large' ? 'text-[44px] leading-[48px]' : 'text-[20px] leading-[24px]'}`}
          >
            {exit}
          </Text>
        </View>
      ) : null}
    </View>
  )
}

// Las clases de NativeWind no llegan a Animated.View
const styles = StyleSheet.create({ row: { flex: 1, flexDirection: 'row' } })
