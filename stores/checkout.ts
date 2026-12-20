/** State of the multi step checkout: address, shipping method, payment. */
import { defineStore } from 'pinia'
import type { Address, Order, ShippingMethod } from '~/types'
import { FREE_SHIPPING_THRESHOLD } from './cart'

export const SHIPPING_OPTIONS: Array<{ method: ShippingMethod; label: string; days: string; price: number }> = [
  { method: 'standard', label: 'Standard delivery', days: '3 to 5 business days', price: 7.9 },
  { method: 'express', label: 'Express delivery', days: '1 to 2 business days', price: 14.9 },
]

export const useCheckoutStore = defineStore('checkout', () => {
  const address = ref<Address | null>(null)
  const shippingMethod = ref<ShippingMethod | null>(null)
  const placing = ref(false)

  const shippingCost = computed<number | null>(() => {
    if (!shippingMethod.value) return null
    const cart = useCartStore()
    if (shippingMethod.value === 'standard' && cart.subtotal >= FREE_SHIPPING_THRESHOLD) return 0
    return SHIPPING_OPTIONS.find((o) => o.method === shippingMethod.value)?.price ?? 0
  })

  /** Simulates the payment and writes the order to Firestore. */
  async function placeOrder(): Promise<Order> {
    const cart = useCartStore()
    const orders = useOrdersStore()
    if (!address.value || !shippingMethod.value) throw new Error('Checkout is incomplete.')
    placing.value = true
    try {
      await new Promise((resolve) => setTimeout(resolve, 800))
      const shipping = shippingCost.value ?? 0
      const order = await orders.create({
        items: cart.items,
        shippingAddress: address.value,
        shippingMethod: shippingMethod.value,
        subtotal: cart.subtotal,
        shippingCost: shipping,
        total: Math.round((cart.subtotal + shipping) * 100) / 100,
      })
      cart.clear()
      reset()
      return order
    } finally {
      placing.value = false
    }
  }

  function reset(): void {
    address.value = null
    shippingMethod.value = null
  }

  return { address, shippingMethod, placing, shippingCost, placeOrder, reset }
})
