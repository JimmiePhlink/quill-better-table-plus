// Builds every file in dist/ except the hand-written .d.ts. Run: npm run build:dist
import path from 'node:path'
import { build } from 'vite'
import { libConfig, root, NAME } from './vite-lib.mjs'

const outDir = path.join(root, 'dist')

const builds = [
  { format: 'es', fileName: `${NAME}.esm.js`, css: true },
  { format: 'cjs', fileName: `${NAME}.cjs` },
  { format: 'umd', fileName: `${NAME}.js` },
  { format: 'umd', fileName: `${NAME}.min.js`, minify: true },
]

for (const options of builds) {
  await build(libConfig({ ...options, outDir }))
  console.log(`built dist/${options.fileName}${options.css ? ` and dist/${NAME}.css` : ''}`)
}
