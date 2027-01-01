import { Camera, Map as MapView } from '@maplibre/maplibre-react-native'
import { formatClock, formatDuration } from '@tupu/geo'
import { router, useLocalSearchParams } from 'expo-router'
import { useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { Button } from '../../components/button.tsx'
import { RideFigures } from '../../components/ride-figures.tsx'
import { RouteLayers } from '../../components/route-layers.tsx'
import { Sheet } from '../../components/sheet.tsx'
import { Text } from '../../components/text.tsx'
import { useBaseMap } from '../../lib/base-map.ts'
import { db } from '../../lib/db.ts'
import { formatDay } from '../../lib/ride-date.ts'
import { deleteRide, findRide, rideMovingS, ridePath } from '../../lib/rides.ts'
import { boundsOf, lineOf } from '../../lib/route-line.ts'

const PADDING = { top: 80, right: 40, bottom: 330, left: 40 }

function loadRide(id: string) {
  const ride = findRide(db, id)
  const path = ridePath(db, id)
  const [start, end] = [path[0], path.at(-1)]
  if (!ride || !start || !end) return null

  return {
    ...ride,
    start,
    end,
    movingS: rideMovingS(db, id),
    line: lineOf(path),
    bounds: boundsOf(path),
  }
}

export default function RideScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const baseMap = useBaseMap()
  const [ride] = useState(() => loadRide(id))
  const [isDeleting, setIsDeleting] = useState(false)

  const remove = () => {
    deleteRide(db, id)
    router.back()
  }

  if (!ride) {
    return (
      <View className="flex-1 justify-end bg-background">
        <Sheet title="Este recorrido no tiene trazo" slideLabel="Volver" onSlide={router.back}>
          <Button label="Borrar" onPress={remove} />
          <Button label="Volver" onPress={router.back} variant="primary" />
        </Sheet>
      </View>
    )
  }

  const { startedAt, start, end, movingS, line, bounds } = ride

  return (
    <View className="flex-1">
      <MapView style={StyleSheet.absoluteFill} mapStyle={baseMap} attribution logo={false}>
        <Camera initialViewState={{ bounds, padding: PADDING }} />
        <RouteLayers line={line} doneLine={null} start={start} destination={end} />
      </MapView>

      <View className="absolute inset-0 justify-end pt-safe" pointerEvents="box-none">
        {isDeleting ? (
          <Sheet
            key="deleting"
            title="¿Borrar este recorrido?"
            hint="No se puede recuperar."
            slideLabel="Conservar"
            onSlide={() => setIsDeleting(false)}
          >
            <Button label="Conservar" onPress={() => setIsDeleting(false)} variant="primary" />
            <Button label="Borrar" onPress={remove} />
          </Sheet>
        ) : (
          <Sheet
            key="ride"
            slideLabel="Volver"
            onSlide={router.back}
            title={formatDay(startedAt)}
            hint={`Salida ${formatClock(new Date(startedAt))}`}
          >
            <RideFigures ride={ride} />
            {movingS > 0 ? (
              <Text variant="body">{formatDuration(movingS)} en movimiento</Text>
            ) : null}
            {/* Encima de «Volver»: ahí cae después «Conservar», y un doble toque no borra (0059) */}
            <Button label="Borrar" onPress={() => setIsDeleting(true)} />
            <Button label="Volver" onPress={router.back} variant="primary" />
          </Sheet>
        )}
      </View>
    </View>
  )
}
