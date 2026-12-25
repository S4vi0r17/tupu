import { sql } from 'drizzle-orm'
import { integer, primaryKey, real, sqliteTable, text } from 'drizzle-orm/sqlite-core'

export const rides = sqliteTable('rides', {
  // Hermes no trae crypto.randomUUID; Postgres lee estos 32 hexadecimales como uuid
  id: text('id').primaryKey().default(sql`(lower(hex(randomblob(16))))`),
  startedAt: integer('started_at').notNull(),
  endedAt: integer('ended_at'),
  distanceM: real('distance_m').notNull().default(0),
  destinationLat: real('destination_lat'),
  destinationLng: real('destination_lng'),
})

export const ridePoints = sqliteTable(
  'ride_points',
  {
    rideId: text('ride_id')
      .notNull()
      .references(() => rides.id, { onDelete: 'cascade' }),
    seq: integer('seq').notNull(),
    lat: real('lat').notNull(),
    lng: real('lng').notNull(),
    recordedAt: integer('recorded_at').notNull(),
    accuracyM: real('accuracy_m').notNull(),
    altitudeM: real('altitude_m'),
    speedMps: real('speed_mps'),
  },
  (table) => [primaryKey({ columns: [table.rideId, table.seq] })],
)
