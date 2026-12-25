import type { AppType } from '@tupu/api'
import { hc } from 'hono/client'
import { z } from 'zod'

// Queda dentro del APK: cambiarla obliga a reconstruir y repartir de nuevo (0030)
const apiUrl = z
  .string('Falta EXPO_PUBLIC_API_URL: copia .env.example a .env antes de arrancar.')
  .regex(/^https?:\/\/\S+$/, 'EXPO_PUBLIC_API_URL no es una URL.')
  .parse(process.env.EXPO_PUBLIC_API_URL)

/** Tipado desde el API: si cambia un endpoint, el móvil no compila (0004). */
export const api = hc<AppType>(apiUrl)
