<script setup lang="ts">
/** Molecule: grid of size buttons. Sold out sizes are disabled. */
import type { SizeOption } from '~/types'

defineProps<{ options: SizeOption[]; error?: string | null }>()
const selected = defineModel<string>({ default: '' })
</script>

<template>
  <fieldset class="size-selector">
    <legend class="size-selector__legend">Beden</legend>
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
.size-selector__legend { font-size: 16px; margin-bottom: var(--space-2); }
.size-selector__grid { display: flex; flex-wrap: wrap; gap: 6px; }
.size-selector__option { min-width: 50px; height: 47px; padding: 0 18px; border: 1px solid #b5b5b5; background: #fff; color: inherit; font: inherit; font-size: 17px; cursor: pointer; }
.size-selector__option--active { border-color: var(--color-accent); box-shadow: inset 0 0 0 1px var(--color-accent); }
.size-selector__option:disabled { color: #bbb; text-decoration: line-through; cursor: not-allowed; }
.size-selector__error { color: var(--color-sale); font-size: 14px; margin: var(--space-2) 0 0; }
</style>
