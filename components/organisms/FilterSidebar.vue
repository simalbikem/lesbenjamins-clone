<script setup lang="ts">
/**
 * Organism: filter panel for listing pages. Shown inline on desktop and
 * inside a drawer on mobile. Emits the full filter state on change.
 */
import type { FilterFacets, FilterState } from '~/types'

defineProps<{ facets: FilterFacets }>()
const GENDER_LABELS: Record<string, string> = { men: 'Erkek', women: 'Kadın', unisex: 'Unisex', kids: 'Çocuk' }
const state = defineModel<FilterState>({ required: true })
const emit = defineEmits<{ clear: [] }>()

function update<K extends keyof FilterState>(key: K, value: FilterState[K]): void {
  state.value = { ...state.value, [key]: value }
}
</script>

<template>
  <div class="filter-sidebar">
    <FilterGroup title="Beden" :options="facets.sizes" :model-value="state.sizes" @update:model-value="update('sizes', $event)" />
    <FilterGroup title="Renk" :options="facets.colors" :model-value="state.colors" @update:model-value="update('colors', $event)" />
    <FilterGroup
      v-if="facets.genders.length > 1"
      title="Cinsiyet"
      :options="facets.genders"
      :labels="GENDER_LABELS"
      :model-value="state.genders"
      @update:model-value="update('genders', $event)"
    />
    <div class="filter-sidebar__price">
      <p class="filter-sidebar__title">Fiyat ({{ facets.price.min }} TL - {{ facets.price.max }} TL)</p>
      <div class="filter-sidebar__row">
        <AppInput id="filter-min" type="number" placeholder="Min" :model-value="state.minPrice" @update:model-value="update('minPrice', $event)" />
        <AppInput id="filter-max" type="number" placeholder="Max" :model-value="state.maxPrice" @update:model-value="update('maxPrice', $event)" />
      </div>
    </div>
    <AppButton variant="link" size="sm" @click="emit('clear')">Tümünü temizle</AppButton>
  </div>
</template>

<style scoped>
.filter-sidebar { display: flex; flex-direction: column; gap: var(--space-2); }
.filter-sidebar__price { padding: var(--space-4) 0; border-bottom: 1px solid var(--color-border); }
.filter-sidebar__title { margin: 0 0 var(--space-3); font-size: 14px; font-weight: 600; }
.filter-sidebar__row { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-2); }
.filter-sidebar :deep(.app-button--link) { align-self: flex-start; margin-top: var(--space-4); }
</style>
