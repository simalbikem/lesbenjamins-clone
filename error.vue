<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const is404 = computed(() => props.error.statusCode === 404)

useHead({ title: is404.value ? 'Page not found' : 'Something went wrong' })

function goHome(): void {
  clearError({ redirect: '/' })
}
</script>

<template>
  <NuxtLayout name="default">
    <section class="error-page">
      <p class="error-page__code">{{ error.statusCode }}</p>
      <h1 class="error-page__title">
        {{ is404 ? 'Page not found' : 'Something went wrong' }}
      </h1>
      <p class="error-page__text">
        {{ is404 ? 'The page you are looking for does not exist.' : 'Please try again in a moment.' }}
      </p>
      <button type="button" class="error-page__button" @click="goHome">Back to home</button>
    </section>
  </NuxtLayout>
</template>

<style scoped>
.error-page { padding: 96px var(--space-4); text-align: center; }
.error-page__code { font-size: 64px; font-weight: 700; margin: 0; }
.error-page__title { text-transform: uppercase; letter-spacing: 0.1em; }
.error-page__text { color: var(--color-muted); }
.error-page__button { margin-top: var(--space-6); padding: var(--space-3) var(--space-8); background: var(--color-accent); color: #fff; border: 0; text-transform: uppercase; letter-spacing: 0.1em; cursor: pointer; }
</style>
