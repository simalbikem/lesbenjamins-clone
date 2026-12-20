<script setup lang="ts">
/** Organism: full width banner slider with dots and autoplay (client only). */
import type { Banner } from '~/types'

const props = withDefaults(defineProps<{ banners: Banner[]; interval?: number }>(), { interval: 6000 })
const index = ref(0)
let timer: ReturnType<typeof setInterval> | undefined

function go(i: number): void {
  const count = props.banners.length
  if (count) index.value = (i + count) % count
}
function restart(): void {
  if (timer) clearInterval(timer)
  timer = setInterval(() => go(index.value + 1), props.interval)
}

onMounted(restart)
onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <section v-if="banners.length" class="hero" aria-roledescription="carousel" aria-label="Featured">
    <div class="hero__track" :style="{ transform: `translateX(-${index * 100}%)` }">
      <div
        v-for="(banner, i) in banners"
        :key="banner.id"
        class="hero__slide"
        role="group"
        aria-roledescription="slide"
        :aria-label="`${i + 1} of ${banners.length}`"
        :aria-hidden="i !== index"
      >
        <AppImage :src="banner.image.url" :alt="banner.image.alt" ratio="auto" :eager="i === 0" class="hero__image" />
        <div class="hero__content">
          <p class="hero__subtitle">{{ banner.subtitle }}</p>
          <AppHeading :level="i === 0 ? 1 : 2" size="xl">{{ banner.title }}</AppHeading>
          <AppButton v-if="banner.ctaLabel" :to="banner.ctaLink" variant="secondary" class="hero__cta">{{ banner.ctaLabel }}</AppButton>
        </div>
      </div>
    </div>
    <div class="hero__dots">
      <button
        v-for="(banner, i) in banners"
        :key="banner.id"
        type="button"
        class="hero__dot"
        :class="{ 'hero__dot--active': i === index }"
        :aria-label="`Go to slide ${i + 1}`"
        @click="go(i); restart()"
      />
    </div>
  </section>
</template>

<style scoped>
.hero { position: relative; overflow: hidden; }
.hero__track { display: flex; transition: transform 0.6s ease; }
.hero__slide { position: relative; flex: 0 0 100%; height: 70vh; min-height: 420px; }
.hero__image { position: absolute; inset: 0; height: 100%; }
/* Photos vary in brightness: a bottom shade keeps the white text readable. */
.hero__slide::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to top, rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0) 60%); pointer-events: none; }
.hero__content { z-index: 1; color: #fff; position: absolute; left: var(--space-4); right: var(--space-4); bottom: 48px; display: flex; flex-direction: column; align-items: flex-start; gap: var(--space-3); }
.hero__subtitle { margin: 0; font-size: 12px; text-transform: uppercase; letter-spacing: 0.15em; }
.hero__cta { background: #fff; }
.hero__dots { z-index: 1; position: absolute; bottom: var(--space-4); left: 50%; transform: translateX(-50%); display: flex; gap: var(--space-2); }
.hero__dot { width: 24px; height: 3px; border: 0; padding: 0; background: rgba(255, 255, 255, 0.45); cursor: pointer; }
.hero__dot--active { background: #fff; }
@media (min-width: 1024px) {
  .hero__content { left: 64px; bottom: 80px; }
}
</style>
