import type { ReactNode } from 'react'
import { KeyboardAvoidingView, StyleSheet, View } from 'react-native'
import Animated from 'react-native-reanimated'
import { appear, cut, LEAVE_MS, leave, rise } from '../lib/motion.ts'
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

function enteringFor(screen: Screen) {
  if (isRidePanelShown(screen)) return cut
  return screen === 'home' ? appear : rise(LEAVE_MS)
}

export function Dock({ screen, planStatus, notice, children }: DockProps) {
  return (
    <KeyboardAvoidingView
      behavior="padding"
      className="absolute inset-0 justify-end"
      pointerEvents="box-none"
    >
      <View className="pb-safe" pointerEvents="box-none">
        <View className="m-3.5 gap-2.5" pointerEvents="box-none">
          {notice ? <Panel isAlert title={notice.title} hint={notice.hint} /> : null}

          <Animated.View
            key={dockKey(screen, planStatus)}
            entering={enteringFor(screen)}
            exiting={leave}
            style={styles.content}
            pointerEvents="box-none"
          >
            {children}
          </Animated.View>
        </View>
      </View>
    </KeyboardAvoidingView>
  )
}

// Las clases de NativeWind no llegan a Animated.View
const styles = StyleSheet.create({ content: { gap: 10 } })
