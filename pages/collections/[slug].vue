<script setup lang="ts">
import type { BreadcrumbItem, ListingInfo } from '~/types'

definePageMeta({ key: (route) => route.path })

const route = useRoute()
const slug = computed(() => String(route.params.slug))
const { get } = useApi()

const { data: info, error: infoError } = await useAsyncData(
  () => `collection-info-${slug.value}`,
  () => get<ListingInfo>(`/collections/${slug.value}`).then((r) => r.data),
)
if (infoError.value || !info.value) {
  throw createError({ statusCode: 404, statusMessage: 'Collection not found', fatal: true })
}

const listing = await useProductListing(`collection-${slug.value}`, computed(() => ({ collection: slug.value })))

const title = computed(() => info.value?.name ?? 'Collection')
useSeoMeta({
  title,
  description: () => info.value?.description || `Shop ${title.value} at LB Clone.`,
  ogTitle: title,
  ogDescription: () => info.value?.description || `Shop ${title.value} at LB Clone.`,
  ogImage: () => info.value?.banner?.url,
})

const breadcrumb = computed<BreadcrumbItem[]>(() => [
  { label: 'Home', to: '/' },
  { label: 'Collections', to: '/collections/all' },
  { label: title.value },
])
</script>

<template>
  <div class="page">
    <BreadcrumbNav :items="breadcrumb" />
    <header class="page__header">
      <AppHeading :level="1" size="lg">{{ title }}</AppHeading>
      <p v-if="info?.description" class="page__desc">{{ info.description }}</p>
    </header>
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
</template>

<style scoped>
.page { max-width: var(--container); margin: 0 auto; padding: var(--space-4); }
.page__header { padding: var(--space-6) 0 var(--space-2); }
.page__desc { margin: var(--space-2) 0 0; color: var(--color-muted); font-size: 14px; }
@media (min-width: 1024px) {
  .page { padding: var(--space-6) var(--space-8); }
}
</style>
