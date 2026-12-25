import type { ReactNode } from 'react'
import { KeyboardAvoidingView, StyleSheet, View } from 'react-native'
import Animated from 'react-native-reanimated'
import { cut, LEAVE_MS, leave, rise } from '../lib/motion.ts'
import type { Notice } from '../lib/notice.ts'
import type { RoutePlan } from '../lib/route-plan.ts'
import { isRidePanelShown, type Screen } from '../lib/screen.ts'
import { Panel } from './panel.tsx'

type DockProps = {
  screen: Screen
  planStatus: RoutePlan['status']
  notice: Notice | null
  children: ReactNode
}

// Lo de abajo: cuando cambia la clave, sale un panel y entra el otro (0053)
function dockKey(screen: Screen, planStatus: RoutePlan['status']): string {
  // La misma en las dos vistas: con otra, la flecha se volvería a tejer
  if (isRidePanelShown(screen)) return 'ride'
  return screen === 'preview' ? `preview-${planStatus}` : screen
}

export function Dock({ screen, planStatus, notice, children }: DockProps) {
  return (
    <KeyboardAvoidingView
      behavior="padding"
      className="absolute inset-0 justify-end gap-2.5 pt-safe"
      pointerEvents="box-none"
    >
      {notice ? (
        <View className="mx-3.5">
          <Panel isAlert title={notice.title} hint={notice.hint} />
        </View>
      ) : null}

      <Animated.View
        key={dockKey(screen, planStatus)}
        entering={isRidePanelShown(screen) ? cut : rise(LEAVE_MS)}
        exiting={leave}
        style={styles.content}
        pointerEvents="box-none"
      >
        {children}
      </Animated.View>
    </KeyboardAvoidingView>
  )
}

// Las clases de NativeWind no llegan a Animated.View
const styles = StyleSheet.create({ content: { flexShrink: 1, gap: 10 } })
