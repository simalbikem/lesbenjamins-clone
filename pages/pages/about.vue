<script setup lang="ts">
useSeoMeta({
  title: 'Hakkımızda',
  description: 'LB Clone projesi hakkında.',
  ogTitle: 'Hakkımızda',
  ogDescription: 'LB Clone projesi hakkında.',
})
</script>

<template>
  <article class="static-page">
    <BreadcrumbNav :items="[{ label: 'Ana sayfa', to: '/' }, { label: 'Hakkımızda' }]" />
    <AppHeading :level="1" size="lg">Hakkımızda</AppHeading>
    <AppImage src="/images/about-placeholder.svg" alt="Stüdyo görseli" ratio="16 / 7" class="static-page__image" />
    <div class="static-page__body">
      <p>LB Clone, İstanbullu bir streetwear mağazasının alışveriş deneyimini yeniden kuran bir öğrenci projesidir. Amaç modern bir front-end yığınını uygulamaktır: Nuxt 3, Vue 3, TypeScript, Pinia, Express ve Firebase.</p>
      <p>Orijinal mağazanın her sayfası, çekmecesi ve modalı listelendi ve Atomic Design ile kendi bileşenlerimizle yeniden yapıldı. Ürün verileri, görseller ve metinler proje için üretildi.</p>
      <h2>Projeyi farklı kılan ne?</h2>
      <ul>
        <li>Alışveriş sayfaları için sunucu tarafı render, bilgi sayfaları için statik HTML, hesap alanı için istemci tarafı render.</li>
        <li>Kataloğu JSON dosyalarından sunan küçük bir Express API.</li>
        <li>Hesaplar, sepetler, favoriler, siparişler ve yorumlar için Firebase.</li>
      </ul>
    </div>
  </article>
</template>

<style scoped>
.static-page { max-width: 820px; margin: 0 auto; padding: var(--space-6) var(--space-4) 0; display: flex; flex-direction: column; gap: var(--space-6); }
.static-page__body { font-size: 15px; line-height: 1.7; }
.static-page__body h2 { font-size: 14px; margin-top: var(--space-8); }
</style>
