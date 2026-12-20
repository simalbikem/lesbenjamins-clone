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
  throw createError({ statusCode: 404, statusMessage: 'Brand not found', fatal: true })
}

const listing = await useProductListing(`brand-products-${slug.value}`, computed(() => ({ brand: slug.value })))

useSeoMeta({
  title: () => brand.value?.name ?? 'Brand',
  description: () => brand.value?.description ?? '',
  ogTitle: () => brand.value?.name ?? 'Brand',
  ogDescription: () => brand.value?.description ?? '',
  ogImage: () => brand.value?.banner?.url,
})

const breadcrumb = computed<BreadcrumbItem[]>(() => [
  { label: 'Home', to: '/' },
  { label: brand.value?.name ?? '' },
])
</script>

<template>
  <div v-if="brand">
    <section class="brand-hero">
      <AppImage v-if="brand.banner" :src="brand.banner.url" :alt="brand.banner.alt" ratio="auto" eager class="brand-hero__image" />
      <div class="brand-hero__content">
        <AppImage v-if="brand.logo" :src="brand.logo.url" :alt="brand.logo.alt" ratio="1 / 1" class="brand-hero__logo" />
        <AppHeading :level="1" size="xl">{{ brand.name }}</AppHeading>
        <p class="brand-hero__desc">{{ brand.description }}</p>
      </div>
    </section>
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
.brand-hero { position: relative; height: 380px; }
.brand-hero__image { position: absolute; inset: 0; height: 100%; }
.brand-hero__content { position: absolute; inset: 0; background: rgba(255, 255, 255, 0.72); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: var(--space-3); text-align: center; padding: var(--space-4); }
.brand-hero__logo { width: 72px; border-radius: 50%; }
.brand-hero__desc { margin: 0; max-width: 520px; font-size: 14px; }
.page { max-width: var(--container); margin: 0 auto; padding: var(--space-4); }
@media (min-width: 1024px) {
  .page { padding: var(--space-6) var(--space-8); }
}
</style>
