<script setup lang="ts">
/** Atom: horizontal rule with optional centered text. */
</script>

<template>
  <div class="app-divider" role="separator">
    <span v-if="$slots.default" class="app-divider__text"><slot /></span>
  </div>
</template>

<style scoped>
.app-divider { display: flex; align-items: center; gap: var(--space-3); color: var(--color-muted); font-size: 12px; text-transform: uppercase; }
.app-divider::before, .app-divider::after { content: ''; flex: 1; height: 1px; background: var(--color-border); }
</style>
