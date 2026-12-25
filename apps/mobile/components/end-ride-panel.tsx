import { Button } from './button.tsx'
import { Panel } from './panel.tsx'

type EndRidePanelProps = {
  onContinue: () => void
  onSave: () => void
  onDiscard: () => void
}

export function EndRidePanel({ onContinue, onSave, onDiscard }: EndRidePanelProps) {
  return (
    <Panel title="¿Terminar el paseo?" hint="La voz se apaga.">
      <Button label="Seguir pedaleando" onPress={onContinue} variant="primary" />
      <Button label="Terminar y guardar" onPress={onSave} />
      <Button label="Terminar sin guardar" onPress={onDiscard} />
    </Panel>
  )
}
