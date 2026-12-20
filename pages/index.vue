<script setup lang="ts">
import type { Banner, Collection, Product, ProductImage } from '~/types'

useSeoMeta({
  title: 'Home',
  description: 'Streetwear from Istanbul. Educational front-end clone.',
  ogTitle: 'LB Clone',
  ogDescription: 'Streetwear from Istanbul. Educational front-end clone.',
  ogType: 'website',
})

const { get } = useApi()
const { data, status, error, refresh } = await useAsyncData('home', async () => {
  const list = (query: Record<string, string>) =>
    get<Product[]>('/products', { pageSize: 10, ...query }).then((r) => r.data)
  const [banners, collections, season, travel, newest, women, men, classics, bags] = await Promise.all([
    get<Banner[]>('/banners').then((r) => r.data),
    get<Collection[]>('/collections').then((r) => r.data),
    list({ collection: 'anatolian-dream' }),
    list({ collection: 'silk-route' }),
    list({ sort: 'newest' }),
    list({ sort: 'newest', collection: 'women' }),
    list({ sort: 'newest', collection: 'men' }),
    list({ collection: 'essentials-line' }),
    list({ collection: 'bags' }),
  ])
  const image = (slug: string): ProductImage =>
    collections.find((c) => c.slug === slug)?.banner ?? { url: '', alt: '' }
  return {
    hero: banners.filter((b) => b.placement === 'hero'),
    // Women first, like the target site. Kids stay reachable from the menu.
    promo: ['Women', 'Men'].flatMap((title) => banners.filter((b) => b.placement === 'promo' && b.title === title)),
    travelImage: image('silk-route'),
    classicsImage: image('essentials-line'),
    collections, season, travel, newest, women, men, classics, bags,
  }
})
const loading = computed(() => status.value === 'pending')
</script>

<template>
  <div class="home">
    <ErrorState v-if="error" @retry="refresh()" />
    <template v-else-if="data">
      <HeroCarousel :banners="data.hero" />
      <ProductCarousel title="Anatolian Dream" :tabs="[{ label: 'All', products: data.season }]" :loading="loading" link="/collections/anatolian-dream" />
      <EditorialBanner
        :image="data.travelImage"
        title="Silk Route"
        subtitle="FW26 MAINLINE"
        :links="[{ label: 'Shop now', to: '/collections/silk-route' }, { label: 'Discover the story', to: '/pages/about' }]"
      />
      <ProductCarousel title="Silk Route" :tabs="[{ label: 'All', products: data.travel }]" :loading="loading" link="/collections/silk-route" />
      <PromoTiles :banners="data.promo" />
      <ProductCarousel
        title="New arrivals"
        :tabs="[{ label: 'All', products: data.newest }, { label: 'Women', products: data.women }, { label: 'Men', products: data.men }]"
        :loading="loading"
        link="/collections/new-arrivals"
      />
      <EditorialBanner :image="data.classicsImage" title="Classics" :links="[{ label: 'Shop now', to: '/collections/essentials-line' }]" />
      <ProductCarousel title="Classics" :tabs="[{ label: 'All', products: data.classics }]" :loading="loading" link="/collections/essentials-line" />
      <section class="home__collections">
        <CollectionStrip :collections="data.collections" />
      </section>
      <ProductCarousel title="Bags" :tabs="[{ label: 'All', products: data.bags }]" :loading="loading" link="/collections/bags" />
    </template>
  </div>
</template>

<style scoped>
.home__collections { padding: 0 var(--gutter); }
</style>
