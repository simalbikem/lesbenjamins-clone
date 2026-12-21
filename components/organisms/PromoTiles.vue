<script setup lang="ts">
/** Organism: two large image tiles side by side (women and men). */
import type { Banner } from '~/types'

defineProps<{ banners: Banner[] }>()
</script>

<template>
  <section class="promo-tiles" aria-label="Kategoriye göre alışveriş">
    <div v-for="banner in banners" :key="banner.id" class="promo-tiles__tile">
      <AppImage :src="banner.image.url" :alt="banner.image.alt" ratio="auto" class="promo-tiles__image" />
      <div class="promo-tiles__label">
        <AppHeading :level="2" size="xl">{{ banner.title }}</AppHeading>
        <AppButton :to="banner.ctaLink" variant="outline-light">{{ banner.ctaLabel }}</AppButton>
      </div>
    </div>
  </section>
</template>

<style scoped>
.promo-tiles { display: grid; grid-template-columns: 1fr; }
.promo-tiles__tile { position: relative; height: 460px; color: #fff; }
.promo-tiles__image { position: absolute; inset: 0; height: 100%; }
/* Photos vary in brightness: a shade keeps the white text readable. */
.promo-tiles__tile::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to top, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.08) 65%, rgba(0, 0, 0, 0.3)); pointer-events: none; }
.promo-tiles__label { z-index: 1; position: absolute; left: 0; right: 0; bottom: 48px; display: flex; flex-direction: column; align-items: center; gap: var(--space-6); }
@media (min-width: 768px) {
  .promo-tiles { grid-template-columns: 1fr 1fr; }
  .promo-tiles__tile { height: min(57vw, 800px); }
}
</style>
