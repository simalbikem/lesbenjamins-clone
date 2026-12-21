<script setup lang="ts">
/** Organism: desktop navigation with hover dropdown panels. */
import type { MenuItem } from '~/types'

defineProps<{ items: MenuItem[] }>()
const openIndex = ref<number | null>(null)
const route = useRoute()
watch(() => route.fullPath, () => { openIndex.value = null })
</script>

<template>
  <nav class="mega-menu" aria-label="Ana menü">
    <ul class="mega-menu__list">
      <li
        v-for="(item, i) in items"
        :key="item.label"
        class="mega-menu__item"
        @mouseenter="openIndex = item.children ? i : null"
        @mouseleave="openIndex = null"
      >
        <NuxtLink
          :to="item.link"
          class="mega-menu__link"
          :class="{ 'mega-menu__link--sale': item.link === '/sale' }"
          :aria-expanded="item.children ? openIndex === i : undefined"
          @focus="openIndex = item.children ? i : null"
        >{{ item.label }}</NuxtLink>
        <div v-if="item.children" v-show="openIndex === i" class="mega-menu__panel">
          <div class="mega-menu__columns">
            <div v-for="child in item.children" :key="child.label" class="mega-menu__column">
              <NuxtLink :to="child.link" class="mega-menu__heading">{{ child.label }}</NuxtLink>
              <ul v-if="child.children" class="mega-menu__sublist">
                <li v-for="leaf in child.children" :key="leaf.label">
                  <NuxtLink :to="leaf.link" class="mega-menu__sublink">{{ leaf.label }}</NuxtLink>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.mega-menu__list { display: flex; gap: 15px; list-style: none; margin: 0; padding: 0; }
.mega-menu__link { display: block; padding: 22px 0; font-size: 13px; text-transform: uppercase; letter-spacing: 0.04em; white-space: nowrap; }
.mega-menu__link:hover, .mega-menu__link.router-link-active { text-decoration: underline; text-underline-offset: 6px; }
.mega-menu__link--sale { color: var(--color-sale); font-weight: 700; }
.mega-menu__panel { color: var(--color-text); position: absolute; left: 0; right: 0; top: 100%; background: #fff; border-top: 1px solid var(--color-border); border-bottom: 1px solid var(--color-border); z-index: 50; }
.mega-menu__columns { display: flex; gap: 64px;  padding: 36px 28px 48px; }
.mega-menu__heading { font-size: 16px; font-weight: 600; }
.mega-menu__sublist { list-style: none; margin: var(--space-3) 0 0; padding: 0; display: flex; flex-direction: column; gap: var(--space-2); }
.mega-menu__sublink { font-size: 15px; color: #444; }
.mega-menu__sublink:hover { color: var(--color-text); text-decoration: underline; }
/* Narrow desktops: keep the menu clear of the centered logo. */
@media (max-width: 1199px) {
  .mega-menu__list { gap: 10px; }
  .mega-menu__link { font-size: 12px; letter-spacing: 0; }
}
</style>
