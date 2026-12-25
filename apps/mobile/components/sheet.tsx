import type { ReactNode } from 'react'
import { StyleSheet, View } from 'react-native'
import { GestureDetector } from 'react-native-gesture-handler'
import Animated from 'react-native-reanimated'
import { useSheetSlide } from '../lib/sheet-slide.ts'
import { PanelHeader, type PanelHeaderProps } from './panel-header.tsx'
import { SheetHandle } from './sheet-handle.tsx'

type SheetProps = Partial<PanelHeaderProps> & {
  slideLabel: string
  onSlide: () => void
  isFolded?: boolean
  children?: ReactNode
}

export function Sheet({
  title,
  hint,
  isAlert,
  slideLabel,
  onSlide,
  isFolded,
  children,
}: SheetProps) {
  const { pan, scroll, scrollRef, onScroll, onLayout, style } = useSheetSlide({ isFolded, onSlide })

  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[styles.shrinking, style]} onLayout={onLayout}>
        <View className="shrink border-t border-border bg-card pb-safe">
          <SheetHandle
            accessibilityLabel={slideLabel}
            isPointingUp={isFolded === true}
            onPress={onSlide}
          />
          <GestureDetector gesture={scroll}>
            <Animated.ScrollView
              ref={scrollRef}
              onScroll={onScroll}
              style={styles.shrinking}
              contentContainerStyle={styles.content}
              overScrollMode="never"
              bounces={false}
              // Con el teclado abierto, el primer toque ya es del botón
              keyboardShouldPersistTaps="handled"
            >
              {title ? <PanelHeader title={title} hint={hint} isAlert={isAlert} /> : null}
              {children}
            </Animated.ScrollView>
          </GestureDetector>
        </View>
        {/* Sin esto, al subir con resorte se vería el mapa por debajo */}
        <View className="absolute inset-x-0 top-full h-60 bg-card" />
      </Animated.View>
    </GestureDetector>
  )
}

// Las clases de NativeWind no llegan a los componentes de Animated
const styles = StyleSheet.create({
  // Si no entra, o el teclado la aprieta, se encoge y su contenido se desliza
  shrinking: { flexGrow: 0, flexShrink: 1 },
  content: { gap: 12, paddingHorizontal: 16, paddingBottom: 16 },
})
