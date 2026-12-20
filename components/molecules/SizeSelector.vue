<script setup lang="ts">
/** Molecule: grid of size buttons. Sold out sizes are disabled. */
import type { SizeOption } from '~/types'

defineProps<{ options: SizeOption[]; error?: string | null }>()
const selected = defineModel<string>({ default: '' })
</script>

<template>
  <fieldset class="size-selector">
    <legend class="size-selector__legend">Size</legend>
    <div class="size-selector__grid">
      <button
        v-for="option in options"
        :key="option.size"
        type="button"
        class="size-selector__option"
        :class="{ 'size-selector__option--active': selected === option.size }"
        :disabled="!option.available"
        :aria-pressed="selected === option.size"
        @click="selected = option.size"
      >
        {{ option.size }}
      </button>
    </div>
    <p v-if="error" class="size-selector__error" role="alert">{{ error }}</p>
  </fieldset>
</template>

<style scoped>
.size-selector { border: 0; padding: 0; margin: 0; }
.size-selector__legend { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: var(--space-2); }
.size-selector__grid { display: flex; flex-wrap: wrap; gap: var(--space-2); }
.size-selector__option { min-width: 48px; padding: 10px; border: 1px solid var(--color-border); background: #fff; font: inherit; font-size: 12px; cursor: pointer; }
.size-selector__option--active { border-color: var(--color-accent); background: var(--color-accent); color: #fff; }
.size-selector__option:disabled { color: #bbb; text-decoration: line-through; cursor: not-allowed; }
.size-selector__error { color: var(--color-sale); font-size: 12px; margin: var(--space-2) 0 0; }
</style>
