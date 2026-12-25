import type { Maneuver, Sign } from '@tupu/contracts'
import type { ValhallaManeuver } from './valhalla.ts'

// Los tipos de Valhalla que no están, como seguir o salir, son «derecho»
const SIGN_BY_VALHALLA_TYPE: Record<number, Sign> = {
  4: 'arrival',
  5: 'arrival',
  6: 'arrival',
  9: 'slight-right',
  10: 'right',
  11: 'right',
  12: 'right',
  13: 'left',
  14: 'left',
  15: 'left',
  16: 'slight-left',
  18: 'slight-right',
  19: 'slight-left',
  20: 'slight-right',
  21: 'slight-left',
  23: 'slight-right',
  24: 'slight-left',
  26: 'roundabout',
  27: 'roundabout',
  37: 'slight-right',
  38: 'slight-left',
}

export function toManeuver(
  maneuver: ValhallaManeuver,
  index: number,
  all: readonly ValhallaManeuver[],
): Maneuver {
  const sign = SIGN_BY_VALHALLA_TYPE[maneuver.type] ?? 'straight'
  // Solo la entrada al óvalo trae el número: dentro se sigue mostrando
  const exit = maneuver.roundabout_exit_count ?? all[index - 1]?.roundabout_exit_count

  return {
    sign,
    roundaboutExit: sign === 'roundabout' ? (exit ?? null) : null,
    shapeIndex: maneuver.begin_shape_index,
    street: maneuver.street_names?.[0] ?? null,
    alert: maneuver.verbal_transition_alert_instruction ?? null,
    instruction: maneuver.verbal_pre_transition_instruction,
  }
}
