<!-- Template: minimal layout for login, register and password reset. -->
<template>
  <div class="layout layout--auth">
    <header class="layout__header">
      <NuxtLink to="/" class="layout__logo">LB CLONE</NuxtLink>
    </header>
    <main class="layout__main">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.layout { min-height: 100vh; display: flex; flex-direction: column; }
.layout__header { padding: var(--space-6); text-align: center; border-bottom: 1px solid var(--color-border); }
.layout__logo { font-weight: 700; letter-spacing: 0.2em; }
.layout__main { flex: 1; display: flex; justify-content: center; padding: var(--space-8) var(--space-4); }
</style>
