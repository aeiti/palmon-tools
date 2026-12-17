import process from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// The default build targets the new Cloudflare home, palmon.aeiti.dev/tools/:
// base '/tools/' nested at dist/tools so Cloudflare (assets.directory ./dist)
// serves it there, with root-level files copied in from root-static/ by the
// build script.
//
// The legacy GitHub Pages build (aeiti.github.io/palmon-tools/) overrides
// VITE_BASE and VITE_OUT_DIR (see `build:legacy`) so the old origin keeps
// serving the "we've moved" banner that hands saved data to the new site.
const base = process.env.VITE_BASE || '/tools/'
const outDir = process.env.VITE_OUT_DIR || 'dist/tools'

// https://vite.dev/config/
export default defineConfig({
  base,
  build: {
    outDir,
    emptyOutDir: true,
    rollupOptions: {
      output: {
        // Split the stable React runtime into its own long-lived chunk so an
        // app-code change doesn't bust its cache on repeat visits. zod is left
        // out on purpose — it is reached only via a dynamic import (backup
        // import), so Rollup already gives it its own on-demand chunk; naming
        // it here would pull it back into the eager graph.
        manualChunks(id) {
          if (
            /node_modules\/(react|react-dom|scheduler|react-router|react-router-dom|@remix-run)\//.test(
              id,
            )
          ) {
            return 'vendor';
          }
        },
      },
    },
  },
  plugins: [react(), tailwindcss()],
})
