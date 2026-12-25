import { Button } from './button.tsx'
import { Panel } from './panel.tsx'

type StartPanelProps = {
  onUseLocation: () => void
  onPickOnMap: () => void
  onCancel: () => void
}

export function StartPanel({ onUseLocation, onPickOnMap, onCancel }: StartPanelProps) {
  return (
    <Panel title="¿De dónde sales?">
      <Button label="Mi ubicación" onPress={onUseLocation} variant="primary" />
      <Button label="Marcar en el mapa" onPress={onPickOnMap} />
      <Button label="Cancelar" onPress={onCancel} />
    </Panel>
  )
}
