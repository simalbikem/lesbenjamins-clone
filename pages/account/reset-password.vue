<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
useSeoMeta({ title: 'Şifre sıfırlama', description: 'Şifrenizi sıfırlayın.', robots: 'noindex' })

const auth = useAuthStore()
const form = ref({ email: '' })
const { errors, touch, validate } = useFormValidation(form, { email: [rules.required(), rules.email()] })
const sent = ref(false)
const serverError = ref<string | null>(null)

async function submit(): Promise<void> {
  serverError.value = null
  if (!validate()) return
  try {
    await auth.resetPassword(form.value.email.trim())
    sent.value = true
  } catch (error) {
    serverError.value = error instanceof Error ? error.message : 'E-posta gönderilemedi.'
  }
}
</script>

<template>
  <div class="auth-page">
    <AppHeading :level="1" size="md">Şifreni sıfırla</AppHeading>
    <template v-if="sent">
      <p><strong>{{ form.email }}</strong> adresine ait bir hesap varsa, sıfırlama bağlantısı içeren bir e-posta alacaksın.</p>
      <AppButton to="/account/login" block>Girişe dön</AppButton>
    </template>
    <form v-else class="auth-page__form" novalidate @submit.prevent="submit">
      <p class="auth-page__text">Şifreni sıfırlaman için sana bir e-posta göndereceğiz.</p>
      <p v-if="serverError" class="auth-page__error" role="alert">{{ serverError }}</p>
      <FormField label="E-posta" for-id="reset-email" :error="errors.email" required>
        <AppInput id="reset-email" v-model="form.email" type="email" autocomplete="email" :invalid="!!errors.email" @blur="touch('email')" />
      </FormField>
      <AppButton type="submit" block :loading="auth.loading">Sıfırlama bağlantısı gönder</AppButton>
      <NuxtLink to="/account/login" class="auth-page__link">Vazgeç</NuxtLink>
    </form>
  </div>
</template>

<style scoped>
.auth-page { width: 100%; max-width: 420px; display: flex; flex-direction: column; gap: var(--space-6); }
.auth-page__form { display: flex; flex-direction: column; gap: var(--space-4); }
.auth-page__text { margin: 0; font-size: 14px; color: var(--color-muted); }
.auth-page__error { margin: 0; padding: var(--space-3); background: #fbeaec; color: var(--color-sale); font-size: 14px; }
.auth-page__link { font-size: 14px; text-decoration: underline; text-align: center; }
</style>
