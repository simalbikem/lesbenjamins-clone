<script setup lang="ts">
/** Organism: sticky header with logo, mega menu and icon actions. */
const catalog = useCatalogStore()
const cart = useCartStore()
const ui = useUiStore()

await useAsyncData('menu', () => catalog.fetchMenu())
</script>

<template>
  <div class="site-header">
    <AnnouncementBar />
    <div class="site-header__bar">
      <div class="site-header__left">
        <AppIconButton class="site-header__burger" label="Open menu" @click="ui.openDrawer('mobile-menu')">
          <AppIcon name="menu" />
        </AppIconButton>
        <MegaMenu class="site-header__nav" :items="catalog.menu" />
      </div>
      <AppLogo class="site-header__logo" />
      <div class="site-header__actions">
        <AppIconButton label="Search" @click="ui.openDrawer('search')">
          <AppIcon name="search" />
        </AppIconButton>
        <NuxtLink to="/account" class="site-header__icon-link" aria-label="Account">
          <AppIcon name="user" />
        </NuxtLink>
        <NuxtLink to="/account/wishlist" class="site-header__icon-link site-header__wishlist" aria-label="Wishlist">
          <AppIcon name="heart" />
        </NuxtLink>
        <ClientOnly>
          <AppIconButton label="Open cart" :count="cart.count" @click="ui.openDrawer('mini-cart')">
            <AppIcon name="bag" />
          </AppIconButton>
          <template #fallback>
            <AppIconButton label="Open cart"><AppIcon name="bag" /></AppIconButton>
          </template>
        </ClientOnly>
      </div>
    </div>
  </div>
</template>

<style scoped>
.site-header { position: sticky; top: 0; z-index: 40; background: #fff; border-bottom: 1px solid var(--color-border); }
.site-header__bar { position: relative; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; padding: 0 var(--space-4); min-height: 60px; max-width: var(--container); margin: 0 auto; }
.site-header__left { display: flex; align-items: center; }
.site-header__nav { display: none; }
.site-header__actions { display: flex; justify-content: flex-end; align-items: center; }
.site-header__icon-link { display: inline-flex; width: 40px; height: 40px; align-items: center; justify-content: center; }
.site-header__wishlist { display: none; }
.site-header__bar .site-header__logo { font-size: 15px; letter-spacing: 0.18em; }
@media (min-width: 768px) {
  .site-header__wishlist { display: inline-flex; }
  .site-header__bar .site-header__logo { font-size: 20px; letter-spacing: 0.25em; }
}
@media (min-width: 1024px) {
  .site-header__bar { padding: 0 var(--space-8); }
  .site-header__bar .site-header__burger { display: none; }
  .site-header__nav { display: block; }
  .site-header__left { min-width: 0; padding-right: var(--space-6); }
}
@media (min-width: 1024px) and (max-width: 1279px) {
  .site-header__bar .site-header__logo { font-size: 17px; letter-spacing: 0.18em; }
}
</style>
