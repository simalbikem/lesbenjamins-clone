<script setup lang="ts">
import type { Banner, Collection, Product, ProductImage } from '~/types'

useSeoMeta({
  title: 'Ana sayfa',
  description: 'İstanbul\'dan streetwear. Eğitim amaçlı front-end klonu.',
  ogTitle: 'LB Clone',
  ogDescription: 'İstanbul\'dan streetwear. Eğitim amaçlı front-end klonu.',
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
    // Matched by link, so translating the titles does not break it.
    promo: ['/collections/women', '/collections/men'].flatMap((link) => banners.filter((b) => b.placement === 'promo' && b.ctaLink === link)),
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
      <ProductCarousel title="Anadolu Rüyası" :tabs="[{ label: 'Tümü', products: data.season }]" :loading="loading" link="/collections/anatolian-dream" />
      <EditorialBanner
        :image="data.travelImage"
        title="İpek Yolu"
        subtitle="FW26 MAINLINE"
        :links="[{ label: 'Alışverişe başla', to: '/collections/silk-route' }, { label: 'Hikâyeyi keşfet', to: '/pages/about' }]"
      />
      <ProductCarousel title="İpek Yolu" :tabs="[{ label: 'Tümü', products: data.travel }]" :loading="loading" link="/collections/silk-route" />
      <PromoTiles :banners="data.promo" />
      <ProductCarousel
        title="Yeni gelenler"
        :tabs="[{ label: 'Tümü', products: data.newest }, { label: 'Kadın', products: data.women }, { label: 'Erkek', products: data.men }]"
        :loading="loading"
        link="/collections/new-arrivals"
      />
      <EditorialBanner :image="data.classicsImage" title="Klasikler" :links="[{ label: 'Alışverişe başla', to: '/collections/essentials-line' }]" />
      <ProductCarousel title="Klasikler" :tabs="[{ label: 'Tümü', products: data.classics }]" :loading="loading" link="/collections/essentials-line" />
      <section class="home__collections">
        <CollectionStrip :collections="data.collections" />
      </section>
      <ProductCarousel title="Çantalar" :tabs="[{ label: 'Tümü', products: data.bags }]" :loading="loading" link="/collections/bags" />
    </template>
  </div>
</template>

<style scoped>
.home__collections { padding: 0 var(--gutter); }
</style>
