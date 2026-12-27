import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

// To move the site, change `site` and `base`. Everything else follows them.
export default defineConfig({
  site: 'https://dills122.github.io',
  base: '/shwimpcade',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'never' },
  vite: { plugins: [tailwindcss()] }
})
