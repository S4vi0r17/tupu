import type { ReactNode } from 'react'
import { Tap } from './tap.tsx'

type MapIconButtonProps = {
  accessibilityLabel: string
  onPress: () => void
  children: ReactNode
}

export function MapIconButton({ accessibilityLabel, onPress, children }: MapIconButtonProps) {
  return (
    <Tap
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      className="h-12 w-12 items-center justify-center gap-1.5 rounded-md border border-border bg-card"
    >
      {children}
    </Tap>
  )
}
