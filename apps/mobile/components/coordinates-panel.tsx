import type { Point } from '@tupu/geo'
import { useState } from 'react'
import { Keyboard, TextInput } from 'react-native'
import { parseCoordinates } from '../lib/coordinates.ts'
import { Button } from './button.tsx'
import { Panel } from './panel.tsx'
import { Text } from './text.tsx'

type CoordinatesPanelProps = {
  onSubmit: (point: Point) => void
  onCancel: () => void
}

export function CoordinatesPanel({ onSubmit, onCancel }: CoordinatesPanelProps) {
  const [text, setText] = useState('')
  const [isInvalid, setIsInvalid] = useState(false)

  const submit = () => {
    const point = parseCoordinates(text)
    if (!point) {
      setIsInvalid(true)
      return
    }
    // Android lo deja abierto aunque el campo ya no esté
    Keyboard.dismiss()
    onSubmit(point)
  }

  const cancel = () => {
    Keyboard.dismiss()
    onCancel()
  }

  return (
    <Panel title="Pega las coordenadas">
      <TextInput
        autoFocus
        value={text}
        onChangeText={(next) => {
          setText(next)
          setIsInvalid(false)
        }}
        onSubmitEditing={submit}
        placeholder="-12.1211, -77.0301"
        keyboardType="numbers-and-punctuation"
        returnKeyType="go"
        className="min-h-12 rounded-md border border-input bg-background pr-3 pl-3 font-sans text-[16px] text-foreground placeholder:text-muted-foreground"
      />
      <Text
        className={`text-[15px] leading-5 ${isInvalid ? 'text-foreground' : 'text-muted-foreground'}`}
      >
        {isInvalid
          ? 'No se entiende. Usa latitud y longitud de un punto en Perú.'
          : 'Como las copia Google Maps.'}
      </Text>
      <Button label="Ir ahí" onPress={submit} primary />
      <Button label="Cancelar" onPress={cancel} />
    </Panel>
  )
}
