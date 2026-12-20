<script setup lang="ts">
/** Organism: footer with link columns, newsletter and social links. */
const toast = useToast()

const columns = [
  {
    title: 'Company',
    links: [
      { label: 'About us', to: '/pages/about' },
      { label: 'Contact', to: '/pages/contact' },
      { label: 'FAQ', to: '/pages/faq' },
    ],
  },
  {
    title: 'Policies',
    links: [
      { label: 'Return & refund policy', to: '/policies/refund-policy' },
      { label: 'Terms of service', to: '/policies/terms-of-service' },
      { label: 'Shipping policy', to: '/policies/shipping-policy' },
      { label: 'Privacy policy', to: '/policies/privacy-policy' },
    ],
  },
]
const socials = ['Instagram', 'TikTok', 'Facebook', 'X']

function onSubscribe(): void {
  toast.success('Thanks for subscribing!')
}
</script>

<template>
  <div class="site-footer">
    <div class="site-footer__inner">
      <div v-for="column in columns" :key="column.title" class="site-footer__column">
        <h3 class="site-footer__title">{{ column.title }}</h3>
        <ul class="site-footer__list">
          <li v-for="link in column.links" :key="link.to">
            <NuxtLink :to="link.to">{{ link.label }}</NuxtLink>
          </li>
        </ul>
      </div>
      <div class="site-footer__column site-footer__column--wide">
        <NewsletterForm inverted @subscribe="onSubscribe" />
        <ul class="site-footer__social">
          <li v-for="name in socials" :key="name"><a href="#" :aria-label="name">{{ name }}</a></li>
        </ul>
      </div>
    </div>
    <div class="site-footer__bottom">
      <span>© 2026 LB Clone. Educational project, not a real store.</span>
      <span class="site-footer__currency"><AppIcon name="globe" :size="14" /> Germany (EUR €)</span>
    </div>
  </div>
</template>

<style scoped>
.site-footer { background: var(--color-accent); color: #fff; margin-top: 64px; }
.site-footer__inner { display: grid; grid-template-columns: 1fr; gap: var(--space-8); max-width: var(--container); margin: 0 auto; padding: 48px var(--space-4); }
.site-footer__title { margin: 0 0 var(--space-4); font-size: 12px; text-transform: uppercase; letter-spacing: 0.12em; }
.site-footer__list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: var(--space-2); font-size: 13px; color: #cfcfcf; }
.site-footer__list a:hover { color: #fff; }
.site-footer__column--wide :deep(.app-input) { background: transparent; color: #fff; border-color: #fff; }
.site-footer__social { display: flex; gap: var(--space-4); list-style: none; margin: var(--space-6) 0 0; padding: 0; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; }
.site-footer__bottom { display: flex; flex-wrap: wrap; justify-content: space-between; gap: var(--space-2); max-width: var(--container); margin: 0 auto; padding: var(--space-4); border-top: 1px solid #333; font-size: 11px; color: #9a9a9a; }
.site-footer__currency { display: inline-flex; align-items: center; gap: var(--space-1); }
@media (min-width: 768px) {
  .site-footer__inner { grid-template-columns: 1fr 1fr 2fr; padding: 64px var(--space-8); }
}
</style>
