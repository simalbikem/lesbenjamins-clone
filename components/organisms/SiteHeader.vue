<script setup lang="ts">
/**
 * Organism: sticky header with logo, mega menu and icon actions.
 * On the home page it lies transparent over the hero until the user scrolls or hovers.
 */
const catalog = useCatalogStore()
const cart = useCartStore()
const ui = useUiStore()

const route = useRoute()
const scrolled = ref(false)
const overlay = computed(() => route.path === '/')
const mainItems = computed(() => catalog.menu.filter((item) => !item.secondary))
const secondaryItems = computed(() => catalog.menu.filter((item) => item.secondary))

function onScroll(): void {
  scrolled.value = window.scrollY > 60
}
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

await useAsyncData('menu', () => catalog.fetchMenu())
</script>

<template>
  <AnnouncementBar />
  <div class="site-header" :class="{ 'site-header--overlay': overlay, 'site-header--solid': !overlay || scrolled }">
    <div class="site-header__bar">
      <div class="site-header__left">
        <AppIconButton class="site-header__burger" label="Open menu" @click="ui.openDrawer('mobile-menu')">
          <AppIcon name="menu" />
        </AppIconButton>
        <MegaMenu class="site-header__nav" :items="mainItems" />
      </div>
      <AppLogo class="site-header__logo" />
      <div class="site-header__actions">
        <NuxtLink v-for="item in secondaryItems" :key="item.label" :to="item.link" class="site-header__secondary">{{ item.label }}</NuxtLink>
        <AppIconButton label="Search" @click="ui.openDrawer('search')">
          <AppIcon name="search" :size="23" />
        </AppIconButton>
        <NuxtLink to="/account" class="site-header__icon-link" aria-label="Account">
          <AppIcon name="user" :size="23" />
        </NuxtLink>
        <NuxtLink to="/account/wishlist" class="site-header__icon-link site-header__wishlist" aria-label="Wishlist">
          <AppIcon name="heart" :size="23" />
        </NuxtLink>
        <ClientOnly>
          <AppIconButton label="Open cart" :count="cart.count" @click="ui.openDrawer('mini-cart')">
            <AppIcon name="bag" :size="23" />
          </AppIconButton>
          <template #fallback>
            <AppIconButton label="Open cart"><AppIcon name="bag" :size="23" /></AppIconButton>
          </template>
        </ClientOnly>
      </div>
    </div>
  </div>
</template>

<style scoped>
.site-header { position: sticky; top: 0; z-index: 40; color: var(--color-text); transition: background 0.2s, color 0.2s; border-bottom: 1px solid transparent; }
.site-header--overlay { margin-bottom: calc(var(--header-height) * -1); color: #fff; }
.site-header--solid, .site-header:hover, .site-header:focus-within { background: #fff; color: var(--color-text); border-bottom-color: var(--color-border); }
.site-header__bar { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: var(--space-4); height: calc(var(--header-height) - 1px); padding: 0 var(--space-3); }
.site-header__left { display: flex; align-items: center; min-width: 0; }
.site-header__nav { display: none; }
.site-header__actions { display: flex; justify-content: flex-end; align-items: center; }
.site-header__icon-link { display: inline-flex; width: 40px; height: 40px; align-items: center; justify-content: center; }
.site-header__wishlist, .site-header__secondary { display: none; }
.site-header__bar .site-header__logo { font-size: 17px; }
@media (min-width: 768px) {
  .site-header__wishlist { display: inline-flex; }
  .site-header__bar .site-header__logo { font-size: 20px; }
}
@media (min-width: 1024px) {
  .site-header__bar { padding: 0 20px 0 28px; }
  .site-header__bar .site-header__burger { display: none; }
  .site-header__nav { display: block; }
  .site-header__actions { gap: 4px; }
  .site-header__secondary { display: block; padding: 0 12px; font-size: 13px; letter-spacing: 0.04em; text-transform: uppercase; }
}
</style>
