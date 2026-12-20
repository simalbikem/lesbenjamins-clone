<script setup lang="ts">
/** Organism: row of large image tiles linking to Men, Women and Kids. */
import type { Banner } from '~/types'

defineProps<{ banners: Banner[] }>()
</script>

<template>
  <section class="promo-tiles" aria-label="Shop by category">
    <NuxtLink v-for="banner in banners" :key="banner.id" :to="banner.ctaLink" class="promo-tiles__tile">
      <AppImage :src="banner.image.url" :alt="banner.image.alt" ratio="4 / 5" />
      <span class="promo-tiles__label">
        <span class="promo-tiles__sub">{{ banner.subtitle }}</span>
        <span class="promo-tiles__title">{{ banner.title }}</span>
      </span>
    </NuxtLink>
  </section>
</template>

<style scoped>
.promo-tiles { display: grid; grid-template-columns: 1fr; gap: var(--space-2); }
.promo-tiles__tile { position: relative; display: block; }
.promo-tiles__tile::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to top, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0) 55%); pointer-events: none; }
.promo-tiles__label { z-index: 1; color: #fff; position: absolute; left: var(--space-6); bottom: var(--space-6); display: flex; flex-direction: column; }
.promo-tiles__sub { font-size: 11px; text-transform: uppercase; letter-spacing: 0.15em; }
.promo-tiles__title { font-size: 28px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; }
.promo-tiles__tile:hover .promo-tiles__title { text-decoration: underline; text-underline-offset: 6px; }
@media (min-width: 768px) {
  .promo-tiles { grid-template-columns: repeat(3, 1fr); }
}
</style>
