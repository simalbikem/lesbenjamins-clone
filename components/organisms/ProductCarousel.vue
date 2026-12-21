<script setup lang="ts">
/** Organism: titled product slider with arrow buttons, optional tabs and a "View all" button. */
import type { CarouselTab, Product } from '~/types'

const props = withDefaults(defineProps<{ title: string; tabs: CarouselTab[]; link?: string; loading?: boolean }>(), {
  link: undefined,
  loading: false,
})

const ui = useUiStore()
const favorites = useFavoritesStore()
const toast = useToast()

const activeTab = ref(0)
const track = ref<HTMLElement | null>(null)
const atStart = ref(true)
const atEnd = ref(false)
const products = computed(() => props.tabs[activeTab.value]?.products ?? [])

function updateArrows(): void {
  const el = track.value
  if (!el) return
  atStart.value = el.scrollLeft < 4
  atEnd.value = el.scrollLeft + el.clientWidth > el.scrollWidth - 4
}
function scroll(direction: 1 | -1): void {
  const el = track.value
  el?.scrollBy({ left: direction * el.clientWidth * 0.75, behavior: 'smooth' })
}
function selectTab(i: number): void {
  activeTab.value = i
  track.value?.scrollTo({ left: 0 })
}
function onToggleFavorite(product: Product): void {
  const added = favorites.toggle(product.id)
  toast.info(added ? 'Favorilere eklendi' : 'Favorilerden çıkarıldı')
}
onMounted(updateArrows)
</script>

<template>
  <section class="carousel">
    <div class="carousel__head">
      <AppHeading :level="2">{{ title }}</AppHeading>
      <div v-if="tabs.length > 1" class="carousel__tabs">
        <button
          v-for="(tab, i) in tabs"
          :key="tab.label"
          type="button"
          class="carousel__tab"
          :class="{ 'carousel__tab--active': i === activeTab }"
          :aria-pressed="i === activeTab"
          @click="selectTab(i)"
        >{{ tab.label }}</button>
      </div>
      <div class="carousel__arrows">
        <AppIconButton :label="`${title}: önceki`" :disabled="atStart" @click="scroll(-1)"><AppIcon name="arrow-left" :size="30" /></AppIconButton>
        <AppIconButton :label="`${title}: sonraki`" :disabled="atEnd" @click="scroll(1)"><AppIcon name="arrow-right" :size="30" /></AppIconButton>
      </div>
    </div>
    <div ref="track" class="carousel__track" @scroll.passive="updateArrows">
      <template v-if="loading">
        <div v-for="n in 5" :key="n" class="carousel__item"><AppSkeleton ratio="3 / 4" /></div>
      </template>
      <template v-else>
        <div v-for="product in products" :key="product.id" class="carousel__item">
          <ProductCard
            :product="product"
            :favorite="favorites.has(product.id)"
            @toggle-favorite="onToggleFavorite"
            @quick-view="ui.openQuickView"
          />
        </div>
      </template>
    </div>
    <div v-if="link" class="carousel__more">
      <AppButton :to="link" variant="secondary">Tümünü gör</AppButton>
    </div>
  </section>
</template>

<style scoped>
.carousel { padding: 48px 0 48px; }
.carousel__head { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2) var(--space-6); padding: 0 var(--gutter); margin-bottom: 28px; }
.carousel__tabs { display: flex; gap: var(--space-4); order: 3; width: 100%; }
.carousel__tab { border: 0; border-bottom: 1px solid transparent; padding: 4px 0; background: none; font: inherit; color: var(--color-muted); cursor: pointer; }
.carousel__tab--active { color: var(--color-text); border-color: var(--color-text); }
.carousel__arrows { display: flex; gap: var(--space-1); margin-left: auto; }
.carousel :deep(.product-card__name) { font-weight: 600; }
.carousel__track { display: flex; gap: var(--space-2); overflow-x: auto; padding: 0 var(--gutter); scroll-padding-left: var(--gutter); scroll-snap-type: x mandatory; scrollbar-width: none; }
.carousel__track::-webkit-scrollbar { display: none; }
.carousel__item { flex: 0 0 62%; scroll-snap-align: start; }
.carousel__more { display: flex; justify-content: center; padding-top: var(--space-8); }
@media (min-width: 768px) {
  .carousel__track { gap: 20px; }
  .carousel__item { flex-basis: 31%; }
}
@media (min-width: 1024px) {
  /* Four cards plus the edge of the fifth one. */
  .carousel__item { flex-basis: calc((100% - var(--gutter) * 2 - 60px) / 4.08); }
}
</style>
