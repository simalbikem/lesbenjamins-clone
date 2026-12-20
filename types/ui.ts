/** Types for UI state (modals, drawers, toasts). */
import type { Product } from './catalog.js'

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

/** One tab of a product carousel. */
export interface CarouselTab {
  label: string
  products: Product[]
}

export interface MenuItem {
  label: string
  link: string
  /** Shown next to the icons on the right side of the header. */
  secondary?: boolean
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
