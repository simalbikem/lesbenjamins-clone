<script setup lang="ts">
/** Organism: full width campaign image with a title and outlined buttons. */
import type { ProductImage } from '~/types'

withDefaults(
  defineProps<{ image: ProductImage; title: string; subtitle?: string; links: Array<{ label: string; to: string }>; level?: 1 | 2 }>(),
  { subtitle: '', level: 2 },
)
</script>

<template>
  <section class="editorial">
    <AppImage :src="image.url" :alt="image.alt" ratio="auto" :eager="level === 1" class="editorial__image" />
    <div class="editorial__content">
      <p v-if="subtitle" class="editorial__subtitle">{{ subtitle }}</p>
      <AppHeading :level="level" size="xl">{{ title }}</AppHeading>
      <div v-if="links.length" class="editorial__links">
        <AppButton v-for="link in links" :key="link.label" :to="link.to" variant="outline-light">{{ link.label }}</AppButton>
      </div>
    </div>
  </section>
</template>

<style scoped>
.editorial { position: relative; height: 380px; color: #fff; overflow: hidden; }
.editorial__image { position: absolute; inset: 0; height: 100%; }
/* Photos vary in brightness: a shade keeps the white text readable. */
.editorial::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to top, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.08) 65%, rgba(0, 0, 0, 0.3)); pointer-events: none; }
.editorial__content { z-index: 1; position: absolute; left: var(--gutter); right: var(--gutter); bottom: 56px; }
.editorial__subtitle { margin: 0 0 var(--space-2); }
.editorial__links { display: flex; flex-wrap: wrap; gap: var(--space-3) var(--space-6); margin-top: var(--space-6); }
</style>
