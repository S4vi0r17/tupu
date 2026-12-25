import type { CyclewayFeature } from '@tupu/contracts'
import { sql } from 'drizzle-orm'
import { db } from '../../shared/db.ts'
import { cycleways } from './schema.ts'

// Unos dos metros: no se nota a escala de ciudad y aligera la respuesta
const SIMPLIFY_TOLERANCE_DEG = 0.00002

// Un metro, por debajo de lo que ya se simplificó
const COORDINATE_DECIMALS = 5

export async function findAllCycleways(): Promise<CyclewayFeature[]> {
  const rows = await db
    .select({
      osmId: cycleways.osmId,
      kind: cycleways.kind,
      name: cycleways.name,
      geometry: sql<CyclewayFeature['geometry']>`
        st_asgeojson(
          st_simplifypreservetopology(${cycleways.geom}, ${SIMPLIFY_TOLERANCE_DEG}),
          ${COORDINATE_DECIMALS}
        )::json`,
    })
    .from(cycleways)

  return rows.map(({ geometry, ...properties }) => ({ type: 'Feature', geometry, properties }))
}
