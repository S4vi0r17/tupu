import { Camera, Map as MapView } from '@maplibre/maplibre-react-native'
import { formatDuration } from '@tupu/geo'
import { router, useLocalSearchParams } from 'expo-router'
import { useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { Button } from '../../components/button.tsx'
import { RideEnds } from '../../components/ride-ends.tsx'
import { RideFigures } from '../../components/ride-figures.tsx'
import { RouteLayers } from '../../components/route-layers.tsx'
import { Sheet } from '../../components/sheet.tsx'
import { Text } from '../../components/text.tsx'
import { useBaseMap } from '../../lib/base-map.ts'
import { db } from '../../lib/db.ts'
import { listPlaces, placeNear } from '../../lib/places.ts'
import { formatDay } from '../../lib/ride-date.ts'
import { deleteRide, findRide, rideMovingS, ridePath } from '../../lib/rides.ts'
import { useRouteEndpoints } from '../../lib/route-endpoints.ts'
import { boundsOf, lineOf } from '../../lib/route-line.ts'

const PADDING = { top: 80, right: 40, bottom: 415, left: 40 }

function loadRide(id: string) {
  const ride = findRide(db, id)
  const path = ridePath(db, id)
  const [start, end] = [path[0], path.at(-1)]
  if (!ride || !start || !end) return null

  const places = listPlaces(db)
  const { destinationLat: lat, destinationLng: lng } = ride
  return {
    ...ride,
    start,
    end,
    startName: placeNear(places, start)?.name ?? null,
    endName: placeNear(places, end)?.name ?? null,
    destination: lat !== null && lng !== null ? { lat, lng } : end,
    movingS: rideMovingS(db, id),
    line: lineOf(path),
    bounds: boundsOf(path),
  }
}

export default function RideScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const baseMap = useBaseMap()
  const [ride] = useState(() => loadRide(id))
  const setDestination = useRouteEndpoints((endpoints) => endpoints.setDestination)
  const [isDeleting, setIsDeleting] = useState(false)

  const remove = () => {
    deleteRide(db, id)
    router.back()
  }

  if (!ride) {
    return (
      <View className="flex-1 justify-end bg-background">
        <Sheet title="Este recorrido no tiene trazo" slideLabel="Volver" onSlide={router.back}>
          <Button label="Borrar" icon="delete" onPress={remove} />
          <Button label="Volver" onPress={router.back} variant="primary" />
        </Sheet>
      </View>
    )
  }

  const { startedAt, endedAt, start, end, destination, movingS, line, bounds } = ride

  const goAgain = () => {
    setDestination(destination)
    router.dismissTo('/')
  }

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
            <Button label="Borrar" icon="delete" onPress={remove} />
          </Sheet>
        ) : (
          <Sheet key="ride" slideLabel="Volver" onSlide={router.back} title={formatDay(startedAt)}>
            <RideEnds
              start={{ placeName: ride.startName, atMs: startedAt }}
              end={{ placeName: ride.endName, atMs: endedAt ?? startedAt }}
            />
            <RideFigures ride={ride} />
            {movingS > 0 ? (
              <Text variant="body">{formatDuration(movingS)} en movimiento</Text>
            ) : null}
            {/* Nunca abajo: ahí cae después el otro «Borrar», y un doble toque borraría (0059) */}
            <View className="flex-row gap-2.5">
              <View className="flex-1">
                <Button label="Volver" onPress={router.back} />
              </View>
              <View className="flex-1">
                <Button label="Borrar" icon="delete" onPress={() => setIsDeleting(true)} />
              </View>
            </View>
            <Button label="Ir de nuevo" icon="again" onPress={goAgain} variant="primary" />
          </Sheet>
        )}
      </View>
    </View>
  )
}
