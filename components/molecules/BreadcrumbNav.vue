<script setup lang="ts">
/** Molecule: breadcrumb trail. The last item is the current page. */
import type { BreadcrumbItem } from '~/types'

defineProps<{ items: BreadcrumbItem[] }>()
</script>

<template>
  <nav class="breadcrumb" aria-label="Sayfa yolu">
    <ol class="breadcrumb__list">
      <li v-for="(item, i) in items" :key="`${item.label}-${i}`" class="breadcrumb__item">
        <NuxtLink v-if="item.to && i < items.length - 1" :to="item.to">{{ item.label }}</NuxtLink>
        <span v-else aria-current="page">{{ item.label }}</span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.breadcrumb__list { display: flex; flex-wrap: wrap; gap: var(--space-2); list-style: none; margin: 0; padding: 0; font-size: 14px; color: var(--color-muted); }
.breadcrumb__item:not(:last-child)::after { content: '\203A'; margin-left: var(--space-2); }
.breadcrumb__item a { color: var(--color-text); }
.breadcrumb__item a:hover { text-decoration: underline; }
</style>
