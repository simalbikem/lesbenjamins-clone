/**
 * Cart state. Kept in localStorage for guests and synced to the
 * Firestore "carts" collection (one document per user) after login.
 */
import { defineStore } from 'pinia'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import type { CartItem, Product, ProductVariant } from '~/types'

const STORAGE_KEY = 'lb-cart'
/** In Turkish lira, like every price in the catalog. */
export const FREE_SHIPPING_THRESHOLD = 5000

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const hydrated = ref(false)
  /** Set while a user is signed in; changes are then saved to Firestore carts/{uid}. */
  const remoteUid = ref<string | null>(null)

  const count = computed(() => items.value.reduce((sum, i) => sum + i.quantity, 0))
  const subtotal = computed(() => items.value.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0))
  const isEmpty = computed(() => items.value.length === 0)
  const remainingForFreeShipping = computed(() => Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal.value))

  function persist(): void {
    if (!import.meta.client) return
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value))
    if (remoteUid.value) void saveRemote(remoteUid.value)
  }

  async function saveRemote(uid: string): Promise<void> {
    const { db } = useFirebase().services()
    await setDoc(doc(db, 'carts', uid), { items: items.value, updatedAt: new Date().toISOString() })
  }

  /**
   * Called after login: merges the guest cart into the saved cart,
   * then keeps Firestore up to date. Called with null after logout.
   */
  async function attachUser(uid: string | null): Promise<void> {
    remoteUid.value = uid
    if (!uid) return
    const { db } = useFirebase().services()
    const snapshot = await getDoc(doc(db, 'carts', uid))
    const remote = snapshot.exists() ? ((snapshot.data().items ?? []) as CartItem[]) : []
    const merged = [...remote]
    for (const local of items.value) {
      const existing = merged.find((i) => i.variantId === local.variantId)
      if (existing) existing.quantity = Math.max(existing.quantity, local.quantity)
      else merged.push(local)
    }
    items.value = merged
    persist()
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

  /** Clears the local copy only (used on logout so the next guest starts empty). */
  function resetLocal(): void {
    remoteUid.value = null
    items.value = []
    if (import.meta.client) localStorage.removeItem(STORAGE_KEY)
  }

  return {
    items, hydrated, count, subtotal, isEmpty, remainingForFreeShipping,
    load, add, updateQuantity, remove, clear, attachUser, resetLocal,
  }
})
