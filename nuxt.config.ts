import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-07-31',
  ssr: true,
  devtools: { enabled: false },
  ignore: ['**/HeroSection copy.vue'],
  modules: ['@nuxt/image', '@nuxt/icon', '@nuxt/content'],
  css: ['~/assets/css/fonts.css', '~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      script: [
        {
          key: 'journal-theme-init',
          tagPriority: 'critical',
          innerHTML: "try{document.documentElement.dataset.theme=localStorage.getItem('poise-theme')==='light'?'light':'dark'}catch{document.documentElement.dataset.theme='dark'}",
        },
      ],
      meta: [
        { name: 'theme-color', content: '#0f1115' },
        { name: 'color-scheme', content: 'dark' },
      ],
    },
  },
  icon: {
    provider: 'none',
    clientBundle: {
      scan: true,
      icons: [
        'ph:list',
        'ph:x',
        'ph:caret-left',
        'ph:caret-right',
        'ph:arrow-up-right',
        'ph:copy',
        'ph:check',
      ],
    },
  },
  image: {
    format: ['avif', 'webp'],
    quality: 82,
  },
  content: {
    experimental: {
      sqliteConnector: 'native',
    },
  },
  nitro: {
    compressPublicAssets: true,
    prerender: {
      crawlLinks: true,
      routes: ['/'],
    },
  },
  typescript: {
    typeCheck: true,
  },
})
