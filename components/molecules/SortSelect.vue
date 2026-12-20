<script setup lang="ts">
/** Molecule: "Sort by" dropdown for listing pages. */
import type { ProductSort } from '~/types'

const model = defineModel<ProductSort>({ default: 'featured' })

const options: Array<{ value: ProductSort; label: string }> = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price, low to high' },
  { value: 'price-desc', label: 'Price, high to low' },
  { value: 'rating', label: 'Best rated' },
]

const value = computed<string>({
  get: () => model.value,
  set: (v: string) => {
    const match = options.find((o) => o.value === v)
    if (match) model.value = match.value
  },
})
</script>

<template>
  <div class="sort-select">
    <label for="sort-select" class="sort-select__label visually-hidden">Sort by</label>
    <AppSelect id="sort-select" v-model="value" :options="options" />
  </div>
</template>

<style scoped>
.sort-select { display: flex; align-items: center; gap: var(--space-2); }
.sort-select :deep(.app-select) { border: 0; padding: 8px 28px 8px 8px; background-position: right 6px center; font-size: 16px; }
</style>
