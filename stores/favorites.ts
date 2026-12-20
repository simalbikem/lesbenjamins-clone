/**
 * Wishlist state. Stored in localStorage for now; moved to the
 * Firestore "favorites" collection for signed in users later.
 */
import { defineStore } from 'pinia'
import type { FavoriteItem } from '~/types'

const STORAGE_KEY = 'lb-favorites'

export const useFavoritesStore = defineStore('favorites', () => {
  const items = ref<FavoriteItem[]>([])
  const ids = computed(() => new Set(items.value.map((i) => i.productId)))
  const count = computed(() => items.value.length)

  function persist(): void {
    if (import.meta.client) localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value))
  }

  function load(): void {
    if (!import.meta.client) return
    try {
      const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
      items.value = Array.isArray(parsed) ? (parsed as FavoriteItem[]) : []
    } catch {
      items.value = []
    }
  }

  function has(productId: string): boolean {
    return ids.value.has(productId)
  }

  /** Adds or removes a product. Returns true when it was added. */
  function toggle(productId: string): boolean {
    if (has(productId)) {
      items.value = items.value.filter((i) => i.productId !== productId)
      persist()
      return false
    }
    items.value.push({ productId, addedAt: new Date().toISOString() })
    persist()
    return true
  }

  return { items, count, has, toggle, load }
})
