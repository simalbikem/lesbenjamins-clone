<script setup lang="ts">
import type { BreadcrumbItem, Brand } from '~/types'

definePageMeta({ key: (route) => route.path })

const route = useRoute()
const slug = computed(() => String(route.params.slug))
const { get } = useApi()

const { data: brand, error: brandError } = await useAsyncData(
  () => `brand-${slug.value}`,
  () => get<Brand>(`/brands/${slug.value}`).then((r) => r.data),
)
if (brandError.value || !brand.value) {
  throw createError({ statusCode: 404, statusMessage: 'Marka bulunamadı', fatal: true })
}

const listing = await useProductListing(`brand-products-${slug.value}`, computed(() => ({ brand: slug.value })))

useSeoMeta({
  title: () => brand.value?.name ?? 'Marka',
  description: () => brand.value?.description ?? '',
  ogTitle: () => brand.value?.name ?? 'Marka',
  ogDescription: () => brand.value?.description ?? '',
  ogImage: () => brand.value?.banner?.url,
})

const breadcrumb = computed<BreadcrumbItem[]>(() => [
  { label: 'Ana sayfa', to: '/' },
  { label: brand.value?.name ?? '' },
])
</script>

<template>
  <div v-if="brand">
    <EditorialBanner v-if="brand.banner" :image="brand.banner" :title="brand.name" :subtitle="brand.description" :links="[]" :level="1" />
    <div class="page">
      <BreadcrumbNav :items="breadcrumb" />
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
