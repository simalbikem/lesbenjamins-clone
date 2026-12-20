<script setup lang="ts">
/**
 * Organism: toolbar (count, filter button, sort), filter sidebar or drawer,
 * product grid and pagination. Pure presentation; state comes from the page.
 */
import type { FilterFacets, FilterState, PaginationMeta, Product, ProductSort } from '~/types'

const props = defineProps<{
  products: Product[]
  meta: PaginationMeta | null
  facets: FilterFacets
  filters: FilterState
  sort: ProductSort
  loading: boolean
  failed: boolean
  activeFilterCount: number
}>()
const emit = defineEmits<{
  'update:filters': [state: FilterState]
  'update:sort': [sort: ProductSort]
  page: [page: number]
  clear: []
  retry: []
}>()

const ui = useUiStore()
const sortModel = computed({ get: () => props.sort, set: (v: ProductSort) => emit('update:sort', v) })
const filterModel = computed({ get: () => props.filters, set: (v: FilterState) => emit('update:filters', v) })

const chips = computed(() => [
  ...props.filters.sizes.map((v) => ({ key: 'sizes' as const, value: v, label: `Size: ${v}` })),
  ...props.filters.colors.map((v) => ({ key: 'colors' as const, value: v, label: v })),
  ...props.filters.genders.map((v) => ({ key: 'genders' as const, value: v, label: v })),
])
function removeChip(key: 'sizes' | 'colors' | 'genders', value: string): void {
  emit('update:filters', { ...props.filters, [key]: props.filters[key].filter((v) => v !== value) })
}
</script>

<template>
  <div class="listing">
    <div class="listing__toolbar">
      <p class="listing__count">
        <template v-if="meta">{{ meta.total }} {{ meta.total === 1 ? 'product' : 'products' }}</template>
      </p>
      <AppButton class="listing__filter-btn" variant="secondary" size="sm" @click="ui.openDrawer('filters')">
        <AppIcon name="filter" :size="14" /> Filter<span v-if="activeFilterCount"> ({{ activeFilterCount }})</span>
      </AppButton>
      <SortSelect v-model="sortModel" />
    </div>
    <div v-if="chips.length" class="listing__chips">
      <AppTag v-for="chip in chips" :key="`${chip.key}-${chip.value}`" removable @remove="removeChip(chip.key, chip.value)">
        {{ chip.label }}
      </AppTag>
      <AppButton variant="link" size="sm" @click="emit('clear')">Clear all</AppButton>
    </div>
    <div class="listing__body">
      <aside class="listing__sidebar" aria-label="Filters">
        <FilterSidebar v-model="filterModel" :facets="facets" @clear="emit('clear')" />
      </aside>
      <div class="listing__results">
        <ErrorState v-if="failed" @retry="emit('retry')" />
        <EmptyState
          v-else-if="!loading && products.length === 0"
          title="No products found"
          text="Try removing some filters."
        >
          <AppButton v-if="activeFilterCount" variant="secondary" @click="emit('clear')">Clear filters</AppButton>
        </EmptyState>
        <template v-else>
          <ProductGrid :products="products" :loading="loading" />
          <PaginationNav v-if="meta" :page="meta.page" :total-pages="meta.totalPages" @change="emit('page', $event)" />
        </template>
      </div>
    </div>
    <BaseDrawer :open="ui.activeDrawer === 'filters'" title="Filter" side="left" width="360px" @close="ui.closeDrawer()">
      <FilterSidebar v-model="filterModel" :facets="facets" @clear="emit('clear')" />
      <template #footer>
        <AppButton block @click="ui.closeDrawer()">Show {{ meta?.total ?? 0 }} results</AppButton>
      </template>
    </BaseDrawer>
  </div>
</template>

<style scoped>
.listing__toolbar { display: flex; align-items: center; gap: var(--space-4); padding: var(--space-4) 0; border-bottom: 1px solid var(--color-border); }
.listing__count { white-space: nowrap; margin: 0 auto 0 0; font-size: 12px; color: var(--color-muted); text-transform: uppercase; letter-spacing: 0.08em; }
.listing__toolbar :deep(.app-button) { white-space: nowrap; }
.listing__chips { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2); padding: var(--space-4) 0 0; }
.listing__body { display: grid; grid-template-columns: 1fr; gap: var(--space-8); padding-top: var(--space-6); }
.listing__sidebar { display: none; }
@media (max-width: 767px) {
  .listing__toolbar :deep(.sort-select__label) { display: none; }
}
@media (min-width: 1024px) {
  .listing__body { grid-template-columns: 240px 1fr; }
  .listing__sidebar { display: block; }
  .listing__toolbar .listing__filter-btn { display: none; }
}
</style>
