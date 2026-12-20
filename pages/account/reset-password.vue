<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
useSeoMeta({ title: 'Reset password', description: 'Reset your password.', robots: 'noindex' })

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
    serverError.value = error instanceof Error ? error.message : 'Could not send the e-mail.'
  }
}
</script>

<template>
  <div class="auth-page">
    <AppHeading :level="1" size="md">Reset your password</AppHeading>
    <template v-if="sent">
      <p>If an account exists for <strong>{{ form.email }}</strong>, you will receive an e-mail with a reset link.</p>
      <AppButton to="/account/login" block>Back to login</AppButton>
    </template>
    <form v-else class="auth-page__form" novalidate @submit.prevent="submit">
      <p class="auth-page__text">We will send you an e-mail to reset your password.</p>
      <p v-if="serverError" class="auth-page__error" role="alert">{{ serverError }}</p>
      <FormField label="E-mail" for-id="reset-email" :error="errors.email" required>
        <AppInput id="reset-email" v-model="form.email" type="email" autocomplete="email" :invalid="!!errors.email" @blur="touch('email')" />
      </FormField>
      <AppButton type="submit" block :loading="auth.loading">Send reset link</AppButton>
      <NuxtLink to="/account/login" class="auth-page__link">Cancel</NuxtLink>
    </form>
  </div>
</template>

<style scoped>
.auth-page { width: 100%; max-width: 420px; display: flex; flex-direction: column; gap: var(--space-6); }
.auth-page__form { display: flex; flex-direction: column; gap: var(--space-4); }
.auth-page__text { margin: 0; font-size: 14px; color: var(--color-muted); }
.auth-page__error { margin: 0; padding: var(--space-3); background: #fbeaec; color: var(--color-sale); font-size: 13px; }
.auth-page__link { font-size: 13px; text-decoration: underline; text-align: center; }
</style>
