import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// Lower target so older phone browsers (iOS 12+, older Android/in-app browsers) can parse the bundle.
export default defineConfig({
  plugins: [vue(), tailwindcss()],
  build: { target: ['es2018', 'safari12', 'chrome64'] },
})
