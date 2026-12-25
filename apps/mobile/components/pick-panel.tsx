import { Button } from './button.tsx'
import { Panel } from './panel.tsx'

const TEXT = {
  start: { title: 'Mueve el mapa hasta tu salida', confirm: 'Salir de aquí' },
  destination: { title: 'Mueve el mapa hasta tu destino', confirm: 'Ir aquí' },
} as const

type PickPanelProps = {
  endpoint: keyof typeof TEXT
  onConfirm: () => void
  onCancel: () => void
}

export function PickPanel({ endpoint, onConfirm, onCancel }: PickPanelProps) {
  const { title, confirm } = TEXT[endpoint]

  return (
    <Panel title={title} hint="También puedes mantener presionado un punto.">
      <Button label={confirm} onPress={onConfirm} variant="primary" />
      <Button label="Cancelar" onPress={onCancel} />
    </Panel>
  )
}
