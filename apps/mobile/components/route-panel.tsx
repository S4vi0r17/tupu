import { formatDistance, formatDuration, type Point } from '@tupu/geo'
import { type ReactNode, useState } from 'react'
import { Keyboard, Pressable, TextInput, View } from 'react-native'
import { useColor } from '../lib/colors.ts'
import { parseCoordinates } from '../lib/coordinates.ts'
import type { RoutePlan } from '../lib/route.ts'
import { useRouteEndpoints } from '../lib/route-endpoints.ts'
import { Text } from './text.tsx'

type ActionProps = {
  label: string
  onPress: () => void
  primary?: boolean
}

function Action({ label, onPress, primary = false }: ActionProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className={`min-h-12 justify-center rounded-md px-4 ${primary ? 'bg-primary' : 'bg-muted'}`}
    >
      <Text
        className={`text-[17px] font-semibold ${primary ? 'text-primary-foreground' : 'text-foreground'}`}
      >
        {label}
      </Text>
    </Pressable>
  )
}

function Card({ children }: { children: ReactNode }) {
  return <View className="gap-3 rounded-md border border-border bg-card px-4 py-3">{children}</View>
}

function Message({ children }: { children: ReactNode }) {
  return <Text className="text-[16px] leading-6 text-foreground">{children}</Text>
}

function CoordinatesForm({ onDone }: { onDone: () => void }) {
  const setDestination = useRouteEndpoints((state) => state.setDestination)
  const placeholderColor = useColor('muted-foreground')
  const [text, setText] = useState('')
  const [isInvalid, setIsInvalid] = useState(false)

  const close = () => {
    // Android lo deja abierto aunque el campo ya no esté
    Keyboard.dismiss()
    onDone()
  }

  const submit = () => {
    const point = parseCoordinates(text)
    if (!point) {
      setIsInvalid(true)
      return
    }
    setDestination(point)
    close()
  }

  return (
    <Card>
      <TextInput
        autoFocus
        value={text}
        onChangeText={(next) => {
          setText(next)
          setIsInvalid(false)
        }}
        onSubmitEditing={submit}
        placeholder="-12.1211, -77.0301"
        placeholderTextColor={placeholderColor}
        keyboardType="numbers-and-punctuation"
        returnKeyType="go"
        className="min-h-12 rounded-md border border-input bg-background pr-3 pl-3 font-sans text-[16px] text-foreground"
      />
      {isInvalid ? (
        <Text className="text-[15px] leading-5 text-foreground">
          No se entiende. Pega latitud y longitud de un punto en Perú, como las copia Google Maps.
        </Text>
      ) : null}
      <View className="flex-row justify-end gap-2">
        <Action label="Cancelar" onPress={close} />
        <Action label="Ir ahí" onPress={submit} primary />
      </View>
    </Card>
  )
}

function statusMessage(plan: Exclude<RoutePlan, { status: 'ready' }>, isLocationDenied: boolean) {
  switch (plan.status) {
    case 'idle':
      return isLocationDenied
        ? 'Sin tu ubicación no hay desde dónde salir. Mantén presionado el mapa para fijar el inicio.'
        : 'Esperando tu ubicación para calcular la ruta…'
    case 'loading':
      return 'Calculando la ruta…'
    case 'no-route':
      return 'No hay ruta en bici hasta ahí. Prueba con un punto sobre una calle.'
    case 'unavailable':
      return 'El servidor de rutas no responde. Revisa la señal o prueba en un rato.'
  }
}

type RoutePanelProps = {
  plan: RoutePlan
  pending: Point | null
  onPendingDone: () => void
  isLocationDenied: boolean
}

export function RoutePanel({ plan, pending, onPendingDone, isLocationDenied }: RoutePanelProps) {
  const { start, destination, setStart, setDestination, clear } = useRouteEndpoints()
  const [isTypingCoordinates, setIsTypingCoordinates] = useState(false)

  if (pending) {
    return (
      <Card>
        <Message>¿Qué hacemos con este punto?</Message>
        <View className="flex-row flex-wrap justify-end gap-2">
          <Action label="Cancelar" onPress={onPendingDone} />
          <Action
            label="Salir de aquí"
            onPress={() => {
              setStart({ point: pending, fromGps: false })
              onPendingDone()
            }}
          />
          <Action
            label="Ir aquí"
            primary
            onPress={() => {
              setDestination(pending)
              onPendingDone()
            }}
          />
        </View>
      </Card>
    )
  }

  if (isTypingCoordinates) return <CoordinatesForm onDone={() => setIsTypingCoordinates(false)} />

  if (!destination) {
    return (
      <Card>
        <Message>
          {start ? 'Inicio fijado. ' : ''}Mantén presionado el mapa donde quieres llegar.
        </Message>
        <View className="flex-row justify-end gap-2">
          {start ? <Action label="Quitar" onPress={clear} /> : null}
          <Action label="Pegar coordenadas" onPress={() => setIsTypingCoordinates(true)} />
        </View>
      </Card>
    )
  }

  return (
    <Card>
      {plan.status === 'ready' ? (
        <Text className="text-[20px] font-bold text-foreground">
          {formatDistance(plan.distanceM)} · {formatDuration(plan.durationS)}
        </Text>
      ) : (
        <Message>{statusMessage(plan, isLocationDenied)}</Message>
      )}
      <View className="flex-row justify-end gap-2">
        {plan.status === 'unavailable' ? <Action label="Reintentar" onPress={plan.retry} /> : null}
        <Action label="Quitar ruta" onPress={clear} />
      </View>
    </Card>
  )
}
