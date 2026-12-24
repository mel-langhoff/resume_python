import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import portfolioSEO from './scripts/seo-plugin.mjs'

export default defineConfig({
  devtools: {
    apply: 'serve',
  },
  plugins: [react(), portfolioSEO()],
})
