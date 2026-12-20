/**
 * Keeps the checkout steps in order: shipping needs an address,
 * payment needs a shipping method.
 */
export default defineNuxtRouteMiddleware((to) => {
  if (import.meta.server) return
  const checkout = useCheckoutStore()
  if (to.path === '/checkout/shipping' && !checkout.address) return navigateTo('/checkout/address')
  if (to.path === '/checkout/payment' && !checkout.address) return navigateTo('/checkout/address')
  if (to.path === '/checkout/payment' && !checkout.shippingMethod) return navigateTo('/checkout/shipping')
})
