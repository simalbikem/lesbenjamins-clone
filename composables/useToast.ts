/** Thin wrapper over the ui store so components can show notifications. */
import type { ToastType } from '~/types'

export function useToast() {
  const ui = useUiStore()

  function show(message: string, type: ToastType = 'success', timeout = 3000): void {
    ui.pushToast({ message, type, timeout })
  }

  return {
    success: (message: string) => show(message, 'success'),
    error: (message: string) => show(message, 'error', 5000),
    info: (message: string) => show(message, 'info'),
  }
}
