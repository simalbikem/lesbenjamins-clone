<script setup lang="ts">
/** Organism: left drawer with accordion navigation for small screens. */
const catalog = useCatalogStore()
const ui = useUiStore()
const route = useRoute()
watch(() => route.fullPath, () => {
  if (ui.activeDrawer === 'mobile-menu') ui.closeDrawer()
})
</script>

<template>
  <BaseDrawer :open="ui.activeDrawer === 'mobile-menu'" title="Menu" side="left" width="360px" @close="ui.closeDrawer()">
    <nav aria-label="Mobile">
      <template v-for="item in catalog.menu" :key="item.label">
        <AccordionItem v-if="item.children" :title="item.label">
          <ul class="mobile-menu__list">
            <li v-for="child in item.children" :key="child.label">
              <NuxtLink :to="child.link" class="mobile-menu__link">{{ child.label }}</NuxtLink>
              <ul v-if="child.children" class="mobile-menu__sublist">
                <li v-for="leaf in child.children" :key="leaf.label">
                  <NuxtLink :to="leaf.link">{{ leaf.label }}</NuxtLink>
                </li>
              </ul>
            </li>
          </ul>
        </AccordionItem>
        <NuxtLink v-else :to="item.link" class="mobile-menu__top">{{ item.label }}</NuxtLink>
      </template>
    </nav>
    <template #footer>
      <AppButton to="/account/login" variant="secondary" block>Login / Register</AppButton>
    </template>
  </BaseDrawer>
</template>

<style scoped>
.mobile-menu__top { display: block; padding: var(--space-4) 0; border-bottom: 1px solid var(--color-border); font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; }
.mobile-menu__list, .mobile-menu__sublist { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: var(--space-2); }
.mobile-menu__link { font-weight: 600; text-transform: uppercase; font-size: 12px; }
.mobile-menu__sublist { padding: var(--space-2) 0 var(--space-2) var(--space-4); }
</style>
