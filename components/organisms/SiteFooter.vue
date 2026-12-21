<script setup lang="ts">
/** Organism: footer with link columns, newsletter and social links. */
const toast = useToast()

const columns = [
  {
    title: 'Özel sayfalar',
    links: [
      { label: 'Kış indirimi', to: '/sale' },
      { label: 'Yeni gelenler', to: '/collections/new-arrivals' },
      { label: 'Çantalar', to: '/collections/bags' },
      { label: 'Şapkalar', to: '/collections/caps' },
    ],
  },
  {
    title: 'Koleksiyonlar',
    links: [
      { label: 'Tüm ürünler', to: '/collections/all' },
      { label: 'Klasikler', to: '/collections/essentials-line' },
      { label: 'İpek Yolu', to: '/collections/silk-route' },
      { label: 'Sweatshirt ve Kapüşonlular', to: '/collections/hoodies-sweatshirts' },
      { label: 'Ceketler', to: '/collections/jackets' },
      { label: 'Tişörtler', to: '/collections/t-shirts' },
      { label: 'Triko', to: '/collections/knitwear' },
      { label: 'Gömlekler', to: '/collections/shirts' },
    ],
  },
  {
    title: 'Marka',
    links: [
      { label: 'Hakkımızda', to: '/pages/about' },
      { label: 'İletişim', to: '/pages/contact' },
      { label: 'SSS', to: '/pages/faq' },
    ],
  },
  {
    title: 'Müşteri hizmetleri',
    links: [
      { label: 'İade ve geri ödeme politikası', to: '/policies/refund-policy' },
      { label: 'Kullanım koşulları', to: '/policies/terms-of-service' },
      { label: 'Kargo politikası', to: '/policies/shipping-policy' },
      { label: 'Gizlilik politikası', to: '/policies/privacy-policy' },
    ],
  },
]
const socials = ['Instagram', 'TikTok', 'Facebook', 'X']

function onSubscribe(): void {
  toast.success('Abone olduğun için teşekkürler!')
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
    <div class="site-footer__brand">
      <AppLogo inverted />
      <p>İstanbul'dan geleceğe</p>
    </div>
    <div class="site-footer__bottom">
      <span>© 2026 LB Clone. Eğitim projesi, gerçek bir mağaza değildir.</span>
      <span class="site-footer__currency"><AppIcon name="globe" :size="14" /> Türkiye (TRY ₺)</span>
    </div>
  </div>
</template>

<style scoped>
.site-footer { background: var(--color-accent); color: #fff; margin-top: 64px; padding: 56px var(--gutter) 40px; }
.site-footer__inner { display: grid; grid-template-columns: 1fr 1fr; gap: 40px var(--space-6); }
.site-footer__title { margin: 0 0 20px; font-size: 15px; font-weight: 600; text-transform: uppercase; }
.site-footer__list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 18px; font-size: 16px; color: #b9b9b9; }
.site-footer__list a:hover { color: #fff; }
.site-footer__column--wide { grid-column: 1 / -1; }
.site-footer__column--wide :deep(.app-input) { background: transparent; color: #fff; border-color: #fff; }
.site-footer__social { display: flex; flex-wrap: wrap; gap: var(--space-4); list-style: none; margin: var(--space-6) 0 0; padding: 0; font-size: 15px; }
.site-footer__brand { padding: 56px 0 48px; }
.site-footer__brand :deep(.app-logo) { font-size: 28px; }
.site-footer__brand p { margin: var(--space-4) 0 0; color: #b9b9b9; }
.site-footer__bottom { display: flex; flex-wrap: wrap; justify-content: space-between; gap: var(--space-2); font-size: 15px; color: #b9b9b9; }
.site-footer__currency { display: inline-flex; align-items: center; gap: var(--space-1); }
@media (min-width: 1024px) {
  .site-footer__inner { grid-template-columns: repeat(4, 1fr) 1.4fr; }
  .site-footer__column--wide { grid-column: auto; }
}
</style>
