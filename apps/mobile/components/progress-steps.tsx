import { View } from 'react-native'

export const STEPS = Array.from({ length: 14 }, (_, i) => i)

export function ProgressSteps({ fraction }: { fraction: number }) {
  const done = Math.round(fraction * STEPS.length)

  return (
    <View className="h-[21px] flex-row">
      {STEPS.map((step) => (
        <Step key={step} color={step < done ? 'bg-primary' : 'bg-border'} />
      ))}
    </View>
  )
}

export function Step({ color }: { color: string }) {
  return (
    <View className="flex-1 flex-row items-end">
      <View className={`h-[7px] flex-1 ${color}`} />
      <View className={`h-[14px] flex-1 ${color}`} />
      <View className={`h-[21px] flex-1 ${color}`} />
    </View>
  )
}
