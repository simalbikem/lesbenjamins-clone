/** User specific types stored in Firebase (Auth + Firestore). */
import type { ProductImage } from './catalog'

export interface User {
  uid: string
  email: string
  firstName: string
  lastName: string
  phone: string | null
  createdAt: string
}

export interface Address {
  id: string
  title: string
  fullName: string
  phone: string
  line1: string
  line2: string | null
  city: string
  district: string
  postalCode: string
  country: string
  isDefault: boolean
}

export interface CartItem {
  productId: string
  variantId: string
  slug: string
  name: string
  image: ProductImage
  size: string
  color: string
  unitPrice: number
  quantity: number
}

export type OrderStatus = 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled'

export type ShippingMethod = 'standard' | 'express'

export interface Order {
  id: string
  userId: string
  items: CartItem[]
  shippingAddress: Address
  shippingMethod: ShippingMethod
  subtotal: number
  shippingCost: number
  total: number
  status: OrderStatus
  createdAt: string
}

export interface Review {
  id: string
  productId: string
  userId: string
  authorName: string
  rating: number
  title: string
  body: string
  createdAt: string
}

export interface FavoriteItem {
  productId: string
  addedAt: string
}
