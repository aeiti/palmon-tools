import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/tools/',
  build: {
    // Nest the app under /tools/ so Cloudflare (assets.directory ./dist) serves
    // it at palmon.aeiti.dev/tools/. Root-level files served at the subdomain
    // root (robots.txt, the "/" -> "/tools/" redirect) are copied into dist/
    // from root-static/ by the build script.
    outDir: 'dist/tools',
    emptyOutDir: true,
  },
  plugins: [react(), tailwindcss()],
})
