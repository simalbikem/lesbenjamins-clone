<script setup lang="ts">
/**
 * Organism: toolbar (filter button, count, sort), filter drawer,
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
const GENDER_LABELS: Record<string, string> = { men: 'Erkek', women: 'Kadın', unisex: 'Unisex', kids: 'Çocuk' }
const sortModel = computed({ get: () => props.sort, set: (v: ProductSort) => emit('update:sort', v) })
const filterModel = computed({ get: () => props.filters, set: (v: FilterState) => emit('update:filters', v) })

const chips = computed(() => [
  ...props.filters.sizes.map((v) => ({ key: 'sizes' as const, value: v, label: `Beden: ${v}` })),
  ...props.filters.colors.map((v) => ({ key: 'colors' as const, value: v, label: v })),
  ...props.filters.genders.map((v) => ({ key: 'genders' as const, value: v, label: GENDER_LABELS[v] ?? v })),
])
function removeChip(key: 'sizes' | 'colors' | 'genders', value: string): void {
  emit('update:filters', { ...props.filters, [key]: props.filters[key].filter((v) => v !== value) })
}
</script>

<template>
  <div class="listing">
    <button type="button" class="listing__filter-btn" @click="ui.openDrawer('filters')">
      <AppIcon name="filter" :size="18" /> Filtrele<span v-if="activeFilterCount"> ({{ activeFilterCount }})</span>
    </button>
    <div class="listing__toolbar">
      <p class="listing__count">
        <template v-if="meta">{{ meta.total }} ürün</template>
      </p>
      <SortSelect v-model="sortModel" />
    </div>
    <div v-if="chips.length" class="listing__chips">
      <AppTag v-for="chip in chips" :key="`${chip.key}-${chip.value}`" removable @remove="removeChip(chip.key, chip.value)">
        {{ chip.label }}
      </AppTag>
      <AppButton variant="link" size="sm" @click="emit('clear')">Tümünü temizle</AppButton>
    </div>
    <div class="listing__body">
      <div class="listing__results">
        <ErrorState v-if="failed" @retry="emit('retry')" />
        <EmptyState
          v-else-if="!loading && products.length === 0"
          title="Ürün bulunamadı"
          text="Bazı filtreleri kaldırmayı deneyin."
        >
          <AppButton v-if="activeFilterCount" variant="secondary" @click="emit('clear')">Filtreleri temizle</AppButton>
        </EmptyState>
        <template v-else>
          <ProductGrid :products="products" :loading="loading" />
          <PaginationNav v-if="meta" :page="meta.page" :total-pages="meta.totalPages" @change="emit('page', $event)" />
        </template>
      </div>
    </div>
    <BaseDrawer :open="ui.activeDrawer === 'filters'" title="Filtrele" side="left" width="360px" @close="ui.closeDrawer()">
      <FilterSidebar v-model="filterModel" :facets="facets" @clear="emit('clear')" />
      <template #footer>
        <AppButton block @click="ui.closeDrawer()">{{ meta?.total ?? 0 }} sonucu göster</AppButton>
      </template>
    </BaseDrawer>
  </div>
</template>

<style scoped>
.listing__filter-btn { display: inline-flex; align-items: center; gap: 6px; margin: var(--space-8) 0 14px; padding: 12px; border: 1px solid #b5b5b5; background: #fff; color: inherit; font: inherit; font-size: 17px; cursor: pointer; }
.listing__filter-btn:hover { border-color: var(--color-accent); }
.listing__toolbar { display: flex; align-items: center; justify-content: space-between; gap: var(--space-4); padding: 18px 0 0; border-top: 1px solid #b5b5b5; }
.listing__count { white-space: nowrap; margin: 0; font-size: 16px; color: var(--color-muted); }
.listing__chips { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2); padding: var(--space-4) 0 0; }
.listing__body { padding-top: var(--space-6); }
</style>
