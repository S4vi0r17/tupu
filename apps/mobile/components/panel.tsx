import type { ReactNode } from 'react'
import { View } from 'react-native'
import { PanelHeader, type PanelHeaderProps } from './panel-header.tsx'

type PanelProps = Partial<PanelHeaderProps> & { children?: ReactNode }

export function Panel({ title, hint, isAlert, children }: PanelProps) {
  return (
    <View className="gap-3 rounded-md border border-border bg-card p-4">
      {title ? <PanelHeader title={title} hint={hint} isAlert={isAlert} /> : null}
      {children}
    </View>
  )
}
