import { SteppedFill } from './stepped-fill.tsx'
import { Tap } from './tap.tsx'
import { Text } from './text.tsx'

const VARIANTS = {
  // Solo uno por pantalla (0047)
  primary: 'min-h-[54px] items-center justify-center px-4',
  secondary: 'min-h-12 items-center justify-center rounded-md bg-muted px-4',
  map: 'min-h-12 items-center justify-center rounded-md border border-border bg-card px-4',
} as const

type ButtonProps = {
  label: string
  onPress: () => void
  variant?: keyof typeof VARIANTS
}

export function Button({ label, onPress, variant = 'secondary' }: ButtonProps) {
  const isPrimary = variant === 'primary'

  return (
    <Tap onPress={onPress} className={VARIANTS[variant]}>
      {isPrimary ? <SteppedFill /> : null}
      <Text variant="label" tone={isPrimary ? 'onPrimary' : 'default'}>
        {label}
      </Text>
    </Tap>
  )
}
