import type { WayKind } from '@tupu/contracts'

export const WAY_COLORS: Record<WayKind, string> = {
  cycleway: 'bg-map-cycleway',
  lane: 'bg-map-cycleway',
  road: 'bg-map-shared',
  footway: 'bg-border',
}
