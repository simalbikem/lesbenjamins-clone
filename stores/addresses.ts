/** Saved addresses in the Firestore subcollection users/{uid}/addresses. */
import { defineStore } from 'pinia'
import { addDoc, collection, deleteDoc, doc, getDocs, updateDoc, writeBatch } from 'firebase/firestore'
import type { Address } from '~/types'

export type AddressInput = Omit<Address, 'id'>

export const useAddressesStore = defineStore('addresses', () => {
  const items = ref<Address[]>([])
  const loading = ref(false)
  /** Address being edited in the address modal, or null for a new one. */
  const editing = ref<Address | null>(null)

  const defaultAddress = computed(() => items.value.find((a) => a.isDefault) ?? items.value[0] ?? null)

  function addressesRef() {
    const auth = useAuthStore()
    if (!auth.user) throw new Error('Lütfen önce giriş yapın.')
    return collection(useFirebase().services().db, 'users', auth.user.uid, 'addresses')
  }

  async function fetch(): Promise<void> {
    loading.value = true
    try {
      const snapshot = await getDocs(addressesRef())
      items.value = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Address)
    } finally {
      loading.value = false
    }
  }

  /** Makes sure only one address is marked as default. */
  async function clearDefault(exceptId: string): Promise<void> {
    const batch = writeBatch(useFirebase().services().db)
    for (const a of items.value) {
      if (a.isDefault && a.id !== exceptId) batch.update(doc(addressesRef(), a.id), { isDefault: false })
    }
    await batch.commit()
    items.value = items.value.map((a) => (a.id === exceptId ? a : { ...a, isDefault: false }))
  }

  async function save(input: AddressInput, id?: string): Promise<Address> {
    const data = { ...input, isDefault: input.isDefault || items.value.length === 0 }
    let saved: Address
    if (id) {
      await updateDoc(doc(addressesRef(), id), { ...data })
      saved = { id, ...data }
      items.value = items.value.map((a) => (a.id === id ? saved : a))
    } else {
      const ref = await addDoc(addressesRef(), data)
      saved = { id: ref.id, ...data }
      items.value.push(saved)
    }
    if (saved.isDefault) await clearDefault(saved.id)
    return saved
  }

  async function remove(id: string): Promise<void> {
    await deleteDoc(doc(addressesRef(), id))
    items.value = items.value.filter((a) => a.id !== id)
  }

  return { items, loading, editing, defaultAddress, fetch, save, remove }
})
