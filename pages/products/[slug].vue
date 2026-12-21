<script setup lang="ts">
import type { BreadcrumbItem, Category, Product } from '~/types'

definePageMeta({ key: (route) => route.path })

const route = useRoute()
const slug = computed(() => String(route.params.slug))
const { get } = useApi()
const catalog = useCatalogStore()

const { data: product, error } = await useAsyncData(
  () => `product-${slug.value}`,
  () => get<Product>(`/products/${slug.value}`).then((r) => r.data),
)
if (error.value || !product.value) {
  throw createError({ statusCode: 404, statusMessage: 'Ürün bulunamadı', fatal: true })
}

const { data: categories } = await useAsyncData('categories', () => catalog.fetchCategories())

// Related products are not needed for the first paint, so they load lazily.
const { data: related, status: relatedStatus } = useLazyAsyncData(
  () => `related-${slug.value}`,
  () => get<Product[]>(`/products/${slug.value}/related`).then((r) => r.data.slice(0, 4)),
)

const category = computed<Category | undefined>(() =>
  categories.value?.find((c) => c.id === product.value?.categoryIds[0]),
)
const breadcrumb = computed<BreadcrumbItem[]>(() => [
  { label: 'Ana sayfa', to: '/' },
  ...(category.value ? [{ label: category.value.name, to: `/collections/${category.value.slug}` }] : []),
  { label: product.value?.name ?? '' },
])

useSeoMeta({
  title: () => product.value?.name ?? 'Ürün',
  description: () => product.value?.description ?? '',
  ogTitle: () => product.value?.name ?? 'Ürün',
  ogDescription: () => product.value?.description ?? '',
  ogImage: () => product.value?.images[0]?.url,
  ogType: 'website',
})
</script>

<template>
  <div v-if="product" class="pdp">
    <BreadcrumbNav :items="breadcrumb" class="pdp__breadcrumb" />
    <div class="pdp__main">
      <ProductGallery :images="product.images" />
      <ProductInfo :product="product" class="pdp__info" />
    </div>
    <section id="reviews" class="pdp__section">
      <ProductReviews :product-id="product.id" :rating="product.rating" :review-count="product.reviewCount" />
    </section>
    <section class="pdp__section">
      <AppHeading :level="2" size="md" class="pdp__title">Bunları da beğenebilirsin</AppHeading>
      <ProductGrid :products="related ?? []" :loading="relatedStatus === 'pending'" :skeleton-count="4" />
    </section>
  </div>
</template>

<style scoped>
.pdp { max-width: var(--container); margin: 0 auto; padding: var(--space-4); }
.pdp__breadcrumb { margin-bottom: var(--space-4); }
.pdp__main { display: grid; grid-template-columns: 1fr; gap: var(--space-6); }
.pdp__section { padding-top: 64px; }
.pdp__title { margin-bottom: var(--space-6); }
@media (min-width: 1024px) {
  .pdp { padding: 26px var(--gutter); }
  .pdp__main { grid-template-columns: 1.27fr 1fr; gap: 40px; }
  .pdp__info { position: sticky; top: 100px; align-self: start; }
}
</style>
