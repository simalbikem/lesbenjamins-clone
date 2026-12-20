/**
 * Listing logic shared by collection, search, collab and sale pages.
 * Filters, sort and page live in the URL query, so results are shareable
 * and SSR renders the same list the client shows.
 */
import type { ComputedRef } from 'vue'
import type { FilterFacets, FilterState, PaginationMeta, Product, ProductQuery, ProductSort } from '~/types'

const SORTS: readonly ProductSort[] = ['featured', 'newest', 'price-asc', 'price-desc', 'rating']

function asString(value: unknown): string {
  return typeof value === 'string' ? value : ''
}
function asList(value: unknown): string[] {
  return asString(value).split(',').filter(Boolean)
}

export async function useProductListing(key: string, base: ComputedRef<ProductQuery>, endpoint = '/products') {
  const route = useRoute()
  const router = useRouter()
  const { get } = useApi()

  const filters = computed<FilterState>(() => ({
    sizes: asList(route.query.size),
    colors: asList(route.query.color),
    genders: asList(route.query.gender),
    minPrice: asString(route.query.minPrice),
    maxPrice: asString(route.query.maxPrice),
  }))
  const sort = computed<ProductSort>(() => {
    const value = asString(route.query.sort)
    return SORTS.find((s) => s === value) ?? 'featured'
  })
  const page = computed(() => Math.max(1, Number(asString(route.query.page)) || 1))

  const query = computed<ProductQuery>(() => ({
    ...base.value,
    sort: sort.value,
    page: page.value,
    pageSize: 24,
    size: filters.value.sizes.join(',') || undefined,
    color: filters.value.colors.join(',') || undefined,
    gender: filters.value.genders.join(',') || undefined,
    minPrice: filters.value.minPrice ? Number(filters.value.minPrice) : undefined,
    maxPrice: filters.value.maxPrice ? Number(filters.value.maxPrice) : undefined,
  }))

  const { data, status, error, refresh } = await useAsyncData(
    key,
    async () => {
      const facetSource = base.value.collection ?? base.value.category ?? base.value.brand ?? 'all'
      const [list, facets] = await Promise.all([
        get<Product[]>(endpoint, { ...query.value }),
        get<FilterFacets>('/filters', { collection: facetSource }),
      ])
      return { products: list.data, meta: list.meta ?? null, facets: facets.data }
    },
    { watch: [query] },
  )

  const products = computed<Product[]>(() => data.value?.products ?? [])
  const meta = computed<PaginationMeta | null>(() => data.value?.meta ?? null)
  const facets = computed<FilterFacets>(() => data.value?.facets ?? { sizes: [], colors: [], genders: [], price: { min: 0, max: 0 } })
  const activeFilterCount = computed(() =>
    filters.value.sizes.length + filters.value.colors.length + filters.value.genders.length
    + (filters.value.minPrice ? 1 : 0) + (filters.value.maxPrice ? 1 : 0),
  )

  async function pushQuery(changes: Record<string, string | undefined>): Promise<void> {
    const next: Record<string, string> = {}
    for (const [k, v] of Object.entries({ ...route.query, ...changes })) {
      if (typeof v === 'string' && v !== '') next[k] = v
    }
    await router.push({ query: next })
  }

  async function setFilters(state: FilterState): Promise<void> {
    await pushQuery({
      size: state.sizes.join(','),
      color: state.colors.join(','),
      gender: state.genders.join(','),
      minPrice: state.minPrice,
      maxPrice: state.maxPrice,
      page: undefined,
    })
  }
  async function setSort(value: ProductSort): Promise<void> {
    await pushQuery({ sort: value === 'featured' ? undefined : value, page: undefined })
  }
  async function setPage(value: number): Promise<void> {
    await pushQuery({ page: value > 1 ? String(value) : undefined })
    if (import.meta.client) window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  async function clearFilters(): Promise<void> {
    await setFilters({ sizes: [], colors: [], genders: [], minPrice: '', maxPrice: '' })
  }

  return {
    products, meta, facets, filters, sort, page, status, error, refresh, activeFilterCount,
    setFilters, setSort, setPage, clearFilters,
  }
}
