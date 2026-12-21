<script setup lang="ts">
/** Molecule: horizontal row of rounded category links above a product listing. */
defineProps<{ items: Array<{ label: string; to: string }> }>()
</script>

<template>
  <nav class="pills" aria-label="Kategoriler">
    <NuxtLink v-for="item in items" :key="item.to" :to="item.to" class="pills__item" active-class="pills__item--active">{{ item.label }}</NuxtLink>
  </nav>
</template>

<style scoped>
.pills { display: flex; gap: var(--space-3); overflow-x: auto; padding: 14px 0; scrollbar-width: none; }
.pills::-webkit-scrollbar { display: none; }
.pills__item { flex: none; padding: 9px 19px; border: 1px solid #d5d5d5; border-radius: 20px; font-size: 16px; white-space: nowrap; }
.pills__item:hover { border-color: var(--color-accent); }
.pills__item--active { background: var(--color-accent); border-color: var(--color-accent); color: #fff; font-weight: 600; }
</style>
