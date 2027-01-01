import { defineConfig } from 'drizzle-kit'

export default defineConfig({
  schema: ['./lib/rides-schema.ts', './lib/places-schema.ts'],
  out: './drizzle',
  dialect: 'sqlite',
  // Genera migrations.js, que mete las migraciones en el APK (0033)
  driver: 'expo',
})
