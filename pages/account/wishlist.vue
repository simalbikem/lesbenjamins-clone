<script setup lang="ts">
import type { Product } from '~/types'

definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Wishlist', description: 'Products you saved.', robots: 'noindex' })

const favorites = useFavoritesStore()
const { get } = useApi()
const products = ref<Product[]>([])
const loading = ref(true)
const error = ref<string | null>(null)

/** Favorites store only product ids, so the product data is loaded from the API. */
async function load(): Promise<void> {
  loading.value = true
  error.value = null
  try {
    const results = await Promise.allSettled(favorites.items.map((f) => get<Product>(`/products/${f.productId}`)))
    products.value = results.flatMap((r) => (r.status === 'fulfilled' ? [r.value.data] : []))
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Could not load your wishlist.'
  } finally {
    loading.value = false
  }
}
onMounted(load)
watch(() => favorites.count, load)
</script>

<template>
  <section class="wishlist">
    <AppHeading :level="1" size="md">Wishlist ({{ favorites.count }})</AppHeading>
    <ErrorState v-if="error" :message="error" @retry="load" />
    <EmptyState v-else-if="!loading && products.length === 0" title="Your wishlist is empty" text="Tap the heart on a product to save it here." action-label="Discover products" action-to="/collections/all" />
    <ProductGrid v-else :products="products" :loading="loading" :skeleton-count="3" />
  </section>
</template>

<style scoped>
.wishlist { display: flex; flex-direction: column; gap: var(--space-6); }
</style>
