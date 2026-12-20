<script setup lang="ts">
/** Organism: side menu of the account area with a logout button. */
const auth = useAuthStore()
const toast = useToast()

const links = [
  { label: 'My profile', to: '/account' },
  { label: 'My orders', to: '/account/orders' },
  { label: 'Addresses', to: '/account/addresses' },
  { label: 'Wishlist', to: '/account/wishlist' },
  { label: 'My reviews', to: '/account/reviews' },
]

async function logout(): Promise<void> {
  await auth.logout()
  toast.info('You have been signed out.')
  await navigateTo('/')
}
</script>

<template>
  <nav class="account-nav" aria-label="Account">
    <p v-if="auth.user" class="account-nav__hello">Hello, {{ auth.user.firstName || auth.user.email }}</p>
    <ul class="account-nav__list">
      <li v-for="link in links" :key="link.to">
        <NuxtLink :to="link.to" class="account-nav__link" exact-active-class="account-nav__link--active">{{ link.label }}</NuxtLink>
      </li>
    </ul>
    <AppButton variant="link" size="sm" @click="logout">Sign out</AppButton>
  </nav>
</template>

<style scoped>
.account-nav { display: flex; flex-direction: column; gap: var(--space-4); }
.account-nav__hello { margin: 0; font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; }
.account-nav__list { list-style: none; margin: 0; padding: 0; display: flex; gap: var(--space-4); overflow-x: auto; }
.account-nav__link { font-size: 13px; white-space: nowrap; color: var(--color-muted); }
.account-nav__link--active, .account-nav__link:hover { color: var(--color-text); text-decoration: underline; text-underline-offset: 4px; }
.account-nav :deep(.app-button--link) { align-self: flex-start; }
@media (min-width: 768px) {
  .account-nav__list { flex-direction: column; gap: var(--space-3); }
}
</style>
