<script setup lang="ts">
/** Organism: full width search panel with live suggestions. */
import type { SearchSuggestion } from '~/types'

const ui = useUiStore()
const router = useRouter()
const { get } = useApi()

const query = ref('')
const debounced = useDebounce(query, 250)
const suggestions = ref<SearchSuggestion[]>([])
const loading = ref(false)
const TYPE_LABELS: Record<SearchSuggestion['type'], string> = { product: 'Ürün', category: 'Kategori', query: 'Arama' }

watch(debounced, async (value) => {
  if (value.trim().length < 2) {
    suggestions.value = []
    return
  }
  loading.value = true
  try {
    suggestions.value = (await get<SearchSuggestion[]>('/search/suggestions', { q: value })).data
  } catch {
    suggestions.value = []
  } finally {
    loading.value = false
  }
})

// Focus the input when the overlay opens so the shopper can type right away.
watch(
  () => ui.activeDrawer,
  async (drawer) => {
    if (drawer !== 'search') return
    await nextTick()
    document.getElementById('search-input')?.focus()
  },
)

function close(): void {
  ui.closeDrawer()
  query.value = ''
}
async function submit(q: string): Promise<void> {
  close()
  await router.push({ path: '/search', query: { q } })
}
</script>

<template>
  <Teleport to="body">
    <Transition name="search">
      <div v-if="ui.activeDrawer === 'search'" class="search-overlay" @click.self="close">
        <div class="search-overlay__panel" role="dialog" aria-modal="true" aria-label="Arama">
          <div class="search-overlay__row">
            <SearchBar v-model="query" class="search-overlay__bar" @submit="submit" />
            <AppIconButton label="Aramayı kapat" @click="close"><AppIcon name="close" /></AppIconButton>
          </div>
          <AppSpinner v-if="loading" :size="18" />
          <ul v-else-if="suggestions.length" class="search-overlay__list">
            <li v-for="s in suggestions" :key="s.link">
              <NuxtLink :to="s.link" class="search-overlay__item" :class="`search-overlay__item--${s.type}`" @click="close">
                <span class="search-overlay__type">{{ TYPE_LABELS[s.type] }}</span> {{ s.label }}
              </NuxtLink>
            </li>
          </ul>
          <p v-else-if="debounced.trim().length >= 2" class="search-overlay__empty">Öneri bulunamadı.</p>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.search-overlay { position: fixed; inset: 0; z-index: 95; background: rgba(0, 0, 0, 0.35); }
.search-overlay__panel { background: #fff; padding: var(--space-6) var(--space-4) var(--space-8); }
.search-overlay__row { display: flex; align-items: center; gap: var(--space-4); max-width: 900px; margin: 0 auto; }
.search-overlay__bar { flex: 1; }
.search-overlay__list { list-style: none; max-width: 900px; margin: var(--space-4) auto 0; padding: 0; }
.search-overlay__item { display: block; padding: var(--space-2) 0; font-size: 14px; }
.search-overlay__item:hover { text-decoration: underline; }
.search-overlay__item--query { font-weight: 700; }
.search-overlay__type { display: inline-block; width: 80px; font-size: 14px; color: var(--color-muted); }
.search-overlay__empty { max-width: 900px; margin: var(--space-4) auto 0; color: var(--color-muted); font-size: 14px; }
.search-enter-active, .search-leave-active { transition: opacity 0.2s; }
.search-enter-from, .search-leave-to { opacity: 0; }
</style>
