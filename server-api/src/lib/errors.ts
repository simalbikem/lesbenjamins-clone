import type { NextFunction, Request, Response } from 'express'
import type { ApiError } from '../../../types/api.js'

/** Error with an HTTP status, turned into a consistent JSON body. */
export class HttpError extends Error {
  constructor(public readonly status: number, message: string) {
    super(message)
  }
}

export function notFound(what: string): HttpError {
  return new HttpError(404, `${what} not found`)
}

export function notFoundHandler(req: Request, res: Response<ApiError>): void {
  res.status(404).json({ error: { status: 404, message: `Route ${req.method} ${req.path} not found` } })
}

export function errorHandler(err: unknown, _req: Request, res: Response<ApiError>, _next: NextFunction): void {
  const status = err instanceof HttpError ? err.status : 500
  const message = err instanceof Error && status !== 500 ? err.message : 'Internal server error'
  if (status === 500) console.error(err)
  res.status(status).json({ error: { status, message } })
}
