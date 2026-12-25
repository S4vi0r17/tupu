import { zValidator } from '@hono/zod-validator'
import { HTTPException } from 'hono/http-exception'
import { z } from 'zod'

/** Valida el cuerpo; sin el hook, zValidator responde con su propio formato de error. */
export function validateJson<T extends z.ZodType>(schema: T) {
  return zValidator('json', schema, (result) => {
    if (!result.success) {
      throw new HTTPException(400, { message: z.prettifyError(result.error) })
    }
  })
}
