// A ojo: más lento que esto, la velocidad y el rumbo del GPS saltan
const MOVING_MPS = 1

export function isMoving(speedMps: number | null): boolean {
  return speedMps !== null && speedMps >= MOVING_MPS
}
