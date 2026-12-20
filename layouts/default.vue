<!-- Template: storefront layout with header and footer. No data, slots only. -->
<template>
  <div class="layout layout--default">
    <header class="layout__header">
      <slot name="header" />
    </header>
    <main class="layout__main">
      <slot />
    </main>
    <footer class="layout__footer">
      <slot name="footer" />
    </footer>
  </div>
</template>

<style scoped>
.layout { min-height: 100vh; display: flex; flex-direction: column; }
.layout__main { flex: 1; }
</style>
