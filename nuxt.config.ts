import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  runtimeConfig: {
    public:{
      apiBase: process.env.NUXT_PUBLIC_API
    }
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/eslint', '@nuxt/image', '@nuxt/icon', '@nuxtjs/apollo', '@nuxtjs/i18n'],
  css: ['./app/assets/main.css', './app/assets/global.scss'],
  apollo: {
    clients:{
      default: {
        httpEndpoint: 'http://localhost:8000'
      }
    }
  },
  vite: {
    plugins: [
      tailwindcss(),
    ]
  },
  nitro: {
    routeRules: {
      '/api/graphql': {
        proxy: `${process.env.NUXT_PUBLIC_API || 'http://localhost:8000/graphql'}`
      }
    }
  },
  i18n: {
    langDir: './locales/',
    locales: [
      { code: 'id', iso: 'id-ID', file: 'id.yml' },
      { code: 'en', iso: 'en-En', file: 'en.yml' }
    ],
    defaultLocale: 'en'
  }
})