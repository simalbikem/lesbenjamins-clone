<script setup lang="ts">
/** Molecule: page numbers with previous and next. Emits the chosen page. */
const props = defineProps<{ page: number; totalPages: number }>()
const emit = defineEmits<{ change: [page: number] }>()

/** Shows first, last and up to two pages around the current one. */
const pages = computed<Array<number | 'gap'>>(() => {
  const result: Array<number | 'gap'> = []
  for (let p = 1; p <= props.totalPages; p++) {
    if (p === 1 || p === props.totalPages || Math.abs(p - props.page) <= 1) result.push(p)
    else if (result[result.length - 1] !== 'gap') result.push('gap')
  }
  return result
})

function go(page: number): void {
  if (page >= 1 && page <= props.totalPages && page !== props.page) emit('change', page)
}
</script>

<template>
  <nav v-if="totalPages > 1" class="pagination" aria-label="Sayfalar">
    <AppIconButton label="Önceki sayfa" :disabled="page <= 1" @click="go(page - 1)">
      <AppIcon name="chevron-left" :size="16" />
    </AppIconButton>
    <template v-for="(item, i) in pages" :key="i">
      <span v-if="item === 'gap'" class="pagination__gap">…</span>
      <button
        v-else
        type="button"
        class="pagination__page"
        :class="{ 'pagination__page--active': item === page }"
        :aria-current="item === page ? 'page' : undefined"
        @click="go(item)"
      >{{ item }}</button>
    </template>
    <AppIconButton label="Sonraki sayfa" :disabled="page >= totalPages" @click="go(page + 1)">
      <AppIcon name="chevron-right" :size="16" />
    </AppIconButton>
  </nav>
</template>

<style scoped>
.pagination { display: flex; justify-content: center; align-items: center; gap: var(--space-1); padding: var(--space-8) 0; }
.pagination__page { min-width: 36px; height: 36px; border: 1px solid transparent; background: none; font: inherit; font-size: 14px; cursor: pointer; }
.pagination__page--active { border-color: var(--color-accent); font-weight: 700; }
.pagination__gap { padding: 0 var(--space-2); color: var(--color-muted); }
</style>
