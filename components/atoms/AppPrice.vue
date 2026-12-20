<script setup lang="ts">
/** Atom: formatted price. Uses a fixed locale so SSR and client output match. */
const props = withDefaults(
  defineProps<{ amount: number; currency?: string; strike?: boolean; highlight?: boolean }>(),
  { currency: 'EUR', strike: false, highlight: false },
)

const formatted = computed(() =>
  new Intl.NumberFormat('en-IE', { style: 'currency', currency: props.currency, minimumFractionDigits: 2 }).format(props.amount),
)
</script>

<template>
  <component
    :is="strike ? 's' : 'span'"
    class="app-price"
    :class="{ 'app-price--strike': strike, 'app-price--highlight': highlight }"
  >{{ formatted }}</component>
</template>

<style scoped>
.app-price { font-size: inherit; font-weight: 400; }
.app-price--strike { color: var(--color-muted); font-weight: 400; }
.app-price--highlight { color: var(--color-sale); }
</style>
