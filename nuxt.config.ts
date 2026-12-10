// https://nuxt.com/docs/api/configuration/nuxt-config
import { products } from './app/data/products'

// Base path the site is served from: '/' on your own domain, '/Nazrova-Website/' on GitHub Pages.
// The GitHub Pages deploy sets NUXT_APP_BASE_URL automatically.
const base = process.env.NUXT_APP_BASE_URL || '/'

export default defineNuxtConfig({
  compatibilityDate: '2026-10-01',
  devtools: { enabled: false },

  // Fonts are self-hosted from npm (@fontsource), so no requests go to Google.
  // One family, Plus Jakarta Sans, sets headlines and body text.
  css: ['@fontsource-variable/plus-jakarta-sans/index.css', '~/assets/css/main.css'],

  // Use plain file names for components (e.g. <HeroMonitor />, <WaButton />)
  components: [{ path: '~/components', pathPrefix: false }],

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      titleTemplate: '%s | Nazrova',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'theme-color', content: '#1A1D21' },
        {
          name: 'description',
          content:
            'We see what others miss. Nazrova designs, installs and supports CCTV, video surveillance and smart security systems for homes and businesses.'
        },
        { property: 'og:site_name', content: 'Nazrova' },
        { property: 'og:type', content: 'website' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` },
        { rel: 'apple-touch-icon', href: `${base}apple-touch-icon.png` }
      ],
      // Turn on scroll-reveal styles only when JavaScript runs and the visitor allows motion,
      // so content is never hidden for anyone else.
      script: [
        {
          innerHTML:
            "if(!window.matchMedia||!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('reveal-on')",
          tagPosition: 'head'
        }
      ]
    },
    pageTransition: { name: 'page', mode: 'out-in' }
  },

  // Pre-render every page so the site can be hosted as static files
  // (Netlify, Vercel, Cloudflare Pages, cPanel, etc.) with `npm run generate`.
  nitro: {
    prerender: {
      crawlLinks: true,
      // Every product page is listed here: the products page shows 12 at a time,
      // so following links alone would miss the products on later pages.
      routes: [
        '/',
        '/products',
        '/about',
        '/contact',
        '/privacy-policy',
        ...products.map((p) => `/products/${p.slug}`)
      ]
    }
  }
})
