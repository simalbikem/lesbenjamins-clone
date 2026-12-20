<script setup lang="ts">
/** Molecule: e-mail subscription form with simple validation. */
withDefaults(defineProps<{ inverted?: boolean; loading?: boolean }>(), { inverted: false, loading: false })
const emit = defineEmits<{ subscribe: [email: string] }>()

const email = ref('')
const error = ref<string | null>(null)

function onSubmit(): void {
  const value = email.value.trim()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    error.value = 'Please enter a valid e-mail address.'
    return
  }
  error.value = null
  emit('subscribe', value)
  email.value = ''
}
</script>

<template>
  <form class="newsletter" :class="{ 'newsletter--inverted': inverted }" novalidate @submit.prevent="onSubmit">
    <label for="newsletter-email" class="newsletter__label">Subscribe to our newsletter</label>
    <div class="newsletter__row">
      <AppInput id="newsletter-email" v-model="email" type="email" placeholder="E-mail" autocomplete="email" :invalid="!!error" />
      <AppButton type="submit" :variant="inverted ? 'secondary' : 'primary'" :loading="loading">Subscribe</AppButton>
    </div>
    <p v-if="error" class="newsletter__error" role="alert">{{ error }}</p>
  </form>
</template>

<style scoped>
.newsletter { display: flex; flex-direction: column; gap: var(--space-2); }
.newsletter__label { font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; }
.newsletter__row { display: flex; }
.newsletter__error { margin: 0; font-size: 12px; color: var(--color-sale); }
.newsletter--inverted :deep(.app-button) { border-color: #fff; color: #fff; }
</style>
