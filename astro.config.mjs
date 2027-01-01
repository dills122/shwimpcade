import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

import { site } from './src/data/publishing.mjs'

export default defineConfig({
  site,
  base: '/shwimpcade',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'never' },
  vite: { plugins: [tailwindcss()] }
})
