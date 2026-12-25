import { cp, readdir, rm } from 'node:fs/promises'
import { join } from 'node:path'

/** `/` on a domain of its own. Only `NUXT_APP_BASE_URL=/website/` would be needed to serve the site from uiucjfo.github.io/website. */
const base = process.env.NUXT_APP_BASE_URL || '/'

export default defineNuxtConfig({
  modules: ['@nuxt/ui', '@nuxtjs/i18n', '@nuxtjs/seo'],
  css: ['~/assets/css/main.css'],
  compatibilityDate: '2026-12-24',
  devtools: { enabled: false },
  telemetry: false,

  app: {
    head: {
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      meta: [
        { name: 'theme-color', content: '#070708' },
        { name: 'color-scheme', content: 'dark' },
      ],
      link: [
        { rel: 'icon', href: `${base}favicon.ico`, sizes: '32x32' },
        { rel: 'icon', href: `${base}favicon.svg`, type: 'image/svg+xml' },
        { rel: 'apple-touch-icon', href: `${base}apple-touch-icon.png` },
        { rel: 'manifest', href: `${base}site.webmanifest` },
      ],
    },
  },

  site: {
    url: 'https://jfouiuc.org',
    name: 'Jasmine Field Orchestra',
    trailingSlash: false,
  },

  // For the copyright line: the year in which the site was published last.
  runtimeConfig: { public: { year: new Date().getFullYear() } },

  // English is the default and has the short addresses, Chinese lives below /zh. Nobody is sent to another language
  // automatically, a visitor chooses it in the header and stays there.
  i18n: {
    baseUrl: 'https://jfouiuc.org',
    strategy: 'prefix_except_default',
    defaultLocale: 'en',
    detectBrowserLanguage: false,
    locales: [
      { code: 'en', language: 'en-US', name: 'English', file: 'en.ts' },
      { code: 'zh', language: 'zh-Hans', name: '中文', file: 'zh.ts' },
    ],
  },

  // Fonts are served from this site, and the page is always dark, like a stage.
  ui: { fonts: false, colorMode: false, experimental: { componentDetection: true } },

  // GitHub Pages has no server, so every icon has to be inside the bundle.
  icon: { provider: 'none', clientBundle: { scan: { globInclude: ['app/**/*.{vue,ts}'], globExclude: ['node_modules', '.nuxt', '.output'] } } },

  // Share pictures are made by scripts/share.mjs. Skew protection needs a server.
  ogImage: { enabled: false },
  skewProtection: false,

  experimental: {
    // Renders app/error.vue into 404.html.
    prerenderErrorPages: true,
    // No page loads data, so there is nothing to extract.
    payloadExtraction: false,
  },

  nitro: {
    preset: 'github_pages',
    // Writes about.html instead of about/index.html. GitHub Pages then answers /about and the old /about.html.
    prerender: { autoSubfolderIndex: false },
  },

  typescript: { tsConfig: { include: ['../tests/**/*'] } },

  hooks: {
    'nitro:init'(nitro) {
      const { publicDir } = nitro.options.output
      // GitHub Pages answers /about with about.html, but /about/ only with about/index.html. People type both.
      nitro.hooks.hook('prerender:done', async () => {
        for (const file of await readdir(publicDir, { recursive: true })) {
          const page = /^(?!200$|404$)((?:.+\/)?(?!index$)[^/.]+)$/.exec(file.replace(/\.html$/, ''))
          if (page && file.endsWith('.html')) await cp(join(publicDir, file), join(publicDir, page[1]!, 'index.html'))
        }
      })
      // Nuxt 5.0.0-alpha.1 leaves Vite's internal manifest in the public folder.
      nitro.hooks.hook('compiled', () => rm(join(publicDir, 'manifest.json'), { force: true }))
    },
  },
})
