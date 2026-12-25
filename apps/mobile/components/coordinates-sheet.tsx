import type { Point } from '@tupu/geo'
import { useState } from 'react'
import { Keyboard, TextInput } from 'react-native'
import { parseCoordinates } from '../lib/coordinates.ts'
import { Button } from './button.tsx'
import { Sheet } from './sheet.tsx'
import { Text } from './text.tsx'

type CoordinatesSheetProps = {
  onSubmit: (point: Point) => void
  onCancel: () => void
}

export function CoordinatesSheet({ onSubmit, onCancel }: CoordinatesSheetProps) {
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
    <Sheet title="Pega las coordenadas" slideLabel="Volver" onSlide={cancel}>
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
        className="min-h-12 rounded-md border border-input bg-background pr-3 pl-3 font-sans text-[17px] text-foreground placeholder:text-muted-foreground"
      />
      <Text variant="help" tone={isInvalid ? 'default' : 'muted'}>
        {isInvalid
          ? 'No se entiende. Usa latitud y longitud de un punto en Perú.'
          : 'Como las copia Google Maps.'}
      </Text>
      <Button label="Ir ahí" onPress={submit} variant="primary" />
    </Sheet>
  )
}
