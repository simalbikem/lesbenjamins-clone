/** Login, register and reset pages are for guests. Signed in users go to their account. */
export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await auth.waitUntilReady()
  if (auth.isLoggedIn) return navigateTo('/account')
})
