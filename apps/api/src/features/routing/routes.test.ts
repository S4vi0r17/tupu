import { afterAll, beforeEach, describe, expect, it } from 'bun:test'
import { z } from 'zod'

const MIRAFLORES = { lat: -12.1211, lng: -77.0301 }
const SAN_ISIDRO = { lat: -12.0977, lng: -77.0365 }

const DEPARTURE = {
  type: 2,
  begin_shape_index: 0,
  street_names: ['Avenida Larco', 'Ruta 1'],
  instruction: 'Vaya en bicicleta hacia el sureste.',
  verbal_pre_transition_instruction:
    'Vaya en bicicleta hacia el sureste. Después Llegará a su destino.',
}
const ARRIVAL = {
  type: 6,
  begin_shape_index: 1,
  instruction: 'Ha llegado a su destino.',
  verbal_transition_alert_instruction: 'Llegará a su destino.',
  verbal_pre_transition_instruction: 'Ha llegado a su destino.',
}
const LEG = { shape: '~~xbVxkp|qC|AmD', maneuvers: [DEPARTURE, ARRIVAL], elevation: [88.7, 91.2] }
const TRIP = { summary: { length: 3.27, time: 778.864 }, legs: [LEG] }

let respond: () => Response
const receivedSchema = z.object({ language: z.string().optional() })
let received: z.infer<typeof receivedSchema> = {}
let respondTrace: () => Response

const valhalla = Bun.serve({
  port: 0,
  async fetch(request) {
    if (new URL(request.url).pathname === '/trace_attributes') return respondTrace()
    received = receivedSchema.parse(await request.json())
    return respond()
  },
})

// config.ts lee el entorno al importarse: va antes que el API
process.env.NODE_ENV = 'development'
process.env.VALHALLA_URL = valhalla.url.origin
process.env.DATABASE_URL = 'postgresql://sin-usar@localhost/sin-usar'
const { default: api } = await import('../../index.ts')

const edge = (use: string, cycle_lane: string, begin: number, end: number) => ({
  use,
  cycle_lane,
  begin_shape_index: begin,
  end_shape_index: end,
})

function plan(body: unknown) {
  return api.fetch(
    new Request('http://api/v1/routing/plan', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    }),
  )
}

const errorSchema = z.object({ error: z.object({ code: z.string(), message: z.string() }) })

async function errorOf(response: Response) {
  const { error } = errorSchema.parse(await response.json())
  return { status: response.status, code: error.code }
}

const UNAVAILABLE = { status: 503, code: 'upstream_unavailable' }
const ROUTE = { from: MIRAFLORES, to: SAN_ISIDRO }

beforeEach(() => {
  respond = () => Response.json({ trip: TRIP })
  respondTrace = () => Response.json({ edges: [edge('cycleway', 'separated', 0, 1)] })
})

afterAll(() => valhalla.stop(true))

