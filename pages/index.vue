<script setup lang="ts">
import type { Banner, Collection, Product } from '~/types'

useSeoMeta({
  title: 'Home',
  description: 'Streetwear from Istanbul. Educational front-end clone.',
  ogTitle: 'LB Clone',
  ogDescription: 'Streetwear from Istanbul. Educational front-end clone.',
  ogType: 'website',
})

const { get } = useApi()
const { data, status, error, refresh } = await useAsyncData('home', async () => {
  const [banners, newest, bestRated, collections] = await Promise.all([
    get<Banner[]>('/banners'),
    get<Product[]>('/products', { sort: 'newest', pageSize: 8 }),
    get<Product[]>('/products', { sort: 'rating', pageSize: 4 }),
    get<Collection[]>('/collections'),
  ])
  return {
    hero: banners.data.filter((b) => b.placement === 'hero'),
    promo: banners.data.filter((b) => b.placement === 'promo'),
    newest: newest.data,
    bestRated: bestRated.data,
    collections: collections.data,
  }
})
const loading = computed(() => status.value === 'pending')
</script>

<template>
  <div class="home">
    <ErrorState v-if="error" @retry="refresh()" />
    <template v-else>
      <HeroCarousel :banners="data?.hero ?? []" />
      <section class="home__section">
        <div class="home__head">
          <AppHeading :level="2">New arrivals</AppHeading>
          <AppButton to="/collections/new-arrivals" variant="link">View all</AppButton>
        </div>
        <ProductGrid :products="data?.newest ?? []" :loading="loading" />
      </section>
      <section class="home__section home__section--flush">
        <PromoTiles :banners="data?.promo ?? []" />
      </section>
      <section class="home__section">
        <CollectionStrip :collections="data?.collections ?? []" />
      </section>
      <section class="home__section">
        <div class="home__head">
          <AppHeading :level="2">Best rated</AppHeading>
          <AppButton to="/collections/all?sort=rating" variant="link">View all</AppButton>
        </div>
        <ProductGrid :products="data?.bestRated ?? []" :loading="loading" :skeleton-count="4" />
      </section>
    </template>
  </div>
</template>

<style scoped>
.home__section { max-width: var(--container); margin: 0 auto; padding: 48px var(--space-4); }
.home__section--flush { max-width: none; padding: 0; }
.home__head { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: var(--space-6); }
@media (min-width: 1024px) {
  .home__section { padding: 64px var(--space-8); }
  .home__section--flush { padding: 0; }
}
</style>
