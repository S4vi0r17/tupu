import { formatClock, formatDistance, formatDuration } from '@tupu/geo'
import { router, useFocusEffect } from 'expo-router'
import { useCallback, useState } from 'react'
import { FlatList, Pressable, View } from 'react-native'
import { Button } from '../../components/button.tsx'
import { Text } from '../../components/text.tsx'
import { db } from '../../lib/db.ts'
import { formatDay } from '../../lib/ride-date.ts'
import { listRides } from '../../lib/rides.ts'

type SavedRide = ReturnType<typeof listRides>[number]

function RideRow({ ride }: { ride: SavedRide }) {
  const durationS = ((ride.endedAt ?? ride.startedAt) - ride.startedAt) / 1000

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push(`/rides/${ride.id}`)}
      className="gap-1 rounded-md border border-border bg-card p-4"
    >
      <Text className="text-[15px] text-muted-foreground">
        {formatDay(ride.startedAt)}, {formatClock(new Date(ride.startedAt))}
      </Text>
      <View className="flex-row items-end justify-between">
        <Text isNumber className="text-[36px] leading-[40px] font-bold text-foreground">
          {formatDistance(ride.distanceM)}
        </Text>
        <Text className="text-[20px] font-semibold text-foreground">
          {formatDuration(durationS)}
        </Text>
      </View>
    </Pressable>
  )
}

export default function RidesScreen() {
  const [rides, setRides] = useState<SavedRide[]>([])
  // Al volver de borrar uno, la lista sigue montada
  useFocusEffect(useCallback(() => setRides(listRides(db)), []))

  return (
    <View className="flex-1 bg-background pt-safe pb-safe">
      <FlatList
        data={rides}
        keyExtractor={(ride) => ride.id}
        renderItem={({ item }) => <RideRow ride={item} />}
        contentContainerStyle={{ gap: 10, padding: 14 }}
        ListHeaderComponent={
          <Text className="text-[24px] leading-[28px] font-bold text-foreground">Mis rutas</Text>
        }
        ListEmptyComponent={
          <View className="gap-1 rounded-md border border-border bg-card p-4">
            <Text className="text-[24px] leading-[28px] font-bold text-foreground">
              Todavía no hay rutas
            </Text>
            <Text className="text-[20px] leading-[26px] text-foreground">
              Al llegar a tu destino, el recorrido se guarda aquí.
            </Text>
          </View>
        }
      />
      <View className="m-3.5">
        <Button label="Volver al mapa" onPress={() => router.back()} primary />
      </View>
    </View>
  )
}
