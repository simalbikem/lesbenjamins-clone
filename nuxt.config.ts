// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: true },

  modules: ['@pinia/nuxt'],

  css: ['@fontsource-variable/figtree/index.css', '~/assets/css/main.css'],

  // Atomic Design folders: register components without the folder prefix
  // so <AppButton> resolves from components/atoms/AppButton.vue.
  components: [
    { path: '~/components/atoms', pathPrefix: false },
    { path: '~/components/molecules', pathPrefix: false },
    { path: '~/components/organisms', pathPrefix: false },
  ],

  typescript: {
    strict: true,
    typeCheck: false,
  },

  runtimeConfig: {
    public: {
      apiBase: 'http://localhost:3001/api',
      firebaseApiKey: '',
      firebaseAuthDomain: '',
      firebaseProjectId: '',
      firebaseStorageBucket: '',
      firebaseMessagingSenderId: '',
      firebaseAppId: '',
      firebaseEmulator: 'false',
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      titleTemplate: '%s | LB Clone',
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },

  // Render strategy per route. See README "Render modes" for the reasoning.
  routeRules: {
    // SSR: public, SEO relevant, content changes often
    '/': { ssr: true },
    '/collections/**': { ssr: true },
    '/products/**': { ssr: true },
    '/search': { ssr: true },
    '/collabs/**': { ssr: true },
    '/sale': { ssr: true },

    // SSG: rarely changing information pages, rendered at build time
    '/pages/**': { prerender: true },
    '/policies/**': { prerender: true },

    // CSR: user specific pages behind auth, no SEO needed
    '/cart': { ssr: false },
    '/checkout': { ssr: false },
    '/checkout/**': { ssr: false },
    '/account': { ssr: false },
    '/account/**': { ssr: false },
  },

  nitro: {
    prerender: {
      // Static information pages rendered to HTML at build time.
      routes: [
        '/pages/about',
        '/pages/contact',
        '/pages/faq',
        '/policies/privacy-policy',
        '/policies/refund-policy',
        '/policies/terms-of-service',
        '/policies/shipping-policy',
      ],
      failOnError: true,
    },
  },
})
