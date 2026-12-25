import type { ReactNode } from 'react'
import { View } from 'react-native'
import { AlertSign } from './alert-sign.tsx'
import { Text } from './text.tsx'

type PanelProps = {
  title?: string
  hint?: string
  /** Un aviso: lleva el signo al lado del título. */
  isAlert?: boolean
  children?: ReactNode
}

export function Panel({ title, hint, isAlert = false, children }: PanelProps) {
  return (
    <View className="gap-3 rounded-md border border-border bg-card p-4">
      {title ? (
        <View className="flex-row gap-3">
          {isAlert ? <AlertSign /> : null}
          <View className="flex-1 gap-1">
            <Text className="text-[24px] leading-[28px] font-bold text-foreground">{title}</Text>
            {hint ? (
              <Text className="text-[20px] leading-[26px] text-foreground">{hint}</Text>
            ) : null}
          </View>
        </View>
      ) : null}
      {children}
    </View>
  )
}
