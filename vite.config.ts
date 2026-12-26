import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { seo } from './build/seo.ts'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), seo()],
  server: { allowedHosts: true },
  preview: { allowedHosts: true },
})
