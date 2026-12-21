<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
useSeoMeta({ title: 'Hesap oluştur', description: 'Yeni bir hesap oluşturun.', robots: 'noindex' })

const auth = useAuthStore()
const toast = useToast()
const form = ref({ firstName: '', lastName: '', email: '', password: '', confirm: '', terms: '' })
const accepted = ref(false)
watch(accepted, (value) => { form.value.terms = value ? 'yes' : '' })

const { errors, touch, validate } = useFormValidation(form, {
  firstName: [rules.required()],
  lastName: [rules.required()],
  email: [rules.required(), rules.email()],
  password: [rules.required(), rules.minLength(8), rules.pattern(/\d/, 'En az bir rakam kullanın.')],
  confirm: [rules.required(), rules.sameAs(() => form.value.password, 'Şifreler eşleşmiyor.')],
  terms: [rules.required('Lütfen koşulları kabul edin.')],
})
const serverError = ref<string | null>(null)

async function submit(): Promise<void> {
  serverError.value = null
  if (!validate()) return
  try {
    await auth.register({
      firstName: form.value.firstName.trim(),
      lastName: form.value.lastName.trim(),
      email: form.value.email.trim(),
      password: form.value.password,
    })
    toast.success('Hesabın oluşturuldu.')
    await navigateTo('/account')
  } catch (error) {
    serverError.value = error instanceof Error ? error.message : 'Kayıt başarısız.'
  }
}
</script>

<template>
  <div class="auth-page">
    <AppHeading :level="1" size="md">Hesap oluştur</AppHeading>
    <form class="auth-page__form" novalidate @submit.prevent="submit">
      <p v-if="serverError" class="auth-page__error" role="alert">{{ serverError }}</p>
      <div class="auth-page__row">
        <FormField label="Ad" for-id="reg-first" :error="errors.firstName" required>
          <AppInput id="reg-first" v-model="form.firstName" autocomplete="given-name" :invalid="!!errors.firstName" @blur="touch('firstName')" />
        </FormField>
        <FormField label="Soyad" for-id="reg-last" :error="errors.lastName" required>
          <AppInput id="reg-last" v-model="form.lastName" autocomplete="family-name" :invalid="!!errors.lastName" @blur="touch('lastName')" />
        </FormField>
      </div>
      <FormField label="E-posta" for-id="reg-email" :error="errors.email" required>
        <AppInput id="reg-email" v-model="form.email" type="email" autocomplete="email" :invalid="!!errors.email" @blur="touch('email')" />
      </FormField>
      <FormField label="Şifre" for-id="reg-password" :error="errors.password" hint="En az 8 karakter ve bir rakam." required>
        <AppInput id="reg-password" v-model="form.password" type="password" autocomplete="new-password" :invalid="!!errors.password" @blur="touch('password')" />
      </FormField>
      <FormField label="Şifre tekrar" for-id="reg-confirm" :error="errors.confirm" required>
        <AppInput id="reg-confirm" v-model="form.confirm" type="password" autocomplete="new-password" :invalid="!!errors.confirm" @blur="touch('confirm')" />
      </FormField>
      <div>
        <AppCheckbox id="reg-terms" v-model="accepted"><NuxtLink to="/policies/terms-of-service" class="auth-page__link">Kullanım koşullarını</NuxtLink> kabul ediyorum</AppCheckbox>
        <p v-if="errors.terms" class="auth-page__field-error" role="alert">{{ errors.terms }}</p>
      </div>
      <AppButton type="submit" block :loading="auth.loading">Hesap oluştur</AppButton>
    </form>
    <p class="auth-page__switch">Zaten hesabın var mı? <NuxtLink to="/account/login" class="auth-page__link">Giriş yap</NuxtLink></p>
  </div>
</template>

<style scoped>
.auth-page { width: 100%; max-width: 480px; display: flex; flex-direction: column; gap: var(--space-6); }
.auth-page__form { display: flex; flex-direction: column; gap: var(--space-4); }
.auth-page__row { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-3); }
.auth-page__error { margin: 0; padding: var(--space-3); background: #fbeaec; color: var(--color-sale); font-size: 14px; }
.auth-page__field-error { margin: var(--space-1) 0 0; font-size: 14px; color: var(--color-sale); }
.auth-page__link { text-decoration: underline; }
.auth-page__switch { margin: 0; font-size: 14px; text-align: center; }
</style>
