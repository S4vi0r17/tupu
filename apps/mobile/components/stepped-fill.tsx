import { View } from 'react-native'

// Tres piezas sin encimarse: al desvanecerse se vería el cruce
export function SteppedFill() {
  return (
    <>
      <View className="absolute inset-y-2 left-0 w-2 bg-primary" />
      <View className="absolute inset-x-2 inset-y-0 bg-primary" />
      <View className="absolute inset-y-2 right-0 w-2 bg-primary" />
    </>
  )
}
