/** Product reviews stored in the Firestore "reviews" collection. */
import { defineStore } from 'pinia'
import { addDoc, collection, getDocs, orderBy, query, where } from 'firebase/firestore'
import type { Review } from '~/types'

export type NewReview = Pick<Review, 'productId' | 'rating' | 'title' | 'body'>

export const useReviewsStore = defineStore('reviews', () => {
  const byProduct = ref<Record<string, Review[]>>({})
  const mine = ref<Review[]>([])
  const loading = ref(false)

  async function fetchForProduct(productId: string): Promise<void> {
    const { isConfigured, services } = useFirebase()
    if (!isConfigured.value) return
    loading.value = true
    try {
      const q = query(collection(services().db, 'reviews'), where('productId', '==', productId), orderBy('createdAt', 'desc'))
      const snapshot = await getDocs(q)
      byProduct.value[productId] = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Review)
    } finally {
      loading.value = false
    }
  }

  async function fetchMine(): Promise<void> {
    const auth = useAuthStore()
    if (!auth.user) return
    loading.value = true
    try {
      const q = query(collection(useFirebase().services().db, 'reviews'), where('userId', '==', auth.user.uid), orderBy('createdAt', 'desc'))
      const snapshot = await getDocs(q)
      mine.value = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Review)
    } finally {
      loading.value = false
    }
  }

  async function add(input: NewReview): Promise<void> {
    const auth = useAuthStore()
    if (!auth.user) throw new Error('Please sign in to write a review.')
    const review: Omit<Review, 'id'> = {
      ...input,
      userId: auth.user.uid,
      authorName: auth.user.firstName ? `${auth.user.firstName} ${auth.user.lastName.charAt(0)}.` : 'Customer',
      createdAt: new Date().toISOString(),
    }
    const ref = await addDoc(collection(useFirebase().services().db, 'reviews'), review)
    const saved: Review = { id: ref.id, ...review }
    byProduct.value[input.productId] = [saved, ...(byProduct.value[input.productId] ?? [])]
    mine.value = [saved, ...mine.value]
  }

  return { byProduct, mine, loading, fetchForProduct, fetchMine, add }
})
