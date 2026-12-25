import { View } from 'react-native'
import { describeWay, type Way } from '../lib/ways.ts'
import { StreetSection } from './street-section.tsx'
import { Text } from './text.tsx'

export function WayRow({ ways, riddenM }: { ways: Way[]; riddenM: number }) {
  const way = describeWay(ways, riddenM)
  if (!way) return null

  return (
    <View className="flex-row items-center gap-3 border-t border-border pt-3">
      <StreetSection kind={way.kind} />
      <View className="flex-1">
        <Text className="text-[17px] leading-[21px] font-semibold text-foreground">
          {way.title}
        </Text>
        <View className="flex-row items-center gap-1.5">
          {way.isWarning ? (
            <View className="h-[18px] w-[18px] items-center justify-center bg-accent">
              <Text
                isNumber
                className="text-[15px] leading-[18px] font-bold text-accent-foreground"
              >
                !
              </Text>
            </View>
          ) : null}
          <Text
            className={`flex-1 text-[15px] leading-5 ${way.isWarning ? 'font-semibold text-foreground' : 'text-muted-foreground'}`}
          >
            {way.hint}
          </Text>
        </View>
      </View>
    </View>
  )
}
