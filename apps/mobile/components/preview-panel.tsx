import { formatDistance, formatDuration } from '@tupu/geo'
import { View } from 'react-native'
import type { RoutePlan } from '../lib/route.ts'
import { Button } from './button.tsx'
import { Panel } from './panel.tsx'
import { Relief } from './relief.tsx'
import { Text } from './text.tsx'
import { WayStrip } from './way-strip.tsx'

type PreviewPanelProps = {
  plan: RoutePlan
  isLocationDenied: boolean
  onStart: () => void
  onPickStart: () => void
  onPickDestination: () => void
  onQuit: () => void
}

export function PreviewPanel({
  plan,
  isLocationDenied,
  onStart,
  onPickStart,
  onPickDestination,
  onQuit,
}: PreviewPanelProps) {
  const quit = <Button label="Quitar ruta" onPress={onQuit} />

  switch (plan.status) {
    case 'idle':
      return (
        <Panel
          isAlert={isLocationDenied}
          title={isLocationDenied ? 'No sabemos dónde estás' : 'Buscando tu ubicación'}
          hint={
            isLocationDenied
              ? 'Da permiso de ubicación, o marca tu salida en el mapa.'
              : 'También puedes marcar tu salida en el mapa.'
          }
        >
          <Button label="Marcar mi salida" onPress={onPickStart} primary />
          {quit}
        </Panel>
      )
    case 'loading':
      return (
        <Panel title="Buscando tu ruta" hint="Prefiere ciclovías y evita subidas.">
          {quit}
        </Panel>
      )
    case 'no-route':
      return (
        <Panel
          isAlert
          title="No hay ruta en bici hasta ahí"
          hint="Prueba con un punto sobre una calle."
        >
          <Button label="Mover el destino" onPress={onPickDestination} primary />
          {quit}
        </Panel>
      )
    case 'unavailable':
      return (
        <Panel
          isAlert
          title="No se pudo calcular la ruta"
          hint="Revisa tu señal o prueba en un rato."
        >
          <Button label="Reintentar" onPress={plan.retry} primary />
          {quit}
        </Panel>
      )
    case 'ready':
      return (
        <Panel>
          <View className="flex-row items-end justify-between">
            <Text isNumber className="text-[46px] leading-[50px] font-bold text-foreground">
              {formatDuration(plan.durationS)}
            </Text>
            <Text className="text-[20px] font-semibold text-foreground">
              {formatDistance(plan.distanceM)}
            </Text>
          </View>
          {plan.elevationM.length > 1 ? <Relief elevationM={plan.elevationM} /> : null}
          <WayStrip ways={plan.ways} />
          <Button label="Empezar" onPress={onStart} primary />
          {quit}
        </Panel>
      )
  }
}
