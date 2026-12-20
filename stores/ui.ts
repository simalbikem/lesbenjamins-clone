/** UI state: which modal or drawer is open, and the toast queue. */
import { defineStore } from 'pinia'
import type { DrawerName, ModalName, Product, Toast } from '~/types'

export const useUiStore = defineStore('ui', () => {
  const activeModal = ref<ModalName>(null)
  const activeDrawer = ref<DrawerName>(null)
  const quickViewProduct = ref<Product | null>(null)
  const reviewProductId = ref<string | null>(null)
  const toasts = ref<Toast[]>([])
  let nextToastId = 1

  function openModal(name: Exclude<ModalName, null>): void {
    activeDrawer.value = null
    activeModal.value = name
  }
  function closeModal(): void {
    activeModal.value = null
    quickViewProduct.value = null
  }
  function openDrawer(name: Exclude<DrawerName, null>): void {
    activeModal.value = null
    activeDrawer.value = name
  }
  function closeDrawer(): void {
    activeDrawer.value = null
  }
  function openReview(productId: string): void {
    reviewProductId.value = productId
    openModal('review')
  }
  function openQuickView(product: Product): void {
    quickViewProduct.value = product
    openModal('quick-view')
  }

  function pushToast(toast: Omit<Toast, 'id'>): void {
    const id = nextToastId++
    toasts.value.push({ ...toast, id })
    if (import.meta.client) setTimeout(() => dismissToast(id), toast.timeout)
  }
  function dismissToast(id: number): void {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }

  return {
    activeModal, activeDrawer, quickViewProduct, reviewProductId, toasts,
    openModal, closeModal, openDrawer, closeDrawer, openQuickView, openReview, pushToast, dismissToast,
  }
})
