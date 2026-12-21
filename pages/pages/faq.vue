<script setup lang="ts">
import { faqGroups } from '~/utils/content'

useSeoMeta({
  title: 'SSS',
  description: 'Sipariş, kargo ve iadeyle ilgili sık sorulan soruların yanıtları.',
  ogTitle: 'SSS',
  ogDescription: 'Sipariş, kargo ve iadeyle ilgili sık sorulan soruların yanıtları.',
})
</script>

<template>
  <div class="faq">
    <BreadcrumbNav :items="[{ label: 'Ana sayfa', to: '/' }, { label: 'SSS' }]" />
    <AppHeading :level="1" size="lg">Sık sorulan sorular</AppHeading>
    <section v-for="group in faqGroups" :key="group.title" class="faq__group">
      <AppHeading :level="2" size="sm">{{ group.title }}</AppHeading>
      <AccordionItem v-for="item in group.items" :key="item.question" :title="item.question">
        <p>{{ item.answer }}</p>
      </AccordionItem>
    </section>
    <p class="faq__more">Hâlâ yardıma mı ihtiyacın var? <NuxtLink to="/pages/contact">Bize ulaş</NuxtLink>.</p>
  </div>
</template>

<style scoped>
.faq { max-width: 820px; margin: 0 auto; padding: var(--space-6) var(--space-4) 0; display: flex; flex-direction: column; gap: var(--space-6); }
.faq__group { display: flex; flex-direction: column; }
.faq__group :deep(.accordion__header) { text-transform: none; letter-spacing: 0; font-size: 14px; }
.faq__more a { text-decoration: underline; }
</style>
