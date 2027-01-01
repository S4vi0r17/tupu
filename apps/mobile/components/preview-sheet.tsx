import { formatDistance, formatDuration } from '@tupu/geo'
import { View } from 'react-native'
import { MAX_PLACES } from '../lib/places.ts'
import type { RoutePlan } from '../lib/route-plan.ts'
import { Button } from './button.tsx'
import { Relief } from './relief.tsx'
import { RouteEndpoints } from './route-endpoints.tsx'
import { SearchSheet } from './search-sheet.tsx'
import { Sheet } from './sheet.tsx'
import { Text } from './text.tsx'
import { WaitingSteps } from './waiting-steps.tsx'
import { WayStrip } from './way-strip.tsx'

type PreviewSheetProps = {
  plan: RoutePlan
  isLocationDenied: boolean
  isStartOnMap: boolean
  // El lugar guardado al que se va
  placeName: string | null
  placeCount: number
  onEditPlace: () => void
  onStart: () => void
  onOpenLegend: () => void
  onChangeStart: () => void
  onChangeDestination: () => void
  onPickStart: () => void
  onPickDestination: () => void
  onQuit: () => void
}

export function PreviewSheet({
  plan,
  isLocationDenied,
  isStartOnMap,
  placeName,
  placeCount,
  onEditPlace,
  onStart,
  onOpenLegend,
  onChangeStart,
  onChangeDestination,
  onPickStart,
  onPickDestination,
  onQuit,
}: PreviewSheetProps) {
  const quit = { slideLabel: 'Quitar ruta', onSlide: onQuit }
  const endpoints = (
    <RouteEndpoints
      isStartOnMap={isStartOnMap}
      destinationName={placeName}
      onPressStart={onChangeStart}
      onPressDestination={onChangeDestination}
    />
  )

  switch (plan.status) {
    case 'idle':
      return (
        <Sheet
          {...quit}
          isAlert={isLocationDenied}
          title={isLocationDenied ? 'No sabemos dónde estás' : 'Buscando tu ubicación'}
          hint={
            isLocationDenied
              ? 'Da permiso de ubicación, o marca tu salida en el mapa.'
              : 'También puedes marcar tu salida en el mapa.'
          }
        >
          {isLocationDenied ? null : <WaitingSteps />}
          <Button label="Marcar mi salida" onPress={onPickStart} variant="primary" />
        </Sheet>
      )
    case 'loading':
      return <SearchSheet onQuit={onQuit} />
    case 'no-route':
      return (
        <Sheet
          {...quit}
          isAlert
          title="No hay ruta en bici hasta ahí"
          hint="Prueba con un punto sobre una calle."
        >
          {endpoints}
          <Button label="Mover el destino" onPress={onPickDestination} variant="primary" />
        </Sheet>
      )
    case 'unavailable':
      return (
        <Sheet
          {...quit}
          isAlert
          title="No se pudo calcular la ruta"
          hint="Revisa tu señal o prueba en un rato."
        >
          {endpoints}
          <Button label="Reintentar" onPress={plan.retry} variant="primary" />
        </Sheet>
      )
    case 'ready':
      return (
        <Sheet {...quit}>
          <View className="flex-row flex-wrap items-baseline gap-x-3">
            <Text variant="total">{formatDuration(plan.durationS)}</Text>
            <Text variant="label">{formatDistance(plan.distanceM)}</Text>
          </View>
          {endpoints}
          {plan.elevationM.length > 1 ? <Relief elevationM={plan.elevationM} /> : null}
          <WayStrip ways={plan.ways} onPress={onOpenLegend} />
          {placeName ? <Button label="Editar lugar" onPress={onEditPlace} /> : null}
          {!placeName && placeCount < MAX_PLACES ? (
            <Button label="Guardar lugar" onPress={onEditPlace} />
          ) : null}
          <Button label="Empezar" onPress={onStart} variant="primary" />
        </Sheet>
      )
  }
}
