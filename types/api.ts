/** Response envelopes returned by the Express API. */

export interface PaginationMeta {
  page: number
  pageSize: number
  total: number
  totalPages: number
}

export interface ApiResponse<T> {
  data: T
  meta?: PaginationMeta
}

export interface ApiError {
  error: {
    status: number
    message: string
  }
}

export type ProductSort = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'rating'

export interface ProductQuery {
  page?: number
  pageSize?: number
  sort?: ProductSort
  category?: string
  brand?: string
  collection?: string
  gender?: string
  size?: string
  color?: string
  minPrice?: number
  maxPrice?: number
  q?: string
  onSale?: boolean
}
