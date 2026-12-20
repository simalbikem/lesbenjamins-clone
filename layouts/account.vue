<!-- Template: account area with a side menu slot. -->
<template>
  <div class="layout layout--account">
    <header class="layout__header">
      <slot name="header" />
    </header>
    <div class="layout__body">
      <nav class="layout__nav">
        <slot name="nav" />
      </nav>
      <main class="layout__main">
        <slot />
      </main>
    </div>
    <footer class="layout__footer">
      <slot name="footer" />
    </footer>
  </div>
</template>

<style scoped>
.layout { min-height: 100vh; display: flex; flex-direction: column; }
.layout__body { flex: 1; display: grid; grid-template-columns: 1fr; gap: var(--space-6); padding: var(--space-6) var(--space-4); max-width: var(--container); width: 100%; margin: 0 auto; }
@media (min-width: 768px) {
  .layout__body { grid-template-columns: 220px 1fr; }
}
</style>
