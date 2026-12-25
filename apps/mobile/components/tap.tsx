import { type ReactNode, useState } from 'react'
import { Pressable, type PressableProps, StyleSheet, View } from 'react-native'
import Animated, { useReducedMotion } from 'react-native-reanimated'

type TapProps = Omit<PressableProps, 'children' | 'style'> & {
  className: string
  children: ReactNode
}

/** Lo que se toca: se encoge bajo el dedo. */
export function Tap({ className, children, ...props }: TapProps) {
  const [isPressed, setIsPressed] = useState(false)
  const isMotionReduced = useReducedMotion()
  const pressed = isMotionReduced ? styles.dimmed : styles.shrunk

  return (
    <Pressable
      accessibilityRole="button"
      onPressIn={() => setIsPressed(true)}
      onPressOut={() => setIsPressed(false)}
      {...props}
    >
      <Animated.View style={[styles.resting, isPressed && pressed]}>
        <View className={className}>{children}</View>
      </Animated.View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  resting: {
    transform: [{ scale: 1 }],
    transitionProperty: 'transform',
    transitionDuration: 100,
    transitionTimingFunction: 'ease-out',
  },
  shrunk: { transform: [{ scale: 0.96 }] },
  dimmed: { opacity: 0.75 },
})
