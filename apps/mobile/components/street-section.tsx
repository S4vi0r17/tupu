import type { WayKind } from '@tupu/contracts'
import { View } from 'react-native'

/** El corte de la calle visto desde arriba, con tu carril lleno. */
export function StreetSection({ kind }: { kind: WayKind }) {
  return (
    <View className="h-[46px] w-[92px] flex-row gap-0.5">
      <View className={`flex-[2] ${kind === 'footway' ? 'bg-map-park' : 'bg-border'}`} />
      <View className="flex-[4] items-center justify-center bg-primary">
        <View className="h-0 w-0 border-r-[7px] border-b-[10px] border-l-[7px] border-r-transparent border-b-primary-foreground border-l-transparent" />
        <View className="h-2 w-1 bg-primary-foreground" />
      </View>
      {kind === 'cycleway' ? <View className="w-[7px] bg-foreground" /> : null}
      {kind === 'footway' ? (
        <View className="flex-[2] bg-map-park" />
      ) : (
        <View className="flex-[3] items-center justify-center bg-muted">
          <View className="h-[22px] w-[13px] justify-between rounded-md bg-muted-foreground px-0.5 py-1">
            <View className="h-1 bg-card" />
            <View className="h-0.5 bg-card" />
          </View>
        </View>
      )}
    </View>
  )
}
