import { View } from 'react-native'
import { AlertSign } from './alert-sign.tsx'
import { Text } from './text.tsx'

export type PanelHeaderProps = { title: string; hint?: string; isAlert?: boolean }

export function PanelHeader({ title, hint, isAlert = false }: PanelHeaderProps) {
  return (
    <View className="flex-row gap-3">
      {isAlert ? <AlertSign /> : null}
      <View className="flex-1 gap-1">
        <Text variant="title">{title}</Text>
        {hint ? <Text variant="body">{hint}</Text> : null}
      </View>
    </View>
  )
}
