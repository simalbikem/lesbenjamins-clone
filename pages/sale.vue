<script setup lang="ts">
import type { Campaign } from '~/types'

const { get } = useApi()
const { data: campaign } = await useAsyncData('sale-campaign', () =>
  get<Campaign>('/campaigns/winter-sale').then((r) => r.data),
)

const listing = await useProductListing('sale', computed(() => ({ onSale: true, collection: 'sale' })))

useSeoMeta({
  title: 'Sale',
  description: () => campaign.value?.subtitle ?? 'Selected styles at reduced prices.',
  ogTitle: 'Sale',
  ogDescription: () => campaign.value?.subtitle ?? 'Selected styles at reduced prices.',
  ogImage: () => campaign.value?.banner.url,
})
</script>

<template>
  <div>
    <section v-if="campaign" class="sale-hero">
      <AppImage :src="campaign.banner.url" :alt="campaign.banner.alt" ratio="auto" eager class="sale-hero__image" />
      <div class="sale-hero__content">
        <AppHeading :level="1" size="xl">{{ campaign.title }}</AppHeading>
        <p class="sale-hero__subtitle">{{ campaign.subtitle }}</p>
      </div>
    </section>
    <div class="page">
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
.sale-hero { position: relative; height: 320px; }
.sale-hero__image { position: absolute; inset: 0; height: 100%; }
.sale-hero__content { position: absolute; inset: 0; background: rgba(255, 255, 255, 0.72); display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; color: var(--color-sale); }
.sale-hero__subtitle { margin: var(--space-2) 0 0; font-size: 14px; text-transform: uppercase; letter-spacing: 0.12em; color: var(--color-text); }
.page { max-width: var(--container); margin: 0 auto; padding: var(--space-4); }
@media (min-width: 1024px) {
  .page { padding: var(--space-6) var(--space-8); }
}
</style>
