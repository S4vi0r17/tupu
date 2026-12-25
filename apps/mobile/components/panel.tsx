import type { ReactNode } from 'react'
import { View } from 'react-native'
import { Text } from './text.tsx'

type PanelProps = {
  title?: string
  hint?: string
  /** Un aviso: lleva el signo al lado del título. */
  isAlert?: boolean
  children?: ReactNode
}

/** El «!» en un bloque de esquinas en escalón. */
function AlertSign() {
  return (
    <View className="h-9 w-9 items-center justify-center">
      <View className="absolute inset-x-0 inset-y-[9px] bg-accent" />
      <View className="absolute inset-x-[9px] inset-y-0 bg-accent" />
      <Text isNumber className="text-[24px] leading-[28px] font-bold text-accent-foreground">
        !
      </Text>
    </View>
  )
}

export function Panel({ title, hint, isAlert = false, children }: PanelProps) {
  return (
    <View className="gap-3 rounded-md border border-border bg-card p-4">
      {title ? (
        <View className="flex-row gap-3">
          {isAlert ? <AlertSign /> : null}
          <View className="flex-1 gap-1">
            <Text className="text-[20px] font-bold text-foreground">{title}</Text>
            {hint ? (
              <Text className="text-[16px] leading-6 text-muted-foreground">{hint}</Text>
            ) : null}
          </View>
        </View>
      ) : null}
      {children}
    </View>
  )
}
