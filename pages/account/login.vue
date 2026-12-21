<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
useSeoMeta({ title: 'Giriş yap', description: 'Hesabınıza giriş yapın.', robots: 'noindex' })

const route = useRoute()
const { isConfigured } = useFirebase()

async function onSuccess(): Promise<void> {
  const redirect = typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/') ? route.query.redirect : '/account'
  await navigateTo(redirect)
}
</script>

<template>
  <div class="auth-page">
    <AppHeading :level="1" size="md">Giriş yap</AppHeading>
    <p v-if="!isConfigured" class="auth-page__notice">Firebase yapılandırılmamış. Hesapları açmak için anahtarlarınızı .env dosyasına ekleyin.</p>
    <LoginForm @success="onSuccess" />
    <AppDivider>Yeni misin?</AppDivider>
    <AppButton to="/account/register" variant="secondary" block>Hesap oluştur</AppButton>
  </div>
</template>

<style scoped>
.auth-page { width: 100%; max-width: 420px; display: flex; flex-direction: column; gap: var(--space-6); }
.auth-page__notice { margin: 0; padding: var(--space-3); background: #fff7e0; font-size: 14px; }
</style>
