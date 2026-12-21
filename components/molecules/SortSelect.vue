<script setup lang="ts">
/** Molecule: "Sort by" dropdown for listing pages. */
import type { ProductSort } from '~/types'

const model = defineModel<ProductSort>({ default: 'featured' })

const options: Array<{ value: ProductSort; label: string }> = [
  { value: 'featured', label: 'Öne çıkanlar' },
  { value: 'newest', label: 'En yeniler' },
  { value: 'price-asc', label: 'Fiyat, artan' },
  { value: 'price-desc', label: 'Fiyat, azalan' },
  { value: 'rating', label: 'En yüksek puan' },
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
    <label for="sort-select" class="sort-select__label visually-hidden">Sırala</label>
    <AppSelect id="sort-select" v-model="value" :options="options" />
  </div>
</template>

<style scoped>
.sort-select { display: flex; align-items: center; gap: var(--space-2); }
.sort-select :deep(.app-select) { border: 0; padding: 8px 28px 8px 8px; background-position: right 6px center; font-size: 16px; }
</style>
