import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative base so the build works at a domain root (Netlify/Vercel) or a subpath (GitHub Pages).
  base: './',
  plugins: [react()],
  // Keep portraits as separate cacheable files instead of base64 inside the JS bundle.
  build: { assetsInlineLimit: 0 }
})
