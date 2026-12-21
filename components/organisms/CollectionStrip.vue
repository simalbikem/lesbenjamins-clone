<script setup lang="ts">
/** Organism: horizontal scroller of season and drop collections. */
import type { Collection } from '~/types'

defineProps<{ collections: Collection[] }>()
const TYPE_LABELS: Record<Collection['type'], string> = { season: 'Sezon', collab: 'İş birliği', drop: 'Drop', essentials: 'Essentials' }
</script>

<template>
  <section class="strip">
    <div class="strip__head">
      <AppHeading :level="2">Koleksiyonlar</AppHeading>
    </div>
    <ul class="strip__list">
      <li v-for="collection in collections" :key="collection.id" class="strip__item">
        <NuxtLink :to="`/collections/${collection.slug}`" class="strip__link">
          <AppImage v-if="collection.banner" :src="collection.banner.url" :alt="collection.banner.alt" ratio="3 / 4" />
          <span class="strip__type">{{ TYPE_LABELS[collection.type] }}</span>
          <span class="strip__name">{{ collection.name }}</span>
        </NuxtLink>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.strip__head { margin-bottom: var(--space-6); }
.strip__list { display: flex; gap: var(--space-4); overflow-x: auto; list-style: none; margin: 0; padding: 0 0 var(--space-4); scroll-snap-type: x mandatory; }
.strip__item { flex: 0 0 70%; scroll-snap-align: start; }
.strip__link { display: flex; flex-direction: column; gap: var(--space-1); }
.strip__type { margin-top: var(--space-2); font-size: 14px; color: var(--color-muted); }
.strip__name { font-size: 14px; font-weight: 700; }
@media (min-width: 768px) {
  .strip__item { flex-basis: 30%; }
}
@media (min-width: 1024px) {
  .strip__item { flex-basis: 22%; }
}
</style>
