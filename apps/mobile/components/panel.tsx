import type { ReactNode } from 'react'
import { View } from 'react-native'
import { Text } from './text.tsx'

type PanelProps = {
  title?: string
  hint?: string
  children?: ReactNode
}

export function Panel({ title, hint, children }: PanelProps) {
  return (
    <View className="gap-3 rounded-md border border-border bg-card p-4">
      {title ? (
        <View className="gap-1">
          <Text className="text-[20px] font-bold text-foreground">{title}</Text>
          {hint ? (
            <Text className="text-[16px] leading-6 text-muted-foreground">{hint}</Text>
          ) : null}
        </View>
      ) : null}
      {children}
    </View>
  )
}
