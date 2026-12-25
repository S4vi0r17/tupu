import { View } from 'react-native'
import { Tap } from './tap.tsx'
import { Text } from './text.tsx'

type ButtonProps = {
  label: string
  onPress: () => void
  primary?: boolean
}

export function Button({ label, onPress, primary = false }: ButtonProps) {
  return (
    <Tap
      onPress={onPress}
      className={`items-center justify-center px-4 ${primary ? 'min-h-[54px]' : 'min-h-12 rounded-md bg-muted'}`}
    >
      {primary ? <SteppedFill /> : null}
      <Text
        className={`text-[20px] font-semibold ${primary ? 'text-primary-foreground' : 'text-foreground'}`}
      >
        {label}
      </Text>
    </Tap>
  )
}

/** El fondo con las esquinas en escalón. */
function SteppedFill() {
  return (
    <>
      {/* Sin encimarse: al desvanecerse se vería el cruce */}
      <View className="absolute inset-y-2 left-0 w-2 bg-primary" />
      <View className="absolute inset-x-2 inset-y-0 bg-primary" />
      <View className="absolute inset-y-2 right-0 w-2 bg-primary" />
    </>
  )
}
