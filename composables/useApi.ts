/**
 * Typed fetch helpers for the Express catalog API.
 * useApi() returns a $fetch instance bound to runtimeConfig.public.apiBase.
 */
import type { ApiResponse } from '~/types'

export function useApi() {
  const config = useRuntimeConfig()
  const api = $fetch.create({ baseURL: config.public.apiBase })

  async function get<T>(path: string, query?: Record<string, unknown>): Promise<ApiResponse<T>> {
    return await api<ApiResponse<T>>(path, { query })
  }

  return { get }
}
