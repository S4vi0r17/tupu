import * as SplashScreen from 'expo-splash-screen'
import { useEffect, useState } from 'react'
import { StyleSheet, useWindowDimensions, View } from 'react-native'
import Animated, { useReducedMotion } from 'react-native-reanimated'
import { useHasWaited } from '../lib/has-waited.ts'
import { SPLASH_LIMIT_MS } from '../lib/splash-limit.ts'
import { Text } from './text.tsx'
import { WaitingSteps } from './waiting-steps.tsx'

// El mismo dibujo, tamaño y color que splash.svg y app.json: si difieren, se ve el salto
const ROWS = ['m.....m', '..#....', '.##....', '#######', '.##...#', '..#...#', 'm.....#']
const BLOCK_SIZE = 18.75
const GROUND = '#921238'
const BLOCK_COLORS: Record<string, string> = { '#': '#fbf8f1', m: '#e6ac3d' }

const COLUMNS = Array.from({ length: 14 }, (_, i) => i)

// Antes, un parpadeo parecería un error
const SLOW_MS = 1_000

// El primer cuadro sin el splash de Android es el más lento
const START_MS = 80
const ROW_DELAY_MS = 40
const ROW_MS = 60
const OPEN_MS = START_MS + ROW_DELAY_MS * ROWS.length
const COLUMN_DELAY_MS = 15
const COLUMN_MS = 260
const TOTAL_MS = OPEN_MS + COLUMN_DELAY_MS * COLUMNS.length + COLUMN_MS

type SplashCurtainProps = {
  // Mientras no se sabe dónde abrir, el mapa todavía no existe
  isLocating: boolean
  isMapReady: boolean
}

export function SplashCurtain({ isLocating, isMapReady }: SplashCurtainProps) {
  const { width, height } = useWindowDimensions()
  const isMotionReduced = useReducedMotion()
  const isLate = useHasWaited(SPLASH_LIMIT_MS, !isLocating)
  const isLeaving = isMapReady || isLate
  const isSlow = useHasWaited(SLOW_MS, isLocating) && isLocating
  const [isGone, setIsGone] = useState(false)

  // El de Android es una imagen fija y taparía la greca
  useEffect(() => {
    if (isLeaving || isSlow) SplashScreen.hide()
  }, [isLeaving, isSlow])

  useEffect(() => {
    if (!isLeaving) return
    const timer = setTimeout(() => setIsGone(true), TOTAL_MS + 100)
    return () => clearTimeout(timer)
  }, [isLeaving])

  if (isGone || (isLeaving && isMotionReduced)) return null

  const columnWidth = width / COLUMNS.length

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {COLUMNS.map((column) => (
        <Animated.View
          key={column}
          style={[
            styles.column,
            // Un punto de más tapa la rendija entre columnas
            { left: column * columnWidth, width: columnWidth + 1 },
            isLeaving && {
              animationName: {
                from: { transform: [{ translateY: 0 }] },
                to: { transform: [{ translateY: -height * 1.1 }] },
              },
              animationDuration: COLUMN_MS,
              animationDelay: OPEN_MS + column * COLUMN_DELAY_MS,
              animationTimingFunction: 'ease-in',
              animationFillMode: 'forwards',
            },
          ]}
        />
      ))}

      <View style={styles.center}>
        {ROWS.map((row, y) => (
          <Animated.View
            // biome-ignore lint/suspicious/noArrayIndexKey: el dibujo no cambia
            key={y}
            style={[
              styles.row,
              isLeaving && {
                animationName: { from: { opacity: 1 }, to: { opacity: 0 } },
                animationDuration: ROW_MS,
                animationDelay: START_MS + (ROWS.length - 1 - y) * ROW_DELAY_MS,
                animationFillMode: 'forwards',
              },
            ]}
          >
            {[...row].map((cell, x) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: el dibujo no cambia
              <View key={x} style={[styles.block, { backgroundColor: BLOCK_COLORS[cell] }]} />
            ))}
          </Animated.View>
        ))}
      </View>

      {isSlow ? (
        <View style={styles.waiting}>
          <WaitingSteps variant="splash" />
          <View style={styles.caption}>
            <Text variant="label" tone="onSplash">
              Buscando tu ubicación
            </Text>
          </View>
        </View>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create({
  column: { position: 'absolute', top: 0, bottom: 0, backgroundColor: GROUND },
  center: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
  waiting: { position: 'absolute', top: '50%', left: 48, right: 48, marginTop: 126, gap: 16 },
  caption: { alignItems: 'center' },
  row: { flexDirection: 'row' },
  block: { width: BLOCK_SIZE, height: BLOCK_SIZE },
})
