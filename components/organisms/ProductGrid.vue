<script setup lang="ts">
/** Organism: responsive product grid with skeleton loading state. */
import type { Product } from '~/types'

withDefaults(defineProps<{ products: Product[]; loading?: boolean; skeletonCount?: number }>(), {
  loading: false,
  skeletonCount: 8,
})

const ui = useUiStore()
const favorites = useFavoritesStore()
const toast = useToast()

function onToggleFavorite(product: Product): void {
  const added = favorites.toggle(product.id)
  toast.info(added ? 'Favorilere eklendi' : 'Favorilerden çıkarıldı')
}
</script>

<template>
  <div class="product-grid">
    <template v-if="loading">
      <div v-for="n in skeletonCount" :key="n" class="product-grid__skeleton">
        <AppSkeleton ratio="3 / 4" />
        <AppSkeleton width="70%" />
        <AppSkeleton width="30%" />
      </div>
    </template>
    <ProductCard
      v-for="(product, i) in products"
      v-else
      :key="product.id"
      :product="product"
      :eager="i < 4"
      align="center"
      :favorite="favorites.has(product.id)"
      @toggle-favorite="onToggleFavorite"
      @quick-view="ui.openQuickView"
    />
  </div>
</template>

<style scoped>
.product-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--space-4) var(--space-2); }
.product-grid__skeleton { display: flex; flex-direction: column; gap: var(--space-2); }
@media (min-width: 768px) {
  .product-grid { grid-template-columns: repeat(3, 1fr); gap: var(--space-4) var(--space-3); }
}
@media (min-width: 1024px) {
  .product-grid { grid-template-columns: repeat(4, 1fr); }
}
</style>
