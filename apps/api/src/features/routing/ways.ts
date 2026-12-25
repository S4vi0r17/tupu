import type { RouteWay, WayKind } from '@tupu/contracts'
import {
  BICYCLE_COSTING,
  postToValhalla,
  type ValhallaEdge,
  valhallaEdgesSchema,
} from './valhalla.ts'

const WALKED_USES = new Set([
  'footway',
  'pedestrian',
  'sidewalk',
  'pedestrian_crossing',
  'path',
  'steps',
])

// La ruta no espera más por un dato que puede faltar (0051)
const WAYS_TIMEOUT_MS = 3000

export async function fetchWays(shape: string): Promise<RouteWay[]> {
  const request = {
    ...BICYCLE_COSTING,
    encoded_polyline: shape,
    // El trazado salió de este mismo grafo: se recorre exacto, sin adivinar calles
    shape_match: 'edge_walk',
    filters: {
      action: 'include',
      attributes: ['edge.use', 'edge.cycle_lane', 'edge.begin_shape_index', 'edge.end_shape_index'],
    },
  }
  const body: unknown = await postToValhalla(
    '/trace_attributes',
    request,
    AbortSignal.timeout(WAYS_TIMEOUT_MS),
  )
    .then((response) => response.json())
    .catch(() => null)

  const trace = valhallaEdgesSchema.safeParse(body)
  if (!trace.success) {
    console.warn('Valhalla no dio el tipo de vía', body ?? 'sin respuesta')
    return []
  }
  return mergeEdges(trace.data.edges)
}

function mergeEdges(edges: readonly ValhallaEdge[]): RouteWay[] {
  const ways: RouteWay[] = []
  for (const edge of edges) {
    const kind = wayKindOf(edge)
    const previous = ways.at(-1)
    if (previous?.kind === kind) previous.endIndex = edge.end_shape_index
    else ways.push({ kind, startIndex: edge.begin_shape_index, endIndex: edge.end_shape_index })
  }
  return ways
}

function wayKindOf({ use, cycle_lane }: ValhallaEdge): WayKind {
  if (use === 'cycleway') return 'cycleway'
  if (WALKED_USES.has(use)) return 'footway'
  if (cycle_lane === 'separated') return 'cycleway'
  if (cycle_lane === 'dedicated') return 'lane'
  return 'road'
}
