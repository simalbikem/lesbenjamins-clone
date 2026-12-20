<script setup lang="ts">
const route = useRoute()
const q = computed(() => (typeof route.query.q === 'string' ? route.query.q.trim() : ''))
const input = ref(q.value)
watch(q, (value) => { input.value = value })

const router = useRouter()
async function submit(value: string): Promise<void> {
  await router.push({ path: '/search', query: { q: value } })
}

const listing = await useProductListing('search', computed(() => ({ q: q.value || undefined })))

useSeoMeta({
  title: () => (q.value ? `Search: ${q.value}` : 'Search'),
  description: 'Search the LB Clone catalog.',
  ogTitle: 'Search',
  ogDescription: 'Search the LB Clone catalog.',
  robots: 'noindex, follow',
})
</script>

<template>
  <div class="page">
    <header class="page__header">
      <AppHeading :level="1" size="lg">Search</AppHeading>
      <SearchBar v-model="input" class="page__search" @submit="submit" />
      <p v-if="q" class="page__summary">
        {{ listing.meta.value?.total ?? 0 }} results for “{{ q }}”
      </p>
    </header>
    <EmptyState v-if="!q" title="What are you looking for?" text="Type a product name, category or color." />
    <ProductListing
      v-else
      :products="listing.products.value"
      :meta="listing.meta.value"
      :facets="listing.facets.value"
      :filters="listing.filters.value"
      :sort="listing.sort.value"
      :loading="listing.status.value === 'pending'"
      :failed="!!listing.error.value"
      :active-filter-count="listing.activeFilterCount.value"
      @update:filters="listing.setFilters"
      @update:sort="listing.setSort"
      @page="listing.setPage"
      @clear="listing.clearFilters"
      @retry="listing.refresh"
    />
  </div>
</template>

<style scoped>
.page { max-width: var(--container); margin: 0 auto; padding: var(--space-4); }
.page__header { display: flex; flex-direction: column; gap: var(--space-4); padding: var(--space-6) 0 var(--space-2); }
.page__search { max-width: 640px; }
.page__summary { margin: 0; font-size: 13px; color: var(--color-muted); }
@media (min-width: 1024px) {
  .page { padding: var(--space-6) var(--space-8); }
}
</style>
