import { drizzle } from 'drizzle-orm/expo-sqlite'
import { openDatabaseSync } from 'expo-sqlite'

const sqlite = openDatabaseSync('tupu.db')
// SQLite las trae apagadas: sin esto, borrar un recorrido dejaría sus puntos
sqlite.execSync('PRAGMA foreign_keys = ON')

export const db = drizzle(sqlite)
