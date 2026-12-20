<script setup lang="ts">
useSeoMeta({
  title: 'About us',
  description: 'About the LB Clone project.',
  ogTitle: 'About us',
  ogDescription: 'About the LB Clone project.',
})
</script>

<template>
  <article class="static-page">
    <BreadcrumbNav :items="[{ label: 'Home', to: '/' }, { label: 'About us' }]" />
    <AppHeading :level="1" size="lg">About us</AppHeading>
    <AppImage src="/images/about-placeholder.svg" alt="Studio placeholder" ratio="16 / 7" class="static-page__image" />
    <div class="static-page__body">
      <p>LB Clone is a student project that rebuilds the shopping experience of a streetwear store from Istanbul. The goal is to practise a modern front-end stack: Nuxt 3, Vue 3, TypeScript, Pinia, Express and Firebase.</p>
      <p>Every page, drawer and modal of the original store was mapped and rebuilt with our own components following Atomic Design. Product data, images and texts are generated for the project.</p>
      <h2>What makes it different</h2>
      <ul>
        <li>Server side rendering for shopping pages, static HTML for information pages, client rendering for the account area.</li>
        <li>A small Express API serving the catalog from JSON files.</li>
        <li>Firebase for accounts, carts, wishlists, orders and reviews.</li>
      </ul>
    </div>
  </article>
</template>

<style scoped>
.static-page { max-width: 820px; margin: 0 auto; padding: var(--space-6) var(--space-4) 0; display: flex; flex-direction: column; gap: var(--space-6); }
.static-page__body { font-size: 15px; line-height: 1.7; }
.static-page__body h2 { font-size: 14px; text-transform: uppercase; letter-spacing: 0.1em; margin-top: var(--space-8); }
</style>
