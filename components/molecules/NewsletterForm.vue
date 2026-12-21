<script setup lang="ts">
/** Molecule: e-mail subscription form with simple validation. */
withDefaults(defineProps<{ inverted?: boolean; loading?: boolean }>(), { inverted: false, loading: false })
const emit = defineEmits<{ subscribe: [email: string] }>()

const email = ref('')
const error = ref<string | null>(null)

function onSubmit(): void {
  const value = email.value.trim()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    error.value = 'Lütfen geçerli bir e-posta adresi girin.'
    return
  }
  error.value = null
  emit('subscribe', value)
  email.value = ''
}
</script>

<template>
  <form class="newsletter" :class="{ 'newsletter--inverted': inverted }" novalidate @submit.prevent="onSubmit">
    <label for="newsletter-email" class="newsletter__label">Bültenimize abone olun</label>
    <div class="newsletter__row">
      <AppInput id="newsletter-email" v-model="email" type="email" placeholder="E-posta" autocomplete="email" :invalid="!!error" />
      <AppButton type="submit" :variant="inverted ? 'secondary' : 'primary'" :loading="loading">Abone ol</AppButton>
    </div>
    <p v-if="error" class="newsletter__error" role="alert">{{ error }}</p>
  </form>
</template>

<style scoped>
.newsletter { display: flex; flex-direction: column; gap: var(--space-2); }
.newsletter__label { font-size: 14px; font-weight: 600; }
.newsletter__row { display: flex; }
.newsletter__row :deep(.app-button) { flex-shrink: 0; white-space: nowrap; }
.newsletter__error { margin: 0; font-size: 14px; color: var(--color-sale); }
.newsletter--inverted :deep(.app-button) { border-color: #fff; color: #fff; }
</style>
