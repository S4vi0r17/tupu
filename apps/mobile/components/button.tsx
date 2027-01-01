import { View } from 'react-native'
import { Icon, type IconName } from './icon.tsx'
import { SteppedFill } from './stepped-fill.tsx'
import { Tap } from './tap.tsx'
import { Text } from './text.tsx'

const VARIANTS = {
  // Solo uno por pantalla (0047)
  primary: 'min-h-[54px] flex-row items-center gap-3 justify-center px-4',
  secondary: 'min-h-12 flex-row items-center justify-center gap-3 rounded-md bg-muted px-4',
  // La entrada a otra pantalla, sin fondo
  row: 'min-h-12 flex-row items-center gap-3',
  map: 'min-h-12 items-center justify-center rounded-md border border-border bg-card px-4',
} as const

type ButtonProps = {
  label: string
  icon?: IconName
  onPress: () => void
  variant?: keyof typeof VARIANTS
}

export function Button({ label, icon, onPress, variant = 'secondary' }: ButtonProps) {
  const isPrimary = variant === 'primary'

  return (
    <Tap onPress={onPress} className={VARIANTS[variant]}>
      {isPrimary ? <SteppedFill /> : null}
      {icon ? (
        <Icon name={icon} color={isPrimary ? 'bg-primary-foreground' : 'bg-foreground'} />
      ) : null}
      <View className="shrink">
        <Text variant="label" tone={isPrimary ? 'onPrimary' : 'default'}>
          {label}
        </Text>
      </View>
    </Tap>
  )
}
