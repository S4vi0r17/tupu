import { routePlanRequestSchema, routePlanResponseSchema } from '@tupu/contracts'
import { Hono } from 'hono'
import { validateJson } from '../../shared/validate.ts'
import { planRoute } from './service.ts'

export const routingRoutes = new Hono().post(
  '/plan',
  validateJson(routePlanRequestSchema),
  async (c) => {
    const route = await planRoute(c.req.valid('json'))
    return c.json(routePlanResponseSchema.parse(route))
  },
)
