/**
 * Restores the cart and wishlist from localStorage after the app mounts,
 * and switches them to Firestore when a user signs in or out.
 */
export default defineNuxtPlugin((nuxtApp) => {
  const auth = useAuthStore()
  const cart = useCartStore()
  const favorites = useFavoritesStore()

  nuxtApp.hook('app:mounted', () => {
    cart.load()
    favorites.load()
    watch(
      () => auth.user?.uid ?? null,
      async (uid, previous) => {
        if (uid) {
          try {
            await Promise.all([cart.attachUser(uid), favorites.attachUser(uid)])
          } catch (error) {
            console.error('[sync] Could not load saved cart or wishlist', error)
          }
        } else if (previous) {
          cart.resetLocal()
          favorites.resetLocal()
        }
      },
      { immediate: true },
    )
  })
})
