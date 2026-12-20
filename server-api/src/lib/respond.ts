import type { Request, Response } from 'express'
import type { ApiResponse, PaginationMeta } from '../../../types/api.js'

/**
 * Sends a typed ApiResponse. Image paths in the data are relative
 * ("/images/..."), so they are made absolute with this server's origin.
 */
export function send<T>(req: Request, res: Response, data: T, meta?: PaginationMeta): void {
  const origin = `${req.protocol}://${req.get('host') ?? 'localhost'}`
  const body: ApiResponse<T> = meta ? { data, meta } : { data }
  const json = JSON.stringify(body).replaceAll('"/images/', `"${origin}/images/`)
  res.type('application/json').send(json)
}
