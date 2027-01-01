import { Button } from './button.tsx'
import { Sheet } from './sheet.tsx'

const TEXT = {
  start: { title: 'Mueve el mapa hasta tu salida', confirm: 'Salir de aquí' },
  destination: { title: 'Mueve el mapa hasta tu destino', confirm: 'Ir aquí' },
  place: { title: 'Mueve el mapa hasta el lugar', confirm: 'Guardar aquí' },
} as const

type PickSheetProps = {
  target: keyof typeof TEXT
  onConfirm: () => void
  onPasteCoordinates: () => void
  onCancel: () => void
}

export function PickSheet({ target, onConfirm, onPasteCoordinates, onCancel }: PickSheetProps) {
  const { title, confirm } = TEXT[target]

  return (
    <Sheet
      title={title}
      slideLabel="Volver"
      onSlide={onCancel}
      hint="También puedes mantener presionado un punto."
    >
      {target === 'destination' ? (
        <Button label="Pegar coordenadas" icon="paste" onPress={onPasteCoordinates} />
      ) : null}
      <Button label={confirm} onPress={onConfirm} variant="primary" />
    </Sheet>
  )
}
