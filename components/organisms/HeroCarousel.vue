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
  <section v-if="banners.length" class="hero" aria-roledescription="carousel" aria-label="Öne çıkanlar">
    <div class="hero__track" :style="{ transform: `translateX(-${index * 100}%)` }">
      <div
        v-for="(banner, i) in banners"
        :key="banner.id"
        class="hero__slide"
        role="group"
        aria-roledescription="slide"
        :aria-label="`${i + 1} / ${banners.length}`"
        :aria-hidden="i !== index"
      >
        <AppImage :src="banner.image.url" :alt="banner.image.alt" ratio="auto" :eager="i === 0" class="hero__image" />
        <div class="hero__content">
          <p class="hero__subtitle">{{ banner.subtitle }}</p>
          <AppHeading :level="i === 0 ? 1 : 2" size="xl">{{ banner.title }}</AppHeading>
          <AppButton v-if="banner.ctaLabel" :to="banner.ctaLink" variant="outline-light" class="hero__cta">{{ banner.ctaLabel }}</AppButton>
        </div>
      </div>
    </div>
    <div class="hero__dots">
      <AppIconButton label="Önceki slayt" @click="go(index - 1); restart()"><AppIcon name="chevron-left" :size="22" /></AppIconButton>
      <button
        v-for="(banner, i) in banners"
        :key="banner.id"
        type="button"
        class="hero__dot"
        :class="{ 'hero__dot--active': i === index }"
        :aria-label="`${i + 1}. slayta git`"
        @click="go(i); restart()"
      />
      <AppIconButton label="Sonraki slayt" @click="go(index + 1); restart()"><AppIcon name="chevron-right" :size="22" /></AppIconButton>
    </div>
  </section>
</template>

<style scoped>
.hero { position: relative; overflow: hidden; color: #fff; }
.hero__track { display: flex; transition: transform 0.6s ease; }
.hero__slide { position: relative; flex: 0 0 100%; height: calc(100vh - 110px); min-height: 480px; max-height: 820px; }
.hero__image { position: absolute; inset: 0; height: 100%; }
/* Photos vary in brightness: a shade keeps the white text readable. */
.hero__slide::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to top, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.08) 65%, rgba(0, 0, 0, 0.3)); pointer-events: none; }
.hero__content { z-index: 1; position: absolute; left: var(--gutter); right: var(--gutter); bottom: 112px; display: flex; flex-direction: column; align-items: flex-start; gap: var(--space-3); }
.hero__subtitle { margin: 0; }
.hero__cta { margin-top: var(--space-3); }
.hero__dots { z-index: 1; position: absolute; bottom: 32px; left: 50%; transform: translateX(-50%); display: flex; align-items: center; gap: var(--space-4); }
.hero__dot { width: 10px; height: 10px; border: 0; border-radius: 50%; padding: 0; background: rgba(255, 255, 255, 0.5); cursor: pointer; }
.hero__dot--active { background: transparent; outline: 2px solid #fff; outline-offset: 2px; }
</style>
