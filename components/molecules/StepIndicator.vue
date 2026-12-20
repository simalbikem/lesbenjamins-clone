<script setup lang="ts">
/** Molecule: checkout steps (address, shipping, payment). */
import type { CheckoutStep } from '~/types'

defineProps<{ steps: CheckoutStep[]; current: string }>()
</script>

<template>
  <ol class="steps" aria-label="Checkout steps">
    <li
      v-for="(step, i) in steps"
      :key="step.key"
      class="steps__item"
      :class="{
        'steps__item--active': step.key === current,
        'steps__item--done': steps.findIndex((s) => s.key === current) > i,
      }"
      :aria-current="step.key === current ? 'step' : undefined"
    >
      <NuxtLink v-if="steps.findIndex((s) => s.key === current) > i" :to="step.to">{{ i + 1 }}. {{ step.label }}</NuxtLink>
      <span v-else>{{ i + 1 }}. {{ step.label }}</span>
    </li>
  </ol>
</template>

<style scoped>
.steps { display: flex; gap: var(--space-6); list-style: none; margin: 0; padding: 0; font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: var(--color-muted); }
.steps__item--active { color: var(--color-text); font-weight: 700; }
.steps__item--done { color: var(--color-text); }
.steps__item--done a { text-decoration: underline; text-underline-offset: 3px; }
</style>
