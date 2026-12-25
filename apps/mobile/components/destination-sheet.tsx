import { Button } from './button.tsx'
import { Sheet } from './sheet.tsx'

type DestinationSheetProps = {
  onPickOnMap: () => void
  onPasteCoordinates: () => void
  onCancel: () => void
}

export function DestinationSheet({
  onPickOnMap,
  onPasteCoordinates,
  onCancel,
}: DestinationSheetProps) {
  return (
    <Sheet title="¿A dónde vas?" slideLabel="Volver" onSlide={onCancel}>
      <Button label="Marcar en el mapa" onPress={onPickOnMap} variant="primary" />
      <Button label="Pegar coordenadas" onPress={onPasteCoordinates} />
    </Sheet>
  )
}
