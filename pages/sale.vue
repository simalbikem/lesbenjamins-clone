<script setup lang="ts">
import type { Campaign } from '~/types'

const { get } = useApi()
const { data: campaign } = await useAsyncData('sale-campaign', () =>
  get<Campaign>('/campaigns/winter-sale').then((r) => r.data),
)

const listing = await useProductListing('sale', computed(() => ({ onSale: true, collection: 'sale' })))

const catalog = useCatalogStore()
const { data: categories } = await useAsyncData('categories', () => catalog.fetchCategories())
const pills = computed(() => [
  { label: 'Tümü', to: '/collections/all' },
  ...(categories.value ?? []).map((c) => ({ label: c.name, to: `/collections/${c.slug}` })),
])

useSeoMeta({
  title: 'İndirim',
  description: () => campaign.value?.subtitle ?? 'Seçili ürünlerde indirimli fiyatlar.',
  ogTitle: 'İndirim',
  ogDescription: () => campaign.value?.subtitle ?? 'Seçili ürünlerde indirimli fiyatlar.',
  ogImage: () => campaign.value?.banner.url,
})
</script>

<template>
  <div>
    <EditorialBanner v-if="campaign" :image="campaign.banner" :title="campaign.title" :subtitle="campaign.subtitle" :links="[]" :level="1" />
    <div class="page">
      <CategoryPills :items="pills" />
      <ProductListing
        :products="listing.products.value"
        :meta="listing.meta.value"
        :facets="listing.facets.value"
        :filters="listing.filters.value"
        :sort="listing.sort.value"
        :loading="listing.status.value === 'pending'"
        :failed="!!listing.error.value"
        :active-filter-count="listing.activeFilterCount.value"
        @update:filters="listing.setFilters"
        @update:sort="listing.setSort"
        @page="listing.setPage"
        @clear="listing.clearFilters"
        @retry="listing.refresh"
      />
    </div>
  </div>
</template>

<style scoped>
.page { padding: var(--space-4); }
@media (min-width: 1024px) {
  .page { padding: 14px 24px; }
}
</style>
