<script setup lang="ts">
/** Atom: read only star rating (0 to 5, rounded to halves). */
const props = withDefaults(defineProps<{ value: number; count?: number; size?: number }>(), {
  count: undefined,
  size: 14,
})

const stars = computed(() => {
  const rounded = Math.round(props.value * 2) / 2
  return [1, 2, 3, 4, 5].map((n) => (rounded >= n ? 'full' : rounded >= n - 0.5 ? 'half' : 'empty'))
})
</script>

<template>
  <span class="app-rating" :aria-label="`5 üzerinden ${value} puan`">
    <span
      v-for="(state, i) in stars"
      :key="i"
      class="app-rating__star"
      :class="`app-rating__star--${state}`"
      :style="{ fontSize: `${size}px` }"
      aria-hidden="true"
    >★</span>
    <span v-if="count !== undefined" class="app-rating__count">({{ count }})</span>
  </span>
</template>

<style scoped>
.app-rating { display: inline-flex; align-items: center; gap: 1px; }
.app-rating__star { color: #d0d0d0; line-height: 1; }
.app-rating__star--full { color: var(--color-accent); }
.app-rating__star--half {
  background: linear-gradient(90deg, var(--color-accent) 50%, #d0d0d0 50%);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.app-rating__count { margin-left: var(--space-1); font-size: 14px; color: var(--color-muted); }
</style>
