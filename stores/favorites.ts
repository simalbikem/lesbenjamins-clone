/**
 * Wishlist state. Stored in localStorage for guests and in the
 * Firestore "favorites" collection (one document per user) after login.
 */
import { defineStore } from 'pinia'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import type { FavoriteItem } from '~/types'

const STORAGE_KEY = 'lb-favorites'

export const useFavoritesStore = defineStore('favorites', () => {
  const items = ref<FavoriteItem[]>([])
  const remoteUid = ref<string | null>(null)
  const ids = computed(() => new Set(items.value.map((i) => i.productId)))
  const count = computed(() => items.value.length)

  function persist(): void {
    if (!import.meta.client) return
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value))
    if (remoteUid.value) {
      const { db } = useFirebase().services()
      void setDoc(doc(db, 'favorites', remoteUid.value), { items: items.value })
    }
  }

  /** Merges guest favorites into the user's saved list after login. */
  async function attachUser(uid: string | null): Promise<void> {
    remoteUid.value = uid
    if (!uid) return
    const { db } = useFirebase().services()
    const snapshot = await getDoc(doc(db, 'favorites', uid))
    const remote = snapshot.exists() ? ((snapshot.data().items ?? []) as FavoriteItem[]) : []
    const known = new Set(remote.map((i) => i.productId))
    items.value = [...remote, ...items.value.filter((i) => !known.has(i.productId))]
    persist()
  }

  function resetLocal(): void {
    remoteUid.value = null
    items.value = []
    if (import.meta.client) localStorage.removeItem(STORAGE_KEY)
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

  return { items, count, has, toggle, load, attachUser, resetLocal }
})
