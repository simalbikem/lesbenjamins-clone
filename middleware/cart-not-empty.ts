/** Checkout steps need at least one item in the cart. */
export default defineNuxtRouteMiddleware(() => {
  if (import.meta.server) return
  const cart = useCartStore()
  cart.load()
  if (cart.isEmpty) return navigateTo('/cart')
})
