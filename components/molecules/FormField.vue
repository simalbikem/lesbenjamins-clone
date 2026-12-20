<script setup lang="ts">
/** Molecule: label + control (slot) + hint or error message. */
withDefaults(defineProps<{ label: string; forId: string; error?: string | null; hint?: string; required?: boolean }>(), {
  error: null,
  hint: undefined,
  required: false,
})
</script>

<template>
  <div class="form-field" :class="{ 'form-field--error': !!error }">
    <label :for="forId" class="form-field__label">
      {{ label }}<span v-if="required" aria-hidden="true"> *</span>
    </label>
    <slot />
    <p v-if="error" :id="`${forId}-error`" class="form-field__error" role="alert">{{ error }}</p>
    <p v-else-if="hint" class="form-field__hint">{{ hint }}</p>
  </div>
</template>

<style scoped>
.form-field { display: flex; flex-direction: column; gap: 6px; }
.form-field__label { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; }
.form-field__error { margin: 0; font-size: 12px; color: var(--color-sale); }
.form-field__hint { margin: 0; font-size: 12px; color: var(--color-muted); }
</style>
