/** Orders in the Firestore "orders" collection. Payment is simulated. */
import { defineStore } from 'pinia'
import { addDoc, collection, doc, getDoc, getDocs, orderBy, query, updateDoc, where } from 'firebase/firestore'
import type { Order } from '~/types'

export type NewOrder = Omit<Order, 'id' | 'userId' | 'status' | 'createdAt'>

export const useOrdersStore = defineStore('orders', () => {
  const items = ref<Order[]>([])
  const current = ref<Order | null>(null)
  const loading = ref(false)

  function ordersRef() {
    return collection(useFirebase().services().db, 'orders')
  }
  function uid(): string {
    const auth = useAuthStore()
    if (!auth.user) throw new Error('Lütfen önce giriş yapın.')
    return auth.user.uid
  }

  async function fetchAll(): Promise<void> {
    loading.value = true
    try {
      const q = query(ordersRef(), where('userId', '==', uid()), orderBy('createdAt', 'desc'))
      const snapshot = await getDocs(q)
      items.value = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Order)
    } finally {
      loading.value = false
    }
  }

  async function fetchOne(id: string): Promise<Order | null> {
    loading.value = true
    try {
      const snapshot = await getDoc(doc(ordersRef(), id))
      current.value = snapshot.exists() ? ({ id: snapshot.id, ...snapshot.data() } as Order) : null
      return current.value
    } finally {
      loading.value = false
    }
  }

  async function create(input: NewOrder): Promise<Order> {
    const order: Omit<Order, 'id'> = { ...input, userId: uid(), status: 'paid', createdAt: new Date().toISOString() }
    const ref = await addDoc(ordersRef(), order)
    const saved: Order = { id: ref.id, ...order }
    items.value = [saved, ...items.value]
    return saved
  }

  async function cancel(id: string): Promise<void> {
    await updateDoc(doc(ordersRef(), id), { status: 'cancelled' })
    items.value = items.value.map((o) => (o.id === id ? { ...o, status: 'cancelled' } : o))
    if (current.value?.id === id) current.value = { ...current.value, status: 'cancelled' }
  }

  return { items, current, loading, fetchAll, fetchOne, create, cancel }
})
