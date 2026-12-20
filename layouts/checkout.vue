<!-- Template: checkout layout with a step indicator slot and an order summary slot. -->
<template>
  <div class="layout layout--checkout">
    <header class="layout__header">
      <NuxtLink to="/" class="layout__logo">LB CLONE</NuxtLink>
      <slot name="steps" />
    </header>
    <div class="layout__body">
      <main class="layout__main">
        <slot />
      </main>
      <aside class="layout__summary">
        <slot name="summary" />
      </aside>
    </div>
  </div>
</template>

<style scoped>
.layout__header { padding: var(--space-6); border-bottom: 1px solid var(--color-border); display: flex; flex-direction: column; gap: var(--space-4); align-items: center; }
.layout__logo { font-weight: 700; letter-spacing: 0.2em; }
.layout__body { display: grid; grid-template-columns: 1fr; gap: var(--space-8); padding: var(--space-6) var(--space-4); max-width: 1100px; margin: 0 auto; }
@media (min-width: 1024px) {
  .layout__body { grid-template-columns: 1fr 380px; }
}
</style>
