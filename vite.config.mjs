// Dev server only (npm run dev): serves demo/demo.html against the source with
// hot reload. The library builds are in scripts/build.mjs.
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const root = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  resolve: {
    alias: { src: path.join(root, 'src') },
  },
  server: {
    open: '/demo/demo.html',
  },
})
