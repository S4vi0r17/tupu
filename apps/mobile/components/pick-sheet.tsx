import { Button } from './button.tsx'
import { Sheet } from './sheet.tsx'

const TEXT = {
  start: { title: 'Mueve el mapa hasta tu salida', confirm: 'Salir de aquí' },
  destination: { title: 'Mueve el mapa hasta tu destino', confirm: 'Ir aquí' },
} as const

type PickSheetProps = {
  endpoint: keyof typeof TEXT
  onConfirm: () => void
  onCancel: () => void
}

export function PickSheet({ endpoint, onConfirm, onCancel }: PickSheetProps) {
  const { title, confirm } = TEXT[endpoint]

  return (
    <Sheet
      title={title}
      slideLabel="Volver"
      onSlide={onCancel}
      hint="También puedes mantener presionado un punto."
    >
      <Button label={confirm} onPress={onConfirm} variant="primary" />
    </Sheet>
  )
}
