/** Types for UI state (modals, drawers, toasts). */

export type ModalName = 'login' | 'address' | 'quick-view' | 'review' | null

export type DrawerName = 'mini-cart' | 'mobile-menu' | 'filters' | 'search' | null

export type ToastType = 'success' | 'error' | 'info'

export interface Toast {
  id: number
  type: ToastType
  message: string
  timeout: number
}

export interface SelectOption {
  value: string
  label: string
}

export interface SizeOption {
  size: string
  available: boolean
}

export interface BreadcrumbItem {
  label: string
  to?: string
}

export interface CheckoutStep {
  key: string
  label: string
  to: string
}

export interface MenuItem {
  label: string
  link: string
  children?: MenuItem[]
}

export interface ListingInfo {
  slug: string
  kind: 'list' | 'category' | 'collection'
  name: string
  description: string
  banner: { url: string; alt: string } | null
}

export interface FilterFacets {
  sizes: string[]
  colors: string[]
  genders: string[]
  price: { min: number; max: number }
}

/** Selected filters on a listing page. Prices are kept as strings from inputs. */
export interface FilterState {
  sizes: string[]
  colors: string[]
  genders: string[]
  minPrice: string
  maxPrice: string
}