describe('POST /v1/routing/plan', () => {
  it('la ruta trae cada maniobra con su aviso y su frase; la salida no se avisa', async () => {
    const response = await plan(ROUTE)

    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({
      distanceM: 3270,
      durationS: 779,
      shape: '~~xbVxkp|qC|AmD',
      elevationM: [88.7, 91.2],
      ways: [{ kind: 'cycleway', startIndex: 0, endIndex: 1 }],
      maneuvers: [
        {
          sign: 'straight',
          shapeIndex: 0,
          roundaboutExit: null,
          street: 'Avenida Larco',
          alert: null,
          instruction: 'Vaya en bicicleta hacia el sureste. Después Llegará a su destino.',
        },
        {
          sign: 'arrival',
          shapeIndex: 1,
          roundaboutExit: null,
          street: null,
          alert: 'Llegará a su destino.',
          instruction: 'Ha llegado a su destino.',
        },
      ],
    })
  })

  it.each([
    [9, 'slight-right'],
    [10, 'right'],
    [15, 'left'],
    [24, 'slight-left'],
    [26, 'roundabout'],
    [8, 'straight'],
  ])('la maniobra %d de Valhalla lleva la señal «%s»', async (type, sign) => {
    const leg = { ...LEG, maneuvers: [{ ...ARRIVAL, type }] }
    respond = () => Response.json({ trip: { ...TRIP, legs: [leg] } })
    expect(await (await plan(ROUTE)).json()).toMatchObject({ maneuvers: [{ sign }] })
  })

  it('la salida del óvalo acompaña a la entrada y a la salida', async () => {
    const maneuvers = [
      { ...DEPARTURE, type: 26, roundabout_exit_count: 2 },
      { ...DEPARTURE, type: 27 },
      ARRIVAL,
    ]
    respond = () => Response.json({ trip: { ...TRIP, legs: [{ ...LEG, maneuvers }] } })
    expect(await (await plan(ROUTE)).json()).toMatchObject({
      maneuvers: [{ roundaboutExit: 2 }, { roundaboutExit: 2 }, { roundaboutExit: null }],
    })
  })

  it.each([
    ['sin altitud', undefined],
    ['con un tramo sin datos', [88.7, -32768]],
  ])('una ruta %s llega con la altitud vacía', async (_, elevation) => {
    respond = () => Response.json({ trip: { ...TRIP, legs: [{ ...LEG, elevation }] } })
    expect(await (await plan(ROUTE)).json()).toMatchObject({ elevationM: [] })
  })

  it('reduce el tipo de vía a cuatro y junta los tramos seguidos', async () => {
    const edges = [
      edge('footway', 'none', 0, 2),
      edge('cycleway', 'dedicated', 2, 5),
      edge('road', 'separated', 5, 6),
      edge('road', 'dedicated', 6, 7),
      edge('road', 'shared', 7, 8),
      edge('living_street', 'none', 8, 9),
    ]
    respondTrace = () => Response.json({ edges })
    expect(await (await plan(ROUTE)).json()).toMatchObject({
      ways: [
        { kind: 'footway', startIndex: 0, endIndex: 2 },
        { kind: 'cycleway', startIndex: 2, endIndex: 6 },
        { kind: 'lane', startIndex: 6, endIndex: 7 },
        { kind: 'road', startIndex: 7, endIndex: 9 },
      ],
    })
  })

  it.each([
    ['falla', () => Response.json({ error_code: 443 }, { status: 400 })],
    ['responde otra cosa', () => new Response('<html>')],
  ])('si el tipo de vía %s, la ruta sale sin él', async (_, trace) => {
    respondTrace = trace
    const response = await plan(ROUTE)
    expect(response.status).toBe(200)
    expect(await response.json()).toMatchObject({ distanceM: 3270, ways: [] })
  })

  it('pide las frases en español', async () => {
    await plan(ROUTE)
    expect(received.language).toBe('es-ES')
  })

  it.each([154, 170, 171, 172, 442, 443])(
    'el error %d de Valhalla es «no hay ruta»',
    async (code) => {
      respond = () => Response.json({ error_code: code }, { status: 400 })
      expect(await errorOf(await plan(ROUTE))).toEqual({ status: 422, code: 'no_route' })
    },
  )

  it('otro error de Valhalla es «no disponible»', async () => {
    respond = () => Response.json({ error_code: 100 }, { status: 400 })
    expect(await errorOf(await plan(ROUTE))).toEqual(UNAVAILABLE)
  })

  it.each([
    ['sin maniobras', { ...LEG, maneuvers: [] }],
    [
      'con una frase vacía',
      { ...LEG, maneuvers: [{ ...ARRIVAL, verbal_pre_transition_instruction: '' }] },
    ],
    [
      'con una maniobra sin ubicar',
      { ...LEG, maneuvers: [{ ...ARRIVAL, begin_shape_index: undefined }] },
    ],
    ['sin trazado', { ...LEG, shape: undefined }],
  ])('una ruta %s es «no disponible»', async (_, leg) => {
    respond = () => Response.json({ trip: { ...TRIP, legs: [leg] } })
    expect(await errorOf(await plan(ROUTE))).toEqual(UNAVAILABLE)
  })

  it('una respuesta que no es JSON es «no disponible»', async () => {
    respond = () => new Response('<html>')
    expect(await errorOf(await plan(ROUTE))).toEqual(UNAVAILABLE)
  })

  it.each([
    ['sin destino', { from: MIRAFLORES }],
    ['con una latitud imposible', { from: MIRAFLORES, to: { lat: -120, lng: -77 } }],
  ])('una petición %s se rechaza con «bad_request»', async (_, body) => {
    expect(await errorOf(await plan(body))).toEqual({ status: 400, code: 'bad_request' })
  })

  // La última: deja a Valhalla apagado
  it('con Valhalla apagado es «no disponible»', async () => {
    await valhalla.stop(true)
    expect(await errorOf(await plan(ROUTE))).toEqual(UNAVAILABLE)
  })
})
