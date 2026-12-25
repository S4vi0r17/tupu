import type { LayoutChangeEvent } from 'react-native'
import { Gesture } from 'react-native-gesture-handler'
import type Animated from 'react-native-reanimated'
import {
  scrollTo,
  useAnimatedRef,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated'
import { scheduleOnRN } from 'react-native-worklets'
import { LEAVE_MS } from './motion.ts'

export const HANDLE_HEIGHT = 48

const START_PX = 8
const SLIDE_PX = 60
// Un empujón corto y rápido también cuenta
const FLICK_PX_PER_S = 500
const MAX_STRETCH_PX = 24

const SETTLE = { duration: 400, dampingRatio: 0.8 }

type SheetSlideOptions = {
  // Sin definir, la hoja no se pliega: deslizarla la cierra
  isFolded: boolean | undefined
  onSlide: () => void
}

// La hoja sigue al dedo. Con scroll adentro, solo baja cuando el contenido ya llegó arriba (0055)
export function useSheetSlide({ isFolded, onSlide }: SheetSlideOptions) {
  const scrollRef = useAnimatedRef<Animated.ScrollView>()
  const offset = useSharedValue(0)
  const height = useSharedValue(0)
  const scrollY = useSharedValue(0)
  // Lo que el dedo ya recorrió antes de que la hoja empiece a moverse
  const usedByScroll = useSharedValue(0)
  const isOnHandle = useSharedValue(false)

  const onScroll = useAnimatedScrollHandler((event) => {
    scrollY.value = event.contentOffset.y
  })

  const scroll = Gesture.Native()
  const pan = Gesture.Pan()
    .activeOffsetY([-START_PX, START_PX])
    .simultaneousWithExternalGesture(scroll)
    .onBegin(({ y }) => {
      isOnHandle.value = y <= HANDLE_HEIGHT
      usedByScroll.value = 0
    })
    .onUpdate(({ translationY }) => {
      if (!isOnHandle.value && scrollY.value > 0 && offset.value <= 0) {
        usedByScroll.value = translationY
        return
      }

      const next = translationY - usedByScroll.value
      offset.value =
        isOnHandle.value || isFolded ? Math.max(-MAX_STRETCH_PX, next) : Math.max(0, next)
      // Con la hoja a medio bajar, subir el dedo la devuelve antes de mover el contenido
      if (offset.value > 0 && !isOnHandle.value) scrollTo(scrollRef, 0, 0, false)
    })
    .onEnd(({ velocityY }) => {
      const direction = isFolded ? -1 : 1
      const dragged = offset.value * direction
      // Llegar arriba con impulso no debe cerrar la hoja
      const isFlick = usedByScroll.value === 0 && velocityY * direction > FLICK_PX_PER_S
      const hasSlid = isFolded ? dragged > START_PX : dragged > SLIDE_PX || (dragged > 0 && isFlick)

      if (!hasSlid) {
        offset.value = withSpring(0, SETTLE)
        return
      }
      if (isFolded === undefined) offset.value = withTiming(height.value, { duration: LEAVE_MS })
      scheduleOnRN(onSlide)
    })
    .onFinalize((_, wasRecognized) => {
      if (!wasRecognized) offset.value = withSpring(0, SETTLE)
    })

  // Al plegarse cambia de alto: el borde parte de donde estaba y se acomoda
  const onLayout = ({ nativeEvent }: LayoutChangeEvent) => {
    const next = nativeEvent.layout.height
    if (isFolded !== undefined && height.value > 0 && height.value !== next) {
      offset.value += next - height.value
      offset.value = withSpring(0, SETTLE)
    }
    height.value = next
  }

  const style = useAnimatedStyle(() => ({ transform: [{ translateY: offset.value }] }))

  return { pan, scroll, scrollRef, onScroll, onLayout, style }
}
