import { formatDistance } from '@tupu/geo'
import { router, useFocusEffect } from 'expo-router'
import { useCallback, useState } from 'react'
import { FlatList, View } from 'react-native'
import { BackButton } from '../../components/back-button.tsx'
import { Panel } from '../../components/panel.tsx'
import { RideRow } from '../../components/ride-row.tsx'
import { Text } from '../../components/text.tsx'
import { db } from '../../lib/db.ts'
import { listPlaces, type Place } from '../../lib/places.ts'
import { listRides, type SavedRide, weekDistanceM } from '../../lib/rides.ts'

export default function RidesScreen() {
  const [rides, setRides] = useState<SavedRide[]>([])
  const [places, setPlaces] = useState<Place[]>([])
  // Al volver de borrar uno, la lista sigue montada
  useFocusEffect(
    useCallback(() => {
      setRides(listRides(db))
      setPlaces(listPlaces(db))
    }, []),
  )

  const weekM = weekDistanceM(rides, Date.now())

  return (
    <View className="flex-1 bg-background pt-safe pb-safe">
      <View className="flex-row items-center pt-2">
        <BackButton accessibilityLabel="Volver al mapa" onPress={() => router.back()} />
        <Text variant="title">Mis rutas</Text>
      </View>
      <FlatList
        data={rides}
        keyExtractor={(ride) => ride.id}
        renderItem={({ item }) => (
          <RideRow ride={item} places={places} onPress={() => router.push(`/rides/${item.id}`)} />
        )}
        contentContainerStyle={{ gap: 10, padding: 14 }}
        ListHeaderComponent={
          weekM > 0 ? <Text variant="label">Esta semana: {formatDistance(weekM)}</Text> : null
        }
        ListEmptyComponent={
          <Panel
            title="Todavía no hay rutas"
            hint="Al llegar a tu destino, el recorrido se guarda aquí."
          />
        }
      />
    </View>
  )
}
