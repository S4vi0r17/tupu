import { router, useFocusEffect } from 'expo-router'
import { useCallback, useState } from 'react'
import { FlatList, View } from 'react-native'
import { Button } from '../../components/button.tsx'
import { Panel } from '../../components/panel.tsx'
import { RideRow } from '../../components/ride-row.tsx'
import { Text } from '../../components/text.tsx'
import { db } from '../../lib/db.ts'
import { listRides, type SavedRide } from '../../lib/rides.ts'

export default function RidesScreen() {
  const [rides, setRides] = useState<SavedRide[]>([])
  // Al volver de borrar uno, la lista sigue montada
  useFocusEffect(useCallback(() => setRides(listRides(db)), []))

  return (
    <View className="flex-1 bg-background pt-safe pb-safe">
      <FlatList
        data={rides}
        keyExtractor={(ride) => ride.id}
        renderItem={({ item }) => (
          <RideRow ride={item} onPress={() => router.push(`/rides/${item.id}`)} />
        )}
        contentContainerStyle={{ gap: 10, padding: 14 }}
        ListHeaderComponent={<Text variant="title">Mis rutas</Text>}
        ListEmptyComponent={
          <Panel
            title="Todavía no hay rutas"
            hint="Al llegar a tu destino, el recorrido se guarda aquí."
          />
        }
      />
      <View className="m-3.5">
        <Button label="Volver al mapa" onPress={() => router.back()} variant="primary" />
      </View>
    </View>
  )
}
