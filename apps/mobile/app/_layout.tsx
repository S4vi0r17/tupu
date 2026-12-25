import '../global.css'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useMigrations } from 'drizzle-orm/expo-sqlite/migrator'
import { Stack } from 'expo-router'
import * as SplashScreen from 'expo-splash-screen'
import { StatusBar } from 'expo-status-bar'
import { useEffect } from 'react'
import { useReducedMotion } from 'react-native-reanimated'
import migrations from '../drizzle/migrations.js'
import { db } from '../lib/db.ts'
import { closeInterruptedRides } from '../lib/rides.ts'

// Si el mapa no avisa que está listo, o se abre en otra pantalla
const SPLASH_LIMIT_MS = 3_000

SplashScreen.preventAutoHideAsync()
SplashScreen.setOptions({ duration: 200 })

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Pedaleando, la señal se corta: fallar a la primera es lo normal (0014)
      retry: 3,
      staleTime: 30_000,
    },
  },
})

export default function RootLayout() {
  const { success, error } = useMigrations(db, migrations)

  useEffect(() => {
    if (success) closeInterruptedRides(db)
  }, [success])

  useEffect(() => {
    const timer = setTimeout(SplashScreen.hide, SPLASH_LIMIT_MS)
    return () => clearTimeout(timer)
  }, [])

  const isMotionReduced = useReducedMotion()

  // Con la base rota, el mapa y la ruta sirven igual: solo no se guarda
  if (!success && !error) return null

  return (
    <QueryClientProvider client={queryClient}>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: isMotionReduced ? 'none' : 'slide_from_right',
        }}
      />
    </QueryClientProvider>
  )
}
