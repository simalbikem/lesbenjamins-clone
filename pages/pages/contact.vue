<script setup lang="ts">
useSeoMeta({
  title: 'İletişim',
  description: 'LB Clone ekibiyle iletişime geçin.',
  ogTitle: 'İletişim',
  ogDescription: 'LB Clone ekibiyle iletişime geçin.',
})

const toast = useToast()
const form = ref({ name: '', email: '', subject: '', message: '' })
const { errors, touch, validate, reset } = useFormValidation(form, {
  name: [rules.required()],
  email: [rules.required(), rules.email()],
  message: [rules.required(), rules.minLength(20, 'Lütfen en az 20 karakter yazın.')],
})
const sending = ref(false)

async function submit(): Promise<void> {
  if (!validate()) return
  sending.value = true
  // Simulated request: the message is not sent anywhere.
  await new Promise((resolve) => setTimeout(resolve, 600))
  sending.value = false
  form.value = { name: '', email: '', subject: '', message: '' }
  reset()
  toast.success('Teşekkürler! En kısa sürede sana döneceğiz.')
}
</script>

<template>
  <div class="contact">
    <BreadcrumbNav :items="[{ label: 'Ana sayfa', to: '/' }, { label: 'İletişim' }]" />
    <AppHeading :level="1" size="lg">İletişim</AppHeading>
    <div class="contact__grid">
      <div class="contact__info">
        <p><strong>Müşteri hizmetleri</strong><br>Pazartesi-Cuma, 10:00-18:00</p>
        <p><strong>E-posta</strong><br>support@lbclone.example</p>
        <p><strong>Stüdyo</strong><br>Örnek Sokak 1, İstanbul</p>
      </div>
      <form class="contact__form" novalidate @submit.prevent="submit">
        <FormField label="Ad" for-id="contact-name" :error="errors.name" required>
          <AppInput id="contact-name" v-model="form.name" autocomplete="name" :invalid="!!errors.name" @blur="touch('name')" />
        </FormField>
        <FormField label="E-posta" for-id="contact-email" :error="errors.email" required>
          <AppInput id="contact-email" v-model="form.email" type="email" autocomplete="email" :invalid="!!errors.email" @blur="touch('email')" />
        </FormField>
        <FormField label="Konu" for-id="contact-subject">
          <AppInput id="contact-subject" v-model="form.subject" />
        </FormField>
        <FormField label="Mesaj" for-id="contact-message" :error="errors.message" required>
          <textarea id="contact-message" v-model="form.message" class="contact__textarea" rows="6" :aria-invalid="!!errors.message" @blur="touch('message')" />
        </FormField>
        <AppButton type="submit" :loading="sending">Mesaj gönder</AppButton>
      </form>
    </div>
  </div>
</template>

<style scoped>
.contact { max-width: 1000px; margin: 0 auto; padding: var(--space-6) var(--space-4) 0; display: flex; flex-direction: column; gap: var(--space-6); }
.contact__grid { display: grid; grid-template-columns: 1fr; gap: var(--space-8); }
.contact__info { font-size: 14px; line-height: 1.6; }
.contact__form { display: flex; flex-direction: column; gap: var(--space-4); }
.contact__textarea { width: 100%; padding: 12px 14px; font: inherit; font-size: 14px; border: 1px solid var(--color-border); resize: vertical; }
.contact__textarea:focus { outline: none; border-color: var(--color-accent); }
@media (min-width: 768px) {
  .contact__grid { grid-template-columns: 1fr 2fr; }
}
</style>
