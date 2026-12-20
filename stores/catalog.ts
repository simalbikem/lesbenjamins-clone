/** Catalog data shared across pages: navigation menu and categories. */
import { defineStore } from 'pinia'
import type { Category, MenuItem } from '~/types'

export const useCatalogStore = defineStore('catalog', () => {
  const menu = ref<MenuItem[]>([])
  const categories = ref<Category[]>([])

  async function fetchMenu(): Promise<MenuItem[]> {
    if (menu.value.length) return menu.value
    const { get } = useApi()
    const response = await get<MenuItem[]>('/menu')
    menu.value = response.data
    return menu.value
  }

  async function fetchCategories(): Promise<Category[]> {
    if (categories.value.length) return categories.value
    const { get } = useApi()
    const response = await get<Category[]>('/categories')
    categories.value = response.data
    return categories.value
  }

  return { menu, categories, fetchMenu, fetchCategories }
})
