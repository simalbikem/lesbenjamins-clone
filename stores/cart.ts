/**
 * Cart state. Kept in localStorage for guests; synced to Firestore
 * for signed in users (added with the Firebase integration).
 */
import { defineStore } from 'pinia'
import type { CartItem, Product, ProductVariant } from '~/types'

const STORAGE_KEY = 'lb-cart'
export const FREE_SHIPPING_THRESHOLD = 100

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const hydrated = ref(false)

  const count = computed(() => items.value.reduce((sum, i) => sum + i.quantity, 0))
  const subtotal = computed(() => items.value.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0))
  const isEmpty = computed(() => items.value.length === 0)
  const remainingForFreeShipping = computed(() => Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal.value))

  function persist(): void {
    if (import.meta.client) localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value))
  }

  /** Reads the saved cart. Call on the client only, after hydration. */
  function load(): void {
    if (!import.meta.client || hydrated.value) return
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      const parsed: unknown = raw ? JSON.parse(raw) : []
      items.value = Array.isArray(parsed) ? (parsed as CartItem[]) : []
    } catch {
      items.value = []
    }
    hydrated.value = true
  }

  function add(product: Product, variant: ProductVariant, quantity = 1): void {
    const existing = items.value.find((i) => i.variantId === variant.id)
    if (existing) {
      existing.quantity = Math.min(existing.quantity + quantity, variant.stock)
    } else {
      const image = product.images[0] ?? { url: '', alt: product.name }
      items.value.push({
        productId: product.id,
        variantId: variant.id,
        slug: product.slug,
        name: product.name,
        image,
        size: variant.size,
        color: variant.color,
        unitPrice: product.price,
        quantity: Math.min(quantity, variant.stock),
      })
    }
    persist()
  }

  function updateQuantity(variantId: string, quantity: number): void {
    const item = items.value.find((i) => i.variantId === variantId)
    if (!item) return
    if (quantity <= 0) remove(variantId)
    else item.quantity = quantity
    persist()
  }

  function remove(variantId: string): void {
    items.value = items.value.filter((i) => i.variantId !== variantId)
    persist()
  }

  function clear(): void {
    items.value = []
    persist()
  }

  return {
    items, hydrated, count, subtotal, isEmpty, remainingForFreeShipping,
    load, add, updateQuantity, remove, clear,
  }
})
