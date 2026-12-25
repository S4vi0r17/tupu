import { Pressable } from 'react-native'
import { Text } from './text.tsx'

type ButtonProps = {
  label: string
  onPress: () => void
  primary?: boolean
}

export function Button({ label, onPress, primary = false }: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className={`items-center justify-center rounded-md px-4 ${primary ? 'min-h-[54px] bg-primary' : 'min-h-12 bg-muted'}`}
    >
      <Text
        className={`text-[20px] font-semibold ${primary ? 'text-primary-foreground' : 'text-foreground'}`}
      >
        {label}
      </Text>
    </Pressable>
  )
}
