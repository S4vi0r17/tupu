import { PixelRatio, View } from 'react-native'

type BlocksProps = {
  // `#` es un bloque, lo demás queda vacío
  rows: readonly string[]
  blockSize: number
  color: string
}

export function Blocks({ rows, blockSize, color }: BlocksProps) {
  // En píxeles enteros: si no, entre filas se ve una raya
  const size = PixelRatio.roundToNearestPixel(blockSize)

  // Una vista por tramo y no por bloque: un ícono pasa de unas 70 a unas 20
  const runs = rows.flatMap((row, y) =>
    [...row.matchAll(/#+/g)].map(({ index, 0: run }) => ({ x: index, y, length: run.length })),
  )

  return (
    <View style={{ width: (rows[0]?.length ?? 0) * size, height: rows.length * size }}>
      {runs.map(({ x, y, length }) => (
        <View
          key={`${x}-${y}`}
          className={`absolute ${color}`}
          style={{
            left: x * size,
            top: y * size,
            width: length * size,
            height: size,
          }}
        />
      ))}
    </View>
  )
}
