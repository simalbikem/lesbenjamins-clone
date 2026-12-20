/** Types for UI state (modals, drawers, toasts). */

export type ModalName = 'login' | 'address' | 'quick-view' | null

export type DrawerName = 'mini-cart' | 'mobile-menu' | 'filters' | 'search' | null

export type ToastType = 'success' | 'error' | 'info'

export interface Toast {
  id: number
  type: ToastType
  message: string
  timeout: number
}
