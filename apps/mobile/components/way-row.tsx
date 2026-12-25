import { View } from 'react-native'
import { describeWay, type Way } from '../lib/ways.ts'
import { AlertSign } from './alert-sign.tsx'
import { StreetSection } from './street-section.tsx'
import { Text } from './text.tsx'

export function WayRow({ ways, riddenM }: { ways: Way[]; riddenM: number }) {
  const way = describeWay(ways, riddenM)
  if (!way) return null

  return (
    <View className="flex-row items-center gap-3 border-t border-border pt-3">
      <StreetSection kind={way.kind} />
      <View className="flex-1">
        <Text variant="way">{way.title}</Text>
        <Text variant="upcoming">{way.hint}</Text>
      </View>
      {way.isWarning ? <AlertSign /> : null}
    </View>
  )
}
