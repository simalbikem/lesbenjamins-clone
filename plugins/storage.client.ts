/** Restores the cart and wishlist from localStorage after the app mounts. */
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook('app:mounted', () => {
    useCartStore().load()
    useFavoritesStore().load()
  })
})
