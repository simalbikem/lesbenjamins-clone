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
  throw createError({ statusCode: 404, statusMessage: 'Koleksiyon bulunamadı', fatal: true })
}

const listing = await useProductListing(`collection-${slug.value}`, computed(() => ({ collection: slug.value })))

const catalog = useCatalogStore()
const { data: categories } = await useAsyncData('categories', () => catalog.fetchCategories())
const pills = computed(() => [
  { label: 'Tümü', to: '/collections/all' },
  ...(categories.value ?? []).map((c) => ({ label: c.name, to: `/collections/${c.slug}` })),
])

const title = computed(() => info.value?.name ?? 'Koleksiyon')
useSeoMeta({
  title,
  description: () => info.value?.description || `LB Clone'da ${title.value} ürünlerini keşfet.`,
  ogTitle: title,
  ogDescription: () => info.value?.description || `LB Clone'da ${title.value} ürünlerini keşfet.`,
  ogImage: () => info.value?.banner?.url,
})

const breadcrumb = computed<BreadcrumbItem[]>(() => [
  { label: 'Ana sayfa', to: '/' },
  { label: 'Koleksiyonlar', to: '/collections/all' },
  { label: title.value },
])
</script>

<template>
  <div>
    <EditorialBanner
      v-if="info?.kind === 'collection' && info.banner"
      :image="info.banner"
      :title="title"
      :subtitle="info.description"
      :links="[]"
      :level="1"
    />
    <div class="page">
      <template v-if="info?.kind !== 'collection'">
        <BreadcrumbNav :items="breadcrumb" />
        <header class="page__header">
          <AppHeading :level="1" size="lg">{{ title }}</AppHeading>
          <p v-if="info?.description" class="page__desc">{{ info.description }}</p>
        </header>
      </template>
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
.page__header { padding: var(--space-6) 0 var(--space-3); }
.page__desc { margin: var(--space-2) 0 0; color: var(--color-muted); }
.page { padding: var(--space-4); }
@media (min-width: 1024px) {
  .page { padding: 14px 24px; }
}
</style>
