import { View } from 'react-native'
import { MAX_PLACES, type Place, placeIcon } from '../lib/places.ts'
import { Icon, type IconName } from './icon.tsx'
import { Tap } from './tap.tsx'
import { Text } from './text.tsx'

const TILE = 'min-h-[76px] items-center justify-center gap-2 rounded-md border px-1 py-2'

type PlaceTilesProps = {
  places: Place[]
  onGoTo: (place: Place) => void
  onAdd: () => void
}

export function PlaceTiles({ places, onGoTo, onAdd }: PlaceTilesProps) {
  // Vacíos, para que una ficha sola no ocupe toda la fila
  const gaps = Array.from({ length: Math.max(0, MAX_PLACES - 1 - places.length) }, (_, i) => i)

  return (
    <View className="flex-row gap-2.5">
      {places.map((place) => (
        <Tile
          key={place.id}
          icon={placeIcon(place.name)}
          label={place.name}
          look="border-muted bg-muted"
          onPress={() => onGoTo(place)}
        />
      ))}
      {places.length < MAX_PLACES ? (
        <Tile icon="add" label="Agregar" look="border-input bg-card" onPress={onAdd} />
      ) : null}
      {places.length === 0 ? (
        <View className="flex-[3] justify-center">
          <Text variant="body">Guarda tu casa o tu trabajo y ve con un toque.</Text>
        </View>
      ) : (
        gaps.map((gap) => <View key={gap} className="flex-1" />)
      )}
    </View>
  )
}

type TileProps = { icon: IconName; label: string; look: string; onPress: () => void }

function Tile({ icon, label, look, onPress }: TileProps) {
  return (
    <View className="flex-1">
      <Tap onPress={onPress} accessibilityLabel={label} className={`${TILE} ${look}`}>
        <Icon name={icon} />
        <Text variant="tile" numberOfLines={1}>
          {label}
        </Text>
      </Tap>
    </View>
  )
}
