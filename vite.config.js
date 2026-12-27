import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { readFileSync } from 'node:fs'

// put the dashboard's title and description into index.html at build time
const meta = () => ({
  name: 'content-meta',
  transformIndexHtml(html) {
    const { site } = JSON.parse(readFileSync('src/data/content.json', 'utf8'))
    const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
    return html.replace(/%TITLE%/g, () => esc(site.title)).replace(/%DESC%/g, () => esc(site.description))
  },
})

// Lower target so older phone browsers (iOS 12+, older Android/in-app browsers) can parse the bundle.
export default defineConfig({
  plugins: [vue(), tailwindcss(), meta()],
  build: { target: ['es2018', 'safari12', 'chrome64'] },
})
