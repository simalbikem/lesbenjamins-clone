/** Shared catalog types used by the Express API and the Nuxt app. */

export type Gender = 'men' | 'women' | 'kids' | 'unisex'

export interface ProductImage {
  url: string
  alt: string
}

export interface ProductVariant {
  id: string
  size: string
  color: string
  stock: number
}

export interface Product {
  id: string
  slug: string
  name: string
  description: string
  price: number
  /** Original price when the product is discounted. */
  compareAtPrice: number | null
  currency: 'EUR' | 'TRY' | 'USD'
  categoryIds: string[]
  brandId: string
  brandName: string
  collectionIds: string[]
  gender: Gender
  tags: string[]
  images: ProductImage[]
  variants: ProductVariant[]
  rating: number
  reviewCount: number
  isNew: boolean
  createdAt: string
}

export interface Category {
  id: string
  slug: string
  name: string
  parentId: string | null
  image: ProductImage | null
}

/** A brand, collab or season line (e.g. a collaboration page). */
export interface Brand {
  id: string
  slug: string
  name: string
  description: string
  logo: ProductImage | null
  banner: ProductImage | null
}

export interface Collection {
  id: string
  slug: string
  name: string
  type: 'season' | 'collab' | 'drop' | 'essentials'
  description: string
  banner: ProductImage | null
}

export interface Campaign {
  id: string
  slug: string
  title: string
  subtitle: string
  discountPercent: number
  startsAt: string
  endsAt: string
  banner: ProductImage
}

export interface Banner {
  id: string
  title: string
  subtitle: string
  ctaLabel: string
  ctaLink: string
  image: ProductImage
  placement: 'hero' | 'promo' | 'strip'
}

export interface SearchSuggestion {
  type: 'product' | 'category' | 'query'
  label: string
  link: string
}
