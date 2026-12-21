<script setup lang="ts">
/** Organism: e-mail and password login form, used on the login page and in the login modal. */
const emit = defineEmits<{ success: [] }>()

const auth = useAuthStore()
const form = ref({ email: '', password: '' })
const { errors, touch, validate } = useFormValidation(form, {
  email: [rules.required(), rules.email()],
  password: [rules.required()],
})
const serverError = ref<string | null>(null)

async function submit(): Promise<void> {
  serverError.value = null
  if (!validate()) return
  try {
    await auth.login(form.value.email.trim(), form.value.password)
    emit('success')
  } catch (error) {
    serverError.value = error instanceof Error ? error.message : 'Giriş başarısız.'
  }
}
</script>

<template>
  <form class="auth-form" novalidate @submit.prevent="submit">
    <p v-if="serverError" class="auth-form__error" role="alert">{{ serverError }}</p>
    <FormField label="E-posta" for-id="login-email" :error="errors.email" required>
      <AppInput id="login-email" v-model="form.email" type="email" autocomplete="email" :invalid="!!errors.email" @blur="touch('email')" />
    </FormField>
    <FormField label="Şifre" for-id="login-password" :error="errors.password" required>
      <AppInput id="login-password" v-model="form.password" type="password" autocomplete="current-password" :invalid="!!errors.password" @blur="touch('password')" />
    </FormField>
    <NuxtLink to="/account/reset-password" class="auth-form__link">Şifreni mi unuttun?</NuxtLink>
    <AppButton type="submit" block :loading="auth.loading">Giriş yap</AppButton>
  </form>
</template>

<style scoped>
.auth-form { display: flex; flex-direction: column; gap: var(--space-4); }
.auth-form__error { margin: 0; padding: var(--space-3); background: #fbeaec; color: var(--color-sale); font-size: 14px; }
.auth-form__link { font-size: 14px; text-decoration: underline; align-self: flex-start; }
</style>
