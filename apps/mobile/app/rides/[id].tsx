import { Camera, Map as MapView } from '@maplibre/maplibre-react-native'
import { formatClock } from '@tupu/geo'
import { router, useLocalSearchParams } from 'expo-router'
import { useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { Button } from '../../components/button.tsx'
import { Panel } from '../../components/panel.tsx'
import { RideFigures } from '../../components/ride-figures.tsx'
import { RouteLayers } from '../../components/route-layers.tsx'
import { useBaseMap } from '../../lib/base-map.ts'
import { db } from '../../lib/db.ts'
import { formatDay } from '../../lib/ride-date.ts'
import { deleteRide, findRide, ridePath } from '../../lib/rides.ts'
import { boundsOf, lineOf } from '../../lib/route-line.ts'

const PADDING = { top: 80, right: 40, bottom: 300, left: 40 }

function loadRide(id: string) {
  const ride = findRide(db, id)
  const path = ridePath(db, id)
  const [start, end] = [path[0], path.at(-1)]
  if (!ride || !start || !end) return null

  return { ...ride, start, end, line: lineOf(path), bounds: boundsOf(path) }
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
      <View className="flex-1 justify-end bg-background p-3.5 pb-safe">
        <Panel title="Este recorrido no tiene trazo">
          <Button label="Volver" onPress={() => router.back()} variant="primary" />
          <Button label="Borrar" onPress={remove} />
        </Panel>
      </View>
    )
  }

  const { startedAt, start, end, line, bounds } = ride

  return (
    <View className="flex-1">
      <MapView style={StyleSheet.absoluteFill} mapStyle={baseMap} attribution logo={false}>
        <Camera initialViewState={{ bounds, padding: PADDING }} />
        <RouteLayers line={line} doneLine={null} start={start} destination={end} />
      </MapView>

      <View className="absolute inset-x-0 bottom-0 pb-safe" pointerEvents="box-none">
        <View className="m-3.5">
          {isDeleting ? (
            <Panel title="¿Borrar este recorrido?" hint="No se puede recuperar.">
              <Button label="Conservar" onPress={() => setIsDeleting(false)} variant="primary" />
              <Button label="Borrar" onPress={remove} />
            </Panel>
          ) : (
            <Panel title={formatDay(startedAt)} hint={`Salida ${formatClock(new Date(startedAt))}`}>
              <RideFigures ride={ride} />
              <Button label="Volver" onPress={() => router.back()} variant="primary" />
              <Button label="Borrar" onPress={() => setIsDeleting(true)} />
            </Panel>
          )}
        </View>
      </View>
    </View>
  )
}
