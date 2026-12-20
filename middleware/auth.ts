/** Only signed in users may enter. Others go to the login page and come back afterwards. */
export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await auth.waitUntilReady()
  if (!auth.isLoggedIn) {
    return navigateTo({ path: '/account/login', query: { redirect: to.fullPath } })
  }
})
