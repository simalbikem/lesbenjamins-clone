<script setup lang="ts">
/** Atom: text logo of the clone. The original brand logo is not used. */
withDefaults(defineProps<{ inverted?: boolean }>(), { inverted: false })
</script>

<template>
  <NuxtLink to="/" class="app-logo" :class="{ 'app-logo--inverted': inverted }" aria-label="LB Clone home">
    LB&nbsp;CLONE
  </NuxtLink>
</template>

<style scoped>
.app-logo { font-size: 20px; font-weight: 800; letter-spacing: 0.25em; color: var(--color-text); white-space: nowrap; }
.app-logo--inverted { color: #fff; }
</style>
