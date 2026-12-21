<script setup lang="ts">
/** Molecule: product tile used in grids and carousels. */
import type { Product } from '~/types'

const props = withDefaults(defineProps<{ product: Product; favorite?: boolean; eager?: boolean; align?: 'left' | 'center' }>(), {
  favorite: false,
  eager: false,
  align: 'left',
})
defineEmits<{ 'toggle-favorite': [product: Product]; 'quick-view': [product: Product] }>()

const soldOut = computed(() => props.product.variants.every((v) => v.stock === 0))
const secondImage = computed(() => props.product.images[1] ?? props.product.images[0])
</script>

<template>
  <article class="product-card" :class="`product-card--${align}`">
    <div class="product-card__media">
      <NuxtLink :to="`/products/${product.slug}`" class="product-card__link">
        <AppImage v-if="product.images[0]" :src="product.images[0].url" :alt="product.images[0].alt" :eager="eager" />
        <AppImage v-if="secondImage" :src="secondImage.url" :alt="secondImage.alt" class="product-card__hover" />
      </NuxtLink>
      <div class="product-card__badges">
        <AppBadge v-if="soldOut" variant="muted">Tükendi</AppBadge>
        <AppBadge v-else-if="product.compareAtPrice" variant="sale">İndirim</AppBadge>
        <AppBadge v-else-if="product.isNew" variant="new">Yeni</AppBadge>
      </div>
      <AppIconButton
        class="product-card__fav"
        :label="favorite ? 'Favorilerden çıkar' : 'Favorilere ekle'"
        @click="$emit('toggle-favorite', product)"
      >
        <AppIcon :name="favorite ? 'heart-filled' : 'heart'" :size="18" />
      </AppIconButton>
      <AppButton class="product-card__quick" variant="secondary" size="sm" block @click="$emit('quick-view', product)">
        Hızlı bakış
      </AppButton>
    </div>
    <div class="product-card__body">
      <NuxtLink :to="`/products/${product.slug}`" class="product-card__name">{{ product.name }}</NuxtLink>
      <p v-if="align === 'center'" class="product-card__brand" lang="en">{{ product.brandName }}</p>
      <ProductPrice :price="product.price" :compare-at-price="product.compareAtPrice" :currency="product.currency" />
    </div>
  </article>
</template>

<style scoped>
.product-card__media { position: relative; overflow: hidden; }
.product-card__link { display: block; position: relative; }
.product-card__hover { position: absolute; inset: 0; opacity: 0; transition: opacity 0.25s; }
.product-card__badges { position: absolute; top: var(--space-2); left: var(--space-2); }
.product-card__fav { position: absolute; top: 0; right: 0; }
.product-card__quick { position: absolute; left: var(--space-2); right: var(--space-2); bottom: var(--space-2); width: auto; background: #fff; opacity: 0; transform: translateY(8px); transition: opacity 0.2s, transform 0.2s; }
.product-card__body { display: flex; flex-direction: column; gap: var(--space-1); padding: var(--space-3) 0; }
.product-card__name { font-size: 15px; text-transform: uppercase; }
.product-card__brand { margin: 0; font-size: 15px; font-weight: 600; text-transform: uppercase; color: #5c5c5c; }
.product-card--center .product-card__body { align-items: center; text-align: center; padding: 22px 0 var(--space-6); gap: 6px; font-size: 14px; }
.product-card--center .product-card__name { font-size: 18px; font-weight: 600; }
@media (max-width: 767px) {
  .product-card--center .product-card__name { font-size: 15px; }
  .product-card__brand { font-size: 13px; }
}
@media (hover: hover) {
  .product-card__media:hover .product-card__hover { opacity: 1; }
  .product-card__media:hover .product-card__quick { opacity: 1; transform: none; }
}
</style>
