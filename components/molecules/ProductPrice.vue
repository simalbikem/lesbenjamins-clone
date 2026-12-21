<script setup lang="ts">
/** Molecule: current price, original price and discount badge. */
const props = withDefaults(defineProps<{ price: number; compareAtPrice?: number | null; currency?: string; showDiscount?: boolean }>(), {
  compareAtPrice: null,
  currency: 'TRY',
  showDiscount: false,
})

const discount = computed(() =>
  props.compareAtPrice && props.compareAtPrice > props.price
    ? Math.round((1 - props.price / props.compareAtPrice) * 100)
    : 0,
)
</script>

<template>
  <div class="product-price">
    <AppPrice v-if="discount > 0 && compareAtPrice" :amount="compareAtPrice" :currency="currency" strike />
    <AppPrice :amount="price" :currency="currency" />
    <AppBadge v-if="showDiscount && discount > 0">%{{ discount }} indirim</AppBadge>
  </div>
</template>

<style scoped>
.product-price { display: inline-flex; align-items: center; gap: var(--space-2); flex-wrap: wrap; }
</style>
