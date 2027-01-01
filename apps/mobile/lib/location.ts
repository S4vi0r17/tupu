import type { Point } from '@tupu/geo'
import * as Location from 'expo-location'
import { useEffect, useState } from 'react'

// Por tiempo y no por distancia: parado, la hora de llegada tiene que seguir corriendo
const INTERVAL_MS = 1000

export type LocationPermission = 'pending' | 'granted' | 'denied'

export type Fix = {
  point: Point
  accuracyM: number
  altitudeM: number | null
  speedMps: number | null
  // Hacia dónde avanza, desde el norte
  courseDegrees: number | null
  atMs: number
}

export type CurrentLocation = {
  permission: LocationPermission
  // La última que recordaba Android, casi inmediata
  lastPoint: Point | null
  fix: Fix | null
}

// Abre el diálogo de permisos en el primer render
export function useCurrentLocation(): CurrentLocation {
  const [permission, setPermission] = useState<LocationPermission>('pending')
  const [lastPoint, setLastPoint] = useState<Point | null>(null)
  const [fix, setFix] = useState<Fix | null>(null)

  useEffect(() => {
    let subscription: Location.LocationSubscription | null = null
    let cancelled = false

    async function watch() {
      const { granted } = await Location.requestForegroundPermissionsAsync()
      if (cancelled) return

      setPermission(granted ? 'granted' : 'denied')
      if (!granted) return

      // Sin ella se espera al GPS, así que un fallo no cambia nada
      Location.getLastKnownPositionAsync()
        .then((last) => {
          if (last) setLastPoint({ lat: last.coords.latitude, lng: last.coords.longitude })
        })
        .catch(() => {})

      subscription = await Location.watchPositionAsync(
        { accuracy: Location.Accuracy.High, timeInterval: INTERVAL_MS, distanceInterval: 0 },
        ({ coords, timestamp }) =>
          setFix({
            point: { lat: coords.latitude, lng: coords.longitude },
            // Android la omite solo si no sabe cuánto se equivoca
            accuracyM: coords.accuracy ?? Number.MAX_SAFE_INTEGER,
            altitudeM: coords.altitude,
            speedMps: coords.speed,
            // Android da 0 cuando no sabe el rumbo
            courseDegrees: coords.heading || null,
            atMs: timestamp,
          }),
      )

      // Si la pantalla se desmontó durante el await, nadie más la va a cortar
      if (cancelled) subscription.remove()
    }

    watch()

    return () => {
      cancelled = true
      subscription?.remove()
    }
  }, [])

  return { permission, lastPoint, fix }
}
