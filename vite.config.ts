import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Absolute base so assets resolve at /fw-recruits without a trailing slash; a relative base would
  // resolve ./assets against the site root there.
  base: '/fw-recruits/',
  plugins: [react()],
  // Keep portraits as separate cacheable files instead of base64 inside the JS bundle.
  build: { assetsInlineLimit: 0 }
})
