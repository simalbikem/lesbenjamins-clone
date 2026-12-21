<script setup lang="ts">
import { policies } from '~/utils/content'

const route = useRoute()
const policy = computed(() => policies.find((p) => p.slug === route.params.slug))
if (!policy.value) {
  throw createError({ statusCode: 404, statusMessage: 'Politika bulunamadı', fatal: true })
}

useSeoMeta({
  title: () => policy.value?.title ?? 'Politika',
  description: () => policy.value?.sections[0]?.body ?? '',
  ogTitle: () => policy.value?.title ?? 'Politika',
  ogDescription: () => policy.value?.sections[0]?.body ?? '',
})
</script>

<template>
  <article v-if="policy" class="policy">
    <BreadcrumbNav :items="[{ label: 'Ana sayfa', to: '/' }, { label: policy.title }]" />
    <AppHeading :level="1" size="lg">{{ policy.title }}</AppHeading>
    <p class="policy__updated">Son güncelleme: {{ policy.updated }}</p>
    <section v-for="section in policy.sections" :key="section.heading" class="policy__section">
      <h2>{{ section.heading }}</h2>
      <p>{{ section.body }}</p>
    </section>
    <nav class="policy__nav" aria-label="Politikalar">
      <NuxtLink v-for="p in policies" :key="p.slug" :to="`/policies/${p.slug}`">{{ p.title }}</NuxtLink>
    </nav>
  </article>
</template>

<style scoped>
.policy { max-width: 820px; margin: 0 auto; padding: var(--space-6) var(--space-4) 0; display: flex; flex-direction: column; gap: var(--space-4); }
.policy__updated { margin: 0; font-size: 14px; color: var(--color-muted); }
.policy__section h2 { font-size: 14px; margin: var(--space-4) 0 var(--space-2); }
.policy__section p { margin: 0; font-size: 15px; line-height: 1.7; }
.policy__nav { display: flex; flex-wrap: wrap; gap: var(--space-4); padding-top: var(--space-8); border-top: 1px solid var(--color-border); font-size: 14px; }
.policy__nav a.router-link-active { text-decoration: underline; }
</style>
