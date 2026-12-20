<script setup lang="ts">
import type { Banner, Product } from '~/types'

useSeoMeta({
  title: 'Home',
  description: 'Streetwear from Istanbul. Educational front-end clone.',
  ogTitle: 'LB Clone',
  ogDescription: 'Streetwear from Istanbul. Educational front-end clone.',
  ogType: 'website',
})

const { get } = useApi()
const { data, status, error, refresh } = await useAsyncData('home', async () => {
  const [hero, products] = await Promise.all([
    get<Banner[]>('/banners', { placement: 'hero' }),
    get<Product[]>('/products', { sort: 'newest', pageSize: 8 }),
  ])
  return { hero: hero.data, products: products.data }
})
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
        <ProductGrid :products="data?.products ?? []" :loading="status === 'pending'" />
      </section>
    </template>
  </div>
</template>

<style scoped>
.home__section { max-width: var(--container); margin: 0 auto; padding: 48px var(--space-4); }
.home__head { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: var(--space-6); }
@media (min-width: 1024px) {
  .home__section { padding: 64px var(--space-8); }
}
</style>
