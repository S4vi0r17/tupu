import { View } from 'react-native'
import { reliefColumns } from '../lib/elevation.ts'

const COLUMNS = 28
const BLOCK = 6

export function Relief({ elevationM }: { elevationM: number[] }) {
  const lowest = Math.round(Math.min(...elevationM))
  const highest = Math.round(Math.max(...elevationM))

  return (
    <View
      accessible
      accessibilityLabel={`Relieve de la ruta, de ${lowest} a ${highest} metros`}
      className="h-12 flex-row items-end"
    >
      {reliefColumns(elevationM, COLUMNS).map(({ level, isClimb }, column) => (
        <View
          // biome-ignore lint/suspicious/noArrayIndexKey: las columnas no se reordenan
          key={column}
          style={{ height: level * BLOCK }}
          className={`flex-1 ${isClimb ? 'bg-primary' : 'bg-map-cycleway'}`}
        />
      ))}
    </View>
  )
}
