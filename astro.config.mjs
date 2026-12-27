import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

// The address is a suggestion until it's chosen. Everything on the site follows `site` and `base`.
export default defineConfig({
  site: 'https://dills122.github.io',
  base: '/shwimpcade',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'never' },
  vite: { plugins: [tailwindcss()] }
})
