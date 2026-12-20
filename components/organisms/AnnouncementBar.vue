<script setup lang="ts">
/** Organism: thin black strip at the very top of the page. */
withDefaults(defineProps<{ message?: string; link?: string }>(), {
  message: 'Enjoy free delivery on all orders over €100',
  link: '/policies/shipping-policy',
})
</script>

<template>
  <div class="announcement">
    <NuxtLink :to="link" class="announcement__link">{{ message }}</NuxtLink>
  </div>
</template>

<style scoped>
.announcement { background: var(--color-accent); color: #fff; text-align: center; padding: 8px var(--space-4); font-size: 11px; text-transform: uppercase; letter-spacing: 0.12em; }
</style>
