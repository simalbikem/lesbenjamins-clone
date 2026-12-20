<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
useSeoMeta({ title: 'Login', description: 'Sign in to your account.', robots: 'noindex' })

const route = useRoute()
const { isConfigured } = useFirebase()

async function onSuccess(): Promise<void> {
  const redirect = typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/') ? route.query.redirect : '/account'
  await navigateTo(redirect)
}
</script>

<template>
  <div class="auth-page">
    <AppHeading :level="1" size="md">Login</AppHeading>
    <p v-if="!isConfigured" class="auth-page__notice">Firebase is not configured. Add your keys to .env to enable accounts.</p>
    <LoginForm @success="onSuccess" />
    <AppDivider>New here?</AppDivider>
    <AppButton to="/account/register" variant="secondary" block>Create account</AppButton>
  </div>
</template>

<style scoped>
.auth-page { width: 100%; max-width: 420px; display: flex; flex-direction: column; gap: var(--space-6); }
.auth-page__notice { margin: 0; padding: var(--space-3); background: #fff7e0; font-size: 14px; }
</style>
