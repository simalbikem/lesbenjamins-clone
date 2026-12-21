<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Profilim', description: 'Hesap bilgileriniz.', robots: 'noindex' })

const auth = useAuthStore()
const toast = useToast()
const form = ref({ firstName: auth.user?.firstName ?? '', lastName: auth.user?.lastName ?? '', phone: auth.user?.phone ?? '' })
const { errors, touch, validate } = useFormValidation(form, {
  firstName: [rules.required()],
  lastName: [rules.required()],
  phone: [rules.pattern(/^\+?\d{10,13}$/, 'Geçerli bir telefon numarası girin.')],
})

async function save(): Promise<void> {
  if (!validate()) return
  try {
    await auth.updateUserProfile({
      firstName: form.value.firstName.trim(),
      lastName: form.value.lastName.trim(),
      phone: form.value.phone.trim() || null,
    })
    toast.success('Profil kaydedildi')
  } catch (error) {
    toast.error(error instanceof Error ? error.message : 'Profiliniz kaydedilemedi.')
  }
}
</script>

<template>
  <section class="account-page">
    <AppHeading :level="1" size="md">Profilim</AppHeading>
    <form class="account-page__form" novalidate @submit.prevent="save">
      <div class="account-page__row">
        <FormField label="Ad" for-id="profile-first" :error="errors.firstName" required>
          <AppInput id="profile-first" v-model="form.firstName" :invalid="!!errors.firstName" @blur="touch('firstName')" />
        </FormField>
        <FormField label="Soyad" for-id="profile-last" :error="errors.lastName" required>
          <AppInput id="profile-last" v-model="form.lastName" :invalid="!!errors.lastName" @blur="touch('lastName')" />
        </FormField>
      </div>
      <FormField label="E-posta" for-id="profile-email" hint="E-posta burada değiştirilemez.">
        <AppInput id="profile-email" :model-value="auth.user?.email ?? ''" disabled />
      </FormField>
      <FormField label="Telefon" for-id="profile-phone" :error="errors.phone">
        <AppInput id="profile-phone" v-model="form.phone" type="tel" :invalid="!!errors.phone" @blur="touch('phone')" />
      </FormField>
      <AppButton type="submit" :loading="auth.loading">Değişiklikleri kaydet</AppButton>
    </form>
  </section>
</template>

<style scoped>
.account-page { display: flex; flex-direction: column; gap: var(--space-6); max-width: 640px; }
.account-page__form { display: flex; flex-direction: column; gap: var(--space-4); }
.account-page__row { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-3); }
.account-page__form :deep(.app-button) { align-self: flex-start; }
</style>
