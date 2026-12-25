import type { Sign } from '@tupu/contracts'

const SIZE = 7

// Siempre los mismos: la flecha a medias son 100 m (0047)
const FILL_M = 200

type Shape = {
  rows: string[]
  /** Cuándo se llena cada bloque, de 0 a 1 sin llegar a 1. */
  order: (x: number, y: number) => number
}

const fromBottom = (_: number, y: number) => (SIZE - 1 - y) / SIZE

const LEFT: Shape = {
  rows: ['.......', '..#....', '.##....', '#######', '.##...#', '..#...#', '......#'],
  order: (x, y) => (x === 6 ? (6 - y) / 10 : (9 - x) / 10),
}

const SLIGHT_LEFT: Shape = {
  rows: ['####...', '##.....', '#.#....', '#..#...', '...#...', '...#...', '...#...'],
  order: fromBottom,
}

function mirror({ rows, order }: Shape): Shape {
  return {
    rows: rows.map((row) => [...row].reverse().join('')),
    order: (x, y) => order(SIZE - 1 - x, y),
  }
}

const SHAPES: Record<Sign, Shape> = {
  left: LEFT,
  right: mirror(LEFT),
  'slight-left': SLIGHT_LEFT,
  'slight-right': mirror(SLIGHT_LEFT),
  straight: {
    rows: ['...#...', '..###..', '.#####.', '...#...', '...#...', '...#...', '...#...'],
    order: fromBottom,
  },
  // Desde abajo y en el sentido en que se rueda: contra el reloj
  roundabout: {
    rows: ['..###..', '.#...#.', '#.....#', '#.....#', '#.....#', '.#...#.', '..###..'],
    order: (x, y) => (Math.atan2(x - 3, y - 3) / (2 * Math.PI) + 1) % 1,
  },
  arrival: {
    rows: ['...#...', '..###..', '.##.##.', '##.#.##', '.##.##.', '..###..', '...#...'],
    order: fromBottom,
  },
}

type Block = { order: number } | null

/** La señal en 7 × 7, por filas; `null` donde no hay bloque. */
export function turnBlocks(sign: Sign): Block[] {
  const { rows, order } = SHAPES[sign]
  return rows.flatMap((row, y) =>
    [...row].map((cell, x) => (cell === '#' ? { order: order(x, y) } : null)),
  )
}

export function filledFraction(turnInM: number): number {
  return Math.max(0, 1 - turnInM / FILL_M)
}
