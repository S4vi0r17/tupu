import { useState } from 'react'
import { Keyboard } from 'react-native'
import { Button } from './button.tsx'
import { Sheet } from './sheet.tsx'
import { TextField } from './text-field.tsx'

// Más largo, en su ficha del inicio no se reconocería
const MAX_NAME_LENGTH = 14

type PlaceSheetProps = {
  // `null` si todavía no está guardado
  savedName: string | null
  onSave: (name: string) => void
  onDelete?: () => void
  onCancel: () => void
}

export function PlaceSheet({ savedName, onSave, onDelete, onCancel }: PlaceSheetProps) {
  const [name, setName] = useState(savedName ?? '')

  // Android deja abierto el teclado aunque el campo ya no esté
  const leave = (next: () => void) => {
    Keyboard.dismiss()
    next()
  }

  const save = () => {
    const trimmed = name.trim()
    if (trimmed) leave(() => onSave(trimmed))
  }

  return (
    <Sheet
      title={savedName ? 'Editar lugar' : 'Guardar lugar'}
      hint="Ponle un nombre corto. Sale en el inicio."
      slideLabel="Volver"
      onSlide={() => leave(onCancel)}
    >
      <TextField
        autoFocus={!savedName}
        value={name}
        onChangeText={setName}
        onSubmitEditing={save}
        accessibilityLabel="Nombre del lugar"
        placeholder="Casa"
        maxLength={MAX_NAME_LENGTH}
        returnKeyType="done"
      />
      <Button label="Guardar" onPress={save} variant="primary" />
      {/* Abajo: «Guardar» cae donde estaba «Editar lugar», y un doble toque no borra (0059) */}
      {onDelete ? <Button label="Borrar" icon="delete" onPress={() => leave(onDelete)} /> : null}
    </Sheet>
  )
}
