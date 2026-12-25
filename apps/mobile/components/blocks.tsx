import { View } from 'react-native'

type BlocksProps = {
  // `#` es un bloque, lo demás queda vacío
  rows: readonly string[]
  blockSize: number
  color: string
}

export function Blocks({ rows, blockSize, color }: BlocksProps) {
  const blocks = rows.flatMap((row, y) =>
    [...row].flatMap((cell, x) => (cell === '#' ? [{ x, y }] : [])),
  )

  return (
    <View style={{ width: (rows[0]?.length ?? 0) * blockSize, height: rows.length * blockSize }}>
      {blocks.map(({ x, y }) => (
        <View
          key={`${x}-${y}`}
          className={`absolute ${color}`}
          style={{ left: x * blockSize, top: y * blockSize, width: blockSize, height: blockSize }}
        />
      ))}
    </View>
  )
}
