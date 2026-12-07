// @ts-check
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://podgruszecki.dev',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', pl: 'pl' } },
      // No lastmod: the build date on every page told Google that everything changes on every deploy, so it ignored it.
      filter: page => !page.includes('/404')
    })
  ],
  vite: { plugins: [tailwindcss()] }
})
