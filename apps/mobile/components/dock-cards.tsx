import type { ReactNode } from 'react'
import { View } from 'react-native'

// Al pedalear no hay hoja: las tarjetas dejan ver el mapa alrededor (0055)
export function DockCards({ children }: { children: ReactNode }) {
  return (
    <View className="pb-safe" pointerEvents="box-none">
      <View className="m-3.5 gap-2.5" pointerEvents="box-none">
        {children}
      </View>
    </View>
  )
}
