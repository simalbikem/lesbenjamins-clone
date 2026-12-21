<script setup lang="ts">
/** Organism: product images. Stacked grid on desktop, swipeable slider with dots on mobile. */
import type { ProductImage } from '~/types'

defineProps<{ images: ProductImage[] }>()
const active = ref(0)
const track = ref<HTMLElement | null>(null)

function onScroll(): void {
  const el = track.value
  if (el) active.value = Math.round(el.scrollLeft / el.clientWidth)
}
function goTo(i: number): void {
  const el = track.value
  if (el) el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' })
}
</script>

<template>
  <div class="gallery">
    <div ref="track" class="gallery__track" @scroll.passive="onScroll">
      <div v-for="(image, i) in images" :key="image.url" class="gallery__item">
        <AppImage :src="image.url" :alt="image.alt" :eager="i === 0" />
      </div>
    </div>
    <div class="gallery__dots">
      <button
        v-for="(image, i) in images"
        :key="image.url"
        type="button"
        class="gallery__dot"
        :class="{ 'gallery__dot--active': i === active }"
        :aria-label="`${i + 1}. görseli göster`"
        @click="goTo(i)"
      />
    </div>
  </div>
</template>

<style scoped>
.gallery__track { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; }
.gallery__track::-webkit-scrollbar { display: none; }
.gallery__item { flex: 0 0 100%; scroll-snap-align: start; }
.gallery__dots { display: flex; justify-content: center; gap: var(--space-2); padding: var(--space-3) 0; }
.gallery__dot { width: 6px; height: 6px; border-radius: 50%; border: 0; padding: 0; background: #ccc; cursor: pointer; }
.gallery__dot--active { background: var(--color-accent); }
@media (min-width: 1024px) {
  .gallery__track { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-2); overflow: visible; }
  .gallery__item:first-child, .gallery__item:last-child:nth-child(even) { grid-column: 1 / -1; }
  .gallery__dots { display: none; }
}
</style>
