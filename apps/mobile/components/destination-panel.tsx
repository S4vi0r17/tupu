import { Button } from './button.tsx'
import { Panel } from './panel.tsx'

type DestinationPanelProps = {
  onPickOnMap: () => void
  onPasteCoordinates: () => void
  onCancel: () => void
}

export function DestinationPanel({
  onPickOnMap,
  onPasteCoordinates,
  onCancel,
}: DestinationPanelProps) {
  return (
    <Panel title="¿A dónde vas?">
      <Button label="Marcar en el mapa" onPress={onPickOnMap} variant="primary" />
      <Button label="Pegar coordenadas" onPress={onPasteCoordinates} />
      <Button label="Cancelar" onPress={onCancel} />
    </Panel>
  )
}
