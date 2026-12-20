/** Starts listening to Firebase auth state as soon as the app boots. */
export default defineNuxtPlugin(() => {
  void useAuthStore().init()
})
