import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import catalogueSeo from './scripts/catalogue-seo.js'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    catalogueSeo(),
  ],
  build: {
    manifest: true,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'react', test: /[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
            { name: 'motion', test: /[\\/]node_modules[\\/](gsap|lenis)[\\/]/ },
          ],
        },
      },
    },
  },
})
