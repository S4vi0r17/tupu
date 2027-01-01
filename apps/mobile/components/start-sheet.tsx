import { Button } from './button.tsx'
import { Sheet } from './sheet.tsx'

type StartSheetProps = {
  onUseLocation: () => void
  onPickOnMap: () => void
  onCancel: () => void
}

export function StartSheet({ onUseLocation, onPickOnMap, onCancel }: StartSheetProps) {
  return (
    <Sheet title="¿De dónde sales?" slideLabel="Volver" onSlide={onCancel}>
      <Button label="Mi ubicación" onPress={onUseLocation} variant="primary" />
      <Button label="Marcar en el mapa" icon="pin" onPress={onPickOnMap} />
    </Sheet>
  )
}
